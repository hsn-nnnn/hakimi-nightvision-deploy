import { recognizeImage, resultText } from './scan-client.js?v=hakimi-5';
import { normalizedRect, cropPixels, scanSize, brightenPixels, cleanText, exportStem } from './scan-core.js?v=hakimi-5';
import { buildDocx } from './scan-docx.js?v=hakimi-5';
import { enhanceScan } from './scan-enhance.js?v=hakimi-5';

export function bindScan() {
  const $ = id => document.getElementById('scan-' + id);
  const panel = $('mode'), canvas = $('canvas'), ctx = canvas.getContext('2d');
  let image = null, sourceFile = null, filename = '', selection = null, dragging = null, imageBox = null;
  let job = 0, busy = false, requestController = null, lastScan = null, fileJob = 0;
  let processedPreview = null, showProcessed = false;
  const status = message => { $('status').textContent = message; };
  function fail(error) { $('error').textContent = error instanceof Error ? error.message : String(error); $('error').hidden = false; }
  function clearError() { $('error').hidden = true; $('error').textContent = ''; }
  function resultState() {
    const has = Boolean($('text').value.trim());
    for (const id of ['copy','txt','word']) $(id).disabled = !has;
    $('count').textContent = `${$('text').value.length} 字符`;
  }
  function controls(value) {
    busy = value;
    $('text').readOnly = value;
    $('sample').disabled = value;
    for (const id of ['recognize','rotate','clear-region','input','camera','language','treatment','pick','capture']) $(id).disabled = value || (['recognize','rotate','clear-region'].includes(id) && !image);
    $('cancel').hidden = !value;
    $('progress').hidden = !value;
    previewState();
  }
  async function disposeWorker() { requestController?.abort(); requestController=null; }
  function cancel() {
    job++; fileJob++; void disposeWorker(); controls(false); status('已取消，可以重新识别。');
  }
  function previewState() {
    $('preview-tabs').hidden = !processedPreview;
    $('view-original').setAttribute('aria-pressed', String(!showProcessed));
    $('view-processed').setAttribute('aria-pressed', String(showProcessed));
    canvas.style.touchAction = busy || showProcessed ? 'auto' : 'none';
    canvas.style.cursor = showProcessed ? 'default' : 'crosshair';
    canvas.setAttribute('aria-disabled', String(busy || showProcessed));
    canvas.setAttribute('aria-label', showProcessed ? '本次实际送去识别的图片' : '原始文字图片：拖动框选识别区域，Esc清除选区');
    $('region').textContent = showProcessed ? '本次送去识别的图片' : selection ? '仅识别框选区域' : '识别整张图片';
  }
  function clearPreview() { processedPreview = null; showProcessed = false; previewState(); }
  for (const [id, value] of [['view-original', false], ['view-processed', true]]) {
    $(id).addEventListener('click', () => { showProcessed = value && Boolean(processedPreview); previewState(); draw(); });
  }
  $('treatment').addEventListener('change', () => {
    clearPreview(); draw();
    if (image) status($('treatment').value === 'enhance' ? '下次识别将先用暗光模型增强。正常光可选择原图。' : '图片处理已切换，点击识别文字后生效。');
  });
  function draw() {
    const bounds = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(1, Math.floor(bounds.width)), h = Math.max(1, Math.floor(bounds.height));
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,w,h);
    if (!image) return;
    const displayImage = showProcessed && processedPreview ? processedPreview : image;
    const s = Math.min(w / displayImage.width, h / displayImage.height);
    imageBox = { x:(w-displayImage.width*s)/2, y:(h-displayImage.height*s)/2, width:displayImage.width*s, height:displayImage.height*s };
    const b = imageBox; ctx.drawImage(displayImage,b.x,b.y,b.width,b.height);
    if (selection && !showProcessed) {
      const x=b.x+selection.x*b.width,y=b.y+selection.y*b.height,rw=selection.width*b.width,rh=selection.height*b.height;
      ctx.fillStyle='rgba(0,0,0,.42)';ctx.beginPath();ctx.rect(b.x,b.y,b.width,b.height);ctx.rect(x,y,rw,rh);ctx.fill('evenodd');ctx.strokeStyle='#90e4cd';ctx.lineWidth=2;ctx.strokeRect(x,y,rw,rh);
    }
  }
  function point(event) {
    const b=canvas.getBoundingClientRect();
    return { x: Math.max(0,Math.min(imageBox.width,event.clientX-b.left-imageBox.x)), y:Math.max(0,Math.min(imageBox.height,event.clientY-b.top-imageBox.y)) };
  }
  canvas.addEventListener('pointerdown',e=>{
    if (!image || busy || showProcessed || !imageBox) return;
    const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    if(x<imageBox.x||y<imageBox.y||x>imageBox.x+imageBox.width||y>imageBox.y+imageBox.height)return;
    canvas.setPointerCapture(e.pointerId);dragging=point(e);selection=null;clearPreview();draw();
  });
  canvas.addEventListener('pointermove',e=>{if(!dragging)return;selection=normalizedRect(dragging,point(e),imageBox.width,imageBox.height);draw();});
  function endSelection(){
    if(!dragging)return;dragging=null;
    if(selection&&(selection.width*image.width<12||selection.height*image.height<12))selection=null;
    $('region').textContent=selection?'仅识别框选区域':'识别整张图片';draw();
  }
  canvas.addEventListener('pointerup',endSelection);canvas.addEventListener('pointercancel',endSelection);
  $('clear-region').addEventListener('click',()=>{selection=null;clearPreview();draw();});
  canvas.addEventListener('keydown',e=>{if(e.key==='Escape')$('clear-region').click();});
  $('rotate').addEventListener('click',()=>{
    const next=document.createElement('canvas');next.width=image.height;next.height=image.width;
    const c=next.getContext('2d');c.translate(next.width,0);c.rotate(Math.PI/2);c.drawImage(image,0,0);image=next;sourceFile=null;selection=null;
    clearPreview();status('已旋转90°，请重新框选或识别。');draw();
  });
  async function loadFile(file) {
    if (!file || busy) return;
    clearError();const id=++fileJob;
    if(!file.type.startsWith('image/')){fail(new Error('请选择 JPG、PNG、WebP 等图片文件。'));return;}
    if(file.size>25*1024*1024){fail(new Error('图片超过25MB，请先缩小文件。'));return;}
    controls(true); $('progress').value=0; status('正在读取图片…');
    let bitmap;
    try {
      bitmap=await createImageBitmap(file,{imageOrientation:'from-image'});
      if(id!==fileJob){bitmap.close();return;}
      if(bitmap.width*bitmap.height>24000000)throw new Error('图片超过2400万像素，请先裁剪或缩小后重试。');
      const next=document.createElement('canvas');next.width=bitmap.width;next.height=bitmap.height;next.getContext('2d').drawImage(bitmap,0,0);
      image=next;sourceFile=file;filename=file.name;selection=null;lastScan=null;clearPreview();
      $('text').value='';resultState();$('empty').hidden=true;$('preview').hidden=false;
      $('filename').textContent=filename;$('region').textContent='识别整张图片';controls(false);requestAnimationFrame(draw);
      status('可直接识别，也可以在图片上拖动框选文字。');
    } catch(error){if(id===fileJob){fail(new Error(error.message?.includes('2400')?error.message:'无法读取图片，请换用 JPG、PNG 或 WebP。'));status('读取失败，请重新选择图片。');}}
    finally{bitmap?.close();if(id===fileJob)controls(false);}
  }
  for(const id of ['input','camera']) $(id).addEventListener('change',e=>{void loadFile(e.target.files?.[0]);e.target.value='';});
  $('pick').addEventListener('click',()=>$('input').click());$('capture').addEventListener('click',()=>$('camera').click());
  panel.addEventListener('dragover',e=>{e.preventDefault();});
  panel.addEventListener('drop',e=>{e.preventDefault();void loadFile(e.dataTransfer.files?.[0]);});
  window.addEventListener('paste',e=>{
    if(location.hash!=='#scan'||busy||['TEXTAREA','INPUT'].includes(document.activeElement?.tagName))return;
    const file=Array.from(e.clipboardData?.items||[]).find(i=>i.type.startsWith('image/'))?.getAsFile();if(file){e.preventDefault();void loadFile(file);}
  });
  // A built-in original text card, generated locally. Its OCR is real, not a canned result.
  $('sample').addEventListener('click',()=>{
    const card = document.createElement('canvas');
    card.width = 1200;
    card.height = 760;
    const c = card.getContext('2d');
    // A single synthetic notebook page, with light falling off towards the desk edge.
    const light = c.createLinearGradient(0, 30, 240, 760);
    light.addColorStop(0, '#706450');
    light.addColorStop(.55, '#443c30');
    light.addColorStop(1, '#0b0908');
    c.fillStyle = light;
    c.fillRect(0, 0, card.width, card.height);
    c.fillStyle = 'rgba(0,0,0,.22)';
    for (let y = 166; y < 760; y += 112) c.fillRect(0, y, 1200, 2);
    c.fillRect(72, 0, 3, 760);
    c.fillStyle = '#0a0908';
    c.font = 'bold 64px "Microsoft YaHei", sans-serif';
    c.fillText('深夜补作业清单', 112, 132);
    c.font = '48px "Microsoft YaHei", sans-serif';
    ['数学练习：完成第 36 页', '英语阅读：整理五个生词', '物理实验：记录小车速度', '明天带上实验记录本'].forEach((line, i) => {
      c.fillText(line, 112, 248 + i * 112);
    });
    c.font = '40px "Microsoft YaHei", sans-serif';
    c.fillText('交作业时间：上午', 112, 696);
    card.toBlob(blob => void loadFile(new File([blob], '深夜作业样片.png', {type:'image/png'})));
  });
  function prepare() {
    const r=cropPixels(selection||{x:0,y:0,width:1,height:1},image.width,image.height),size=scanSize(r.width,r.height);
    const output=document.createElement('canvas');output.width=size.width;output.height=size.height;
    const c=output.getContext('2d',{willReadFrequently:true});c.drawImage(image,r.x,r.y,r.width,r.height,0,0,size.width,size.height);
    if($('treatment').value==='lift'){const pixels=c.getImageData(0,0,size.width,size.height);brightenPixels(pixels.data);c.putImageData(pixels,0,0);}
    return output;
  }
  $('recognize').addEventListener('click',async()=>{
    if(!image||busy)return;
    if($('text').value.trim()&&!confirm('重新识别会替换当前编辑的文字，是否继续？'))return;
    clearError();controls(true);$('progress').value=0;const id=++job,start=performance.now();
    const timeout=setTimeout(()=>{if(id===job){cancel();fail(new Error('识别超时，已停止。请缩小选区或稍后重试。'));}},120000);
    try{
      const controller=new AbortController();requestController=controller;
      const prepared=prepare();
      $('progress').removeAttribute('value');
      const onStatus=message=>{if(id===job)status(message);};
      if($('treatment').value==='enhance')await enhanceScan(prepared,{signal:controller.signal,onStatus});
      if(id!==job)return;
      processedPreview=prepared;showProcessed=true;previewState();draw();
      const source=!selection&&$('treatment').value==='original'&&sourceFile&&sourceFile.size<=10*1024*1024&&['image/jpeg','image/png','image/webp'].includes(sourceFile.type)&&prepared.width===image.width&&prepared.height===image.height?sourceFile:null;
      const result=await recognizeImage(prepared,{source,signal:controller.signal,onStatus});if(id!==job)return;
      lastScan=prepared;$('text').value=cleanText(resultText(result,$('language').value));resultState();
      const took=((performance.now()-start)/1000).toFixed(1);
      status($('text').value?`识别完成，用时 ${took} 秒。请核对文字后导出。`:'未识别到文字。请框选清晰文字，或切换原图/增强后重试。');
    }catch(error){if(id===job){await disposeWorker();fail(error);status('识别未完成，原有文字已保留。');}}
    finally{clearTimeout(timeout);if(id===job){requestController=null;controls(false);}}
  });
  $('cancel').addEventListener('click',cancel);$('text').addEventListener('input',resultState);
  function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}
  $('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('text').value);status('文字已复制。');}catch{$('text').focus();$('text').select();status('无法自动复制，已选中文字，请手动复制。');}});
  $('txt').addEventListener('click',()=>download(new Blob(['\ufeff',$('text').value],{type:'text/plain;charset=utf-8'}),exportStem(filename)+'.txt'));
  $('word').addEventListener('click',async()=>{
    clearError();$('word').disabled=true;
    try{
      // Snapshot the edited text before any asynchronous image encoding.
      const text=$('text').value,name=filename,attach=$('attach').checked,scan=lastScan|| (image?prepare():null);
      let picture=null;
      if(attach&&scan){const blob=await new Promise(resolve=>scan.toBlob(resolve,'image/png'));if(!blob)throw new Error('附图转换失败');picture={bytes:new Uint8Array(await blob.arrayBuffer()),width:scan.width,height:scan.height};}
      download(buildDocx({text,title:'夜间文字扫描',source:name,image:picture}),exportStem(name)+'.docx');status('Word文件已生成，请在下载列表查看。');
    }catch(error){fail(error);}finally{resultState();}
  });
  new ResizeObserver(()=>{if(image&&!panel.hidden)draw();}).observe(canvas.parentElement);
  window.addEventListener('pagehide',()=>{job++;void disposeWorker();});
  controls(false);resultState();
  return ()=>{if(busy)cancel();else void disposeWorker();};
}
