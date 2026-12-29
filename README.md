# 哈基米夜间视觉系统 · 在线演示

- **在线地址**：https://hsn-nnnn.github.io/hakimi-nightvision-deploy/
- **哈基米工作台直达**：https://hsn-nnnn.github.io/hakimi-nightvision-deploy/workbench/#detection

## 内容结构

- `/`：哈基米 3D 硬件载体装配、夜间视觉摄像头模组展示、桌面仿真与算法部署页
- `/workbench/`：哈基米工作台（目标检测、照片增强、视频增强、实时取景、文字扫描）
- `/workbench/model/`：4 个离线 ONNX 权重（`B_original_finetuned.onnx`、`C_mixed_finetuned.onnx`、`best_unet.onnx`、`nightvision_live.onnx`）

> 注：本仓库仅用于 GitHub Pages 静态部署，完整源码维护于私密仓库 `hsn-nnnn/hakimi-nightvision-cv`。
