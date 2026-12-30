// Shared binary asset loader with Cache API persistence, GitHub Pages CDN
// acceleration (gcore/cdn.jsdelivr.net), stall-watchdog fallback, and progress reporting.

const CACHE_NAME = 'hakimi-onnx-v2';
const ORT_VERSION = '1.22.0';
const GH_REPO_PREFIX = 'hsn-nnnn/hakimi-nightvision-deploy@main/workbench';

let wasmBinaryPromise = null;
// Prefer a working mirror for subsequent downloads in this context.
// Never probe extra URLs or reorder the local last-resort fallback.
let preferredMirror = '';

export function isGitHubPagesHost() {
  try {
    return globalThis.location?.hostname === 'hsn-nnnn.github.io';
  } catch {
    return false;
  }
}

function formatMB(bytes) {
  return (bytes / (1024 * 1024)).toFixed(1);
}

async function readFromCache(cacheKey, minBytes) {
  if (!cacheKey || typeof caches === 'undefined') return null;
  try {
    const cache = await caches.open(CACHE_NAME);
    const hit = await cache.match(cacheKey);
    if (!hit) return null;
    const buf = await hit.arrayBuffer();
    if (buf.byteLength >= minBytes) return buf;
  } catch {
    // Cache API unavailable (e.g., private browsing or storage quota)
  }
  return null;
}

async function writeToCache(cacheKey, bytes) {
  if (!cacheKey || typeof caches === 'undefined') return;
  try {
    const cache = await caches.open(CACHE_NAME);
    const resp = new Response(bytes, {
      status: 200,
      headers: {
        'Content-Type': 'application/octet-stream',
        'Content-Length': String(bytes.byteLength),
      },
    });
    await cache.put(cacheKey, resp);
  } catch {
    // Best-effort persistence only
  }
}

export async function fetchBinaryWithProgress(
  urls,
  { cacheKey = '', label = '模型', minBytes = 65536, stallTimeoutMs = 15000, onProgress = null } = {}
) {
  const cached = await readFromCache(cacheKey, minBytes);
  if (cached) {
    if (onProgress) onProgress(`已从本地缓存加载${label}`);
    return cached;
  }

  if (preferredMirror && urls.length > 2 && urls[1].startsWith(preferredMirror + '/')) {
    urls = [urls[1], urls[0], ...urls.slice(2)];
  }
  let lastError = null;
  for (let i = 0; i < urls.length; i++) {
    const url = urls[i];
    const isLast = i === urls.length - 1;
    const timeoutMs = isLast ? 45000 : stallTimeoutMs;
    const controller = new AbortController();
    let stallTimer = null;

    const resetTimer = () => {
      if (stallTimer) clearTimeout(stallTimer);
      stallTimer = setTimeout(() => {
        controller.abort(new Error(`下载${label}超时`));
      }, timeoutMs);
    };

    try {
      if (onProgress) {
        onProgress(i > 0 ? `切换备用节点下载${label}…` : `正在连接下载${label}…`);
      }
      resetTimer();
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      resetTimer();

      const total = Number(response.headers.get('content-length') || 0);
      let merged;
      if (response.body?.getReader) {
        const reader = response.body.getReader();
        const chunks = [];
        let loaded = 0;
        let lastEmit = 0;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          resetTimer();
          chunks.push(value);
          loaded += value.byteLength;
          if (onProgress) {
            const now = performance.now();
            if (now - lastEmit >= 120 || (total > 0 && loaded >= total)) {
              lastEmit = now;
              if (total > 0 && loaded <= total) {
                const pct = Math.min(100, Math.round((loaded / total) * 100));
                onProgress(`正在下载${label}… ${pct}% (${formatMB(loaded)}/${formatMB(total)} MB)`);
              } else {
                onProgress(`正在下载${label}… ${formatMB(loaded)} MB`);
              }
            }
          }
        }
        merged = new Uint8Array(loaded);
        let offset = 0;
        for (const chunk of chunks) {
          merged.set(chunk, offset);
          offset += chunk.byteLength;
        }
      } else {
        const raw = await response.arrayBuffer();
        resetTimer();
        merged = new Uint8Array(raw);
      }

      if (merged.byteLength < minBytes) {
        throw new Error(`文件大小异常 (${merged.byteLength} bytes)`);
      }
      // Cross-origin CDNs (jsDelivr) serve gzip/br: Content-Length is the compressed
      // wire size while the readable stream yields decompressed bytes (merged >= total).
      // Only reject if fewer bytes arrived than Content-Length.
      if (total > 0 && merged.byteLength < total) {
        throw new Error(`文件未下载完整 (${merged.byteLength}/${total})`);
      }

      if (!isLast && urls.length > 2) preferredMirror = new URL(url).origin;
      await writeToCache(cacheKey, merged);
      return merged.buffer;
    } catch (err) {
      lastError = err;
      controller.abort();
    } finally {
      if (stallTimer) clearTimeout(stallTimer);
    }
  }

  throw new Error(`${label}下载失败：${lastError?.message || '请检查网络连接后重试'}`);
}

export function loadModelBytes(file, baseUrl, label = '模型', onProgress = null) {
  const localUrl = new URL('./model/' + file, baseUrl).href;
  const urls = isGitHubPagesHost()
    ? [
        `https://gcore.jsdelivr.net/gh/${GH_REPO_PREFIX}/model/${file}`,
        `https://cdn.jsdelivr.net/gh/${GH_REPO_PREFIX}/model/${file}`,
        localUrl,
      ]
    : [localUrl];
  return fetchBinaryWithProgress(urls, {
    cacheKey: localUrl,
    label,
    minBytes: 500_000,
    stallTimeoutMs: 15000,
    onProgress,
  });
}

export async function prepareOrtRuntime(ort, vendorUrl, onProgress = null) {
  const vendorHref = typeof vendorUrl === 'string' ? vendorUrl : vendorUrl.href;
  ort.env.wasm.wasmPaths = vendorHref;
  ort.env.wasm.numThreads = globalThis.crossOriginIsolated
    ? Math.min(4, navigator.hardwareConcurrency || 1)
    : 1;
  ort.env.logLevel = 'error';

  if (!isGitHubPagesHost()) return;

  if (!wasmBinaryPromise) {
    const localWasmUrl = new URL('ort-wasm-simd-threaded.jsep.wasm', vendorHref).href;
    const urls = [
      `https://gcore.jsdelivr.net/npm/onnxruntime-web@${ORT_VERSION}/dist/ort-wasm-simd-threaded.jsep.wasm`,
      `https://cdn.jsdelivr.net/npm/onnxruntime-web@${ORT_VERSION}/dist/ort-wasm-simd-threaded.jsep.wasm`,
      localWasmUrl,
    ];
    wasmBinaryPromise = fetchBinaryWithProgress(urls, {
      cacheKey: localWasmUrl,
      label: '推理引擎',
      minBytes: 1_000_000,
      stallTimeoutMs: 15000,
      onProgress,
    }).catch((err) => {
      wasmBinaryPromise = null;
      throw err;
    });
  }

  try {
    const wasmBuf = await wasmBinaryPromise;
    ort.env.wasm.wasmBinary = wasmBuf;
  } catch {
    // Fall back silently to ort.env.wasm.wasmPaths
  }
}
