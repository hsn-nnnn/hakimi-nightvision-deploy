import { bindScan } from './scan.js?v=hakimi-6';
import { bindVideo } from './video.js?v=hakimi-5';
import { bindCamera } from './camera.js?v=hakimi-5';

import { bindDetection } from './detection.js?v=hakimi-5';

const panels = ['detection', 'photo', 'video', 'camera', 'scan'];
const stopScan = bindScan();
const stopDetection = bindDetection();
const stopVideoPlayback = bindVideo();
const stopCamera = bindCamera();
let current = 'detection';

function updateMode() {
  const hash = location.hash.slice(1);
  const selected = panels.includes(hash) ? hash : 'detection';
  if (current !== selected) {
    if (current === 'camera') stopCamera();
    if (current === 'video') stopVideoPlayback();
    if (current === 'detection') stopDetection();
    if (current === 'scan') stopScan();
  }
  current = selected;
  document.body.dataset.activeMode = selected;
  document.getElementById('privacy-text').textContent = selected === 'scan' ? '文字扫描需上传图片' : '照片和视频仅在本机处理';
  document.title = '哈基米工作台 · ' + ({detection:'目标检测',photo:'照片增强',video:'视频增强',camera:'实时取景',scan:'文字扫描'})[selected];
  for (const name of panels) {
    document.getElementById(`${name}-mode`).hidden = name !== selected;
    const link = document.querySelector(`[data-mode="${name}"]`);
    if (name === selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

updateMode();
window.addEventListener('hashchange', updateMode);
