// Off-thread inference for both live camera and full photo/video detection. No DOM access.
import { SETTINGS, LIVE_CANDIDATE, letterbox, decodeYolo, fuse, autoNeedsPrecision, liveAutoRoute } from './detection-core.js?v=hakimi-3';
import { calculateCorrection, applyCorrection } from './photo.js?v=hakimi-3';

const vendor = new URL('./vendor/', import.meta.url);
const files = {B:'B_original_finetuned.onnx', C:'C_mixed_finetuned.onnx', U:'best_unet.onnx'};
const labels = {B:'快速检测模型', C:'高精度检测模型', U:'暗光增强模型'};
const cache = new Map();
let ortPromise, gpuPromise, precisionUntil = 0;

async function runtime() {
  if (!ortPromise) ortPromise = import(new URL('ort.all.min.mjs', vendor)).then(ort => {
    ort.env.wasm.wasmPaths = vendor.href;
    ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;
    ort.env.wasm.proxy = false; // already off the UI thread
    ort.env.logLevel = 'error';
    return ort;
  });
  return ortPromise;
}
async function hasGpu() {
  if (!gpuPromise) gpuPromise = (async () => {
    try { return Boolean(navigator.gpu && await navigator.gpu.requestAdapter()); }
    catch { return false; }
  })();
  return gpuPromise;
}
async function fetchModelBytes(response, label, onProgress) {
  const total = Number(response.headers.get('content-length') || 0);
  if (!response.body?.getReader || !total) {
    return await response.arrayBuffer();
  }
  const reader = response.body.getReader();
  const chunks = [];
  let loaded = 0;
  let lastEmit = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    loaded += value.byteLength;
    if (onProgress) {
      const now = performance.now();
      if (now - lastEmit >= 150 || loaded >= total) {
        lastEmit = now;
        const pct = Math.min(100, Math.round((loaded / total) * 100));
        onProgress(`正在下载${label}… ${pct}%`);
      }
    }
  }
  const merged = new Uint8Array(loaded);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return merged.buffer;
}
async function model(key, onProgress) {
  if (!cache.has(key)) cache.set(key, (async () => {
    const label = labels[key] || '模型';
    if (onProgress) onProgress(`正在加载${label}…`);
    const ort = await runtime();
    const response = await fetch(new URL('./model/' + files[key], import.meta.url));
    if (!response.ok) throw new Error('检测模型加载失败。');
    const bytes = await fetchModelBytes(response, label, onProgress);
    if (onProgress) onProgress(`正在初始化${label}推理引擎…`);
    let session, provider = 'wasm';
    if (await hasGpu()) {
      try { session = await ort.InferenceSession.create(bytes, {executionProviders:['webgpu']}); provider = 'webgpu'; }
      catch { /* browsers/graphs without support use CPU */ }
    }
    if (!session) session = await ort.InferenceSession.create(bytes, {executionProviders:['wasm']});
    return {ort, bytes, session, provider};
  })().catch(error => { cache.delete(key); throw error; }));
  return cache.get(key);
}
async function run(key, data, dims, onProgress) {
  const state = await model(key, onProgress);
  const tensor = new state.ort.Tensor('float32', data, dims);
  let outputs;
  try {
    try { outputs = await state.session.run({[state.session.inputNames[0]]:tensor}); }
    catch(error) {
      if (state.provider !== 'webgpu') throw error;
      await state.session.release().catch(() => {});
      state.session = await state.ort.InferenceSession.create(state.bytes, {executionProviders:['wasm']});
      state.provider = 'wasm';
      outputs = await state.session.run({[state.session.inputNames[0]]:tensor});
    }
    const output = outputs[state.session.outputNames[0]];
    return {data: Float32Array.from(await output.getData()), dims: output.dims.slice(), provider: state.provider};
  } finally {
    tensor.dispose();
    if (outputs) Object.values(outputs).forEach(t => t.dispose());
  }
}
const detectorCanvas = new OffscreenCanvas(640,640);
const detectorCtx = detectorCanvas.getContext('2d',{willReadFrequently:true});
const detectorPixels = new Float32Array(3*640*640);
const enhanceCanvas = new OffscreenCanvas(256,256);
const enhanceCtx = enhanceCanvas.getContext('2d',{willReadFrequently:true});
const enhancePixels = new Float32Array(3*256*256);
const lumaCanvas = new OffscreenCanvas(32,32);
const lumaCtx = lumaCanvas.getContext('2d',{willReadFrequently:true});
function rgb(rgba, dest) {
  const plane = dest.length/3;
  for (let i=0,j=0;i<plane;i++,j+=4) {
    dest[i] = rgba[j]/255; dest[plane+i] = rgba[j+1]/255; dest[2*plane+i] = rgba[j+2]/255;
  }
}
function luma(frame) {
  lumaCtx.drawImage(frame,0,0,32,32);
  const pixels=lumaCtx.getImageData(0,0,32,32).data;
  let sum=0;
  for(let i=0;i<pixels.length;i+=4) sum+=.2126*pixels[i]+.7152*pixels[i+1]+.0722*pixels[i+2];
  return sum/(32*32*255);
}
async function branch(frame, key, candidate = LIVE_CANDIDATE, onProgress = null) {
  const geometry = letterbox(frame.width,frame.height);
  detectorCtx.fillStyle='#727272';detectorCtx.fillRect(0,0,640,640);
  detectorCtx.imageSmoothingQuality='low';
  detectorCtx.drawImage(frame,geometry.left,geometry.top,geometry.width,geometry.height);
  rgb(detectorCtx.getImageData(0,0,640,640).data,detectorPixels);
  const result=await run(key,detectorPixels,[1,3,640,640],onProgress);
  return {boxes:decodeYolo(result.data,result.dims,geometry,candidate),provider:result.provider};
}
async function enhance(frame, onProgress = null) {
  enhanceCtx.drawImage(frame,0,0,256,256);
  rgb(enhanceCtx.getImageData(0,0,256,256).data,enhancePixels);
  const out=await run('U',enhancePixels,[1,3,256,256],onProgress);
  const correction=calculateCorrection(enhancePixels,out.data);
  const canvas=new OffscreenCanvas(frame.width,frame.height), ctx=canvas.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(frame,0,0);
  const image=ctx.getImageData(0,0,canvas.width,canvas.height), original=new Uint8ClampedArray(image.data);
  applyCorrection(image.data,canvas.width,canvas.height,correction,1);
  for(let i=0;i<image.data.length;i++) image.data[i]=(1-SETTINGS.strength)*original[i]+SETTINGS.strength*image.data[i];
  ctx.putImageData(image,0,0);
  return canvas;
}
function postProgress(id, message) {
  self.postMessage({id, progress: message});
}
self.onmessage=async ({data})=>{
  const {id, kind, bitmap, requested}=data;
  try {
    if (kind === 'full') {
      const report = (msg) => postProgress(id, msg);
      let selected = requested, reason = null, raw;
      if (requested === 'auto') {
        const frameLuma = luma(bitmap);
        reason = autoNeedsPrecision(frameLuma);
        if (!reason) {
          report('自动判断 · 正在快速检测…');
          raw = await branch(bitmap, 'B', SETTINGS.candidate, report);
          reason = autoNeedsPrecision(frameLuma, raw.boxes);
        }
        selected = reason ? 'C' : 'B';
        if (reason) raw = undefined;
      }
      if (!raw) {
        report('正在检测原图…');
        raw = await branch(bitmap, selected, SETTINGS.candidate, report);
      }
      let enhanced, fused, enhancedImage;
      const transfer = [];
      if (selected === 'C') {
        report('正在增强图像…');
        const enhancedCanvas = await enhance(bitmap, report);
        report('正在检测增强图并进行双路融合…');
        const enhBranch = await branch(enhancedCanvas, 'C', SETTINGS.candidate, report);
        enhanced = enhBranch.boxes;
        fused = fuse(raw.boxes, enhanced);
        enhancedImage = enhancedCanvas.transferToImageBitmap();
        transfer.push(enhancedImage);
      }
      self.postMessage({id, result: {model: selected, requested, reason, raw: raw.boxes, enhanced, fused, enhancedImage, provider: raw.provider}}, transfer);
      return;
    }
    const start=performance.now();
    let selected=requested,reason=null;
    if(requested==='auto') ({model:selected,reason}=liveAutoRoute(luma(bitmap),precisionUntil,start));
    const raw=await branch(bitmap,selected,LIVE_CANDIDATE);
    if(requested==='auto' && selected==='B' && autoNeedsPrecision(1,raw.boxes)) precisionUntil=performance.now()+1700;
    let fused;
    if(selected==='C'){
      const enhanced=await enhance(bitmap);
      fused=fuse(raw.boxes,(await branch(enhanced,'C',LIVE_CANDIDATE)).boxes);
    }
    self.postMessage({id,result:{model:selected,requested,reason,raw:raw.boxes,fused,provider:raw.provider}});
  }catch(error){ self.postMessage({id,error:error?.message||'后台推理失败'}); }
  finally{bitmap?.close();}
};
