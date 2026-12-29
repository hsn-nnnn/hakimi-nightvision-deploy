(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();function Rh(i){const t={parts:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="3" y="6" width="30" height="24" rx="3" fill="#317660"/><path d="M9 12h18M9 18h18M9 24h18" stroke="#9ad4bf" stroke-width="1.2"/><rect x="7" y="10" width="7" height="5" rx="1" fill="#f6c047"/><rect x="17" y="10" width="9" height="5" rx="1" fill="#1e3a5c"/><circle cx="22" cy="22" r="3" fill="#e5e7eb"/></svg>',chassis:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="7" y="11" width="22" height="10" rx="3" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.6"/><rect x="6" y="13" width="24" height="2.4" rx="1" fill="#f6c047"/><path d="M11 21l-2.5 7M15 21l1.5 7M21 21l-1.5 7M25 21l2.5 7" stroke="#1e3a5c" stroke-width="2.2" stroke-linecap="round"/></svg>',controller:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="9" width="28" height="18" rx="2.5" fill="#1d232f"/><rect x="16" y="12" width="11" height="12" rx="1.5" fill="#c8d0dc"/><path d="M7 13v10h3v-7h3v7" fill="none" stroke="#e8be54" stroke-width="1.5"/><path d="M7 10h22M7 26h22" stroke="#e8be54" stroke-width="2" stroke-dasharray="2 2"/></svg>',electronics:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="9" width="28" height="18" rx="2.5" fill="#1d232f"/><rect x="16" y="12" width="11" height="12" rx="1.5" fill="#c8d0dc"/><path d="M7 13v10h3v-7h3v7" fill="none" stroke="#e8be54" stroke-width="1.5"/><path d="M7 10h22M7 26h22" stroke="#e8be54" stroke-width="2" stroke-dasharray="2 2"/></svg>',vision:'<svg viewBox="0 0 36 36" width="28" height="28"><path d="M9 12l3-5 4 4h4l4-4 3 5v13a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3z" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.5"/><rect x="11.5" y="14" width="13" height="8" rx="1.5" fill="#09111e"/><path d="M13.5 18a2 2 0 0 1 2.8 0M19.7 18a2 2 0 0 1 2.8 0" stroke="#fdd062" stroke-width="1.6" stroke-linecap="round"/><circle cx="18" cy="10" r="3.4" fill="#1e3a5c" stroke="#fdd062" stroke-width="1.2"/><circle cx="18" cy="10" r="1.4" fill="#38bdf8"/></svg>',arena:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="8" y="13" width="20" height="10" rx="4" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.5"/><rect x="12" y="12" width="12" height="3" rx="1.5" fill="#f6c047"/><path d="M12 23l-2 6M24 23l2 6M14 13l-1-5 4 3M22 13l1-5-4 3" stroke="#1e3a5c" stroke-width="2.2" stroke-linecap="round"/><circle cx="18" cy="10" r="1.7" fill="#1f9a78"/></svg>',deploy:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="6" width="28" height="24" rx="4" fill="#13203a"/><path d="M9 13V9h4M23 9h4v4M27 23v4h-4M13 27H9v-4" fill="none" stroke="#fdd062" stroke-width="2" stroke-linecap="round"/><rect x="13" y="13" width="10" height="10" rx="2" fill="none" stroke="#6ee7b7" stroke-width="1.8"/><circle cx="18" cy="18" r="2.2" fill="#fdd062"/></svg>'};return t[i]||t.chassis}function wc(i="zh"){const t=i==="zh";return[{id:"camera",qty:"1×",step:4,category:t?"夜间视觉核心":"NIGHT VISION",name:t?"夜间广角视觉摄像头模组（IR 补光）":"Wide-angle night vision camera (IR ring)",matLabel:t?"夜间视觉摄像头":"Night vision cam",desc:t?"安装在哈基米额头正中的光学摄像头模组，内置 4 颗微缩红外补光灯与镀膜广角镜头，采集的暗光图像/视频流直接送入「哈基米工作台」进行低光增强与目标检测。":"Head-mounted optical camera with coated wide-angle lens and 4 IR LEDs feeding the Hakimi Workbench.",specs:[{k:t?"光学镜头":"OPTICS",v:t?"广角多层镀膜镜头":"Multi-coated wide-angle"},{k:t?"辅助照明":"ILLUMINATION",v:t?"4× 红外补光 LED":"4× micro IR LED ring"},{k:t?"推理后端":"PIPELINE",v:t?"U-Net 低光增强 + YOLO 双路检测":"U-Net enhance + Dual YOLO"}]},{id:"chassis",qty:"1×",step:2,category:t?"结构件":"STRUCTURE",name:t?"碳纤/亚克力机身底板 + 铜柱框架":"Chassis deck + M2 brass standoffs",matLabel:t?"机身底板与铜柱":"Chassis & standoffs",desc:t?"轻量化 2 mm 机身主框架与四向髋关节舵机安装槽，预留主控、PCA9685、电池仓及前脸云台孔位。":"Lightweight 2 mm main frame with 4 hip servo slots and mounting holes for electronics and head unit.",specs:[{k:t?"尺寸":"DIMENSIONS",v:"142 × 86 × 2 mm"},{k:t?"材质":"MATERIAL",v:t?"3D 打印 PLA+ / 2mm 亚克力":"3D-printed PLA+ / 2 mm acrylic"},{k:t?"铜柱规格":"STANDOFFS",v:"8× M2 × 18 mm"}]},{id:"servos_hip",qty:"4×",step:2,category:t?"执行器":"ACTUATORS",name:t?"MG90S 金属齿舵机（髋关节 ×4）":"MG90S metal-gear servos (4× hip)",matLabel:t?"4× 髋关节舵机":"4× hip MG90S",desc:t?"负责四条腿前后摆动的高扭矩金属齿舵机，对称安装于底板四角。":"Metal-gear 9g servos driving fore-aft hip swing at all four corners.",specs:[{k:t?"工作电压":"VOLTAGE",v:"4.8 – 6.0 V"},{k:t?"堵转扭矩":"TORQUE",v:"2.2 kg·cm (6V)"},{k:t?"峰值电流":"STALL CURRENT",v:"500 – 700 mA / 个"}]},{id:"legs",qty:"4套",step:2,category:t?"连杆机构":"LINKAGE",name:t?"2-DOF 四足连杆 + 4× 膝舵机 + 防滑脚垫":"4× 2-DOF leg links + knee servos + paws",matLabel:t?"4× 腿部连杆与膝舵机":"4× leg links & knees",desc:t?"2-DOF 平面连杆腿（大腿 42 mm、小腿 46 mm），采用肘式向后构型搭配硅胶脚垫。":"Planar 2-DOF legs (42 mm thigh, 46 mm shin) with silicone paw pads for stable trotting.",specs:[{k:t?"连杆长度":"LINK LENGTHS",v:"L1 = 42 mm · L2 = 46 mm"},{k:t?"最大步幅":"STRIDE",v:"±24 mm"},{k:t?"自由度":"DOF",v:"8-DOF (2 per leg)"}]},{id:"driver",qty:"1×",step:3,category:t?"核心电路":"ELECTRONICS",name:t?"PCA9685 16 路 I2C 舵机驱动板":"PCA9685 16-ch I2C PWM servo driver",matLabel:"PCA9685 驱动板",desc:t?"通过 I2C 输出 8 路独立 50 Hz PWM 信号，并经由 V+ 端子独立给舵机供电。":"Generates 16 channels of 12-bit 50 Hz PWM over I2C with a dedicated 5 V servo power bus.",specs:[{k:t?"I2C 地址":"I2C ADDRESS",v:"0x40 (default)"},{k:t?"舵机供电 (V+)":"SERVO RAIL",v:"5.0 V · up to 5 A"},{k:t?"通道分配":"CHANNELS",v:"CH0–CH7 (FL/FR/RL/RR)"}]},{id:"controller",qty:"1×",step:3,category:t?"无线主控":"WIRELESS MCU",name:t?"ESP32 DevKit V1（Wi-Fi / BLE 控制端）":"ESP32 DevKit V1 (Wi-Fi / BLE)",matLabel:"ESP32-WROOM-32",desc:t?"负责四足运动调度、外设控制以及将摄像头画面/状态无线对接至上位机；所有夜间低光增强与目标检测算法均在「哈基米工作台」浏览器端纯软件运行。":"Handles motion control, peripherals, and wireless streaming; all night vision ONNX inference runs in the browser workbench.",specs:[{k:"MCU",v:"ESP-WROOM-32 (240 MHz Dual-core)"},{k:"WIRELESS",v:"Wi-Fi 802.11 b/g/n + BLE"},{k:"I2C",v:"GPIO22 (SCL) · GPIO21 (SDA)"},{k:t?"视觉算力位置":"CV INFERENCE",v:t?"上位机 / 浏览器 ONNX":"Host / Browser ONNX"}]},{id:"power",qty:"1套",step:3,category:t?"电源管理":"POWER",name:t?"2S 18650 电池组 + 5V 3A 降压 + 开关":"2S 18650 pack + 5V 3A buck + switch",matLabel:t?"电池盒与 5V 降压":"Battery & 5V buck",desc:t?"7.4 V 锂电池经 5V 3A DC-DC 降压稳压后为 8 个舵机、主控与外设提供统一共地电源。":"Two 18650 cells (7.4 V) regulated via a 5 V 3 A buck converter for servos and controller.",specs:[{k:t?"输入":"INPUT",v:"7.4 V (2S 18650)"},{k:t?"输出":"OUTPUT",v:"5.0 V · 3 A"}]},{id:"wires",qty:"1束",step:3,category:t?"线束":"WIRING",name:t?"I2C 共享总线与传感器排线束":"Shared I2C bus & sensor harness",matLabel:t?"总线与信号排线":"Signal harness",desc:t?"OLED 与 PCA9685 并联共用 I2C 总线，传感器与电源独立分色走线。":"Color-coded harness linking the shared I2C bus, sensors, and regulated 5 V rail.",specs:[{k:t?"线规":"GAUGE",v:"26 AWG Dupont + 20 AWG power"}]},{id:"oled",qty:"1×",step:4,category:t?"交互屏幕":"DISPLAY",name:t?"0.96 寸 SSD1306 OLED 表情屏":'0.96" SSD1306 OLED faceplate',matLabel:t?'0.96" OLED 表情屏':'0.96" OLED face',desc:t?"128×64 OLED 屏幕与 PCA9685 共用 I2C 总线，实时显示眨眼、开心、警觉等表情状态。":"128×64 I2C OLED rendering live blinking, happy, alert, and sleep faces.",specs:[{k:t?"分辨率":"RESOLUTION",v:"128 × 64 px"},{k:t?"I2C 地址":"I2C ADDRESS",v:"0x3C"}]},{id:"ultrasonic",qty:"1×",step:4,category:t?"环境测距":"SENSOR",name:t?"HC-SR04 超声波测距模块":"HC-SR04 ultrasonic sensor",matLabel:t?"HC-SR04 超声波":"HC-SR04 nose",desc:t?"与头部视觉摄像头形成互补，在近距避障仿真中提供 2–400 cm 前方距离感知。":"Complements vision with 2–400 cm ultrasonic rangefinding for obstacle avoidance.",specs:[{k:t?"测距范围":"RANGE",v:"2 – 400 cm"}]},{id:"touch",qty:"1×",step:4,category:t?"人机交互":"INTERACTION",name:t?"TTP223 头顶电容触摸模块":"TTP223 capacitive touch pad",matLabel:t?"TTP223 触摸传感器":"TTP223 touch",desc:t?"隐藏于头顶壳体内侧，轻触可触发开心摇尾与互动动作。":"Hidden beneath the head shell to trigger happy interactions.",specs:[{k:t?"信号":"OUTPUT",v:"Active HIGH (3.3 V)"}]},{id:"audio_led",qty:"1组",step:4,category:t?"声光反馈":"FEEDBACK",name:t?"有源蜂鸣器 + 项圈状态 LED":"Active buzzer + collar LED",matLabel:t?"蜂鸣器与项圈 LED":"Buzzer & LED",desc:t?"用于开机提示音、避障警报与状态灯指示。":"Provides startup chimes, obstacle alerts, and visual status.",specs:[{k:t?"蜂鸣器":"BUZZER",v:"5 V / 3.3 V Active"}]}]}const zi=[{id:"parts",num:"01",hash:"#parts"},{id:"chassis",num:"02",hash:"#chassis"},{id:"electronics",num:"03",hash:"#electronics"},{id:"vision",num:"04",hash:"#vision"},{id:"deploy",num:"05",hash:"#deploy"},{id:"arena",num:"06",hash:"#arena"}],Ph=[{id:"detection",hash:"#detection",badgeZh:"默认入口",badgeEn:"Default",titleZh:"目标检测",titleEn:"Object Detection",descZh:"支持照片、视频与摄像头实时检测，内置亮度自动路由与双路融合策略。",descEn:"Photo, video, and live camera detection with adaptive routing and dual-branch fusion."},{id:"photo",hash:"#photo",badgeZh:"离线增强",badgeEn:"Offline",titleZh:"照片增强",titleEn:"Photo Enhance",descZh:"暗光照片一键提亮，支持强度调节、场景模式、局部框选增强与前后对比导出。",descEn:"Low-light enhancement with strength slider, scene modes, region selection, and before/after compare."},{id:"video",hash:"#video",badgeZh:"逐帧处理",badgeEn:"Frame-by-frame",titleZh:"视频增强",titleEn:"Video Enhance",descZh:"逐帧提亮暗光视频，处理完成后支持同步对比播放与保存导出。",descEn:"Frame-by-frame dark video enhancement with synchronized playback comparison and export."},{id:"camera",hash:"#camera",badgeZh:"实时取景",badgeEn:"Live",titleZh:"实时取景",titleEn:"Live Camera",descZh:"实时低光取景增强，支持增强画面拍照与录像保存。",descEn:"Real-time low-light viewfinder enhancement with photo capture and video recording."},{id:"scan",hash:"#scan",badgeZh:"OCR 导出",badgeEn:"OCR",titleZh:"文字扫描",titleEn:"Text Scan",descZh:"支持原图/增强图识别、框选旋转与 TXT / 可编辑 Word 文档导出。",descEn:"Text recognition with optional low-light pre-enhancement, crop/rotate, and TXT/DOCX export."}],Oi=[{file:"B_original_finetuned.onnx",roleZh:"快速目标检测模型（分支 B）",roleEn:"Fast Detector (Branch B)",descZh:"原图微调 YOLO 检测器 · 640×640",descEn:"Original-image fine-tuned YOLO · 640×640"},{file:"C_mixed_finetuned.onnx",roleZh:"融合高精度检测模型（分支 C）",roleEn:"Precision Detector (Branch C)",descZh:"增强混合微调 YOLO 检测器 · 640×640",descEn:"Mixed-enhanced fine-tuned YOLO · 640×640"},{file:"best_unet.onnx",roleZh:"静态低光增强网络",roleEn:"Photo / Detection Enhancer",descZh:"轻量化 U-Net 校正场 · 256×256",descEn:"Lightweight U-Net correction field · 256×256"},{file:"nightvision_live.onnx",roleZh:"实时取景增强网络",roleEn:"Live Stream Enhancer",descZh:"面向视频与摄像头的实时低光增强权重",descEn:"Live enhancement weights for video & camera"}];function ja(i="zh"){const t=i==="zh";return[{id:"parts",num:"01",hash:"#parts",short:t?"零件总览":"Parts",kicker:t?"硬件清单 · 阶段 1 / 6":"HARDWARE · STAGE 1 OF 6",title:t?"全车硬件模块总览":"HARDWARE OVERVIEW",intro:t?"绿色切割垫上平铺展示了哈基米夜间视觉载体的全部 12 个核心模块（含新增的夜间广角视觉摄像头）。悬停列表或点击 3D 标签即可定位查看参数。":"All 12 modules of the Hakimi night vision quadruped laid out on the cutting mat. Hover a row or click any 3D label to inspect specs.",note:t?"提示：无需逐项勾选或准备工具，本页用于快速了解硬件组成；点击右侧「下一步：机身四足」即可预览整机装配动画。":"No checklist required — hover or click any module to inspect specs, then proceed to assembly."},{id:"chassis",num:"02",hash:"#chassis",short:t?"机身四足":"Chassis",kicker:t?"硬件载体 · 阶段 2 / 6":"HARDWARE · STAGE 2 OF 6",title:t?"四足载体结构与舵机":"QUADRUPED CHASSIS & LEGS",intro:t?"以轻量化 8 自由度四足机器人「哈基米」作为夜间视觉算法的物理载体。悬停下方模块可在 3D 视图中定位，点击查看核心参数。":'An 8-DOF quadruped robot ("Hakimi") serves as the mobile carrier for our night vision pipeline. Hover or click a module to inspect.',need:["chassis","servos_hip","legs"],highlights:t?["每条腿由 42 mm 大腿 + 46 mm 小腿构成 2-DOF 平面逆运动学机构。","四足均采用肘式向后弯曲结构，站立与小跑时重心更稳定。","右上角可点击播放按钮预览整机机械装配动画，或开启爆炸视图。"]:["Each leg uses a 42 mm thigh and 46 mm shin 2-DOF planar IK linkage.","Backward-bent knee geometry keeps the center of mass stable during trotting.","Use Play or Exploded view on the toolbar to inspect the mechanical assembly."]},{id:"electronics",num:"03",hash:"#electronics",short:t?"电控供电":"Electronics",kicker:t?"硬件载体 · 阶段 3 / 6":"HARDWARE · STAGE 3 OF 6",title:t?"ESP32 无线主控、驱动与供电":"ESP32, DRIVER & POWER",intro:t?"统一采用 ESP32-WROOM-32 作为载具无线主控（负责舵机步态、传感器与 Wi-Fi 通信）；低光增强与目标检测等 CV 算法全部由上位机/浏览器端 ONNX 纯软件推理。":"Uses ESP32-WROOM-32 as the wireless motion/IO controller; all low-light enhancement and object detection run purely in software via ONNX in the browser.",need:["driver","controller","power","wires"],pins:[{id:"wire_i2c_driver",label:t?"PCA9685 舵机驱动 (SCL / SDA)":"PCA9685 I2C (SCL / SDA)",pin:"IO22 / IO21"},{id:"wire_i2c_oled",label:t?'0.96" OLED 表情屏 (共享 I2C)':'0.96" OLED (Shared I2C)',pin:"IO22 / IO21"},{id:"wire_us",label:t?"HC-SR04 超声波 (Trig / Echo)":"HC-SR04 (Trig / Echo)",pin:"IO18 / IO19"},{id:"wire_touch",label:t?"TTP223 头顶触摸":"TTP223 Head Touch",pin:"IO4"},{id:"wire_buzzer",label:t?"有源蜂鸣器":"Active Buzzer",pin:"IO25"},{id:"wire_led",label:t?"项圈状态 LED":"Collar LED",pin:"IO2"},{id:"wire_power",label:t?"5V 3A 降压供电":"5V 3A Buck Rail",pin:"5V / GND"}],note:t?"悬停上方任意总线行，左侧 3D 模型会单独高亮对应线束。本项目为纯软件视觉课程设计，ESP32 仅作载具控制架构展示。":"Hover any row above to spotlight its wire bundle in 3D. This is a software-focused CV project; ESP32 represents the carrier control layer."},{id:"vision",num:"04",hash:"#vision",short:t?"头部视觉":"Vision",kicker:t?"感知系统 · 阶段 4 / 6":"PERCEPTION · STAGE 4 OF 6",title:t?"夜间视觉摄像头与头部感知":"NIGHT VISION CAMERA & HEAD",intro:t?"在哈基米额头正中新增广角夜间视觉摄像头模组（含 4 颗微缩红外补光灯），配合 OLED 表情屏与超声波测距构成完整的多模态头部感知单元。":"A wide-angle night vision camera with 4 micro IR LEDs sits atop the head alongside the OLED faceplate and ultrasonic nose sensor.",need:["camera","oled","ultrasonic","touch","audio_led"],highlights:t?["摄像头捕获暗光照片、视频流或实时画面，统一送入「哈基米工作台」离线推理。","点击右上角眼睛图标可开启外壳 X-Ray 透视，点击锥体图标可开关视觉视野视锥。","超声波负责近距避障测距，视觉模组负责暗光增强与目标检测。"]:["The camera captures low-light photos, videos, and live feeds for the Hakimi Workbench.","Toggle X-Ray or camera FOV cone in the top-right toolbar to inspect sightlines.","Ultrasonic handles close-range avoidance while the camera runs night vision & detection."]},{id:"deploy",num:"05",hash:"#deploy",short:t?"算法部署":"Deploy",kicker:t?"视觉算法 · 阶段 5 / 6":"DEPLOYMENT · STAGE 5 OF 6",title:t?"部署夜间视觉算法到哈基米":"DEPLOY NIGHT VISION MODELS",intro:t?"将 4 个本地 ONNX 模型（低光增强 + 夜间目标检测）部署到哈基米视觉大脑。校验就绪后，即可前往下一步「3D 仿真」实测夜间视野，或直接进入「哈基米工作台」。":"Verify and mount the 4 local ONNX models (low-light enhancement + night object detection) onto Hakimi, then test them in Stage 6 (3D Arena) or open the Hakimi Workbench."},{id:"arena",num:"06",hash:"#arena",short:t?"3D 仿真":"3D Arena",kicker:t?"夜间仿真 · 阶段 6 / 6":"NIGHT SIM · STAGE 6 OF 6",title:t?"夜间桌面仿真与第一视角检测":"NIGHT ARENA & FPV DETECTION",intro:t?"模拟哈基米在暗光桌面漫游：开启头灯照亮前方目标，右下角实时输出狗头第一视角（FPV）画面，可直接调用已部署的本地 ONNX 夜间目标检测与低光增强算法。":"Explore a dark desk with the head lamp on, watch Hakimi’s live FPV camera, and run the deployed local ONNX night object detection & enhancement directly on the feed."}]}const xo=[{id:"measure",labelZh:"超声波测距",labelEn:"Measure distance",type:"start",x:40,y:78,descZh:"向 HC-SR04 Trig 发送 10 µs 脉冲并计算前方障碍物距离 d (cm)。",descEn:"Send a 10 µs pulse to HC-SR04 Trig and compute front distance d (cm).",lines:"lines 12–15",code:`float d = HCSR04_ReadCm();
if (d < 2.0f) d = 200.0f; // timeout`},{id:"way_clear",labelZh:"前方畅通?",labelEn:"Way clear?",type:"decision",x:175,y:78,descZh:"判断前方距离是否大于安全阈值 24 cm，且未处于卡死状态。",descEn:"Clear means no obstacle closer than 24 cm (STOP_CM) and not stuck.",lines:"lines 16–20",code:`if (d >= STOP_CM && !stuck) {
  LED_Off();
  Gait_TrotStep(70);
}`},{id:"drive_on",labelZh:"对角小跑前进",labelEn:"Trot forward",type:"action",x:175,y:16,descZh:"保持笑脸表情，以对角步态 (FL+RR / FR+RL) 向前小跑并循环测距。",descEn:"Keep happy OLED face and trot forward using diagonal leg pairs.",lines:"lines 17–19",code:`OLED_ShowFace(FACE_HAPPY);
Gait_TrotStep(speedPct);`},{id:"stop_beep",labelZh:"急停·亮灯·嘀",labelEn:"Stop · LED · Beep",type:"action",x:310,y:78,descZh:"检测到近距障碍物，立即停止步态，点亮项圈红灯，切换惊讶表情并鸣笛。",descEn:"Obstacle detected: halt trot, turn on collar LED, show alert eyes, and beep.",lines:"lines 22–25",code:`Gait_Stop();
LED_On();
OLED_ShowFace(FACE_ALERT);
Buzzer_Beep(120);`},{id:"stuck_check",labelZh:"卡住了?",labelEn:"Stuck?",type:"decision",x:440,y:78,descZh:"若连续 45 帧距离无变化，判定机械狗顶在障碍物上，先倒退脱困。",descEn:"If distance stops changing for 45 frames, back off before scanning.",lines:"lines 27–30",code:`if (stuckFrames >= 45) {
  Gait_BackOff(650);
}`},{id:"back_off",labelZh:"后退脱困",labelEn:"Back off",type:"action",x:440,y:146,descZh:"倒退一小段距离，为狗头左右扫视留出安全空间。",descEn:"Trot backward briefly to create clearance for scanning.",lines:"lines 28–29",code:"Gait_TrotBack(650);"},{id:"look_around",labelZh:"右看再左看",labelEn:"Look right, left",type:"action",x:575,y:78,descZh:"转动头部/上身分别向右侧 (-45°) 和左侧 (+45°) 扫描空旷距离。",descEn:"Sweep head yaw -45° right then +45° left to measure side clearance.",lines:"lines 32–36",code:`float rightCm = Scan_Angle(-45);
float leftCm  = Scan_Angle(+45);`},{id:"room_to_turn",labelZh:"够宽转向?",labelEn:"Room to turn?",type:"decision",x:710,y:78,descZh:"左右两侧至少有一侧大于 22 cm 才适合原地转向，否则先继续倒车。",descEn:"Needs at least 22 cm on either side; otherwise back up again.",lines:"lines 38–41",code:`if (fmax(leftCm, rightCm) < 22.0f) {
  Gait_TrotBack(500);
}`},{id:"back_again",labelZh:"再后退扫视",labelEn:"Back up again",type:"action",x:710,y:146,descZh:"两侧空间均不足 22 cm，倒退后重新扫描。",descEn:"Both sides too tight; back up and re-scan.",lines:"lines 39–40",code:"Gait_TrotBack(500);"},{id:"pick_clear_side",labelZh:"转向更宽侧",labelEn:"Turn clearer side",type:"action",x:845,y:78,descZh:"比较 leftCm 与 rightCm，朝空间更大的一侧原地差速转向后恢复巡航。",descEn:"Compare leftCm vs rightCm and pivot toward the wider opening.",lines:"lines 42–46",code:`int dir = (leftCm >= rightCm) ? +1 : -1;
Gait_Turn(dir, 650);`}],Rn=4.2,xs=4.6,as=1.2,Ho=Rn+xs-.15,We=6.2;function Lh(i,t,e=-1,n=Rn,s=xs){let o=i,r=t,a=Math.hypot(o,r);if(a<1e-5)o=-as,r=0,a=as;else if(a<as){const u=as/a;o*=u,r*=u,a=as}else if(a>Ho){const u=Ho/a;o*=u,r*=u,a=Ho}const l=Math.max(-1,Math.min(1,(a*a-n*n-s*s)/(2*n*s))),c=e*Math.acos(l),h=Math.atan2(-r,-o),d=Math.atan2(s*Math.sin(c),n+s*Math.cos(c));return{hipRad:h-d,kneeRad:c}}const Ja=["fl","fr","rl","rr"],Is={fl:{y:-We,z:.4},fr:{y:-We,z:.4},rl:{y:-We,z:-.4},rr:{y:-We,z:-.4}};function Qa(i,t,e){return i+(t-i)*e}function Dh({action:i="stand",time:t=0,moveThrottle:e=0,moveTurn:n=0,speedPct:s=70,pitchDeg:o=0,headYawDeg:r=0}={}){const a=.45+s/100*1.15,l={fl:{...Is.fl},fr:{...Is.fr},rl:{...Is.rl},rr:{...Is.rr}};let c=We;const h=o*Math.PI/180;let d=h,f=0,u=0,g=0,_=Math.sin(t*4.5)*.25,m=0,p=r*Math.PI/180,w="STAND";if((Math.abs(e)>.05||Math.abs(n)>.05)&&i!=="sleep"){w=Math.abs(n)>Math.abs(e)?"TURN":"TROT";const A=t*8.5*a,I=2*e,E=1.6*n,S=1.65,P={fl:0,rr:0,fr:Math.PI,rl:Math.PI};for(const O of Ja){const k=I+(O==="fl"||O==="rl"?E:-E),j=Math.max(-2.4,Math.min(2.4,k)),V=A+P[O],st=Math.sin(V),Y=Math.max(0,Math.cos(V));l[O].z+=st*j,l[O].y+=Y*S}c=We+Math.sin(A*2)*.22,f=Math.sin(A)*.045,_=Math.sin(t*12)*.55,g=Math.sin(A*2)*.1}else if(i==="sit")w="SIT",l.fl={y:-6.4,z:.7},l.fr={y:-6.4,z:.7},l.rl={y:-3.9,z:.8},l.rr={y:-3.9,z:.8},c=5.45,d-=.24,m=.16,_=Math.sin(t*6)*.45;else if(i==="wave")w="WAVE",l.fl={y:-6.2,z:.4},l.rl={y:-4.1,z:.7},l.rr={y:-4.1,z:.7},l.fr={y:-2.2+Math.sin(t*8.5)*.75,z:4.3},c=5.5,d-=.2,f=-.06,m=.14,g=Math.sin(t*8.5)*.16,_=Math.sin(t*9)*.65;else if(i==="mambo"){w="MAMBO";const A=t*9,I=Math.abs(Math.sin(A)),E=Math.sin(A*.5);l.fl={y:-We+Math.max(0,Math.sin(A))*1.2,z:.65*Math.cos(A)},l.fr={y:-We+Math.max(0,-Math.sin(A))*1.2,z:-.65*Math.cos(A)},l.rl={y:-We+Math.max(0,-Math.sin(A))*.95,z:-.4},l.rr={y:-We+Math.max(0,Math.sin(A))*.95,z:-.4},c=We-.35+I*.7,f=E*.12,d+=Math.sin(A)*.08,u=E*.12,g=Math.sin(A*2)*.28,_=Math.sin(A*1.5)*.85}else i==="stretch"?(w="STRETCH",l.fl={y:-3.2,z:2.9},l.fr={y:-3.2,z:2.9},l.rl={y:-6.5,z:-1.1},l.rr={y:-6.5,z:-1.1},c=5.1,d+=.26,m=-.18,_=Math.sin(t*3.5)*.35):i==="sleep"?(w="SLEEP",l.fl={y:-2.9,z:1.4},l.fr={y:-2.9,z:1.4},l.rl={y:-2.9,z:-.9},l.rr={y:-2.9,z:-.9},c=2.95+Math.sin(t*1.8)*.06,m=-.12,_=Math.sin(t*1.2)*.08):(c=We+Math.sin(t*2.2)*.12,g=Math.sin(t*1.7)*.05);const y=-.15,D={fl:4.8,fr:4.8,rl:-4.8,rr:-4.8},R={};for(const A of Ja){let I=l[A].y,E=l[A].z;if(Math.abs(h)>1e-4){const S=D[A],P=y+I,O=S+E,B=Math.cos(h),k=Math.sin(h),j=y*B-S*k,V=y*k+S*B,st=P-j,Y=O-V;I=st*B+Y*k,E=-st*k+Y*B}R[A]=Lh(I,E,-1)}return{joints:R,targets:l,bodyY:c,bodyPitch:d,bodyRoll:f,bodyYaw:u,earWiggle:g,tailWag:_,headPitch:m,headYaw:p,gaitLabel:w}}class Ih{constructor(){this.reset()}reset(){this.state="MEASURE",this.timer=0,this.activeNode="measure",this.scanRightCm=120,this.scanLeftCm=120,this.turnDir=1,this.justTurned=!1,this.lastDist=100,this.stuckFrames=0,this.headYawDeg=0,this.action="stand",this.throttle=0,this.turn=0,this.ledAlert=!1,this.beep=!1,this.mood="happy",this.statusText="Measuring distance"}step(t,{frontDistCm:e,leftDistCm:n,rightDistCm:s}){this.timer+=t,this.beep=!1;const o=24,r=22;switch(this.state){case"MEASURE":{this.headYawDeg=0,this.activeNode="way_clear",e>=o&&this.stuckFrames<45?(this.state="TROT_ON",this.timer=0,this.throttle=.9,this.turn=0,this.justTurned=!1,this.ledAlert=!1,this.mood="happy",this.activeNode="drive_on",this.statusText=`Path clear (${e.toFixed(1)} cm) · Trotting`):(this.state="ALERT_STOP",this.timer=0,this.throttle=0,this.turn=0,this.ledAlert=!0,this.beep=!0,this.mood="alert",this.activeNode="stop_beep",this.statusText=`Obstacle at ${e.toFixed(1)} cm · Stop & alert`);break}case"TROT_ON":{this.headYawDeg=0,this.throttle=.9,this.turn=0,this.action="stand",this.activeNode="drive_on",this.mood="happy",Math.abs(e-this.lastDist)<.04?this.stuckFrames++:this.stuckFrames=0,this.lastDist=e,(e<o||this.stuckFrames>=45)&&(this.state="ALERT_STOP",this.timer=0,this.throttle=0,this.ledAlert=!0,this.beep=!0,this.mood="alert",this.activeNode="stop_beep",this.statusText=this.stuckFrames>=45?"Stuck detected · Backing off":`Obstacle at ${e.toFixed(1)} cm`);break}case"ALERT_STOP":{this.throttle=0,this.turn=0,this.activeNode=this.timer<.25?"stop_beep":"stuck_check",this.timer>=.45&&(this.stuckFrames>=45?(this.state="BACK_OFF",this.timer=0,this.stuckFrames=0,this.activeNode="back_off"):(this.state="LOOK_RIGHT",this.timer=0,this.activeNode="look_around"));break}case"BACK_OFF":{this.throttle=-.75,this.turn=0,this.headYawDeg=0,this.activeNode="back_off",this.statusText="Backing up safely",this.timer>=.65&&(this.throttle=0,this.state="LOOK_RIGHT",this.timer=0);break}case"LOOK_RIGHT":{this.throttle=0,this.headYawDeg=Qa(0,-45,Math.min(1,this.timer/.35)),this.activeNode="look_around",this.statusText="Scanning right side...",this.timer>=.45&&(this.scanRightCm=s,this.state="LOOK_LEFT",this.timer=0);break}case"LOOK_LEFT":{this.throttle=0,this.headYawDeg=Qa(-45,45,Math.min(1,this.timer/.45)),this.activeNode="look_around",this.statusText="Scanning left side...",this.timer>=.55&&(this.scanLeftCm=n,this.headYawDeg=0,this.state="DECIDE_TURN",this.timer=0,this.activeNode="room_to_turn");break}case"DECIDE_TURN":{this.activeNode="room_to_turn",Math.max(this.scanLeftCm,this.scanRightCm)<r?(this.state="BACK_OFF",this.timer=0,this.activeNode="back_again",this.statusText="Too tight · Backing up"):(this.justTurned?this.activeNode="same_way":(this.turnDir=this.scanLeftCm>=this.scanRightCm?1:-1,this.activeNode="pick_clear_side"),this.justTurned=!0,this.state="TURN",this.timer=0,this.statusText=`Left ${this.scanLeftCm.toFixed(0)} cm · Right ${this.scanRightCm.toFixed(0)} cm`);break}case"TURN":{this.throttle=0,this.turn=this.turnDir*.9,this.activeNode="do_turn",this.ledAlert=!1,this.mood="happy",this.timer>=.65&&(this.turn=0,this.state="MEASURE",this.timer=0);break}}return{action:this.action,throttle:this.throttle,turn:this.turn,headYawDeg:this.headYawDeg,ledAlert:this.ledAlert,beep:this.beep,mood:this.mood,activeNode:this.activeNode,statusText:this.statusText,scanLeftCm:this.scanLeftCm,scanRightCm:this.scanRightCm}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ea="170",Hi={ROTATE:0,DOLLY:1,PAN:2},Fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nh=0,tl=1,Uh=2,Tc=1,Ac=2,An=3,Zn=0,Be=1,an=2,qn=0,Gi=1,el=2,nl=3,il=4,Oh=5,li=100,Fh=101,Bh=102,kh=103,zh=104,Hh=200,Gh=201,Vh=202,Wh=203,Ar=204,Cr=205,Xh=206,$h=207,Yh=208,qh=209,Zh=210,Kh=211,jh=212,Jh=213,Qh=214,Rr=0,Pr=1,Lr=2,$i=3,Dr=4,Ir=5,Nr=6,Ur=7,Cc=0,td=1,ed=2,Dn=0,nd=1,id=2,sd=3,Rc=4,od=5,rd=6,ad=7,Pc=300,Yi=301,qi=302,Or=303,Fr=304,Po=306,Br=1e3,hi=1001,kr=1002,dn=1003,ld=1004,Ns=1005,mn=1006,Go=1007,di=1008,Nn=1009,Lc=1010,Dc=1011,bs=1012,wa=1013,fi=1014,Pn=1015,As=1016,Ta=1017,Aa=1018,Zi=1020,Ic=35902,Nc=1021,Uc=1022,hn=1023,Oc=1024,Fc=1025,Vi=1026,Ki=1027,Bc=1028,Ca=1029,kc=1030,Ra=1031,Pa=1033,ho=33776,uo=33777,fo=33778,po=33779,zr=35840,Hr=35841,Gr=35842,Vr=35843,Wr=36196,Xr=37492,$r=37496,Yr=37808,qr=37809,Zr=37810,Kr=37811,jr=37812,Jr=37813,Qr=37814,ta=37815,ea=37816,na=37817,ia=37818,sa=37819,oa=37820,ra=37821,mo=36492,aa=36494,la=36495,zc=36283,ca=36284,ha=36285,da=36286,cd=3200,hd=3201,Hc=0,dd=1,Yn="",Re="srgb",Qi="srgb-linear",Lo="linear",le="srgb",_i=7680,sl=519,ud=512,fd=513,pd=514,Gc=515,md=516,gd=517,vd=518,_d=519,ol=35044,rl="300 es",Ln=2e3,yo=2001;class gi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],go=Math.PI/180,Mo=180/Math.PI;function ts(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function xd(i,t){return(i%t+t)%t}function Vo(i,t,e){return(1-e)*i+e*t}function ls(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const yd={DEG2RAD:go};class tt{constructor(t=0,e=0){tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,s,o,r,a,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c)}set(t,e,n,s,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],_=s[0],m=s[3],p=s[6],w=s[1],x=s[4],y=s[7],D=s[2],R=s[5],A=s[8];return o[0]=r*_+a*w+l*D,o[3]=r*m+a*x+l*R,o[6]=r*p+a*y+l*A,o[1]=c*_+h*w+d*D,o[4]=c*m+h*x+d*R,o[7]=c*p+h*y+d*A,o[2]=f*_+u*w+g*D,o[5]=f*m+u*x+g*R,o[8]=f*p+u*y+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*r-a*c,f=a*l-h*o,u=c*o-r*l,g=e*d+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*r)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*o-a*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wo.makeScale(t,e)),this}rotate(t){return this.premultiply(Wo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Wo=new jt;function Vc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function So(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Md(){const i=So("canvas");return i.style.display="block",i}const al={};function vs(i){i in al||(al[i]=!0,console.warn(i))}function Sd(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function bd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ed(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ne={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(i.r=In(i.r),i.g=In(i.g),i.b=In(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yn?Lo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function In(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const ll=[.64,.33,.3,.6,.15,.06],cl=[.2126,.7152,.0722],hl=[.3127,.329],dl=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ul=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[Qi]:{primaries:ll,whitePoint:hl,transfer:Lo,toXYZ:dl,fromXYZ:ul,luminanceCoefficients:cl,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:ll,whitePoint:hl,transfer:le,toXYZ:dl,fromXYZ:ul,luminanceCoefficients:cl,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}});let xi;class wd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xi===void 0&&(xi=So("canvas")),xi.width=t.width,xi.height=t.height;const n=xi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=xi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=So("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=In(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(In(e[n]/255)*255):e[n]=In(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Td=0;class Wc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=ts(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Xo(s[r].image)):o.push(Xo(s[r]))}else o=Xo(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ad=0;class ke extends gi{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=hi,s=hi,o=mn,r=di,a=hn,l=Nn,c=ke.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=ts(),this.name="",this.source=new Wc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Br:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case kr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Br:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case kr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Pc;ke.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,s=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,y=(u+1)/2,D=(p+1)/2,R=(h+f)/4,A=(d+_)/4,I=(g+m)/4;return x>y&&x>D?x<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(x),s=R/n,o=A/n):y>D?y<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),n=R/s,o=I/s):D<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(D),n=A/o,s=I/o),this.set(n,s,o,e),this}let w=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-_)/w,this.z=(f-h)/w,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cd extends gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Wc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kn extends Cd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Xc extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rd extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const f=o[r+0],u=o[r+1],g=o[r+2],_=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==f||c!==u||h!==g){let m=1-a;const p=l*f+c*u+h*g+d*_,w=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const D=Math.sqrt(x),R=Math.atan2(D,p*w);m=Math.sin(m*R)/D,a=Math.sin(a*R)/D}const y=a*w;if(l=l*m+f*y,c=c*m+u*y,h=h*m+g*y,d=d*m+_*y,m===1-a){const D=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=D,c*=D,h*=D,d*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=o[r],f=o[r+1],u=o[r+2],g=o[r+3];return t[e]=a*g+h*d+l*u-c*f,t[e+1]=l*g+h*f+c*d-a*u,t[e+2]=c*g+h*u+a*f-l*d,t[e+3]=h*g-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(o/2),f=l(n/2),u=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(o-c)*u,this._z=(r-s)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(o+c)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(o-c)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(r-s)/u,this._x=(o+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-s*a,this._w=r*h-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const u=1-e;return this._w=u*r+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=r*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*n),h=2*(a*e-o*s),d=2*(o*n-r*e);return this.x=e+l*c+r*d-a*h,this.y=n+l*h+a*c-o*d,this.z=s+l*d+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $o.copy(this).projectOnVector(t),this.sub($o)}reflect(t){return this.sub($o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $o=new C,fl=new jn;class Un{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,sn):sn.fromBufferAttribute(o,r),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Us.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Us.copy(n.boundingBox)),Us.applyMatrix4(t.matrixWorld),this.union(Us)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cs),Os.subVectors(this.max,cs),yi.subVectors(t.a,cs),Mi.subVectors(t.b,cs),Si.subVectors(t.c,cs),Bn.subVectors(Mi,yi),kn.subVectors(Si,Mi),ti.subVectors(yi,Si);let e=[0,-Bn.z,Bn.y,0,-kn.z,kn.y,0,-ti.z,ti.y,Bn.z,0,-Bn.x,kn.z,0,-kn.x,ti.z,0,-ti.x,-Bn.y,Bn.x,0,-kn.y,kn.x,0,-ti.y,ti.x,0];return!Yo(e,yi,Mi,Si,Os)||(e=[1,0,0,0,1,0,0,0,1],!Yo(e,yi,Mi,Si,Os))?!1:(Fs.crossVectors(Bn,kn),e=[Fs.x,Fs.y,Fs.z],Yo(e,yi,Mi,Si,Os))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mn=[new C,new C,new C,new C,new C,new C,new C,new C],sn=new C,Us=new Un,yi=new C,Mi=new C,Si=new C,Bn=new C,kn=new C,ti=new C,cs=new C,Os=new C,Fs=new C,ei=new C;function Yo(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){ei.fromArray(i,o);const a=s.x*Math.abs(ei.x)+s.y*Math.abs(ei.y)+s.z*Math.abs(ei.z),l=t.dot(ei),c=e.dot(ei),h=n.dot(ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Pd=new Un,hs=new C,qo=new C;class Do{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Pd.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hs.subVectors(t,this.center);const e=hs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hs.copy(t.center).add(qo)),this.expandByPoint(hs.copy(t.center).sub(qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new C,Zo=new C,Bs=new C,zn=new C,Ko=new C,ks=new C,jo=new C;class Io{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zo.copy(t).add(e).multiplyScalar(.5),Bs.copy(e).sub(t).normalize(),zn.copy(this.origin).sub(Zo);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Bs),a=zn.dot(this.direction),l=-zn.dot(Bs),c=zn.lengthSq(),h=Math.abs(1-r*r);let d,f,u,g;if(h>0)if(d=r*l-a,f=r*a-l,g=o*h,d>=0)if(f>=-g)if(f<=g){const _=1/h;d*=_,f*=_,u=d*(d+r*f+2*a)+f*(r*d+f+2*l)+c}else f=o,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*l)+c;else f=-o,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-r*o+a)),f=d>0?-o:Math.min(Math.max(-o,-l),o),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-o,-l),o),u=f*(f+2*l)+c):(d=Math.max(0,-(r*o+a)),f=d>0?o:Math.min(Math.max(-o,-l),o),u=-d*d+f*(f+2*l)+c);else f=r>0?-o:o,d=Math.max(0,-(r*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Zo).addScaledVector(Bs,f),u}intersectSphere(t,e){Sn.subVectors(t.center,this.origin);const n=Sn.dot(this.direction),s=Sn.dot(Sn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(o=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,n,s,o){Ko.subVectors(e,t),ks.subVectors(n,t),jo.crossVectors(Ko,ks);let r=this.direction.dot(jo),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;zn.subVectors(this.origin,t);const l=a*this.direction.dot(ks.crossVectors(zn,ks));if(l<0)return null;const c=a*this.direction.dot(Ko.cross(zn));if(c<0||l+c>r)return null;const h=-a*zn.dot(jo);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,s,o,r,a,l,c,h,d,f,u,g,_,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c,h,d,f,u,g,_,m)}set(t,e,n,s,o,r,a,l,c,h,d,f,u,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/bi.setFromMatrixColumn(t,0).length(),o=1/bi.setFromMatrixColumn(t,1).length(),r=1/bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const f=r*h,u=r*d,g=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+u*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*h,u=l*d,g=c*h,_=c*d;e[0]=f+_*a,e[4]=g*a-u,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=u*a-g,e[6]=_+f*a,e[10]=r*l}else if(t.order==="ZXY"){const f=l*h,u=l*d,g=c*h,_=c*d;e[0]=f-_*a,e[4]=-r*d,e[8]=g+u*a,e[1]=u+g*a,e[5]=r*h,e[9]=_-f*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const f=r*h,u=r*d,g=a*h,_=a*d;e[0]=l*h,e[4]=g*c-u,e[8]=f*c+_,e[1]=l*d,e[5]=_*c+f,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,u=r*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*d,e[8]=g*d+u,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+g,e[10]=f-_*d}else if(t.order==="XZY"){const f=r*l,u=r*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+_,e[5]=r*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ld,t,Dd)}lookAt(t,e,n){const s=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),Hn.crossVectors(n,$e),Hn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),Hn.crossVectors(n,$e)),Hn.normalize(),zs.crossVectors($e,Hn),s[0]=Hn.x,s[4]=zs.x,s[8]=$e.x,s[1]=Hn.y,s[5]=zs.y,s[9]=$e.y,s[2]=Hn.z,s[6]=zs.z,s[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],_=n[6],m=n[10],p=n[14],w=n[3],x=n[7],y=n[11],D=n[15],R=s[0],A=s[4],I=s[8],E=s[12],S=s[1],P=s[5],O=s[9],B=s[13],k=s[2],j=s[6],V=s[10],st=s[14],Y=s[3],pt=s[7],_t=s[11],St=s[15];return o[0]=r*R+a*S+l*k+c*Y,o[4]=r*A+a*P+l*j+c*pt,o[8]=r*I+a*O+l*V+c*_t,o[12]=r*E+a*B+l*st+c*St,o[1]=h*R+d*S+f*k+u*Y,o[5]=h*A+d*P+f*j+u*pt,o[9]=h*I+d*O+f*V+u*_t,o[13]=h*E+d*B+f*st+u*St,o[2]=g*R+_*S+m*k+p*Y,o[6]=g*A+_*P+m*j+p*pt,o[10]=g*I+_*O+m*V+p*_t,o[14]=g*E+_*B+m*st+p*St,o[3]=w*R+x*S+y*k+D*Y,o[7]=w*A+x*P+y*j+D*pt,o[11]=w*I+x*O+y*V+D*_t,o[15]=w*E+x*B+y*st+D*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+o*l*d-s*c*d-o*a*f+n*c*f+s*a*u-n*l*u)+_*(+e*l*u-e*c*f+o*r*f-s*r*u+s*c*h-o*l*h)+m*(+e*c*d-e*a*u-o*r*d+n*r*u+o*a*h-n*c*h)+p*(-s*a*h-e*l*d+e*a*f+s*r*d-n*r*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],_=t[13],m=t[14],p=t[15],w=d*m*c-_*f*c+_*l*u-a*m*u-d*l*p+a*f*p,x=g*f*c-h*m*c-g*l*u+r*m*u+h*l*p-r*f*p,y=h*_*c-g*d*c+g*a*u-r*_*u-h*a*p+r*d*p,D=g*d*l-h*_*l-g*a*f+r*_*f+h*a*m-r*d*m,R=e*w+n*x+s*y+o*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/R;return t[0]=w*A,t[1]=(_*f*o-d*m*o-_*s*u+n*m*u+d*s*p-n*f*p)*A,t[2]=(a*m*o-_*l*o+_*s*c-n*m*c-a*s*p+n*l*p)*A,t[3]=(d*l*o-a*f*o-d*s*c+n*f*c+a*s*u-n*l*u)*A,t[4]=x*A,t[5]=(h*m*o-g*f*o+g*s*u-e*m*u-h*s*p+e*f*p)*A,t[6]=(g*l*o-r*m*o-g*s*c+e*m*c+r*s*p-e*l*p)*A,t[7]=(r*f*o-h*l*o+h*s*c-e*f*c-r*s*u+e*l*u)*A,t[8]=y*A,t[9]=(g*d*o-h*_*o-g*n*u+e*_*u+h*n*p-e*d*p)*A,t[10]=(r*_*o-g*a*o+g*n*c-e*_*c-r*n*p+e*a*p)*A,t[11]=(h*a*o-r*d*o-h*n*c+e*d*c+r*n*u-e*a*u)*A,t[12]=D*A,t[13]=(h*_*s-g*d*s+g*n*f-e*_*f-h*n*m+e*d*m)*A,t[14]=(g*a*s-r*_*s-g*n*l+e*_*l+r*n*m-e*a*m)*A,t[15]=(r*d*s-h*a*s+h*n*l-e*d*l-r*n*f+e*a*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,d=a+a,f=o*c,u=o*h,g=o*d,_=r*h,m=r*d,p=a*d,w=l*c,x=l*h,y=l*d,D=n.x,R=n.y,A=n.z;return s[0]=(1-(_+p))*D,s[1]=(u+y)*D,s[2]=(g-x)*D,s[3]=0,s[4]=(u-y)*R,s[5]=(1-(f+p))*R,s[6]=(m+w)*R,s[7]=0,s[8]=(g+x)*A,s[9]=(m-w)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=bi.set(s[0],s[1],s[2]).length();const r=bi.set(s[4],s[5],s[6]).length(),a=bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],on.copy(this);const c=1/o,h=1/r,d=1/a;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=d,on.elements[9]*=d,on.elements[10]*=d,e.setFromRotationMatrix(on),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Ln){const l=this.elements,c=2*o/(e-t),h=2*o/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let u,g;if(a===Ln)u=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===yo)u=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Ln){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(r-o),f=(e+t)*c,u=(n+s)*h;let g,_;if(a===Ln)g=(r+o)*d,_=-2*d;else if(a===yo)g=o*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const bi=new C,on=new fe,Ld=new C(0,0,0),Dd=new C(1,1,1),Hn=new C,zs=new C,$e=new C,pl=new fe,ml=new jn;class vn{constructor(t=0,e=0,n=0,s=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-be(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-be(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ml.setFromEuler(this),this.setFromQuaternion(ml,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class La{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Id=0;const gl=new C,Ei=new jn,bn=new fe,Hs=new C,ds=new C,Nd=new C,Ud=new jn,vl=new C(1,0,0),_l=new C(0,1,0),xl=new C(0,0,1),yl={type:"added"},Od={type:"removed"},wi={type:"childadded",child:null},Jo={type:"childremoved",child:null};class ye extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new C,e=new vn,n=new jn,s=new C(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new jt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new La,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(vl,t)}rotateY(t){return this.rotateOnAxis(_l,t)}rotateZ(t){return this.rotateOnAxis(xl,t)}translateOnAxis(t,e){return gl.copy(t).applyQuaternion(this.quaternion),this.position.add(gl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vl,t)}translateY(t){return this.translateOnAxis(_l,t)}translateZ(t){return this.translateOnAxis(xl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hs.copy(t):Hs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(ds,Hs,this.up):bn.lookAt(Hs,ds,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(bn),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yl),wi.child=t,this.dispatchEvent(wi),wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Od),Jo.child=t,this.dispatchEvent(Jo),Jo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yl),wi.child=t,this.dispatchEvent(wi),wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,Ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),f=r(t.skeletons),u=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ye.DEFAULT_UP=new C(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new C,En=new C,Qo=new C,wn=new C,Ti=new C,Ai=new C,Ml=new C,tr=new C,er=new C,nr=new C,ir=new he,sr=new he,or=new he;class ln{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),rn.subVectors(t,e),s.cross(rn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){rn.subVectors(s,e),En.subVectors(n,e),Qo.subVectors(t,e);const r=rn.dot(rn),a=rn.dot(En),l=rn.dot(Qo),c=En.dot(En),h=En.dot(Qo),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;const f=1/d,u=(c*l-a*h)*f,g=(r*h-a*l)*f;return o.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,wn.x),l.addScaledVector(r,wn.y),l.addScaledVector(a,wn.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return ir.setScalar(0),sr.setScalar(0),or.setScalar(0),ir.fromBufferAttribute(t,e),sr.fromBufferAttribute(t,n),or.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(ir,o.x),r.addScaledVector(sr,o.y),r.addScaledVector(or,o.z),r}static isFrontFacing(t,e,n,s){return rn.subVectors(n,e),En.subVectors(t,e),rn.cross(En).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),rn.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return ln.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Ti.subVectors(s,n),Ai.subVectors(o,n),tr.subVectors(t,n);const l=Ti.dot(tr),c=Ai.dot(tr);if(l<=0&&c<=0)return e.copy(n);er.subVectors(t,s);const h=Ti.dot(er),d=Ai.dot(er);if(h>=0&&d<=h)return e.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Ti,r);nr.subVectors(t,o);const u=Ti.dot(nr),g=Ai.dot(nr);if(g>=0&&u<=g)return e.copy(o);const _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ai,a);const m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return Ml.subVectors(o,s),a=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(Ml,a);const p=1/(m+_+f);return r=_*p,a=f*p,e.copy(n).addScaledVector(Ti,r).addScaledVector(Ai,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function rr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=xd(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=rr(r,o,t+1/3),this.g=rr(r,o,t),this.b=rr(r,o,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Re){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){const n=$c[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return ne.fromWorkingColorSpace(De.copy(this),t),Math.round(be(De.r*255,0,255))*65536+Math.round(be(De.g*255,0,255))*256+Math.round(be(De.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(De.copy(this),e);const n=De.r,s=De.g,o=De.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case n:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-n)/d+2;break;case o:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Re){ne.fromWorkingColorSpace(De.copy(this),t);const e=De.r,n=De.g,s=De.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(Gs);const n=Vo(Gn.h,Gs.h,e),s=Vo(Gn.s,Gs.s,e),o=Vo(Gn.l,Gs.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const De=new Zt;Zt.NAMES=$c;let Fd=0;class es extends gi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ts(),this.name="",this.blending=Gi,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ar,this.blendDst=Cr,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ar&&(n.blendSrc=this.blendSrc),this.blendDst!==Cr&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Jn extends es{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new C,Vs=new tt;class gn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ol,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vs.fromBufferAttribute(this,e),Vs.applyMatrix3(t),this.setXY(e,Vs.x,Vs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ls(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array),o=Ge(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ol&&(t.usage=this.usage),t}}class Yc extends gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class qc extends gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends gn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Bd=0;const Ze=new fe,ar=new ye,Ci=new C,Ye=new Un,us=new Un,Te=new C;class Ne extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vc(t)?qc:Yc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new jt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return ar.lookAt(t),ar.updateMatrix(),this.applyMatrix4(ar.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ci).negate(),this.translate(Ci.x,Ci.y,Ci.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new oe(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Ye.setFromBufferAttribute(o),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Do);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];us.setFromBufferAttribute(a),this.morphTargetsRelative?(Te.addVectors(Ye.min,us.min),Ye.expandByPoint(Te),Te.addVectors(Ye.max,us.max),Ye.expandByPoint(Te)):(Ye.expandByPoint(us.min),Ye.expandByPoint(us.max))}Ye.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Te.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Te));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Te.fromBufferAttribute(a,c),l&&(Ci.fromBufferAttribute(t,c),Te.add(Ci)),s=Math.max(s,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new C,l[I]=new C;const c=new C,h=new C,d=new C,f=new tt,u=new tt,g=new tt,_=new C,m=new C;function p(I,E,S){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,S),f.fromBufferAttribute(o,I),u.fromBufferAttribute(o,E),g.fromBufferAttribute(o,S),h.sub(c),d.sub(c),u.sub(f),g.sub(f);const P=1/(u.x*g.y-g.x*u.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(P),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(P),a[I].add(_),a[E].add(_),a[S].add(_),l[I].add(m),l[E].add(m),l[S].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,E=w.length;I<E;++I){const S=w[I],P=S.start,O=S.count;for(let B=P,k=P+O;B<k;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const x=new C,y=new C,D=new C,R=new C;function A(I){D.fromBufferAttribute(s,I),R.copy(D);const E=a[I];x.copy(E),x.sub(D.multiplyScalar(D.dot(E))).normalize(),y.crossVectors(R,E);const P=y.dot(l[I])<0?-1:1;r.setXYZW(I,x.x,x.y,x.z,P)}for(let I=0,E=w.length;I<E;++I){const S=w[I],P=S.start,O=S.count;for(let B=P,k=P+O;B<k;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new C,o=new C,r=new C,a=new C,l=new C,c=new C,h=new C,d=new C;if(t)for(let f=0,u=t.count;f<u;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,m),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h);let u=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[u++]}return new gn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],d=o[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sl=new fe,ni=new Io,Ws=new Do,bl=new C,Xs=new C,$s=new C,Ys=new C,lr=new C,qs=new C,El=new C,Zs=new C;class bt extends ye{constructor(t=new Ne,e=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){qs.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],d=o[l];h!==0&&(lr.fromBufferAttribute(d,t),r?qs.addScaledVector(lr,h):qs.addScaledVector(lr.sub(e),h))}e.add(qs)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(o),ni.copy(t.ray).recast(t.near),!(Ws.containsPoint(ni.origin)===!1&&(ni.intersectSphere(Ws,bl)===null||ni.origin.distanceToSquared(bl)>(t.far-t.near)**2))&&(Sl.copy(o).invert(),ni.copy(t.ray).applyMatrix4(Sl),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ni)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,f=o.groups,u=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=r[m.materialIndex],w=Math.max(m.start,u.start),x=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let y=w,D=x;y<D;y+=3){const R=a.getX(y),A=a.getX(y+1),I=a.getX(y+2);s=Ks(this,p,t,n,c,h,d,R,A,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){const w=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);s=Ks(this,r,t,n,c,h,d,w,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=r[m.materialIndex],w=Math.max(m.start,u.start),x=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let y=w,D=x;y<D;y+=3){const R=y,A=y+1,I=y+2;s=Ks(this,p,t,n,c,h,d,R,A,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){const w=m,x=m+1,y=m+2;s=Ks(this,r,t,n,c,h,d,w,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function kd(i,t,e,n,s,o,r,a){let l;if(t.side===Be?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===Zn,a),l===null)return null;Zs.copy(a),Zs.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Zs);return c<e.near||c>e.far?null:{distance:c,point:Zs.clone(),object:i}}function Ks(i,t,e,n,s,o,r,a,l,c){i.getVertexPosition(a,Xs),i.getVertexPosition(l,$s),i.getVertexPosition(c,Ys);const h=kd(i,t,e,n,Xs,$s,Ys,El);if(h){const d=new C;ln.getBarycoord(El,Xs,$s,Ys,d),s&&(h.uv=ln.getInterpolatedAttribute(s,a,l,c,d,new tt)),o&&(h.uv1=ln.getInterpolatedAttribute(o,a,l,c,d,new tt)),r&&(h.normal=ln.getInterpolatedAttribute(r,a,l,c,d,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new C,materialIndex:0};ln.getNormal(Xs,$s,Ys,f.normal),h.face=f,h.barycoord=d}return h}class Qe extends Ne{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],d=[];let f=0,u=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2));function g(_,m,p,w,x,y,D,R,A,I,E){const S=y/A,P=D/I,O=y/2,B=D/2,k=R/2,j=A+1,V=I+1;let st=0,Y=0;const pt=new C;for(let _t=0;_t<V;_t++){const St=_t*P-B;for(let Gt=0;Gt<j;Gt++){const Yt=Gt*S-O;pt[_]=Yt*w,pt[m]=St*x,pt[p]=k,c.push(pt.x,pt.y,pt.z),pt[_]=0,pt[m]=0,pt[p]=R>0?1:-1,h.push(pt.x,pt.y,pt.z),d.push(Gt/A),d.push(1-_t/I),st+=1}}for(let _t=0;_t<I;_t++)for(let St=0;St<A;St++){const Gt=f+St+j*_t,Yt=f+St+j*(_t+1),J=f+(St+1)+j*(_t+1),lt=f+(St+1)+j*_t;l.push(Gt,Yt,lt),l.push(Yt,J,lt),Y+=6}a.addGroup(u,Y,E),u+=Y,f+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ji(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Oe(i){const t={};for(let e=0;e<i.length;e++){const n=ji(i[e]);for(const s in n)t[s]=n[s]}return t}function zd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Hd={clone:ji,merge:Oe};var Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends es{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=zd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Kc extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Ln}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new C,wl=new tt,Tl=new tt;class Fe extends Kc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z)}getViewSize(t,e){return this.getViewBounds(t,wl,Tl),e.subVectors(Tl,wl)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(go*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ri=-90,Pi=1;class Wd extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Fe(Ri,Pi,t,e);s.layers=this.layers,this.add(s);const o=new Fe(Ri,Pi,t,e);o.layers=this.layers,this.add(o);const r=new Fe(Ri,Pi,t,e);r.layers=this.layers,this.add(r);const a=new Fe(Ri,Pi,t,e);a.layers=this.layers,this.add(a);const l=new Fe(Ri,Pi,t,e);l.layers=this.layers,this.add(l);const c=new Fe(Ri,Pi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class jc extends ke{constructor(t,e,n,s,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Yi,super(t,e,n,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Xd extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Qe(5,5,5),o=new Qn({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:qn});o.uniforms.tEquirect.value=e;const r=new bt(s,o),a=e.minFilter;return e.minFilter===di&&(e.minFilter=mn),new Wd(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const cr=new C,$d=new C,Yd=new jt;class $n{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=cr.subVectors(n,e).cross($d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(cr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Yd.getNormalMatrix(t),s=this.coplanarPoint(cr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ii=new Do,js=new C;class Da{constructor(t=new $n,e=new $n,n=new $n,s=new $n,o=new $n,r=new $n){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],u=s[8],g=s[9],_=s[10],m=s[11],p=s[12],w=s[13],x=s[14],y=s[15];if(n[0].setComponents(l-o,f-c,m-u,y-p).normalize(),n[1].setComponents(l+o,f+c,m+u,y+p).normalize(),n[2].setComponents(l+r,f+h,m+g,y+w).normalize(),n[3].setComponents(l-r,f-h,m-g,y-w).normalize(),n[4].setComponents(l-a,f-d,m-_,y-x).normalize(),e===Ln)n[5].setComponents(l+a,f+d,m+_,y+x).normalize();else if(e===yo)n[5].setComponents(a,d,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(t){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(js.x=s.normal.x>0?t.max.x:t.min.x,js.y=s.normal.y>0?t.max.y:t.min.y,js.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(js)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Jc(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function qd(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){const g=d[f],_=d[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){const _=d[u];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class ns extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const w=p*f-r;for(let x=0;x<c;x++){const y=x*d-o;g.push(y,-w,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){const x=w+c*p,y=w+c*(p+1),D=w+1+c*(p+1),R=w+1+c*p;u.push(x,y,R),u.push(y,D,R)}this.setIndex(u),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ns(t.width,t.height,t.widthSegments,t.heightSegments)}}var Zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,nu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,su=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ou=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ru=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,au=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,lu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,cu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,hu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,_u=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,xu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,yu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Mu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Su=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Au=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Cu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ru=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Pu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Du=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ou=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Fu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ku=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Hu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Gu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vu=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xu=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$u=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Yu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qu=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Zu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ku=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ju=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ju=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ef=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,of=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,af=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,df=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,uf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ff=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_f=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ef=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,wf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Af=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Df=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,If=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Nf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Uf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Of=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ff=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,kf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,qf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ep=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,np=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ip=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,sp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ap=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,hp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,up=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,pp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,gp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_p=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,yp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ep=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ap=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qt={alphahash_fragment:Zd,alphahash_pars_fragment:Kd,alphamap_fragment:jd,alphamap_pars_fragment:Jd,alphatest_fragment:Qd,alphatest_pars_fragment:tu,aomap_fragment:eu,aomap_pars_fragment:nu,batching_pars_vertex:iu,batching_vertex:su,begin_vertex:ou,beginnormal_vertex:ru,bsdfs:au,iridescence_fragment:lu,bumpmap_pars_fragment:cu,clipping_planes_fragment:hu,clipping_planes_pars_fragment:du,clipping_planes_pars_vertex:uu,clipping_planes_vertex:fu,color_fragment:pu,color_pars_fragment:mu,color_pars_vertex:gu,color_vertex:vu,common:_u,cube_uv_reflection_fragment:xu,defaultnormal_vertex:yu,displacementmap_pars_vertex:Mu,displacementmap_vertex:Su,emissivemap_fragment:bu,emissivemap_pars_fragment:Eu,colorspace_fragment:wu,colorspace_pars_fragment:Tu,envmap_fragment:Au,envmap_common_pars_fragment:Cu,envmap_pars_fragment:Ru,envmap_pars_vertex:Pu,envmap_physical_pars_fragment:Hu,envmap_vertex:Lu,fog_vertex:Du,fog_pars_vertex:Iu,fog_fragment:Nu,fog_pars_fragment:Uu,gradientmap_pars_fragment:Ou,lightmap_pars_fragment:Fu,lights_lambert_fragment:Bu,lights_lambert_pars_fragment:ku,lights_pars_begin:zu,lights_toon_fragment:Gu,lights_toon_pars_fragment:Vu,lights_phong_fragment:Wu,lights_phong_pars_fragment:Xu,lights_physical_fragment:$u,lights_physical_pars_fragment:Yu,lights_fragment_begin:qu,lights_fragment_maps:Zu,lights_fragment_end:Ku,logdepthbuf_fragment:ju,logdepthbuf_pars_fragment:Ju,logdepthbuf_pars_vertex:Qu,logdepthbuf_vertex:tf,map_fragment:ef,map_pars_fragment:nf,map_particle_fragment:sf,map_particle_pars_fragment:of,metalnessmap_fragment:rf,metalnessmap_pars_fragment:af,morphinstance_vertex:lf,morphcolor_vertex:cf,morphnormal_vertex:hf,morphtarget_pars_vertex:df,morphtarget_vertex:uf,normal_fragment_begin:ff,normal_fragment_maps:pf,normal_pars_fragment:mf,normal_pars_vertex:gf,normal_vertex:vf,normalmap_pars_fragment:_f,clearcoat_normal_fragment_begin:xf,clearcoat_normal_fragment_maps:yf,clearcoat_pars_fragment:Mf,iridescence_pars_fragment:Sf,opaque_fragment:bf,packing:Ef,premultiplied_alpha_fragment:wf,project_vertex:Tf,dithering_fragment:Af,dithering_pars_fragment:Cf,roughnessmap_fragment:Rf,roughnessmap_pars_fragment:Pf,shadowmap_pars_fragment:Lf,shadowmap_pars_vertex:Df,shadowmap_vertex:If,shadowmask_pars_fragment:Nf,skinbase_vertex:Uf,skinning_pars_vertex:Of,skinning_vertex:Ff,skinnormal_vertex:Bf,specularmap_fragment:kf,specularmap_pars_fragment:zf,tonemapping_fragment:Hf,tonemapping_pars_fragment:Gf,transmission_fragment:Vf,transmission_pars_fragment:Wf,uv_pars_fragment:Xf,uv_pars_vertex:$f,uv_vertex:Yf,worldpos_vertex:qf,background_vert:Zf,background_frag:Kf,backgroundCube_vert:jf,backgroundCube_frag:Jf,cube_vert:Qf,cube_frag:tp,depth_vert:ep,depth_frag:np,distanceRGBA_vert:ip,distanceRGBA_frag:sp,equirect_vert:op,equirect_frag:rp,linedashed_vert:ap,linedashed_frag:lp,meshbasic_vert:cp,meshbasic_frag:hp,meshlambert_vert:dp,meshlambert_frag:up,meshmatcap_vert:fp,meshmatcap_frag:pp,meshnormal_vert:mp,meshnormal_frag:gp,meshphong_vert:vp,meshphong_frag:_p,meshphysical_vert:xp,meshphysical_frag:yp,meshtoon_vert:Mp,meshtoon_frag:Sp,points_vert:bp,points_frag:Ep,shadow_vert:wp,shadow_frag:Tp,sprite_vert:Ap,sprite_frag:Cp},Mt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},pn={basic:{uniforms:Oe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Oe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Oe([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Oe([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Oe([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Oe([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Oe([Mt.points,Mt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Oe([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Oe([Mt.common,Mt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Oe([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Oe([Mt.sprite,Mt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Oe([Mt.common,Mt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Oe([Mt.lights,Mt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};pn.physical={uniforms:Oe([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const Js={r:0,b:0,g:0},si=new vn,Rp=new fe;function Pp(i,t,e,n,s,o,r){const a=new Zt(0);let l=o===!0?0:1,c,h,d=null,f=0,u=null;function g(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?e:t).get(x)),x}function _(w){let x=!1;const y=g(w);y===null?p(a,l):y&&y.isColor&&(p(y,1),x=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,x){const y=g(x);y&&(y.isCubeTexture||y.mapping===Po)?(h===void 0&&(h=new bt(new Qe(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:ji(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),si.copy(x.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rp.makeRotationFromEuler(si)),h.material.toneMapped=ne.getTransfer(y.colorSpace)!==le,(d!==y||f!==y.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,f=y.version,u=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new bt(new ns(2,2),new Qn({name:"BackgroundMaterial",uniforms:ji(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ne.getTransfer(y.colorSpace)!==le,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,x){w.getRGB(Js,Zc(i)),n.buffers.color.setClear(Js.r,Js.g,Js.b,x,r)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:_,addToRenderList:m}}function Lp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,r=!1;function a(S,P,O,B,k){let j=!1;const V=d(B,O,P);o!==V&&(o=V,c(o.object)),j=u(S,B,O,k),j&&g(S,B,O,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,y(S,P,O,B),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function d(S,P,O){const B=O.wireframe===!0;let k=n[S.id];k===void 0&&(k={},n[S.id]=k);let j=k[P.id];j===void 0&&(j={},k[P.id]=j);let V=j[B];return V===void 0&&(V=f(l()),j[B]=V),V}function f(S){const P=[],O=[],B=[];for(let k=0;k<e;k++)P[k]=0,O[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:B,object:S,attributes:{},index:null}}function u(S,P,O,B){const k=o.attributes,j=P.attributes;let V=0;const st=O.getAttributes();for(const Y in st)if(st[Y].location>=0){const _t=k[Y];let St=j[Y];if(St===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(St=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(St=S.instanceColor)),_t===void 0||_t.attribute!==St||St&&_t.data!==St.data)return!0;V++}return o.attributesNum!==V||o.index!==B}function g(S,P,O,B){const k={},j=P.attributes;let V=0;const st=O.getAttributes();for(const Y in st)if(st[Y].location>=0){let _t=j[Y];_t===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor));const St={};St.attribute=_t,_t&&_t.data&&(St.data=_t.data),k[Y]=St,V++}o.attributes=k,o.attributesNum=V,o.index=B}function _(){const S=o.newAttributes;for(let P=0,O=S.length;P<O;P++)S[P]=0}function m(S){p(S,0)}function p(S,P){const O=o.newAttributes,B=o.enabledAttributes,k=o.attributeDivisors;O[S]=1,B[S]===0&&(i.enableVertexAttribArray(S),B[S]=1),k[S]!==P&&(i.vertexAttribDivisor(S,P),k[S]=P)}function w(){const S=o.newAttributes,P=o.enabledAttributes;for(let O=0,B=P.length;O<B;O++)P[O]!==S[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function x(S,P,O,B,k,j,V){V===!0?i.vertexAttribIPointer(S,P,O,k,j):i.vertexAttribPointer(S,P,O,B,k,j)}function y(S,P,O,B){_();const k=B.attributes,j=O.getAttributes(),V=P.defaultAttributeValues;for(const st in j){const Y=j[st];if(Y.location>=0){let pt=k[st];if(pt===void 0&&(st==="instanceMatrix"&&S.instanceMatrix&&(pt=S.instanceMatrix),st==="instanceColor"&&S.instanceColor&&(pt=S.instanceColor)),pt!==void 0){const _t=pt.normalized,St=pt.itemSize,Gt=t.get(pt);if(Gt===void 0)continue;const Yt=Gt.buffer,J=Gt.type,lt=Gt.bytesPerElement,wt=J===i.INT||J===i.UNSIGNED_INT||pt.gpuType===wa;if(pt.isInterleavedBufferAttribute){const dt=pt.data,Dt=dt.stride,kt=pt.offset;if(dt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<Y.locationSize;Bt++)p(Y.location+Bt,dt.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Bt=0;Bt<Y.locationSize;Bt++)m(Y.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Bt=0;Bt<Y.locationSize;Bt++)x(Y.location+Bt,St/Y.locationSize,J,_t,Dt*lt,(kt+St/Y.locationSize*Bt)*lt,wt)}else{if(pt.isInstancedBufferAttribute){for(let dt=0;dt<Y.locationSize;dt++)p(Y.location+dt,pt.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let dt=0;dt<Y.locationSize;dt++)m(Y.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let dt=0;dt<Y.locationSize;dt++)x(Y.location+dt,St/Y.locationSize,J,_t,St*lt,St/Y.locationSize*dt*lt,wt)}}else if(V!==void 0){const _t=V[st];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(Y.location,_t);break;case 3:i.vertexAttrib3fv(Y.location,_t);break;case 4:i.vertexAttrib4fv(Y.location,_t);break;default:i.vertexAttrib1fv(Y.location,_t)}}}}w()}function D(){I();for(const S in n){const P=n[S];for(const O in P){const B=P[O];for(const k in B)h(B[k].object),delete B[k];delete P[O]}delete n[S]}}function R(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const O in P){const B=P[O];for(const k in B)h(B[k].object),delete B[k];delete P[O]}delete n[S.id]}function A(S){for(const P in n){const O=n[P];if(O[S.id]===void 0)continue;const B=O[S.id];for(const k in B)h(B[k].object),delete B[k];delete O[S.id]}}function I(){E(),r=!0,o!==s&&(o=s,c(o.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:E,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function Dp(i,t,e){let n;function s(c){n=c}function o(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];e.update(u,n,1)}function l(c,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)r(c[g],h[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ip(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==hn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const I=A===As&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Nn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Pn&&!I)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:D,maxSamples:R}}function Np(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new $n,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||o&&!m)o?h(null):c();else{const w=o?0:n,x=w*4;let y=p.clippingState||null;l.value=y,y=h(g,f,x,u);for(let D=0;D!==x;++D)y[D]=e[D];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=u+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=u;x!==_;++x,y+=4)r.copy(d[x]).applyMatrix4(w,a),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Up(i){let t=new WeakMap;function e(r,a){return a===Or?r.mapping=Yi:a===Fr&&(r.mapping=qi),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Or||a===Fr)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Xd(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class Qc extends Kc{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Bi=4,Al=[.125,.215,.35,.446,.526,.582],ci=20,hr=new Qc,Cl=new Zt;let dr=null,ur=0,fr=0,pr=!1;const ri=(1+Math.sqrt(5))/2,Li=1/ri,Rl=[new C(-ri,Li,0),new C(ri,Li,0),new C(-Li,0,ri),new C(Li,0,ri),new C(0,ri,-Li),new C(0,ri,Li),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class ua{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){dr=this._renderer.getRenderTarget(),ur=this._renderer.getActiveCubeFace(),fr=this._renderer.getActiveMipmapLevel(),pr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dr,ur,fr),this._renderer.xr.enabled=pr,t.scissorTest=!1,Qs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yi||t.mapping===qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dr=this._renderer.getRenderTarget(),ur=this._renderer.getActiveCubeFace(),fr=this._renderer.getActiveMipmapLevel(),pr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:As,format:hn,colorSpace:Qi,depthBuffer:!1},s=Pl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pl(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Op(o)),this._blurMaterial=Fp(o,t,e)}return s}_compileMaterial(t){const e=new bt(this._lodPlanes[0],t);this._renderer.compile(e,hr)}_sceneToCubeUV(t,e,n,s){const a=new Fe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Cl),h.toneMapping=Dn,h.autoClear=!1;const u=new Jn({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),g=new bt(new Qe,u);let _=!1;const m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,_=!0):(u.color.copy(Cl),_=!0);for(let p=0;p<6;p++){const w=p%3;w===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):w===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const x=this._cubeSize;Qs(s,w*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Yi||t.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ll());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new bt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Qs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,hr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Rl[(s-o-1)%Rl.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new bt(this._lodPlanes[s],c),f=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*u):2*Math.PI/(2*ci-1),_=o/g,m=isFinite(o)?1+Math.floor(h*_):ci;m>ci&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ci}`);const p=[];let w=0;for(let A=0;A<ci;++A){const I=A/_,E=Math.exp(-I*I/2);p.push(E),A===0?w+=E:A<m&&(w+=2*E)}for(let A=0;A<p.length;A++)p[A]=p[A]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const y=this._sizeLods[s],D=3*y*(s>x-Bi?s-x+Bi:0),R=4*(this._cubeSize-y);Qs(e,D,R,3*y,2*y),l.setRenderTarget(e),l.render(d,hr)}}function Op(i){const t=[],e=[],n=[];let s=i;const o=i-Bi+1+Al.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>i-Bi?l=Al[r-i+Bi-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,_=3,m=2,p=1,w=new Float32Array(_*g*u),x=new Float32Array(m*g*u),y=new Float32Array(p*g*u);for(let R=0;R<u;R++){const A=R%3*2/3-1,I=R>2?0:-1,E=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];w.set(E,_*g*R),x.set(f,m*g*R);const S=[R,R,R,R,R,R];y.set(S,p*g*R)}const D=new Ne;D.setAttribute("position",new gn(w,_)),D.setAttribute("uv",new gn(x,m)),D.setAttribute("faceIndex",new gn(y,p)),t.push(D),s>Bi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Pl(i,t,e){const n=new Kn(i,t,e);return n.texture.mapping=Po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Fp(i,t,e){const n=new Float32Array(ci),s=new C(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ia(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Ll(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ia(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Dl(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ia(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Ia(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Bp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Or||l===Fr,h=l===Yi||l===qi;if(c||h){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ua(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new ua(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function kp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zp(i,t,e,n){const s={},o=new WeakMap;function r(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}f.removeEventListener("dispose",r),delete s[f.id];const u=o.get(f);u&&(t.remove(u),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const u=d.morphAttributes;for(const g in u){const _=u[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(d){const f=[],u=d.index,g=d.attributes.position;let _=0;if(u!==null){const w=u.array;_=u.version;for(let x=0,y=w.length;x<y;x+=3){const D=w[x+0],R=w[x+1],A=w[x+2];f.push(D,R,R,A,A,D)}}else if(g!==void 0){const w=g.array;_=g.version;for(let x=0,y=w.length/3-1;x<y;x+=3){const D=x+0,R=x+1,A=x+2;f.push(D,R,R,A,A,D)}}else return;const m=new(Vc(f)?qc:Yc)(f,1);m.version=_;const p=o.get(d);p&&t.remove(p),o.set(d,m)}function h(d){const f=o.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Hp(i,t,e){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,u){i.drawElements(n,u,o,f*r),e.update(u,n,1)}function c(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,o,f*r,g),e.update(u,n,g))}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,o,f,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,n,1)}function d(f,u,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/r,u[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,o,f,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=u[w]*_[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Gp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Vp(i,t,e){const n=new WeakMap,s=new he;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let E=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();const u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let x=0;u===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let y=a.attributes.position.count*x,D=1;y>t.maxTextureSize&&(D=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const R=new Float32Array(y*D*4*d),A=new Xc(R,y,D,d);A.type=Pn,A.needsUpdate=!0;const I=x*4;for(let S=0;S<d;S++){const P=m[S],O=p[S],B=w[S],k=y*D*4*S;for(let j=0;j<P.count;j++){const V=j*I;u===!0&&(s.fromBufferAttribute(P,j),R[k+V+0]=s.x,R[k+V+1]=s.y,R[k+V+2]=s.z,R[k+V+3]=0),g===!0&&(s.fromBufferAttribute(O,j),R[k+V+4]=s.x,R[k+V+5]=s.y,R[k+V+6]=s.z,R[k+V+7]=0),_===!0&&(s.fromBufferAttribute(B,j),R[k+V+8]=s.x,R[k+V+9]=s.y,R[k+V+10]=s.z,R[k+V+11]=B.itemSize===4?s.w:1)}}f={count:d,texture:A,size:new tt(y,D)},n.set(a,f),a.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];const g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function Wp(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}class th extends ke{constructor(t,e,n,s,o,r,a,l,c,h=Vi){if(h!==Vi&&h!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Vi&&(n=fi),n===void 0&&h===Ki&&(n=Zi),super(null,s,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:dn,this.minFilter=l!==void 0?l:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const eh=new ke,Il=new th(1,1),nh=new Xc,ih=new Rd,sh=new jc,Nl=[],Ul=[],Ol=new Float32Array(16),Fl=new Float32Array(9),Bl=new Float32Array(4);function is(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Nl[s];if(o===void 0&&(o=new Float32Array(s),Nl[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function we(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function No(i,t){let e=Ul[t];e===void 0&&(e=new Int32Array(t),Ul[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $p(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),we(e,t)}}function Yp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),we(e,t)}}function qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),we(e,t)}}function Zp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(Ee(e,n))return;Bl.set(n),i.uniformMatrix2fv(this.addr,!1,Bl),we(e,n)}}function Kp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(Ee(e,n))return;Fl.set(n),i.uniformMatrix3fv(this.addr,!1,Fl),we(e,n)}}function jp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(Ee(e,n))return;Ol.set(n),i.uniformMatrix4fv(this.addr,!1,Ol),we(e,n)}}function Jp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),we(e,t)}}function tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),we(e,t)}}function em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),we(e,t)}}function nm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),we(e,t)}}function sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),we(e,t)}}function om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),we(e,t)}}function rm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Il.compareFunction=Gc,o=Il):o=eh,e.setTexture2D(t||o,s)}function am(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ih,s)}function lm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sh,s)}function cm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nh,s)}function hm(i){switch(i){case 5126:return Xp;case 35664:return $p;case 35665:return Yp;case 35666:return qp;case 35674:return Zp;case 35675:return Kp;case 35676:return jp;case 5124:case 35670:return Jp;case 35667:case 35671:return Qp;case 35668:case 35672:return tm;case 35669:case 35673:return em;case 5125:return nm;case 36294:return im;case 36295:return sm;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return am;case 35680:case 36300:case 36308:case 36293:return lm;case 36289:case 36303:case 36311:case 36292:return cm}}function dm(i,t){i.uniform1fv(this.addr,t)}function um(i,t){const e=is(t,this.size,2);i.uniform2fv(this.addr,e)}function fm(i,t){const e=is(t,this.size,3);i.uniform3fv(this.addr,e)}function pm(i,t){const e=is(t,this.size,4);i.uniform4fv(this.addr,e)}function mm(i,t){const e=is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gm(i,t){const e=is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vm(i,t){const e=is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _m(i,t){i.uniform1iv(this.addr,t)}function xm(i,t){i.uniform2iv(this.addr,t)}function ym(i,t){i.uniform3iv(this.addr,t)}function Mm(i,t){i.uniform4iv(this.addr,t)}function Sm(i,t){i.uniform1uiv(this.addr,t)}function bm(i,t){i.uniform2uiv(this.addr,t)}function Em(i,t){i.uniform3uiv(this.addr,t)}function wm(i,t){i.uniform4uiv(this.addr,t)}function Tm(i,t,e){const n=this.cache,s=t.length,o=No(e,s);Ee(n,o)||(i.uniform1iv(this.addr,o),we(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||eh,o[r])}function Am(i,t,e){const n=this.cache,s=t.length,o=No(e,s);Ee(n,o)||(i.uniform1iv(this.addr,o),we(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||ih,o[r])}function Cm(i,t,e){const n=this.cache,s=t.length,o=No(e,s);Ee(n,o)||(i.uniform1iv(this.addr,o),we(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||sh,o[r])}function Rm(i,t,e){const n=this.cache,s=t.length,o=No(e,s);Ee(n,o)||(i.uniform1iv(this.addr,o),we(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||nh,o[r])}function Pm(i){switch(i){case 5126:return dm;case 35664:return um;case 35665:return fm;case 35666:return pm;case 35674:return mm;case 35675:return gm;case 35676:return vm;case 5124:case 35670:return _m;case 35667:case 35671:return xm;case 35668:case 35672:return ym;case 35669:case 35673:return Mm;case 5125:return Sm;case 36294:return bm;case 36295:return Em;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Rm}}class Lm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hm(e.type)}}class Dm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pm(e.type)}}class Im{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const mr=/(\w+)(\])?(\[|\.)?/g;function kl(i,t){i.seq.push(t),i.map[t.id]=t}function Nm(i,t,e){const n=i.name,s=n.length;for(mr.lastIndex=0;;){const o=mr.exec(n),r=mr.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){kl(e,c===void 0?new Lm(a,i,t):new Dm(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Im(a),kl(e,d)),e=d}}}class vo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Nm(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function zl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Um=37297;let Om=0;function Fm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Hl=new jt;function Bm(i){ne._getMatrix(Hl,ne.workingColorSpace,i);const t=`mat3( ${Hl.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Lo:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Fm(i.getShaderSource(t),r)}else return s}function km(i,t){const e=Bm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function zm(i,t){let e;switch(t){case nd:e="Linear";break;case id:e="Reinhard";break;case sd:e="Cineon";break;case Rc:e="ACESFilmic";break;case rd:e="AgX";break;case ad:e="Neutral";break;case od:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const to=new C;function Hm(){ne.getLuminanceCoefficients(to);const i=to.x.toFixed(4),t=to.y.toFixed(4),e=to.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function Vm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function _s(i){return i!==""}function Vl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function fa(i){return i.replace(Xm,Ym)}const $m=new Map;function Ym(i,t){let e=Qt[t];if(e===void 0){const n=$m.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fa(e)}const qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xl(i){return i.replace(qm,Zm)}function Zm(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function $l(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Km(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ac?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(t="SHADOWMAP_TYPE_VSM"),t}function jm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yi:case qi:t="ENVMAP_TYPE_CUBE";break;case Po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qi:t="ENVMAP_MODE_REFRACTION";break}return t}function Qm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cc:t="ENVMAP_BLENDING_MULTIPLY";break;case td:t="ENVMAP_BLENDING_MIX";break;case ed:t="ENVMAP_BLENDING_ADD";break}return t}function t0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function e0(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Km(e),c=jm(e),h=Jm(e),d=Qm(e),f=t0(e),u=Gm(e),g=Vm(o),_=s.createProgram();let m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),p.length>0&&(p+=`
`)):(m=[$l(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),p=[$l(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Dn?zm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,km("linearToOutputTexel",e.outputColorSpace),Hm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_s).join(`
`)),r=fa(r),r=Vl(r,e),r=Wl(r,e),a=fa(a),a=Vl(a,e),a=Wl(a,e),r=Xl(r),a=Xl(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===rl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=w+m+r,y=w+p+a,D=zl(s,s.VERTEX_SHADER,x),R=zl(s,s.FRAGMENT_SHADER,y);s.attachShader(_,D),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(P){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(D).trim(),k=s.getShaderInfoLog(R).trim();let j=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,D,R);else{const st=Gl(s,D,"vertex"),Y=Gl(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+st+`
`+Y)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||k==="")&&(V=!1);V&&(P.diagnostics={runnable:j,programLog:O,vertexShader:{log:B,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(D),s.deleteShader(R),I=new vo(s,_),E=Wm(s,_)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Um)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Om++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=R,this}let n0=0;class i0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new s0(t),e.set(t,n)),n}}class s0{constructor(t){this.id=n0++,this.code=t,this.usedTimes=0}}function o0(i,t,e,n,s,o,r){const a=new La,l=new i0,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let u=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,S,P,O,B){const k=O.fog,j=B.geometry,V=E.isMeshStandardMaterial?O.environment:null,st=(E.isMeshStandardMaterial?e:t).get(E.envMap||V),Y=st&&st.mapping===Po?st.image.height:null,pt=g[E.type];E.precision!==null&&(u=s.getMaxPrecision(E.precision),u!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",u,"instead."));const _t=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,St=_t!==void 0?_t.length:0;let Gt=0;j.morphAttributes.position!==void 0&&(Gt=1),j.morphAttributes.normal!==void 0&&(Gt=2),j.morphAttributes.color!==void 0&&(Gt=3);let Yt,J,lt,wt;if(pt){const se=pn[pt];Yt=se.vertexShader,J=se.fragmentShader}else Yt=E.vertexShader,J=E.fragmentShader,l.update(E),lt=l.getVertexShaderID(E),wt=l.getFragmentShaderID(E);const dt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),kt=B.isInstancedMesh===!0,Bt=B.isBatchedMesh===!0,Pt=!!E.map,nt=!!E.matcap,ct=!!st,L=!!E.aoMap,At=!!E.lightMap,rt=!!E.bumpMap,Tt=!!E.normalMap,Q=!!E.displacementMap,gt=!!E.emissiveMap,F=!!E.metalnessMap,b=!!E.roughnessMap,M=E.anisotropy>0,U=E.clearcoat>0,G=E.dispersion>0,K=E.iridescence>0,W=E.sheen>0,yt=E.transmission>0,ht=M&&!!E.anisotropyMap,vt=U&&!!E.clearcoatMap,qt=U&&!!E.clearcoatNormalMap,at=U&&!!E.clearcoatRoughnessMap,Ct=K&&!!E.iridescenceMap,zt=K&&!!E.iridescenceThicknessMap,Vt=W&&!!E.sheenColorMap,Rt=W&&!!E.sheenRoughnessMap,Jt=!!E.specularMap,mt=!!E.specularColorMap,Wt=!!E.specularIntensityMap,N=yt&&!!E.transmissionMap,et=yt&&!!E.thicknessMap,Z=!!E.gradientMap,X=!!E.alphaMap,ut=E.alphaTest>0,it=!!E.alphaHash,Lt=!!E.extensions;let te=Dn;E.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(te=i.toneMapping);const xe={shaderID:pt,shaderType:E.type,shaderName:E.name,vertexShader:Yt,fragmentShader:J,defines:E.defines,customVertexShaderID:lt,customFragmentShaderID:wt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:u,batching:Bt,batchingColor:Bt&&B._colorsTexture!==null,instancing:kt,instancingColor:kt&&B.instanceColor!==null,instancingMorph:kt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Qi,alphaToCoverage:!!E.alphaToCoverage,map:Pt,matcap:nt,envMap:ct,envMapMode:ct&&st.mapping,envMapCubeUVHeight:Y,aoMap:L,lightMap:At,bumpMap:rt,normalMap:Tt,displacementMap:f&&Q,emissiveMap:gt,normalMapObjectSpace:Tt&&E.normalMapType===dd,normalMapTangentSpace:Tt&&E.normalMapType===Hc,metalnessMap:F,roughnessMap:b,anisotropy:M,anisotropyMap:ht,clearcoat:U,clearcoatMap:vt,clearcoatNormalMap:qt,clearcoatRoughnessMap:at,dispersion:G,iridescence:K,iridescenceMap:Ct,iridescenceThicknessMap:zt,sheen:W,sheenColorMap:Vt,sheenRoughnessMap:Rt,specularMap:Jt,specularColorMap:mt,specularIntensityMap:Wt,transmission:yt,transmissionMap:N,thicknessMap:et,gradientMap:Z,opaque:E.transparent===!1&&E.blending===Gi&&E.alphaToCoverage===!1,alphaMap:X,alphaTest:ut,alphaHash:it,combine:E.combine,mapUv:Pt&&_(E.map.channel),aoMapUv:L&&_(E.aoMap.channel),lightMapUv:At&&_(E.lightMap.channel),bumpMapUv:rt&&_(E.bumpMap.channel),normalMapUv:Tt&&_(E.normalMap.channel),displacementMapUv:Q&&_(E.displacementMap.channel),emissiveMapUv:gt&&_(E.emissiveMap.channel),metalnessMapUv:F&&_(E.metalnessMap.channel),roughnessMapUv:b&&_(E.roughnessMap.channel),anisotropyMapUv:ht&&_(E.anisotropyMap.channel),clearcoatMapUv:vt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:qt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&_(E.sheenRoughnessMap.channel),specularMapUv:Jt&&_(E.specularMap.channel),specularColorMapUv:mt&&_(E.specularColorMap.channel),specularIntensityMapUv:Wt&&_(E.specularIntensityMap.channel),transmissionMapUv:N&&_(E.transmissionMap.channel),thicknessMapUv:et&&_(E.thicknessMap.channel),alphaMapUv:X&&_(E.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Tt||M),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!j.attributes.uv&&(Pt||X),fog:!!k,useFog:E.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Dt,skinning:B.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Gt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Pt&&E.map.isVideoTexture===!0&&ne.getTransfer(E.map.colorSpace)===le,decodeVideoTextureEmissive:gt&&E.emissiveMap.isVideoTexture===!0&&ne.getTransfer(E.emissiveMap.colorSpace)===le,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===an,flipSided:E.side===Be,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Lt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&E.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function p(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const P in E.defines)S.push(P),S.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(w(S,E),x(S,E),S.push(i.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function w(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function x(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){const S=g[E.type];let P;if(S){const O=pn[S];P=Hd.clone(O.uniforms)}else P=E.uniforms;return P}function D(E,S){let P;for(let O=0,B=h.length;O<B;O++){const k=h[O];if(k.cacheKey===S){P=k,++P.usedTimes;break}}return P===void 0&&(P=new e0(i,S,E,o),h.push(P)),P}function R(E){if(--E.usedTimes===0){const S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function A(E){l.remove(E)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:D,releaseProgram:R,releaseShaderCache:A,programs:h,dispose:I}}function r0(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function a0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Yl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ql(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(d,f,u,g,_,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function a(d,f,u,g,_,m){const p=r(d,f,u,g,_,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(d,f,u,g,_,m){const p=r(d,f,u,g,_,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||a0),n.length>1&&n.sort(f||Yl),s.length>1&&s.sort(f||Yl)}function h(){for(let d=t,f=i.length;d<f;d++){const u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function l0(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new ql,i.set(n,[r])):s>=o.length?(r=new ql,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function c0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Zt};break;case"SpotLight":e={position:new C,direction:new C,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function h0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let d0=0;function u0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function f0(i){const t=new c0,e=h0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const s=new C,o=new fe,r=new fe;function a(c){let h=0,d=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let u=0,g=0,_=0,m=0,p=0,w=0,x=0,y=0,D=0,R=0,A=0;c.sort(u0);for(let E=0,S=c.length;E<S;E++){const P=c[E],O=P.color,B=P.intensity,k=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=O.r*B,d+=O.g*B,f+=O.b*B;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],B);A++}else if(P.isDirectionalLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const st=P.shadow,Y=e.get(P);Y.shadowIntensity=st.intensity,Y.shadowBias=st.bias,Y.shadowNormalBias=st.normalBias,Y.shadowRadius=st.radius,Y.shadowMapSize=st.mapSize,n.directionalShadow[u]=Y,n.directionalShadowMap[u]=j,n.directionalShadowMatrix[u]=P.shadow.matrix,w++}n.directional[u]=V,u++}else if(P.isSpotLight){const V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(O).multiplyScalar(B),V.distance=k,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[_]=V;const st=P.shadow;if(P.map&&(n.spotLightMap[D]=P.map,D++,st.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[_]=st.matrix,P.castShadow){const Y=e.get(P);Y.shadowIntensity=st.intensity,Y.shadowBias=st.bias,Y.shadowNormalBias=st.normalBias,Y.shadowRadius=st.radius,Y.shadowMapSize=st.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=j,y++}_++}else if(P.isRectAreaLight){const V=t.get(P);V.color.copy(O).multiplyScalar(B),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=V,m++}else if(P.isPointLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const st=P.shadow,Y=e.get(P);Y.shadowIntensity=st.intensity,Y.shadowBias=st.bias,Y.shadowNormalBias=st.normalBias,Y.shadowRadius=st.radius,Y.shadowMapSize=st.mapSize,Y.shadowCameraNear=st.camera.near,Y.shadowCameraFar=st.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=P.shadow.matrix,x++}n.point[g]=V,g++}else if(P.isHemisphereLight){const V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(B),V.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==u||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==w||I.numPointShadows!==x||I.numSpotShadows!==y||I.numSpotMaps!==D||I.numLightProbes!==A)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+D-R,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,I.directionalLength=u,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=w,I.numPointShadows=x,I.numSpotShadows=y,I.numSpotMaps=D,I.numLightProbes=A,n.version=d0++)}function l(c,h){let d=0,f=0,u=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const x=c[p];if(x.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(x.isSpotLight){const y=n.spot[u];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(x.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),r.identity(),o.copy(x.matrixWorld),o.premultiply(m),r.extractRotation(o),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Zl(i){const t=new f0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function p0(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Zl(i),t.set(s,[a])):o>=r.length?(a=new Zl(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class m0 extends es{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class g0 extends es{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const v0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function x0(i,t,e){let n=new Da;const s=new tt,o=new tt,r=new he,a=new m0({depthPacking:hd}),l=new g0,c={},h=e.maxTextureSize,d={[Zn]:Be,[Be]:Zn,[an]:an},f=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:v0,fragmentShader:_0}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const g=new Ne;g.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new bt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tc;let p=this.type;this.render=function(R,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const E=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(qn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const B=p!==An&&this.type===An,k=p===An&&this.type!==An;for(let j=0,V=R.length;j<V;j++){const st=R[j],Y=st.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const pt=Y.getFrameExtents();if(s.multiply(pt),o.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/pt.x),s.x=o.x*pt.x,Y.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/pt.y),s.y=o.y*pt.y,Y.mapSize.y=o.y)),Y.map===null||B===!0||k===!0){const St=this.type!==An?{minFilter:dn,magFilter:dn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Kn(s.x,s.y,St),Y.map.texture.name=st.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const _t=Y.getViewportCount();for(let St=0;St<_t;St++){const Gt=Y.getViewport(St);r.set(o.x*Gt.x,o.y*Gt.y,o.x*Gt.z,o.y*Gt.w),O.viewport(r),Y.updateMatrices(st,St),n=Y.getFrustum(),y(A,I,Y.camera,st,this.type)}Y.isPointLightShadow!==!0&&this.type===An&&w(Y,I),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,S,P)};function w(R,A){const I=t.update(_);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,u.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Kn(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(A,null,I,f,_,null),u.uniforms.shadow_pass.value=R.mapPass.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(A,null,I,u,_,null)}function x(R,A,I,E){let S=null;const P=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)S=P;else if(S=I.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const O=S.uuid,B=A.uuid;let k=c[O];k===void 0&&(k={},c[O]=k);let j=k[B];j===void 0&&(j=S.clone(),k[B]=j,A.addEventListener("dispose",D)),S=j}if(S.visible=A.visible,S.wireframe=A.wireframe,E===An?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:d[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const O=i.properties.get(S);O.light=I}return S}function y(R,A,I,E,S){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===An)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);const B=t.update(R),k=R.material;if(Array.isArray(k)){const j=B.groups;for(let V=0,st=j.length;V<st;V++){const Y=j[V],pt=k[Y.materialIndex];if(pt&&pt.visible){const _t=x(R,pt,E,S);R.onBeforeShadow(i,R,A,I,B,_t,Y),i.renderBufferDirect(I,null,B,_t,R,Y),R.onAfterShadow(i,R,A,I,B,_t,Y)}}}else if(k.visible){const j=x(R,k,E,S);R.onBeforeShadow(i,R,A,I,B,j,null),i.renderBufferDirect(I,null,B,j,R,null),R.onAfterShadow(i,R,A,I,B,j,null)}}const O=R.children;for(let B=0,k=O.length;B<k;B++)y(O[B],A,I,E,S)}function D(R){R.target.removeEventListener("dispose",D);for(const I in c){const E=c[I],S=R.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const y0={[Rr]:Pr,[Lr]:Nr,[Dr]:Ur,[$i]:Ir,[Pr]:Rr,[Nr]:Lr,[Ur]:Dr,[Ir]:$i};function M0(i,t){function e(){let N=!1;const et=new he;let Z=null;const X=new he(0,0,0,0);return{setMask:function(ut){Z!==ut&&!N&&(i.colorMask(ut,ut,ut,ut),Z=ut)},setLocked:function(ut){N=ut},setClear:function(ut,it,Lt,te,xe){xe===!0&&(ut*=te,it*=te,Lt*=te),et.set(ut,it,Lt,te),X.equals(et)===!1&&(i.clearColor(ut,it,Lt,te),X.copy(et))},reset:function(){N=!1,Z=null,X.set(-1,0,0,0)}}}function n(){let N=!1,et=!1,Z=null,X=null,ut=null;return{setReversed:function(it){if(et!==it){const Lt=t.get("EXT_clip_control");et?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT);const te=ut;ut=null,this.setClear(te)}et=it},getReversed:function(){return et},setTest:function(it){it?dt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(it){Z!==it&&!N&&(i.depthMask(it),Z=it)},setFunc:function(it){if(et&&(it=y0[it]),X!==it){switch(it){case Rr:i.depthFunc(i.NEVER);break;case Pr:i.depthFunc(i.ALWAYS);break;case Lr:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case Dr:i.depthFunc(i.EQUAL);break;case Ir:i.depthFunc(i.GEQUAL);break;case Nr:i.depthFunc(i.GREATER);break;case Ur:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}X=it}},setLocked:function(it){N=it},setClear:function(it){ut!==it&&(et&&(it=1-it),i.clearDepth(it),ut=it)},reset:function(){N=!1,Z=null,X=null,ut=null,et=!1}}}function s(){let N=!1,et=null,Z=null,X=null,ut=null,it=null,Lt=null,te=null,xe=null;return{setTest:function(se){N||(se?dt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(se){et!==se&&!N&&(i.stencilMask(se),et=se)},setFunc:function(se,ze,Ue){(Z!==se||X!==ze||ut!==Ue)&&(i.stencilFunc(se,ze,Ue),Z=se,X=ze,ut=Ue)},setOp:function(se,ze,Ue){(it!==se||Lt!==ze||te!==Ue)&&(i.stencilOp(se,ze,Ue),it=se,Lt=ze,te=Ue)},setLocked:function(se){N=se},setClear:function(se){xe!==se&&(i.clearStencil(se),xe=se)},reset:function(){N=!1,et=null,Z=null,X=null,ut=null,it=null,Lt=null,te=null,xe=null}}}const o=new e,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,u=[],g=null,_=!1,m=null,p=null,w=null,x=null,y=null,D=null,R=null,A=new Zt(0,0,0),I=0,E=!1,S=null,P=null,O=null,B=null,k=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,st=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=st>=1):Y.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=st>=2);let pt=null,_t={};const St=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),Yt=new he().fromArray(St),J=new he().fromArray(Gt);function lt(N,et,Z,X){const ut=new Uint8Array(4),it=i.createTexture();i.bindTexture(N,it),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<Z;Lt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,X,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(et+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return it}const wt={};wt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),r.setFunc($i),rt(!1),Tt(tl),dt(i.CULL_FACE),L(qn);function dt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Dt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function kt(N,et){return d[N]!==et?(i.bindFramebuffer(N,et),d[N]=et,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=et),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=et),!0):!1}function Bt(N,et){let Z=u,X=!1;if(N){Z=f.get(et),Z===void 0&&(Z=[],f.set(et,Z));const ut=N.textures;if(Z.length!==ut.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let it=0,Lt=ut.length;it<Lt;it++)Z[it]=i.COLOR_ATTACHMENT0+it;Z.length=ut.length,X=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,X=!0);X&&i.drawBuffers(Z)}function Pt(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const nt={[li]:i.FUNC_ADD,[Fh]:i.FUNC_SUBTRACT,[Bh]:i.FUNC_REVERSE_SUBTRACT};nt[kh]=i.MIN,nt[zh]=i.MAX;const ct={[Hh]:i.ZERO,[Gh]:i.ONE,[Vh]:i.SRC_COLOR,[Ar]:i.SRC_ALPHA,[Zh]:i.SRC_ALPHA_SATURATE,[Yh]:i.DST_COLOR,[Xh]:i.DST_ALPHA,[Wh]:i.ONE_MINUS_SRC_COLOR,[Cr]:i.ONE_MINUS_SRC_ALPHA,[qh]:i.ONE_MINUS_DST_COLOR,[$h]:i.ONE_MINUS_DST_ALPHA,[Kh]:i.CONSTANT_COLOR,[jh]:i.ONE_MINUS_CONSTANT_COLOR,[Jh]:i.CONSTANT_ALPHA,[Qh]:i.ONE_MINUS_CONSTANT_ALPHA};function L(N,et,Z,X,ut,it,Lt,te,xe,se){if(N===qn){_===!0&&(Dt(i.BLEND),_=!1);return}if(_===!1&&(dt(i.BLEND),_=!0),N!==Oh){if(N!==m||se!==E){if((p!==li||y!==li)&&(i.blendEquation(i.FUNC_ADD),p=li,y=li),se)switch(N){case Gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case el:i.blendFunc(i.ONE,i.ONE);break;case nl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case il:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case el:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case il:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,x=null,D=null,R=null,A.set(0,0,0),I=0,m=N,E=se}return}ut=ut||et,it=it||Z,Lt=Lt||X,(et!==p||ut!==y)&&(i.blendEquationSeparate(nt[et],nt[ut]),p=et,y=ut),(Z!==w||X!==x||it!==D||Lt!==R)&&(i.blendFuncSeparate(ct[Z],ct[X],ct[it],ct[Lt]),w=Z,x=X,D=it,R=Lt),(te.equals(A)===!1||xe!==I)&&(i.blendColor(te.r,te.g,te.b,xe),A.copy(te),I=xe),m=N,E=!1}function At(N,et){N.side===an?Dt(i.CULL_FACE):dt(i.CULL_FACE);let Z=N.side===Be;et&&(Z=!Z),rt(Z),N.blending===Gi&&N.transparent===!1?L(qn):L(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),o.setMask(N.colorWrite);const X=N.stencilWrite;a.setTest(X),X&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),gt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(N){S!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),S=N)}function Tt(N){N!==Nh?(dt(i.CULL_FACE),N!==P&&(N===tl?i.cullFace(i.BACK):N===Uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),P=N}function Q(N){N!==O&&(V&&i.lineWidth(N),O=N)}function gt(N,et,Z){N?(dt(i.POLYGON_OFFSET_FILL),(B!==et||k!==Z)&&(i.polygonOffset(et,Z),B=et,k=Z)):Dt(i.POLYGON_OFFSET_FILL)}function F(N){N?dt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function b(N){N===void 0&&(N=i.TEXTURE0+j-1),pt!==N&&(i.activeTexture(N),pt=N)}function M(N,et,Z){Z===void 0&&(pt===null?Z=i.TEXTURE0+j-1:Z=pt);let X=_t[Z];X===void 0&&(X={type:void 0,texture:void 0},_t[Z]=X),(X.type!==N||X.texture!==et)&&(pt!==Z&&(i.activeTexture(Z),pt=Z),i.bindTexture(N,et||wt[N]),X.type=N,X.texture=et)}function U(){const N=_t[pt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function G(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function W(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Vt(N){Yt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Yt.copy(N))}function Rt(N){J.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),J.copy(N))}function Jt(N,et){let Z=c.get(et);Z===void 0&&(Z=new WeakMap,c.set(et,Z));let X=Z.get(N);X===void 0&&(X=i.getUniformBlockIndex(et,N.name),Z.set(N,X))}function mt(N,et){const X=c.get(et).get(N);l.get(et)!==X&&(i.uniformBlockBinding(et,X,N.__bindingPointIndex),l.set(et,X))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},pt=null,_t={},d={},f=new WeakMap,u=[],g=null,_=!1,m=null,p=null,w=null,x=null,y=null,D=null,R=null,A=new Zt(0,0,0),I=0,E=!1,S=null,P=null,O=null,B=null,k=null,Yt.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:dt,disable:Dt,bindFramebuffer:kt,drawBuffers:Bt,useProgram:Pt,setBlending:L,setMaterial:At,setFlipSided:rt,setCullFace:Tt,setLineWidth:Q,setPolygonOffset:gt,setScissorTest:F,activeTexture:b,bindTexture:M,unbindTexture:U,compressedTexImage2D:G,compressedTexImage3D:K,texImage2D:Ct,texImage3D:zt,updateUBOMapping:Jt,uniformBlockBinding:mt,texStorage2D:qt,texStorage3D:at,texSubImage2D:W,texSubImage3D:yt,compressedTexSubImage2D:ht,compressedTexSubImage3D:vt,scissor:Vt,viewport:Rt,reset:Wt}}function Kl(i,t,e,n){const s=S0(n);switch(e){case Nc:return i*t;case Oc:return i*t;case Fc:return i*t*2;case Bc:return i*t/s.components*s.byteLength;case Ca:return i*t/s.components*s.byteLength;case kc:return i*t*2/s.components*s.byteLength;case Ra:return i*t*2/s.components*s.byteLength;case Uc:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case Pa:return i*t*4/s.components*s.byteLength;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hr:case Vr:return Math.max(i,16)*Math.max(t,8)/4;case zr:case Gr:return Math.max(i,8)*Math.max(t,8)/2;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Kr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Jr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ta:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ea:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case na:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ia:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ra:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mo:case aa:case la:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zc:case ca:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ha:case da:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function S0(i){switch(i){case Nn:case Lc:return{byteLength:1,components:1};case bs:case Dc:case As:return{byteLength:2,components:1};case Ta:case Aa:return{byteLength:2,components:4};case fi:case wa:case Pn:return{byteLength:4,components:1};case Ic:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function b0(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,M){return u?new OffscreenCanvas(b,M):So("canvas")}function _(b,M,U){let G=1;const K=F(b);if((K.width>U||K.height>U)&&(G=U/Math.max(K.width,K.height)),G<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const W=Math.floor(G*K.width),yt=Math.floor(G*K.height);d===void 0&&(d=g(W,yt));const ht=M?g(W,yt):d;return ht.width=W,ht.height=yt,ht.getContext("2d").drawImage(b,0,0,W,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+W+"x"+yt+")."),ht}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),b;return b}function m(b){return b.generateMipmaps}function p(b){i.generateMipmap(b)}function w(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(b,M,U,G,K=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let W=M;if(M===i.RED&&(U===i.FLOAT&&(W=i.R32F),U===i.HALF_FLOAT&&(W=i.R16F),U===i.UNSIGNED_BYTE&&(W=i.R8)),M===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.R8UI),U===i.UNSIGNED_SHORT&&(W=i.R16UI),U===i.UNSIGNED_INT&&(W=i.R32UI),U===i.BYTE&&(W=i.R8I),U===i.SHORT&&(W=i.R16I),U===i.INT&&(W=i.R32I)),M===i.RG&&(U===i.FLOAT&&(W=i.RG32F),U===i.HALF_FLOAT&&(W=i.RG16F),U===i.UNSIGNED_BYTE&&(W=i.RG8)),M===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RG8UI),U===i.UNSIGNED_SHORT&&(W=i.RG16UI),U===i.UNSIGNED_INT&&(W=i.RG32UI),U===i.BYTE&&(W=i.RG8I),U===i.SHORT&&(W=i.RG16I),U===i.INT&&(W=i.RG32I)),M===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RGB8UI),U===i.UNSIGNED_SHORT&&(W=i.RGB16UI),U===i.UNSIGNED_INT&&(W=i.RGB32UI),U===i.BYTE&&(W=i.RGB8I),U===i.SHORT&&(W=i.RGB16I),U===i.INT&&(W=i.RGB32I)),M===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),U===i.UNSIGNED_INT&&(W=i.RGBA32UI),U===i.BYTE&&(W=i.RGBA8I),U===i.SHORT&&(W=i.RGBA16I),U===i.INT&&(W=i.RGBA32I)),M===i.RGB&&U===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),M===i.RGBA){const yt=K?Lo:ne.getTransfer(G);U===i.FLOAT&&(W=i.RGBA32F),U===i.HALF_FLOAT&&(W=i.RGBA16F),U===i.UNSIGNED_BYTE&&(W=yt===le?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function y(b,M){let U;return b?M===null||M===fi||M===Zi?U=i.DEPTH24_STENCIL8:M===Pn?U=i.DEPTH32F_STENCIL8:M===bs&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===fi||M===Zi?U=i.DEPTH_COMPONENT24:M===Pn?U=i.DEPTH_COMPONENT32F:M===bs&&(U=i.DEPTH_COMPONENT16),U}function D(b,M){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==dn&&b.minFilter!==mn?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function R(b){const M=b.target;M.removeEventListener("dispose",R),I(M),M.isVideoTexture&&h.delete(M)}function A(b){const M=b.target;M.removeEventListener("dispose",A),S(M)}function I(b){const M=n.get(b);if(M.__webglInit===void 0)return;const U=b.source,G=f.get(U);if(G){const K=G[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&E(b),Object.keys(G).length===0&&f.delete(U)}n.remove(b)}function E(b){const M=n.get(b);i.deleteTexture(M.__webglTexture);const U=b.source,G=f.get(U);delete G[M.__cacheKey],r.memory.textures--}function S(b){const M=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(M.__webglFramebuffer[G]))for(let K=0;K<M.__webglFramebuffer[G].length;K++)i.deleteFramebuffer(M.__webglFramebuffer[G][K]);else i.deleteFramebuffer(M.__webglFramebuffer[G]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[G])}else{if(Array.isArray(M.__webglFramebuffer))for(let G=0;G<M.__webglFramebuffer.length;G++)i.deleteFramebuffer(M.__webglFramebuffer[G]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let G=0;G<M.__webglColorRenderbuffer.length;G++)M.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[G]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const U=b.textures;for(let G=0,K=U.length;G<K;G++){const W=n.get(U[G]);W.__webglTexture&&(i.deleteTexture(W.__webglTexture),r.memory.textures--),n.remove(U[G])}n.remove(b)}let P=0;function O(){P=0}function B(){const b=P;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),P+=1,b}function k(b){const M=[];return M.push(b.wrapS),M.push(b.wrapT),M.push(b.wrapR||0),M.push(b.magFilter),M.push(b.minFilter),M.push(b.anisotropy),M.push(b.internalFormat),M.push(b.format),M.push(b.type),M.push(b.generateMipmaps),M.push(b.premultiplyAlpha),M.push(b.flipY),M.push(b.unpackAlignment),M.push(b.colorSpace),M.join()}function j(b,M){const U=n.get(b);if(b.isVideoTexture&&Q(b),b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){const G=b.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(U,b,M);return}}e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+M)}function V(b,M){const U=n.get(b);if(b.version>0&&U.__version!==b.version){J(U,b,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+M)}function st(b,M){const U=n.get(b);if(b.version>0&&U.__version!==b.version){J(U,b,M);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+M)}function Y(b,M){const U=n.get(b);if(b.version>0&&U.__version!==b.version){lt(U,b,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+M)}const pt={[Br]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[kr]:i.MIRRORED_REPEAT},_t={[dn]:i.NEAREST,[ld]:i.NEAREST_MIPMAP_NEAREST,[Ns]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Go]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},St={[ud]:i.NEVER,[_d]:i.ALWAYS,[fd]:i.LESS,[Gc]:i.LEQUAL,[pd]:i.EQUAL,[vd]:i.GEQUAL,[md]:i.GREATER,[gd]:i.NOTEQUAL};function Gt(b,M){if(M.type===Pn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===mn||M.magFilter===Go||M.magFilter===Ns||M.magFilter===di||M.minFilter===mn||M.minFilter===Go||M.minFilter===Ns||M.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,pt[M.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,pt[M.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,pt[M.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,_t[M.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,_t[M.minFilter]),M.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,St[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===dn||M.minFilter!==Ns&&M.minFilter!==di||M.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Yt(b,M){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",R));const G=M.source;let K=f.get(G);K===void 0&&(K={},f.set(G,K));const W=k(M);if(W!==b.__cacheKey){K[W]===void 0&&(K[W]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,U=!0),K[W].usedTimes++;const yt=K[b.__cacheKey];yt!==void 0&&(K[b.__cacheKey].usedTimes--,yt.usedTimes===0&&E(M)),b.__cacheKey=W,b.__webglTexture=K[W].texture}return U}function J(b,M,U){let G=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(G=i.TEXTURE_3D);const K=Yt(b,M),W=M.source;e.bindTexture(G,b.__webglTexture,i.TEXTURE0+U);const yt=n.get(W);if(W.version!==yt.__version||K===!0){e.activeTexture(i.TEXTURE0+U);const ht=ne.getPrimaries(ne.workingColorSpace),vt=M.colorSpace===Yn?null:ne.getPrimaries(M.colorSpace),qt=M.colorSpace===Yn||ht===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let at=_(M.image,!1,s.maxTextureSize);at=gt(M,at);const Ct=o.convert(M.format,M.colorSpace),zt=o.convert(M.type);let Vt=x(M.internalFormat,Ct,zt,M.colorSpace,M.isVideoTexture);Gt(G,M);let Rt;const Jt=M.mipmaps,mt=M.isVideoTexture!==!0,Wt=yt.__version===void 0||K===!0,N=W.dataReady,et=D(M,at);if(M.isDepthTexture)Vt=y(M.format===Ki,M.type),Wt&&(mt?e.texStorage2D(i.TEXTURE_2D,1,Vt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Vt,at.width,at.height,0,Ct,zt,null));else if(M.isDataTexture)if(Jt.length>0){mt&&Wt&&e.texStorage2D(i.TEXTURE_2D,et,Vt,Jt[0].width,Jt[0].height);for(let Z=0,X=Jt.length;Z<X;Z++)Rt=Jt[Z],mt?N&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Rt.width,Rt.height,Ct,zt,Rt.data):e.texImage2D(i.TEXTURE_2D,Z,Vt,Rt.width,Rt.height,0,Ct,zt,Rt.data);M.generateMipmaps=!1}else mt?(Wt&&e.texStorage2D(i.TEXTURE_2D,et,Vt,at.width,at.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,Ct,zt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,at.width,at.height,0,Ct,zt,at.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){mt&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,et,Vt,Jt[0].width,Jt[0].height,at.depth);for(let Z=0,X=Jt.length;Z<X;Z++)if(Rt=Jt[Z],M.format!==hn)if(Ct!==null)if(mt){if(N)if(M.layerUpdates.size>0){const ut=Kl(Rt.width,Rt.height,M.format,M.type);for(const it of M.layerUpdates){const Lt=Rt.data.subarray(it*ut/Rt.data.BYTES_PER_ELEMENT,(it+1)*ut/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,it,Rt.width,Rt.height,1,Ct,Lt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Rt.width,Rt.height,at.depth,Ct,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Vt,Rt.width,Rt.height,at.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Rt.width,Rt.height,at.depth,Ct,zt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Vt,Rt.width,Rt.height,at.depth,0,Ct,zt,Rt.data)}else{mt&&Wt&&e.texStorage2D(i.TEXTURE_2D,et,Vt,Jt[0].width,Jt[0].height);for(let Z=0,X=Jt.length;Z<X;Z++)Rt=Jt[Z],M.format!==hn?Ct!==null?mt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Rt.width,Rt.height,Ct,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Vt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?N&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Rt.width,Rt.height,Ct,zt,Rt.data):e.texImage2D(i.TEXTURE_2D,Z,Vt,Rt.width,Rt.height,0,Ct,zt,Rt.data)}else if(M.isDataArrayTexture)if(mt){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,et,Vt,at.width,at.height,at.depth),N)if(M.layerUpdates.size>0){const Z=Kl(at.width,at.height,M.format,M.type);for(const X of M.layerUpdates){const ut=at.data.subarray(X*Z/at.data.BYTES_PER_ELEMENT,(X+1)*Z/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,X,at.width,at.height,1,Ct,zt,ut)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Ct,zt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,at.width,at.height,at.depth,0,Ct,zt,at.data);else if(M.isData3DTexture)mt?(Wt&&e.texStorage3D(i.TEXTURE_3D,et,Vt,at.width,at.height,at.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Ct,zt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,at.width,at.height,at.depth,0,Ct,zt,at.data);else if(M.isFramebufferTexture){if(Wt)if(mt)e.texStorage2D(i.TEXTURE_2D,et,Vt,at.width,at.height);else{let Z=at.width,X=at.height;for(let ut=0;ut<et;ut++)e.texImage2D(i.TEXTURE_2D,ut,Vt,Z,X,0,Ct,zt,null),Z>>=1,X>>=1}}else if(Jt.length>0){if(mt&&Wt){const Z=F(Jt[0]);e.texStorage2D(i.TEXTURE_2D,et,Vt,Z.width,Z.height)}for(let Z=0,X=Jt.length;Z<X;Z++)Rt=Jt[Z],mt?N&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ct,zt,Rt):e.texImage2D(i.TEXTURE_2D,Z,Vt,Ct,zt,Rt);M.generateMipmaps=!1}else if(mt){if(Wt){const Z=F(at);e.texStorage2D(i.TEXTURE_2D,et,Vt,Z.width,Z.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,zt,at)}else e.texImage2D(i.TEXTURE_2D,0,Vt,Ct,zt,at);m(M)&&p(G),yt.__version=W.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function lt(b,M,U){if(M.image.length!==6)return;const G=Yt(b,M),K=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+U);const W=n.get(K);if(K.version!==W.__version||G===!0){e.activeTexture(i.TEXTURE0+U);const yt=ne.getPrimaries(ne.workingColorSpace),ht=M.colorSpace===Yn?null:ne.getPrimaries(M.colorSpace),vt=M.colorSpace===Yn||yt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const qt=M.isCompressedTexture||M.image[0].isCompressedTexture,at=M.image[0]&&M.image[0].isDataTexture,Ct=[];for(let X=0;X<6;X++)!qt&&!at?Ct[X]=_(M.image[X],!0,s.maxCubemapSize):Ct[X]=at?M.image[X].image:M.image[X],Ct[X]=gt(M,Ct[X]);const zt=Ct[0],Vt=o.convert(M.format,M.colorSpace),Rt=o.convert(M.type),Jt=x(M.internalFormat,Vt,Rt,M.colorSpace),mt=M.isVideoTexture!==!0,Wt=W.__version===void 0||G===!0,N=K.dataReady;let et=D(M,zt);Gt(i.TEXTURE_CUBE_MAP,M);let Z;if(qt){mt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,et,Jt,zt.width,zt.height);for(let X=0;X<6;X++){Z=Ct[X].mipmaps;for(let ut=0;ut<Z.length;ut++){const it=Z[ut];M.format!==hn?Vt!==null?mt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ut,0,0,it.width,it.height,Vt,it.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ut,Jt,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ut,0,0,it.width,it.height,Vt,Rt,it.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ut,Jt,it.width,it.height,0,Vt,Rt,it.data)}}}else{if(Z=M.mipmaps,mt&&Wt){Z.length>0&&et++;const X=F(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,et,Jt,X.width,X.height)}for(let X=0;X<6;X++)if(at){mt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Ct[X].width,Ct[X].height,Vt,Rt,Ct[X].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Jt,Ct[X].width,Ct[X].height,0,Vt,Rt,Ct[X].data);for(let ut=0;ut<Z.length;ut++){const Lt=Z[ut].image[X].image;mt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ut+1,0,0,Lt.width,Lt.height,Vt,Rt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ut+1,Jt,Lt.width,Lt.height,0,Vt,Rt,Lt.data)}}else{mt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Vt,Rt,Ct[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Jt,Vt,Rt,Ct[X]);for(let ut=0;ut<Z.length;ut++){const it=Z[ut];mt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ut+1,0,0,Vt,Rt,it.image[X]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,ut+1,Jt,Vt,Rt,it.image[X])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),W.__version=K.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function wt(b,M,U,G,K,W){const yt=o.convert(U.format,U.colorSpace),ht=o.convert(U.type),vt=x(U.internalFormat,yt,ht,U.colorSpace),qt=n.get(M),at=n.get(U);if(at.__renderTarget=M,!qt.__hasExternalTextures){const Ct=Math.max(1,M.width>>W),zt=Math.max(1,M.height>>W);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,W,vt,Ct,zt,M.depth,0,yt,ht,null):e.texImage2D(K,W,vt,Ct,zt,0,yt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),Tt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,K,at.__webglTexture,0,rt(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,K,at.__webglTexture,W),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(b,M,U){if(i.bindRenderbuffer(i.RENDERBUFFER,b),M.depthBuffer){const G=M.depthTexture,K=G&&G.isDepthTexture?G.type:null,W=y(M.stencilBuffer,K),yt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=rt(M);Tt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,W,M.width,M.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,W,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,W,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,b)}else{const G=M.textures;for(let K=0;K<G.length;K++){const W=G[K],yt=o.convert(W.format,W.colorSpace),ht=o.convert(W.type),vt=x(W.internalFormat,yt,ht,W.colorSpace),qt=rt(M);U&&Tt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,vt,M.width,M.height):Tt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,vt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,vt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(b,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const G=n.get(M.depthTexture);G.__renderTarget=M,(!G.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),j(M.depthTexture,0);const K=G.__webglTexture,W=rt(M);if(M.depthTexture.format===Vi)Tt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(M.depthTexture.format===Ki)Tt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function kt(b){const M=n.get(b),U=b.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==b.depthTexture){const G=b.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),G){const K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,G.removeEventListener("dispose",K)};G.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=G}if(b.depthTexture&&!M.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");Dt(M.__webglFramebuffer,b)}else if(U){M.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[G]),M.__webglDepthbuffer[G]===void 0)M.__webglDepthbuffer[G]=i.createRenderbuffer(),dt(M.__webglDepthbuffer[G],b,!1);else{const K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=M.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,W)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),dt(M.__webglDepthbuffer,b,!1);else{const G=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(b,M,U){const G=n.get(b);M!==void 0&&wt(G.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&kt(b)}function Pt(b){const M=b.texture,U=n.get(b),G=n.get(M);b.addEventListener("dispose",A);const K=b.textures,W=b.isWebGLCubeRenderTarget===!0,yt=K.length>1;if(yt||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=M.version,r.memory.textures++),W){U.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer[ht]=[];for(let vt=0;vt<M.mipmaps.length;vt++)U.__webglFramebuffer[ht][vt]=i.createFramebuffer()}else U.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer=[];for(let ht=0;ht<M.mipmaps.length;ht++)U.__webglFramebuffer[ht]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(yt)for(let ht=0,vt=K.length;ht<vt;ht++){const qt=n.get(K[ht]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),r.memory.textures++)}if(b.samples>0&&Tt(b)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ht=0;ht<K.length;ht++){const vt=K[ht];U.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[ht]);const qt=o.convert(vt.format,vt.colorSpace),at=o.convert(vt.type),Ct=x(vt.internalFormat,qt,at,vt.colorSpace,b.isXRRenderTarget===!0),zt=rt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Ct,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,U.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(U.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,M);for(let ht=0;ht<6;ht++)if(M.mipmaps&&M.mipmaps.length>0)for(let vt=0;vt<M.mipmaps.length;vt++)wt(U.__webglFramebuffer[ht][vt],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,vt);else wt(U.__webglFramebuffer[ht],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let ht=0,vt=K.length;ht<vt;ht++){const qt=K[ht],at=n.get(qt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),Gt(i.TEXTURE_2D,qt),wt(U.__webglFramebuffer,b,qt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),m(qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ht=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,G.__webglTexture),Gt(ht,M),M.mipmaps&&M.mipmaps.length>0)for(let vt=0;vt<M.mipmaps.length;vt++)wt(U.__webglFramebuffer[vt],b,M,i.COLOR_ATTACHMENT0,ht,vt);else wt(U.__webglFramebuffer,b,M,i.COLOR_ATTACHMENT0,ht,0);m(M)&&p(ht),e.unbindTexture()}b.depthBuffer&&kt(b)}function nt(b){const M=b.textures;for(let U=0,G=M.length;U<G;U++){const K=M[U];if(m(K)){const W=w(b),yt=n.get(K).__webglTexture;e.bindTexture(W,yt),p(W),e.unbindTexture()}}}const ct=[],L=[];function At(b){if(b.samples>0){if(Tt(b)===!1){const M=b.textures,U=b.width,G=b.height;let K=i.COLOR_BUFFER_BIT;const W=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(b),ht=M.length>1;if(ht)for(let vt=0;vt<M.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let vt=0;vt<M.length;vt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);const qt=n.get(M[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,U,G,0,0,U,G,K,i.NEAREST),l===!0&&(ct.length=0,L.length=0,ct.push(i.COLOR_ATTACHMENT0+vt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(ct.push(W),L.push(W),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let vt=0;vt<M.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);const qt=n.get(M[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const M=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function rt(b){return Math.min(s.maxSamples,b.samples)}function Tt(b){const M=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Q(b){const M=r.render.frame;h.get(b)!==M&&(h.set(b,M),b.update())}function gt(b,M){const U=b.colorSpace,G=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==Qi&&U!==Yn&&(ne.getTransfer(U)===le?(G!==hn||K!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),M}function F(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=j,this.setTexture2DArray=V,this.setTexture3D=st,this.setTextureCube=Y,this.rebindTextures=Bt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Tt}function E0(i,t){function e(n,s=Yn){let o;const r=ne.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Ta)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Aa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lc)return i.BYTE;if(n===Dc)return i.SHORT;if(n===bs)return i.UNSIGNED_SHORT;if(n===wa)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===As)return i.HALF_FLOAT;if(n===Nc)return i.ALPHA;if(n===Uc)return i.RGB;if(n===hn)return i.RGBA;if(n===Oc)return i.LUMINANCE;if(n===Fc)return i.LUMINANCE_ALPHA;if(n===Vi)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===Bc)return i.RED;if(n===Ca)return i.RED_INTEGER;if(n===kc)return i.RG;if(n===Ra)return i.RG_INTEGER;if(n===Pa)return i.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(r===le)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ho)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ho)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zr||n===Hr||n===Gr||n===Vr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===zr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wr||n===Xr||n===$r)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Wr||n===Xr)return r===le?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===$r)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yr||n===qr||n===Zr||n===Kr||n===jr||n===Jr||n===Qr||n===ta||n===ea||n===na||n===ia||n===sa||n===oa||n===ra)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Yr)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qr)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zr)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kr)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jr)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jr)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qr)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ta)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ea)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===na)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ia)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sa)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oa)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ra)return r===le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mo||n===aa||n===la)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===mo)return r===le?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===aa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===la)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zc||n===ca||n===ha||n===da)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===mo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===ca)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===da)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class w0 extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Xt extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const T0={type:"move"};class gr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const A0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class R0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ke,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Qn({vertexShader:A0,fragmentShader:C0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new bt(new ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class P0 extends gi{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null;const _=new R0,m=e.getContextAttributes();let p=null,w=null;const x=[],y=[],D=new tt;let R=null;const A=new Fe;A.viewport=new he;const I=new Fe;I.viewport=new he;const E=[A,I],S=new w0;let P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let lt=x[J];return lt===void 0&&(lt=new gr,x[J]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(J){let lt=x[J];return lt===void 0&&(lt=new gr,x[J]=lt),lt.getGripSpace()},this.getHand=function(J){let lt=x[J];return lt===void 0&&(lt=new gr,x[J]=lt),lt.getHandSpace()};function B(J){const lt=y.indexOf(J.inputSource);if(lt===-1)return;const wt=x[lt];wt!==void 0&&(wt.update(J.inputSource,J.frame,c||r),wt.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",j);for(let J=0;J<x.length;J++){const lt=y[J];lt!==null&&(y[J]=null,x[J].disconnect(lt))}P=null,O=null,_.reset(),t.setRenderTarget(p),u=null,f=null,d=null,s=null,w=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){const lt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new Kn(u.framebufferWidth,u.framebufferHeight,{format:hn,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let lt=null,wt=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=m.stencil?Ki:Vi,wt=m.stencil?Zi:fi);const Dt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:o};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Kn(f.textureWidth,f.textureHeight,{format:hn,type:Nn,depthTexture:new th(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(J){for(let lt=0;lt<J.removed.length;lt++){const wt=J.removed[lt],dt=y.indexOf(wt);dt>=0&&(y[dt]=null,x[dt].disconnect(wt))}for(let lt=0;lt<J.added.length;lt++){const wt=J.added[lt];let dt=y.indexOf(wt);if(dt===-1){for(let kt=0;kt<x.length;kt++)if(kt>=y.length){y.push(wt),dt=kt;break}else if(y[kt]===null){y[kt]=wt,dt=kt;break}if(dt===-1)break}const Dt=x[dt];Dt&&Dt.connect(wt)}}const V=new C,st=new C;function Y(J,lt,wt){V.setFromMatrixPosition(lt.matrixWorld),st.setFromMatrixPosition(wt.matrixWorld);const dt=V.distanceTo(st),Dt=lt.projectionMatrix.elements,kt=wt.projectionMatrix.elements,Bt=Dt[14]/(Dt[10]-1),Pt=Dt[14]/(Dt[10]+1),nt=(Dt[9]+1)/Dt[5],ct=(Dt[9]-1)/Dt[5],L=(Dt[8]-1)/Dt[0],At=(kt[8]+1)/kt[0],rt=Bt*L,Tt=Bt*At,Q=dt/(-L+At),gt=Q*-L;if(lt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(gt),J.translateZ(Q),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Dt[10]===-1)J.projectionMatrix.copy(lt.projectionMatrix),J.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const F=Bt+Q,b=Pt+Q,M=rt-gt,U=Tt+(dt-gt),G=nt*Pt/b*F,K=ct*Pt/b*F;J.projectionMatrix.makePerspective(M,U,G,K,F,b),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function pt(J,lt){lt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(lt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let lt=J.near,wt=J.far;_.texture!==null&&(_.depthNear>0&&(lt=_.depthNear),_.depthFar>0&&(wt=_.depthFar)),S.near=I.near=A.near=lt,S.far=I.far=A.far=wt,(P!==S.near||O!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,O=S.far),A.layers.mask=J.layers.mask|2,I.layers.mask=J.layers.mask|4,S.layers.mask=A.layers.mask|I.layers.mask;const dt=J.parent,Dt=S.cameras;pt(S,dt);for(let kt=0;kt<Dt.length;kt++)pt(Dt[kt],dt);Dt.length===2?Y(S,A,I):S.projectionMatrix.copy(A.projectionMatrix),_t(J,S,dt)};function _t(J,lt,wt){wt===null?J.matrix.copy(lt.matrixWorld):(J.matrix.copy(wt.matrixWorld),J.matrix.invert(),J.matrix.multiply(lt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(lt.projectionMatrix),J.projectionMatrixInverse.copy(lt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Mo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let St=null;function Gt(J,lt){if(h=lt.getViewerPose(c||r),g=lt,h!==null){const wt=h.views;u!==null&&(t.setRenderTargetFramebuffer(w,u.framebuffer),t.setRenderTarget(w));let dt=!1;wt.length!==S.cameras.length&&(S.cameras.length=0,dt=!0);for(let kt=0;kt<wt.length;kt++){const Bt=wt[kt];let Pt=null;if(u!==null)Pt=u.getViewport(Bt);else{const ct=d.getViewSubImage(f,Bt);Pt=ct.viewport,kt===0&&(t.setRenderTargetTextures(w,ct.colorTexture,f.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(w))}let nt=E[kt];nt===void 0&&(nt=new Fe,nt.layers.enable(kt),nt.viewport=new he,E[kt]=nt),nt.matrix.fromArray(Bt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Bt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),kt===0&&(S.matrix.copy(nt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),dt===!0&&S.cameras.push(nt)}const Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const kt=d.getDepthInformation(wt[0]);kt&&kt.isValid&&kt.texture&&_.init(t,kt,s.renderState)}}for(let wt=0;wt<x.length;wt++){const dt=y[wt],Dt=x[wt];dt!==null&&Dt!==void 0&&Dt.update(dt,lt,c||r)}St&&St(J,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}const Yt=new Jc;Yt.setAnimationLoop(Gt),this.setAnimationLoop=function(J){St=J},this.dispose=function(){}}}const oi=new vn,L0=new fe;function D0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Zc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),d(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,y)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),_(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Be&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Be&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const w=t.get(p),x=w.envMap,y=w.envMapRotation;x&&(m.envMap.value=x,oi.copy(y),oi.x*=-1,oi.y*=-1,oi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),m.envMapRotation.value.setFromMatrix4(L0.makeRotationFromEuler(oi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Be&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function I0(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){const y=x.program;n.uniformBlockBinding(w,y)}function c(w,x){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));const D=x.program;n.updateUBOMapping(w,D);const R=t.render.frame;o[w.id]!==R&&(f(w),o[w.id]=R)}function h(w){const x=d();w.__bindingPointIndex=x;const y=i.createBuffer(),D=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,D,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function d(){for(let w=0;w<a;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const x=s[w.id],y=w.uniforms,D=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let R=0,A=y.length;R<A;R++){const I=Array.isArray(y[R])?y[R]:[y[R]];for(let E=0,S=I.length;E<S;E++){const P=I[E];if(u(P,R,E,D)===!0){const O=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let k=0;for(let j=0;j<B.length;j++){const V=B[j],st=_(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,O+k,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,k),k+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,x,y,D){const R=w.value,A=x+"_"+y;if(D[A]===void 0)return typeof R=="number"||typeof R=="boolean"?D[A]=R:D[A]=R.clone(),!0;{const I=D[A];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return D[A]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function g(w){const x=w.uniforms;let y=0;const D=16;for(let A=0,I=x.length;A<I;A++){const E=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,P=E.length;S<P;S++){const O=E[S],B=Array.isArray(O.value)?O.value:[O.value];for(let k=0,j=B.length;k<j;k++){const V=B[k],st=_(V),Y=y%D,pt=Y%st.boundary,_t=Y+pt;y+=pt,_t!==0&&D-_t<st.storage&&(y+=D-_t),O.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=st.storage}}}const R=y%D;return R>0&&(y+=D-R),w.__size=y,w.__cache={},this}function _(w){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function m(w){const x=w.target;x.removeEventListener("dispose",m);const y=r.indexOf(x.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete o[x.id]}function p(){for(const w in s)i.deleteBuffer(s[w]);r=[],s={},o={}}return{bind:l,update:c,dispose:p}}class N0{constructor(t={}){const{canvas:e=Md(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const w=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Re,this.toneMapping=Dn,this.toneMappingExposure=1;const y=this;let D=!1,R=0,A=0,I=null,E=-1,S=null;const P=new he,O=new he;let B=null;const k=new Zt(0);let j=0,V=e.width,st=e.height,Y=1,pt=null,_t=null;const St=new he(0,0,V,st),Gt=new he(0,0,V,st);let Yt=!1;const J=new Da;let lt=!1,wt=!1;const dt=new fe,Dt=new fe,kt=new C,Bt=new he,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function ct(){return I===null?Y:1}let L=n;function At(T,z){return e.getContext(T,z)}try{const T={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ea}`),e.addEventListener("webglcontextlost",X,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",it,!1),L===null){const z="webgl2";if(L=At(z,T),L===null)throw At(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let rt,Tt,Q,gt,F,b,M,U,G,K,W,yt,ht,vt,qt,at,Ct,zt,Vt,Rt,Jt,mt,Wt,N;function et(){rt=new kp(L),rt.init(),mt=new E0(L,rt),Tt=new Ip(L,rt,t,mt),Q=new M0(L,rt),Tt.reverseDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),gt=new Gp(L),F=new r0,b=new b0(L,rt,Q,F,Tt,mt,gt),M=new Up(y),U=new Bp(y),G=new qd(L),Wt=new Lp(L,G),K=new zp(L,G,gt,Wt),W=new Wp(L,K,G,gt),Vt=new Vp(L,Tt,b),at=new Np(F),yt=new o0(y,M,U,rt,Tt,Wt,at),ht=new D0(y,F),vt=new l0,qt=new p0(rt),zt=new Pp(y,M,U,Q,W,u,l),Ct=new x0(y,W,Tt),N=new I0(L,gt,Tt,Q),Rt=new Dp(L,rt,gt),Jt=new Hp(L,rt,gt),gt.programs=yt.programs,y.capabilities=Tt,y.extensions=rt,y.properties=F,y.renderLists=vt,y.shadowMap=Ct,y.state=Q,y.info=gt}et();const Z=new P0(y,L);this.xr=Z,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const T=rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(T){T!==void 0&&(Y=T,this.setSize(V,st,!1))},this.getSize=function(T){return T.set(V,st)},this.setSize=function(T,z,$=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,st=z,e.width=Math.floor(T*Y),e.height=Math.floor(z*Y),$===!0&&(e.style.width=T+"px",e.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(V*Y,st*Y).floor()},this.setDrawingBufferSize=function(T,z,$){V=T,st=z,Y=$,e.width=Math.floor(T*$),e.height=Math.floor(z*$),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(St)},this.setViewport=function(T,z,$,q){T.isVector4?St.set(T.x,T.y,T.z,T.w):St.set(T,z,$,q),Q.viewport(P.copy(St).multiplyScalar(Y).round())},this.getScissor=function(T){return T.copy(Gt)},this.setScissor=function(T,z,$,q){T.isVector4?Gt.set(T.x,T.y,T.z,T.w):Gt.set(T,z,$,q),Q.scissor(O.copy(Gt).multiplyScalar(Y).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(T){Q.setScissorTest(Yt=T)},this.setOpaqueSort=function(T){pt=T},this.setTransparentSort=function(T){_t=T},this.getClearColor=function(T){return T.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(T=!0,z=!0,$=!0){let q=0;if(T){let H=!1;if(I!==null){const ft=I.texture.format;H=ft===Pa||ft===Ra||ft===Ca}if(H){const ft=I.texture.type,Et=ft===Nn||ft===fi||ft===bs||ft===Zi||ft===Ta||ft===Aa,It=zt.getClearColor(),Nt=zt.getClearAlpha(),$t=It.r,Kt=It.g,Ut=It.b;Et?(g[0]=$t,g[1]=Kt,g[2]=Ut,g[3]=Nt,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=$t,_[1]=Kt,_[2]=Ut,_[3]=Nt,L.clearBufferiv(L.COLOR,0,_))}else q|=L.COLOR_BUFFER_BIT}z&&(q|=L.DEPTH_BUFFER_BIT),$&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",X,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",it,!1),vt.dispose(),qt.dispose(),F.dispose(),M.dispose(),U.dispose(),W.dispose(),Wt.dispose(),N.dispose(),yt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ps),Z.removeEventListener("sessionend",en),xn.stop()};function X(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const T=gt.autoReset,z=Ct.enabled,$=Ct.autoUpdate,q=Ct.needsUpdate,H=Ct.type;et(),gt.autoReset=T,Ct.enabled=z,Ct.autoUpdate=$,Ct.needsUpdate=q,Ct.type=H}function it(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Lt(T){const z=T.target;z.removeEventListener("dispose",Lt),te(z)}function te(T){xe(T),F.remove(T)}function xe(T){const z=F.get(T).programs;z!==void 0&&(z.forEach(function($){yt.releaseProgram($)}),T.isShaderMaterial&&yt.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,$,q,H,ft){z===null&&(z=Pt);const Et=H.isMesh&&H.matrixWorld.determinant()<0,It=Th(T,z,$,q,H);Q.setMaterial(q,Et);let Nt=$.index,$t=1;if(q.wireframe===!0){if(Nt=K.getWireframeAttribute($),Nt===void 0)return;$t=2}const Kt=$.drawRange,Ut=$.attributes.position;let ie=Kt.start*$t,ue=(Kt.start+Kt.count)*$t;ft!==null&&(ie=Math.max(ie,ft.start*$t),ue=Math.min(ue,(ft.start+ft.count)*$t)),Nt!==null?(ie=Math.max(ie,0),ue=Math.min(ue,Nt.count)):Ut!=null&&(ie=Math.max(ie,0),ue=Math.min(ue,Ut.count));const pe=ue-ie;if(pe<0||pe===1/0)return;Wt.setup(H,q,It,$,Nt);let He,re=Rt;if(Nt!==null&&(He=G.get(Nt),re=Jt,re.setIndex(He)),H.isMesh)q.wireframe===!0?(Q.setLineWidth(q.wireframeLinewidth*ct()),re.setMode(L.LINES)):re.setMode(L.TRIANGLES);else if(H.isLine){let Ft=q.linewidth;Ft===void 0&&(Ft=1),Q.setLineWidth(Ft*ct()),H.isLineSegments?re.setMode(L.LINES):H.isLineLoop?re.setMode(L.LINE_LOOP):re.setMode(L.LINE_STRIP)}else H.isPoints?re.setMode(L.POINTS):H.isSprite&&re.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)re.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))re.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ft=H._multiDrawStarts,yn=H._multiDrawCounts,ae=H._multiDrawCount,nn=Nt?G.get(Nt).bytesPerElement:1,vi=F.get(q).currentProgram.getUniforms();for(let Xe=0;Xe<ae;Xe++)vi.setValue(L,"_gl_DrawID",Xe),re.render(Ft[Xe]/nn,yn[Xe])}else if(H.isInstancedMesh)re.renderInstances(ie,pe,H.count);else if($.isInstancedBufferGeometry){const Ft=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,yn=Math.min($.instanceCount,Ft);re.renderInstances(ie,pe,yn)}else re.render(ie,pe)};function se(T,z,$){T.transparent===!0&&T.side===an&&T.forceSinglePass===!1?(T.side=Be,T.needsUpdate=!0,Ds(T,z,$),T.side=Zn,T.needsUpdate=!0,Ds(T,z,$),T.side=an):Ds(T,z,$)}this.compile=function(T,z,$=null){$===null&&($=T),p=qt.get($),p.init(z),x.push(p),$.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),T!==$&&T.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const q=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ft=H.material;if(ft)if(Array.isArray(ft))for(let Et=0;Et<ft.length;Et++){const It=ft[Et];se(It,$,H),q.add(It)}else se(ft,$,H),q.add(ft)}),x.pop(),p=null,q},this.compileAsync=function(T,z,$=null){const q=this.compile(T,z,$);return new Promise(H=>{function ft(){if(q.forEach(function(Et){F.get(Et).currentProgram.isReady()&&q.delete(Et)}),q.size===0){H(T);return}setTimeout(ft,10)}rt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ze=null;function Ue(T){ze&&ze(T)}function Ps(){xn.stop()}function en(){xn.start()}const xn=new Jc;xn.setAnimationLoop(Ue),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(T){ze=T,Z.setAnimationLoop(T),T===null?xn.stop():xn.start()},Z.addEventListener("sessionstart",Ps),Z.addEventListener("sessionend",en),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(z),z=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,z,I),p=qt.get(T,x.length),p.init(z),x.push(p),Dt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),J.setFromProjectionMatrix(Dt),wt=this.localClippingEnabled,lt=at.init(this.clippingPlanes,wt),m=vt.get(T,w.length),m.init(),w.push(m),Z.enabled===!0&&Z.isPresenting===!0){const ft=y.xr.getDepthSensingMesh();ft!==null&&zo(ft,z,-1/0,y.sortObjects)}zo(T,z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(pt,_t),nt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,nt&&zt.addToRenderList(m,T),this.info.render.frame++,lt===!0&&at.beginShadows();const $=p.state.shadowsArray;Ct.render($,T,z),lt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,H=m.transmissive;if(p.setupLights(),z.isArrayCamera){const ft=z.cameras;if(H.length>0)for(let Et=0,It=ft.length;Et<It;Et++){const Nt=ft[Et];$a(q,H,T,Nt)}nt&&zt.render(T);for(let Et=0,It=ft.length;Et<It;Et++){const Nt=ft[Et];Xa(m,T,Nt,Nt.viewport)}}else H.length>0&&$a(q,H,T,z),nt&&zt.render(T),Xa(m,T,z);I!==null&&(b.updateMultisampleRenderTarget(I),b.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(y,T,z),Wt.resetDefaultState(),E=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],lt===!0&&at.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function zo(T,z,$,q){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||J.intersectsSprite(T)){q&&Bt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Dt);const Et=W.update(T),It=T.material;It.visible&&m.push(T,Et,It,$,Bt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||J.intersectsObject(T))){const Et=W.update(T),It=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Bt.copy(T.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Bt.copy(Et.boundingSphere.center)),Bt.applyMatrix4(T.matrixWorld).applyMatrix4(Dt)),Array.isArray(It)){const Nt=Et.groups;for(let $t=0,Kt=Nt.length;$t<Kt;$t++){const Ut=Nt[$t],ie=It[Ut.materialIndex];ie&&ie.visible&&m.push(T,Et,ie,$,Bt.z,Ut)}}else It.visible&&m.push(T,Et,It,$,Bt.z,null)}}const ft=T.children;for(let Et=0,It=ft.length;Et<It;Et++)zo(ft[Et],z,$,q)}function Xa(T,z,$,q){const H=T.opaque,ft=T.transmissive,Et=T.transparent;p.setupLightsView($),lt===!0&&at.setGlobalState(y.clippingPlanes,$),q&&Q.viewport(P.copy(q)),H.length>0&&Ls(H,z,$),ft.length>0&&Ls(ft,z,$),Et.length>0&&Ls(Et,z,$),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function $a(T,z,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Kn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?As:Nn,minFilter:di,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const ft=p.state.transmissionRenderTarget[q.id],Et=q.viewport||P;ft.setSize(Et.z,Et.w);const It=y.getRenderTarget();y.setRenderTarget(ft),y.getClearColor(k),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),nt&&zt.render($);const Nt=y.toneMapping;y.toneMapping=Dn;const $t=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),lt===!0&&at.setGlobalState(y.clippingPlanes,q),Ls(T,$,q),b.updateMultisampleRenderTarget(ft),b.updateRenderTargetMipmap(ft),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Ut=0,ie=z.length;Ut<ie;Ut++){const ue=z[Ut],pe=ue.object,He=ue.geometry,re=ue.material,Ft=ue.group;if(re.side===an&&pe.layers.test(q.layers)){const yn=re.side;re.side=Be,re.needsUpdate=!0,Ya(pe,$,q,He,re,Ft),re.side=yn,re.needsUpdate=!0,Kt=!0}}Kt===!0&&(b.updateMultisampleRenderTarget(ft),b.updateRenderTargetMipmap(ft))}y.setRenderTarget(It),y.setClearColor(k,j),$t!==void 0&&(q.viewport=$t),y.toneMapping=Nt}function Ls(T,z,$){const q=z.isScene===!0?z.overrideMaterial:null;for(let H=0,ft=T.length;H<ft;H++){const Et=T[H],It=Et.object,Nt=Et.geometry,$t=q===null?Et.material:q,Kt=Et.group;It.layers.test($.layers)&&Ya(It,z,$,Nt,$t,Kt)}}function Ya(T,z,$,q,H,ft){T.onBeforeRender(y,z,$,q,H,ft),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(y,z,$,q,T,ft),H.transparent===!0&&H.side===an&&H.forceSinglePass===!1?(H.side=Be,H.needsUpdate=!0,y.renderBufferDirect($,z,q,H,T,ft),H.side=Zn,H.needsUpdate=!0,y.renderBufferDirect($,z,q,H,T,ft),H.side=an):y.renderBufferDirect($,z,q,H,T,ft),T.onAfterRender(y,z,$,q,H,ft)}function Ds(T,z,$){z.isScene!==!0&&(z=Pt);const q=F.get(T),H=p.state.lights,ft=p.state.shadowsArray,Et=H.state.version,It=yt.getParameters(T,H.state,ft,z,$),Nt=yt.getProgramCacheKey(It);let $t=q.programs;q.environment=T.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(T.isMeshStandardMaterial?U:M).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,$t===void 0&&(T.addEventListener("dispose",Lt),$t=new Map,q.programs=$t);let Kt=$t.get(Nt);if(Kt!==void 0){if(q.currentProgram===Kt&&q.lightsStateVersion===Et)return Za(T,It),Kt}else It.uniforms=yt.getUniforms(T),T.onBeforeCompile(It,y),Kt=yt.acquireProgram(It,Nt),$t.set(Nt,Kt),q.uniforms=It.uniforms;const Ut=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=at.uniform),Za(T,It),q.needsLights=Ch(T),q.lightsStateVersion=Et,q.needsLights&&(Ut.ambientLightColor.value=H.state.ambient,Ut.lightProbe.value=H.state.probe,Ut.directionalLights.value=H.state.directional,Ut.directionalLightShadows.value=H.state.directionalShadow,Ut.spotLights.value=H.state.spot,Ut.spotLightShadows.value=H.state.spotShadow,Ut.rectAreaLights.value=H.state.rectArea,Ut.ltc_1.value=H.state.rectAreaLTC1,Ut.ltc_2.value=H.state.rectAreaLTC2,Ut.pointLights.value=H.state.point,Ut.pointLightShadows.value=H.state.pointShadow,Ut.hemisphereLights.value=H.state.hemi,Ut.directionalShadowMap.value=H.state.directionalShadowMap,Ut.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ut.spotShadowMap.value=H.state.spotShadowMap,Ut.spotLightMatrix.value=H.state.spotLightMatrix,Ut.spotLightMap.value=H.state.spotLightMap,Ut.pointShadowMap.value=H.state.pointShadowMap,Ut.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=Kt,q.uniformsList=null,Kt}function qa(T){if(T.uniformsList===null){const z=T.currentProgram.getUniforms();T.uniformsList=vo.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Za(T,z){const $=F.get(T);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Th(T,z,$,q,H){z.isScene!==!0&&(z=Pt),b.resetTextureUnits();const ft=z.fog,Et=q.isMeshStandardMaterial?z.environment:null,It=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Qi,Nt=(q.isMeshStandardMaterial?U:M).get(q.envMap||Et),$t=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Kt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ut=!!$.morphAttributes.position,ie=!!$.morphAttributes.normal,ue=!!$.morphAttributes.color;let pe=Dn;q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(pe=y.toneMapping);const He=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,re=He!==void 0?He.length:0,Ft=F.get(q),yn=p.state.lights;if(lt===!0&&(wt===!0||T!==S)){const qe=T===S&&q.id===E;at.setState(q,T,qe)}let ae=!1;q.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==yn.state.version||Ft.outputColorSpace!==It||H.isBatchedMesh&&Ft.batching===!1||!H.isBatchedMesh&&Ft.batching===!0||H.isBatchedMesh&&Ft.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ft.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ft.instancing===!1||!H.isInstancedMesh&&Ft.instancing===!0||H.isSkinnedMesh&&Ft.skinning===!1||!H.isSkinnedMesh&&Ft.skinning===!0||H.isInstancedMesh&&Ft.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ft.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ft.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ft.instancingMorph===!1&&H.morphTexture!==null||Ft.envMap!==Nt||q.fog===!0&&Ft.fog!==ft||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==at.numPlanes||Ft.numIntersection!==at.numIntersection)||Ft.vertexAlphas!==$t||Ft.vertexTangents!==Kt||Ft.morphTargets!==Ut||Ft.morphNormals!==ie||Ft.morphColors!==ue||Ft.toneMapping!==pe||Ft.morphTargetsCount!==re)&&(ae=!0):(ae=!0,Ft.__version=q.version);let nn=Ft.currentProgram;ae===!0&&(nn=Ds(q,z,H));let vi=!1,Xe=!1,os=!1;const me=nn.getUniforms(),fn=Ft.uniforms;if(Q.useProgram(nn.program)&&(vi=!0,Xe=!0,os=!0),q.id!==E&&(E=q.id,Xe=!0),vi||S!==T){Q.buffers.depth.getReversed()?(dt.copy(T.projectionMatrix),bd(dt),Ed(dt),me.setValue(L,"projectionMatrix",dt)):me.setValue(L,"projectionMatrix",T.projectionMatrix),me.setValue(L,"viewMatrix",T.matrixWorldInverse);const On=me.map.cameraPosition;On!==void 0&&On.setValue(L,kt.setFromMatrixPosition(T.matrixWorld)),Tt.logarithmicDepthBuffer&&me.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&me.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Xe=!0,os=!0)}if(H.isSkinnedMesh){me.setOptional(L,H,"bindMatrix"),me.setOptional(L,H,"bindMatrixInverse");const qe=H.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),me.setValue(L,"boneTexture",qe.boneTexture,b))}H.isBatchedMesh&&(me.setOptional(L,H,"batchingTexture"),me.setValue(L,"batchingTexture",H._matricesTexture,b),me.setOptional(L,H,"batchingIdTexture"),me.setValue(L,"batchingIdTexture",H._indirectTexture,b),me.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&me.setValue(L,"batchingColorTexture",H._colorsTexture,b));const rs=$.morphAttributes;if((rs.position!==void 0||rs.normal!==void 0||rs.color!==void 0)&&Vt.update(H,$,nn),(Xe||Ft.receiveShadow!==H.receiveShadow)&&(Ft.receiveShadow=H.receiveShadow,me.setValue(L,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(fn.envMap.value=Nt,fn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(fn.envMapIntensity.value=z.environmentIntensity),Xe&&(me.setValue(L,"toneMappingExposure",y.toneMappingExposure),Ft.needsLights&&Ah(fn,os),ft&&q.fog===!0&&ht.refreshFogUniforms(fn,ft),ht.refreshMaterialUniforms(fn,q,Y,st,p.state.transmissionRenderTarget[T.id]),vo.upload(L,qa(Ft),fn,b)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(vo.upload(L,qa(Ft),fn,b),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&me.setValue(L,"center",H.center),me.setValue(L,"modelViewMatrix",H.modelViewMatrix),me.setValue(L,"normalMatrix",H.normalMatrix),me.setValue(L,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const qe=q.uniformsGroups;for(let On=0,Fn=qe.length;On<Fn;On++){const Ka=qe[On];N.update(Ka,nn),N.bind(Ka,nn)}}return nn}function Ah(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Ch(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,z,$){F.get(T.texture).__webglTexture=z,F.get(T.depthTexture).__webglTexture=$;const q=F.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=$===void 0,q.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,z){const $=F.get(T);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,$=0){I=T,R=z,A=$;let q=!0,H=null,ft=!1,Et=!1;if(T){const Nt=F.get(T);if(Nt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(Nt.__webglFramebuffer===void 0)b.setupRenderTarget(T);else if(Nt.__hasExternalTextures)b.rebindTextures(T,F.get(T.texture).__webglTexture,F.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ut=T.depthTexture;if(Nt.__boundDepthTexture!==Ut){if(Ut!==null&&F.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(T)}}const $t=T.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Et=!0);const Kt=F.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Kt[z])?H=Kt[z][$]:H=Kt[z],ft=!0):T.samples>0&&b.useMultisampledRTT(T)===!1?H=F.get(T).__webglMultisampledFramebuffer:Array.isArray(Kt)?H=Kt[$]:H=Kt,P.copy(T.viewport),O.copy(T.scissor),B=T.scissorTest}else P.copy(St).multiplyScalar(Y).floor(),O.copy(Gt).multiplyScalar(Y).floor(),B=Yt;if(Q.bindFramebuffer(L.FRAMEBUFFER,H)&&q&&Q.drawBuffers(T,H),Q.viewport(P),Q.scissor(O),Q.setScissorTest(B),ft){const Nt=F.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,Nt.__webglTexture,$)}else if(Et){const Nt=F.get(T.texture),$t=z||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Nt.__webglTexture,$||0,$t)}E=-1},this.readRenderTargetPixels=function(T,z,$,q,H,ft,Et){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=F.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(It=It[Et]),It){Q.bindFramebuffer(L.FRAMEBUFFER,It);try{const Nt=T.texture,$t=Nt.format,Kt=Nt.type;if(!Tt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-q&&$>=0&&$<=T.height-H&&L.readPixels(z,$,q,H,mt.convert($t),mt.convert(Kt),ft)}finally{const Nt=I!==null?F.get(I).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(T,z,$,q,H,ft,Et){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=F.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(It=It[Et]),It){const Nt=T.texture,$t=Nt.format,Kt=Nt.type;if(!Tt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=T.width-q&&$>=0&&$<=T.height-H){Q.bindFramebuffer(L.FRAMEBUFFER,It);const Ut=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ut),L.bufferData(L.PIXEL_PACK_BUFFER,ft.byteLength,L.STREAM_READ),L.readPixels(z,$,q,H,mt.convert($t),mt.convert(Kt),0);const ie=I!==null?F.get(I).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,ie);const ue=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Sd(L,ue,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ut),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ft),L.deleteBuffer(Ut),L.deleteSync(ue),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,z=null,$=0){T.isTexture!==!0&&(vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,T=arguments[1]);const q=Math.pow(2,-$),H=Math.floor(T.image.width*q),ft=Math.floor(T.image.height*q),Et=z!==null?z.x:0,It=z!==null?z.y:0;b.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,$,0,0,Et,It,H,ft),Q.unbindTexture()},this.copyTextureToTexture=function(T,z,$=null,q=null,H=0){T.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1],z=arguments[2],H=arguments[3]||0,$=null);let ft,Et,It,Nt,$t,Kt,Ut,ie,ue;const pe=T.isCompressedTexture?T.mipmaps[H]:T.image;$!==null?(ft=$.max.x-$.min.x,Et=$.max.y-$.min.y,It=$.isBox3?$.max.z-$.min.z:1,Nt=$.min.x,$t=$.min.y,Kt=$.isBox3?$.min.z:0):(ft=pe.width,Et=pe.height,It=pe.depth||1,Nt=0,$t=0,Kt=0),q!==null?(Ut=q.x,ie=q.y,ue=q.z):(Ut=0,ie=0,ue=0);const He=mt.convert(z.format),re=mt.convert(z.type);let Ft;z.isData3DTexture?(b.setTexture3D(z,0),Ft=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(b.setTexture2DArray(z,0),Ft=L.TEXTURE_2D_ARRAY):(b.setTexture2D(z,0),Ft=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);const yn=L.getParameter(L.UNPACK_ROW_LENGTH),ae=L.getParameter(L.UNPACK_IMAGE_HEIGHT),nn=L.getParameter(L.UNPACK_SKIP_PIXELS),vi=L.getParameter(L.UNPACK_SKIP_ROWS),Xe=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,pe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Nt),L.pixelStorei(L.UNPACK_SKIP_ROWS,$t),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Kt);const os=T.isDataArrayTexture||T.isData3DTexture,me=z.isDataArrayTexture||z.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const fn=F.get(T),rs=F.get(z),qe=F.get(fn.__renderTarget),On=F.get(rs.__renderTarget);Q.bindFramebuffer(L.READ_FRAMEBUFFER,qe.__webglFramebuffer),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Fn=0;Fn<It;Fn++)os&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,F.get(T).__webglTexture,H,Kt+Fn),T.isDepthTexture?(me&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,F.get(z).__webglTexture,H,ue+Fn),L.blitFramebuffer(Nt,$t,ft,Et,Ut,ie,ft,Et,L.DEPTH_BUFFER_BIT,L.NEAREST)):me?L.copyTexSubImage3D(Ft,H,Ut,ie,ue+Fn,Nt,$t,ft,Et):L.copyTexSubImage2D(Ft,H,Ut,ie,ue+Fn,Nt,$t,ft,Et);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else me?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Ft,H,Ut,ie,ue,ft,Et,It,He,re,pe.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Ft,H,Ut,ie,ue,ft,Et,It,He,pe.data):L.texSubImage3D(Ft,H,Ut,ie,ue,ft,Et,It,He,re,pe):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,H,Ut,ie,ft,Et,He,re,pe.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,H,Ut,ie,pe.width,pe.height,He,pe.data):L.texSubImage2D(L.TEXTURE_2D,H,Ut,ie,ft,Et,He,re,pe);L.pixelStorei(L.UNPACK_ROW_LENGTH,yn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ae),L.pixelStorei(L.UNPACK_SKIP_PIXELS,nn),L.pixelStorei(L.UNPACK_SKIP_ROWS,vi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xe),H===0&&z.generateMipmaps&&L.generateMipmap(Ft),Q.unbindTexture()},this.copyTextureToTexture3D=function(T,z,$=null,q=null,H=0){return T.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,q=arguments[1]||null,T=arguments[2],z=arguments[3],H=arguments[4]||0),vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,z,$,q,H)},this.initRenderTarget=function(T){F.get(T).__webglFramebuffer===void 0&&b.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?b.setTextureCube(T,0):T.isData3DTexture?b.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?b.setTexture2DArray(T,0):b.setTexture2D(T,0),Q.unbindTexture()},this.resetState=function(){R=0,A=0,I=null,Q.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}class Na{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=n}clone(){return new Na(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class oh extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class rh extends es{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const bo=new C,Eo=new C,jl=new fe,fs=new Io,eo=new Do,vr=new C,Jl=new C;class U0 extends ye{constructor(t=new Ne,e=new rh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)bo.fromBufferAttribute(e,s-1),Eo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=bo.distanceTo(Eo);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=o,t.ray.intersectsSphere(eo)===!1)return;jl.copy(s).invert(),fs.copy(t.ray).applyMatrix4(jl);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let _=u,m=g-1;_<m;_+=c){const p=h.getX(_),w=h.getX(_+1),x=no(this,t,fs,l,p,w);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(u),p=no(this,t,fs,l,_,m);p&&e.push(p)}}else{const u=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let _=u,m=g-1;_<m;_+=c){const p=no(this,t,fs,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=no(this,t,fs,l,g-1,u);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function no(i,t,e,n,s,o){const r=i.geometry.attributes.position;if(bo.fromBufferAttribute(r,s),Eo.fromBufferAttribute(r,o),e.distanceSqToSegment(bo,Eo,vr,Jl)>n)return;vr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(vr);if(!(l<t.near||l>t.far))return{distance:l,point:Jl.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Ql=new C,tc=new C;class O0 extends U0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)Ql.fromBufferAttribute(e,s),tc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ql.distanceTo(tc);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ss extends ke{constructor(t,e,n,s,o,r,a,l,c){super(t,e,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _n{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const h=n[s],f=n[s+1]-h,u=(r-h)/f;return(s+u)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new tt:new C);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new C,s=[],o=[],r=[],a=new C,l=new fe;for(let u=0;u<=t;u++){const g=u/t;s[u]=this.getTangentAt(g,new C)}o[0]=new C,r[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let u=1;u<=t;u++){if(o[u]=o[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(be(s[u-1].dot(s[u]),-1,1));o[u].applyMatrix4(l.makeRotationAxis(a,g))}r[u].crossVectors(s[u],o[u])}if(e===!0){let u=Math.acos(be(o[0].dot(o[t]),-1,1));u/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(u=-u);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ua extends _n{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new tt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class F0 extends Ua{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Oa(){let i=0,t=0,e=0,n=0;function s(o,r,a,l){i=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,d){let f=(r-o)/c-(a-o)/(c+h)+(a-r)/h,u=(a-r)/h-(l-r)/(h+d)+(l-a)/d;f*=h,u*=h,s(r,a,f,u)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const io=new C,_r=new Oa,xr=new Oa,yr=new Oa;class pa extends _n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(io.subVectors(s[0],s[1]).add(s[0]),c=io);const d=s[a%o],f=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(io.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=io),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),_r.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,_,m),xr.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,_,m),yr.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(_r.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),xr.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),yr.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(_r.calc(l),xr.calc(l),yr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ec(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*i+e}function B0(i,t){const e=1-i;return e*e*t}function k0(i,t){return 2*(1-i)*i*t}function z0(i,t){return i*i*t}function ys(i,t,e,n){return B0(i,t)+k0(i,e)+z0(i,n)}function H0(i,t){const e=1-i;return e*e*e*t}function G0(i,t){const e=1-i;return 3*e*e*i*t}function V0(i,t){return 3*(1-i)*i*i*t}function W0(i,t){return i*i*i*t}function Ms(i,t,e,n,s){return H0(i,t)+G0(i,e)+V0(i,n)+W0(i,s)}class ah extends _n{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ms(t,s.x,o.x,r.x,a.x),Ms(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class X0 extends _n{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ms(t,s.x,o.x,r.x,a.x),Ms(t,s.y,o.y,r.y,a.y),Ms(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class lh extends _n{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $0 extends _n{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ch extends _n{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ys(t,s.x,o.x,r.x),ys(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hh extends _n{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ys(t,s.x,o.x,r.x),ys(t,s.y,o.y,r.y),ys(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dh extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return n.set(ec(a,l.x,c.x,h.x,d.x),ec(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new tt().fromArray(s))}return this}}var wo=Object.freeze({__proto__:null,ArcCurve:F0,CatmullRomCurve3:pa,CubicBezierCurve:ah,CubicBezierCurve3:X0,EllipseCurve:Ua,LineCurve:lh,LineCurve3:$0,QuadraticBezierCurve:ch,QuadraticBezierCurve3:hh,SplineCurve:dh});class Y0 extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new wo[s.type]().fromJSON(s))}return this}}class nc extends Y0{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new lh(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new ch(this.currentPoint.clone(),new tt(t,e),new tt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new ah(this.currentPoint.clone(),new tt(t,e),new tt(n,s),new tt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new dh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,o,r,a,l),this}absellipse(t,e,n,s,o,r,a,l){const c=new Ua(t,e,n,s,o,r,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Uo extends Ne{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=be(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/e,d=new C,f=new tt,u=new C,g=new C,_=new C;let m=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,u.x=p*1,u.y=-m,u.z=p*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(g)}for(let w=0;w<=e;w++){const x=n+w*h*s,y=Math.sin(x),D=Math.cos(x);for(let R=0;R<=t.length-1;R++){d.x=t[R].x*y,d.y=t[R].y,d.z=t[R].x*D,r.push(d.x,d.y,d.z),f.x=w/e,f.y=R/(t.length-1),a.push(f.x,f.y);const A=l[3*R+0]*y,I=l[3*R+1],E=l[3*R+0]*D;c.push(A,I,E)}}for(let w=0;w<e;w++)for(let x=0;x<t.length-1;x++){const y=x+w*t.length,D=y,R=y+t.length,A=y+t.length+1,I=y+1;o.push(D,R,I),o.push(A,I,R)}this.setIndex(o),this.setAttribute("position",new oe(r,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uo(t.points,t.segments,t.phiStart,t.phiLength)}}class Oo extends Ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new C,h=new tt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=n+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class un extends Ne{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],d=[],f=[],u=[];let g=0;const _=[],m=n/2;let p=0;w(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(u,2));function w(){const y=new C,D=new C;let R=0;const A=(e-t)/n;for(let I=0;I<=o;I++){const E=[],S=I/o,P=S*(e-t)+t;for(let O=0;O<=s;O++){const B=O/s,k=B*l+a,j=Math.sin(k),V=Math.cos(k);D.x=P*j,D.y=-S*n+m,D.z=P*V,d.push(D.x,D.y,D.z),y.set(j,A,V).normalize(),f.push(y.x,y.y,y.z),u.push(B,1-S),E.push(g++)}_.push(E)}for(let I=0;I<s;I++)for(let E=0;E<o;E++){const S=_[E][I],P=_[E+1][I],O=_[E+1][I+1],B=_[E][I+1];(t>0||E!==0)&&(h.push(S,P,B),R+=3),(e>0||E!==o-1)&&(h.push(P,O,B),R+=3)}c.addGroup(p,R,0),p+=R}function x(y){const D=g,R=new tt,A=new C;let I=0;const E=y===!0?t:e,S=y===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*S,0),f.push(0,S,0),u.push(.5,.5),g++;const P=g;for(let O=0;O<=s;O++){const k=O/s*l+a,j=Math.cos(k),V=Math.sin(k);A.x=E*V,A.y=m*S,A.z=E*j,d.push(A.x,A.y,A.z),f.push(0,S,0),R.x=j*.5+.5,R.y=V*.5*S+.5,u.push(R.x,R.y),g++}for(let O=0;O<s;O++){const B=D+O,k=P+O;y===!0?h.push(k,k+1,B):h.push(k+1,k,B),I+=3}c.addGroup(p,I,y===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fo extends un{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Fo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fa extends nc{constructor(t){super(t),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new nc().fromJSON(s))}return this}}const q0={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=uh(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,d,f,u;if(n&&(o=Q0(i,t,o,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)d=i[g],f=i[g+1],d<a&&(a=d),f<l&&(l=f),d>c&&(c=d),f>h&&(h=f);u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return Es(o,r,e,a,l,u,0),r}};function uh(i,t,e,n,s){let o,r;if(s===hg(i,t,e,n)>0)for(o=t;o<e;o+=n)r=ic(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=ic(o,i[o],i[o+1],r);return r&&Bo(r,r.next)&&(Ts(r),r=r.next),r}function pi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Bo(e,e.next)||_e(e.prev,e,e.next)===0)){if(Ts(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Es(i,t,e,n,s,o,r){if(!i)return;!r&&o&&sg(i,n,s,o);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,o?K0(i,n,s,o):Z0(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ts(i),i=c.next,a=c.next;continue}if(i=c,i===a){r?r===1?(i=j0(pi(i),t,e),Es(i,t,e,n,s,o,2)):r===2&&J0(i,t,e,n,s,o):Es(pi(i),t,e,n,s,o,1);break}}}function Z0(i){const t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,l=e.y,c=n.y,h=s<o?s<r?s:r:o<r?o:r,d=a<l?a<c?a:c:l<c?l:c,f=s>o?s>r?s:r:o>r?o:r,u=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&ki(s,a,o,l,r,c,g.x,g.y)&&_e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function K0(i,t,e,n){const s=i.prev,o=i,r=i.next;if(_e(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,h=s.y,d=o.y,f=r.y,u=a<l?a<c?a:c:l<c?l:c,g=h<d?h<f?h:f:d<f?d:f,_=a>l?a>c?a:c:l>c?l:c,m=h>d?h>f?h:f:d>f?d:f,p=ma(u,g,t,e,n),w=ma(_,m,t,e,n);let x=i.prevZ,y=i.nextZ;for(;x&&x.z>=p&&y&&y.z<=w;){if(x.x>=u&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==r&&ki(a,h,l,d,c,f,x.x,x.y)&&_e(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=u&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&ki(a,h,l,d,c,f,y.x,y.y)&&_e(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=u&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==r&&ki(a,h,l,d,c,f,x.x,x.y)&&_e(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=w;){if(y.x>=u&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&ki(a,h,l,d,c,f,y.x,y.y)&&_e(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function j0(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Bo(s,o)&&fh(s,n,n.next,o)&&ws(s,o)&&ws(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),Ts(n),Ts(n.next),n=i=o),n=n.next}while(n!==i);return pi(n)}function J0(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&ag(r,a)){let l=ph(r,a);r=pi(r,r.next),l=pi(l,l.next),Es(r,t,e,n,s,o,0),Es(l,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Q0(i,t,e,n){const s=[];let o,r,a,l,c;for(o=0,r=t.length;o<r;o++)a=t[o]*n,l=o<r-1?t[o+1]*n:i.length,c=uh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(rg(c));for(s.sort(tg),o=0;o<s.length;o++)e=eg(s[o],e);return e}function tg(i,t){return i.x-t.x}function eg(i,t){const e=ng(i,t);if(!e)return t;const n=ph(e,i);return pi(n,n.next),pi(e,e.next)}function ng(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=o&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,d;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&ki(r<c?o:n,r,l,c,r<c?n:o,r,e.x,e.y)&&(d=Math.abs(r-e.y)/(o-e.x),ws(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&ig(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function ig(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function sg(i,t,e,n){let s=i;do s.z===0&&(s.z=ma(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,og(s)}function og(i){let t,e,n,s,o,r,a,l,c=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,c*=2}while(r>1);return i}function ma(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function rg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ki(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function ag(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!lg(i,t)&&(ws(i,t)&&ws(t,i)&&cg(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||Bo(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Bo(i,t){return i.x===t.x&&i.y===t.y}function fh(i,t,e,n){const s=oo(_e(i,t,e)),o=oo(_e(i,t,n)),r=oo(_e(e,n,i)),a=oo(_e(e,n,t));return!!(s!==o&&r!==a||s===0&&so(i,e,t)||o===0&&so(i,n,t)||r===0&&so(e,i,n)||a===0&&so(e,t,n))}function so(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function oo(i){return i>0?1:i<0?-1:0}function lg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&fh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ws(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function cg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ph(i,t){const e=new ga(i.i,i.x,i.y),n=new ga(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function ic(i,t,e,n){const s=new ga(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ts(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ga(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function hg(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class Ss{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return Ss.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];sc(t),oc(n,t);let r=t.length;e.forEach(sc);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,oc(n,e[l]);const a=q0.triangulate(n,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function sc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function oc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Cs extends Ne{constructor(t=new Fa([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:dg;let x,y=!1,D,R,A,I;p&&(x=p.getSpacedPoints(h),y=!0,f=!1,D=p.computeFrenetFrames(h,!1),R=new C,A=new C,I=new C),f||(m=0,u=0,g=0,_=0);const E=a.extractPoints(c);let S=E.shape;const P=E.holes;if(!Ss.isClockWise(S)){S=S.reverse();for(let nt=0,ct=P.length;nt<ct;nt++){const L=P[nt];Ss.isClockWise(L)&&(P[nt]=L.reverse())}}const B=Ss.triangulateShape(S,P),k=S;for(let nt=0,ct=P.length;nt<ct;nt++){const L=P[nt];S=S.concat(L)}function j(nt,ct,L){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ct,L)}const V=S.length,st=B.length;function Y(nt,ct,L){let At,rt,Tt;const Q=nt.x-ct.x,gt=nt.y-ct.y,F=L.x-nt.x,b=L.y-nt.y,M=Q*Q+gt*gt,U=Q*b-gt*F;if(Math.abs(U)>Number.EPSILON){const G=Math.sqrt(M),K=Math.sqrt(F*F+b*b),W=ct.x-gt/G,yt=ct.y+Q/G,ht=L.x-b/K,vt=L.y+F/K,qt=((ht-W)*b-(vt-yt)*F)/(Q*b-gt*F);At=W+Q*qt-nt.x,rt=yt+gt*qt-nt.y;const at=At*At+rt*rt;if(at<=2)return new tt(At,rt);Tt=Math.sqrt(at/2)}else{let G=!1;Q>Number.EPSILON?F>Number.EPSILON&&(G=!0):Q<-Number.EPSILON?F<-Number.EPSILON&&(G=!0):Math.sign(gt)===Math.sign(b)&&(G=!0),G?(At=-gt,rt=Q,Tt=Math.sqrt(M)):(At=Q,rt=gt,Tt=Math.sqrt(M/2))}return new tt(At/Tt,rt/Tt)}const pt=[];for(let nt=0,ct=k.length,L=ct-1,At=nt+1;nt<ct;nt++,L++,At++)L===ct&&(L=0),At===ct&&(At=0),pt[nt]=Y(k[nt],k[L],k[At]);const _t=[];let St,Gt=pt.concat();for(let nt=0,ct=P.length;nt<ct;nt++){const L=P[nt];St=[];for(let At=0,rt=L.length,Tt=rt-1,Q=At+1;At<rt;At++,Tt++,Q++)Tt===rt&&(Tt=0),Q===rt&&(Q=0),St[At]=Y(L[At],L[Tt],L[Q]);_t.push(St),Gt=Gt.concat(St)}for(let nt=0;nt<m;nt++){const ct=nt/m,L=u*Math.cos(ct*Math.PI/2),At=g*Math.sin(ct*Math.PI/2)+_;for(let rt=0,Tt=k.length;rt<Tt;rt++){const Q=j(k[rt],pt[rt],At);dt(Q.x,Q.y,-L)}for(let rt=0,Tt=P.length;rt<Tt;rt++){const Q=P[rt];St=_t[rt];for(let gt=0,F=Q.length;gt<F;gt++){const b=j(Q[gt],St[gt],At);dt(b.x,b.y,-L)}}}const Yt=g+_;for(let nt=0;nt<V;nt++){const ct=f?j(S[nt],Gt[nt],Yt):S[nt];y?(A.copy(D.normals[0]).multiplyScalar(ct.x),R.copy(D.binormals[0]).multiplyScalar(ct.y),I.copy(x[0]).add(A).add(R),dt(I.x,I.y,I.z)):dt(ct.x,ct.y,0)}for(let nt=1;nt<=h;nt++)for(let ct=0;ct<V;ct++){const L=f?j(S[ct],Gt[ct],Yt):S[ct];y?(A.copy(D.normals[nt]).multiplyScalar(L.x),R.copy(D.binormals[nt]).multiplyScalar(L.y),I.copy(x[nt]).add(A).add(R),dt(I.x,I.y,I.z)):dt(L.x,L.y,d/h*nt)}for(let nt=m-1;nt>=0;nt--){const ct=nt/m,L=u*Math.cos(ct*Math.PI/2),At=g*Math.sin(ct*Math.PI/2)+_;for(let rt=0,Tt=k.length;rt<Tt;rt++){const Q=j(k[rt],pt[rt],At);dt(Q.x,Q.y,d+L)}for(let rt=0,Tt=P.length;rt<Tt;rt++){const Q=P[rt];St=_t[rt];for(let gt=0,F=Q.length;gt<F;gt++){const b=j(Q[gt],St[gt],At);y?dt(b.x,b.y+x[h-1].y,x[h-1].x+L):dt(b.x,b.y,d+L)}}}J(),lt();function J(){const nt=s.length/3;if(f){let ct=0,L=V*ct;for(let At=0;At<st;At++){const rt=B[At];Dt(rt[2]+L,rt[1]+L,rt[0]+L)}ct=h+m*2,L=V*ct;for(let At=0;At<st;At++){const rt=B[At];Dt(rt[0]+L,rt[1]+L,rt[2]+L)}}else{for(let ct=0;ct<st;ct++){const L=B[ct];Dt(L[2],L[1],L[0])}for(let ct=0;ct<st;ct++){const L=B[ct];Dt(L[0]+V*h,L[1]+V*h,L[2]+V*h)}}n.addGroup(nt,s.length/3-nt,0)}function lt(){const nt=s.length/3;let ct=0;wt(k,ct),ct+=k.length;for(let L=0,At=P.length;L<At;L++){const rt=P[L];wt(rt,ct),ct+=rt.length}n.addGroup(nt,s.length/3-nt,1)}function wt(nt,ct){let L=nt.length;for(;--L>=0;){const At=L;let rt=L-1;rt<0&&(rt=nt.length-1);for(let Tt=0,Q=h+m*2;Tt<Q;Tt++){const gt=V*Tt,F=V*(Tt+1),b=ct+At+gt,M=ct+rt+gt,U=ct+rt+F,G=ct+At+F;kt(b,M,U,G)}}}function dt(nt,ct,L){l.push(nt),l.push(ct),l.push(L)}function Dt(nt,ct,L){Bt(nt),Bt(ct),Bt(L);const At=s.length/3,rt=w.generateTopUV(n,s,At-3,At-2,At-1);Pt(rt[0]),Pt(rt[1]),Pt(rt[2])}function kt(nt,ct,L,At){Bt(nt),Bt(ct),Bt(At),Bt(ct),Bt(L),Bt(At);const rt=s.length/3,Tt=w.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);Pt(Tt[0]),Pt(Tt[1]),Pt(Tt[3]),Pt(Tt[1]),Pt(Tt[2]),Pt(Tt[3])}function Bt(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function Pt(nt){o.push(nt.x),o.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ug(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wo[s.type]().fromJSON(s)),new Cs(n,t.options)}}const dg={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new tt(o,r),new tt(a,l),new tt(c,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],u=t[s*3+1],g=t[s*3+2],_=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new tt(r,1-l),new tt(c,1-d),new tt(f,1-g),new tt(_,1-p)]:[new tt(a,1-l),new tt(h,1-d),new tt(u,1-g),new tt(m,1-p)]}};function ug(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Xi extends Ne{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],d=new C,f=new C,u=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const w=[],x=p/n;let y=0;p===0&&r===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let D=0;D<=e;D++){const R=D/e;d.x=-t*Math.cos(s+R*o)*Math.sin(r+x*a),d.y=t*Math.cos(r+x*a),d.z=t*Math.sin(s+R*o)*Math.sin(r+x*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(R+y,1-x),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){const x=h[p][w+1],y=h[p][w],D=h[p+1][w],R=h[p+1][w+1];(p!==0||r>0)&&u.push(x,y,R),(p!==n-1||l<Math.PI)&&u.push(y,D,R)}this.setIndex(u),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class To extends Ne{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],l=[],c=[],h=new C,d=new C,f=new C;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){const _=g/s*o,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){const _=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,w=(s+1)*u+g;r.push(_,m,w),r.push(m,p,w)}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new To(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ao extends Ne{constructor(t=new hh(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new C,l=new C,c=new tt;let h=new C;const d=[],f=[],u=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(u,2));function _(){for(let x=0;x<e;x++)m(x);m(o===!1?e:0),w(),p()}function m(x){h=t.getPointAt(x/e,h);const y=r.normals[x],D=r.binormals[x];for(let R=0;R<=s;R++){const A=R/s*Math.PI*2,I=Math.sin(A),E=-Math.cos(A);l.x=E*y.x+I*D.x,l.y=E*y.y+I*D.y,l.z=E*y.z+I*D.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let y=1;y<=s;y++){const D=(s+1)*(x-1)+(y-1),R=(s+1)*x+(y-1),A=(s+1)*x+y,I=(s+1)*(x-1)+y;g.push(D,R,I),g.push(R,A,I)}}function w(){for(let x=0;x<=e;x++)for(let y=0;y<=s;y++)c.x=x/e,c.y=y/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ao(new wo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ht extends es{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ba extends Ht{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return be(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ko extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class fg extends ko{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Mr=new fe,rc=new C,ac=new C;class ka{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Da,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;rc.setFromMatrixPosition(t.matrixWorld),e.position.copy(rc),ac.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ac),e.updateMatrixWorld(),Mr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class pg extends ka{constructor(){super(new Fe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Mo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class mg extends ko{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new pg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const lc=new fe,ps=new C,Sr=new C;class gg extends ka{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),ps.setFromMatrixPosition(t.matrixWorld),n.position.copy(ps),Sr.copy(n.position),Sr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Sr),n.updateMatrixWorld(),s.makeTranslation(-ps.x,-ps.y,-ps.z),lc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lc)}}class vg extends ko{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class _g extends ka{constructor(){super(new Qc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class br extends ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new _g}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const cc=new fe;class xg{constructor(t,e,n=0,s=1/0){this.ray=new Io(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new La,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cc),this}intersectObject(t,e=!0,n=[]){return va(t,this,n,e),n.sort(hc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)va(t[s],this,n,e);return n.sort(hc),n}}function hc(i,t){return i.distance-t.distance}function va(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)va(o[r],t,e,!0)}}class dc{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(be(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class uc extends O0{constructor(t=10,e=10,n=4473924,s=8947848){n=new Zt(n),s=new Zt(s);const o=e/2,r=t/e,a=t/2,l=[],c=[];for(let f=0,u=0,g=-a;f<=e;f++,g+=r){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);const _=f===o?n:s;_.toArray(c,u),u+=3,_.toArray(c,u),u+=3,_.toArray(c,u),u+=3,_.toArray(c,u),u+=3}const h=new Ne;h.setAttribute("position",new oe(l,3)),h.setAttribute("color",new oe(c,3));const d=new rh({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class yg extends gi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ea}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ea);const fc={type:"change"},za={type:"start"},mh={type:"end"},ro=new Io,pc=new $n,Mg=Math.cos(70*yd.DEG2RAD),Se=new C,Ve=2*Math.PI,ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Er=1e-6;class Sg extends yg{constructor(t,e=null){super(t,e),this.state=ce.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hi.ROTATE,MIDDLE:Hi.DOLLY,RIGHT:Hi.PAN},this.touches={ONE:Fi.ROTATE,TWO:Fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new jn,this._lastTargetPosition=new C,this._quat=new jn().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new dc,this._sphericalDelta=new dc,this._scale=1,this._panOffset=new C,this._rotateStart=new tt,this._rotateEnd=new tt,this._rotateDelta=new tt,this._panStart=new tt,this._panEnd=new tt,this._panDelta=new tt,this._dollyStart=new tt,this._dollyEnd=new tt,this._dollyDelta=new tt,this._dollyDirection=new C,this._mouse=new tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Eg.bind(this),this._onPointerDown=bg.bind(this),this._onPointerUp=wg.bind(this),this._onContextMenu=Dg.bind(this),this._onMouseWheel=Cg.bind(this),this._onKeyDown=Rg.bind(this),this._onTouchStart=Pg.bind(this),this._onTouchMove=Lg.bind(this),this._onMouseDown=Tg.bind(this),this._onMouseMove=Ag.bind(this),this._interceptControlDown=Ig.bind(this),this._interceptControlUp=Ng.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fc),this.update(),this.state=ce.NONE}update(t=null){const e=this.object.position;Se.copy(e).sub(this.target),Se.applyQuaternion(this._quat),this._spherical.setFromVector3(Se),this.autoRotate&&this.state===ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ve:n>Math.PI&&(n-=Ve),s<-Math.PI?s+=Ve:s>Math.PI&&(s-=Ve),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(Se.setFromSpherical(this._spherical),Se.applyQuaternion(this._quatInverse),e.copy(this.target).add(Se),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=Se.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=Se.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(ro.origin.copy(this.object.position),ro.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ro.direction))<Mg?this.object.lookAt(this.target):(pc.setFromNormalAndCoplanarPoint(this.object.up,this.target),ro.intersectPlane(pc,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Er||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Er||this._lastTargetPosition.distanceToSquared(this.target)>Er?(this.dispatchEvent(fc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ve/60*this.autoRotateSpeed*t:Ve/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Se.setFromMatrixColumn(e,0),Se.multiplyScalar(-t),this._panOffset.add(Se)}_panUp(t,e){this.screenSpacePanning===!0?Se.setFromMatrixColumn(e,1):(Se.setFromMatrixColumn(e,0),Se.crossVectors(this.object.up,Se)),Se.multiplyScalar(t),this._panOffset.add(Se)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Se.copy(s).sub(this.target);let o=Se.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ve*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ve*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Ve*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Ve*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Ve*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Ve*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ve*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ve*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new tt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function bg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Eg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function wg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(mh),this.state=ce.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Tg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Hi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ce.DOLLY;break;case Hi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}break;case Hi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(za)}function Ag(i){switch(this.state){case ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Cg(i){this.enabled===!1||this.enableZoom===!1||this.state!==ce.NONE||(i.preventDefault(),this.dispatchEvent(za),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(mh))}function Rg(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Pg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ce.TOUCH_ROTATE;break;case Fi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ce.TOUCH_PAN;break;default:this.state=ce.NONE}break;case 2:switch(this.touches.TWO){case Fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ce.TOUCH_DOLLY_PAN;break;case Fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ce.TOUCH_DOLLY_ROTATE;break;default:this.state=ce.NONE}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(za)}function Lg(i){switch(this._trackPointer(i),this.state){case ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ce.NONE}}function Dg(i){this.enabled!==!1&&i.preventDefault()}function Ig(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ng(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Ug extends oh{constructor(){super();const t=new Qe;t.deleteAttribute("uv");const e=new Ht({side:Be}),n=new Ht,s=new vg(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const o=new bt(t,e);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);const r=new bt(t,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);const a=new bt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new bt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new bt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new bt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new bt(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const f=new bt(t,Di(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const u=new bt(t,Di(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const g=new bt(t,Di(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new bt(t,Di(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new bt(t,Di(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new bt(t,Di(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Di(i){const t=new Jn;return t.color.setScalar(i),t}const ms=new C;function Ke(i,t,e,n,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;ms.copy(t),ms[n]=0,ms.normalize();const c=.5*r/(r+a),h=1-ms.angleTo(i)/l;return Math.sign(ms[e])===1?h*c:a/(r+a)+c+c*(1-h)}class Ie extends Qe{constructor(t=1,e=1,n=1,s=2,o=.1){if(s=s*2+1,o=Math.min(t/2,e/2,n/2,o),super(1,1,1,s,s,s),s===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const a=new C,l=new C,c=new C(t,e,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,u=h.length/6,g=new C,_=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*o,h[m+1]=c.y*Math.sign(a.y)+l.y*o,h[m+2]=c.z*Math.sign(a.z)+l.z*o,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/u)){case 0:g.set(1,0,0),f[p+0]=Ke(g,l,"z","y",o,n),f[p+1]=1-Ke(g,l,"y","z",o,e);break;case 1:g.set(-1,0,0),f[p+0]=1-Ke(g,l,"z","y",o,n),f[p+1]=1-Ke(g,l,"y","z",o,e);break;case 2:g.set(0,1,0),f[p+0]=1-Ke(g,l,"x","z",o,t),f[p+1]=Ke(g,l,"z","x",o,n);break;case 3:g.set(0,-1,0),f[p+0]=1-Ke(g,l,"x","z",o,t),f[p+1]=1-Ke(g,l,"z","x",o,n);break;case 4:g.set(0,0,1),f[p+0]=1-Ke(g,l,"x","y",o,t),f[p+1]=1-Ke(g,l,"y","x",o,e);break;case 5:g.set(0,0,-1),f[p+0]=Ke(g,l,"x","y",o,t),f[p+1]=1-Ke(g,l,"y","x",o,e);break}}}function Og(){const i=document.createElement("canvas");i.width=1472,i.height=1024;const t=i.getContext("2d");t.fillStyle="#317660",t.fillRect(0,0,i.width,i.height);const e=36,n=46,s=32,o=(i.width-e*2)/n,r=(i.height-e*2)/s;t.strokeStyle="rgba(235, 245, 240, 0.22)",t.lineWidth=1;for(let l=0;l<=n;l++){const c=e+l*o;t.beginPath(),t.moveTo(c,e),t.lineTo(c,i.height-e),t.stroke()}for(let l=0;l<=s;l++){const c=e+l*r;t.beginPath(),t.moveTo(e,c),t.lineTo(i.width-e,c),t.stroke()}t.strokeStyle="rgba(245, 250, 248, 0.45)",t.lineWidth=2;for(let l=0;l<=n;l+=5){const c=e+l*o;t.beginPath(),t.moveTo(c,e),t.lineTo(c,i.height-e),t.stroke()}for(let l=0;l<=s;l+=5){const c=e+l*r;t.beginPath(),t.moveTo(e,c),t.lineTo(i.width-e,c),t.stroke()}t.strokeStyle="rgba(255, 255, 255, 0.65)",t.lineWidth=3,t.strokeRect(e,e,i.width-e*2,i.height-e*2),t.fillStyle="rgba(245, 252, 248, 0.85)",t.font='bold 20px "Oswald", sans-serif',t.textAlign="center",t.textBaseline="middle";for(let l=5;l<=40;l+=5)t.fillText(String(l),e+l*o,i.height-e/2);t.font='bold 16px "JetBrains Mono", monospace',t.textAlign="left",t.fillText("HAKIMI · NIGHT VISION MAT · CM",e+8,e-16);const a=new ss(i);return a.colorSpace=Re,a.anisotropy=8,a}function Fg(){const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d"),e=new ss(i);e.colorSpace=Re;let n="";function s(o="happy",r=!1){const a=`${o}:${r?1:0}`;if(a===n)return;n=a;const l=t.createRadialGradient(128,64,16,128,64,140);l.addColorStop(0,"#0c182c"),l.addColorStop(1,"#060c17"),t.fillStyle=l,t.fillRect(0,0,256,128),t.fillStyle="rgba(120, 235, 255, 0.04)";for(let h=0;h<128;h+=3)t.fillRect(0,h,256,1);t.strokeStyle="#7ef9ff",t.fillStyle="#7ef9ff",t.lineCap="round",t.lineJoin="round",t.shadowColor="#3de8ff",t.shadowBlur=10;const c=r&&o!=="sleep"&&o!=="alert"?"blink":o;if(c==="blink")t.lineWidth=8,t.beginPath(),t.moveTo(46,58),t.lineTo(96,58),t.moveTo(160,58),t.lineTo(210,58),t.stroke(),t.lineWidth=5,t.beginPath(),t.arc(128,86,14,.15*Math.PI,.85*Math.PI),t.stroke();else if(c==="mambo"){const h=(d,f,u)=>{t.beginPath(),t.moveTo(d,f+u*.35),t.bezierCurveTo(d-u,f-u*.3,d-u*.5,f-u,d,f-u*.35),t.bezierCurveTo(d+u*.5,f-u,d+u,f-u*.3,d,f+u*.35),t.fill()};t.fillStyle="#ff7eb6",t.shadowColor="#ff5ea3",h(72,54,24),h(184,54,24),t.fillStyle="rgba(255, 126, 182, 0.45)",t.shadowBlur=0,t.beginPath(),t.ellipse(42,82,13,6,0,0,Math.PI*2),t.ellipse(214,82,13,6,0,0,Math.PI*2),t.fill(),t.strokeStyle="#7ef9ff",t.shadowColor="#3de8ff",t.shadowBlur=8,t.lineWidth=5,t.beginPath(),t.arc(120,88,9,0,Math.PI),t.arc(138,88,9,0,Math.PI),t.stroke()}else c==="pet"?(t.lineWidth=8,t.beginPath(),t.moveTo(52,40),t.lineTo(86,56),t.lineTo(52,72),t.moveTo(204,40),t.lineTo(170,56),t.lineTo(204,72),t.stroke(),t.fillStyle="rgba(255, 126, 182, 0.72)",t.shadowBlur=0,t.beginPath(),t.ellipse(44,84,14,7,0,0,Math.PI*2),t.ellipse(212,84,14,7,0,0,Math.PI*2),t.fill(),t.lineWidth=5,t.shadowBlur=8,t.beginPath(),t.arc(128,84,16,.1*Math.PI,.9*Math.PI),t.stroke()):c==="alert"?(t.lineWidth=7,t.strokeStyle="#ffd166",t.shadowColor="#ffb703",t.beginPath(),t.arc(72,54,22,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(184,54,22,0,Math.PI*2),t.stroke(),t.fillStyle="#ffd166",t.beginPath(),t.arc(72,54,8,0,Math.PI*2),t.arc(184,54,8,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.shadowBlur=0,t.beginPath(),t.arc(68,49,3,0,Math.PI*2),t.arc(180,49,3,0,Math.PI*2),t.fill(),t.strokeStyle="#ffd166",t.beginPath(),t.arc(128,94,8,0,Math.PI*2),t.stroke()):c==="sleep"?(t.lineWidth=6,t.beginPath(),t.arc(72,56,18,.1*Math.PI,.9*Math.PI),t.stroke(),t.beginPath(),t.arc(184,56,18,.1*Math.PI,.9*Math.PI),t.stroke(),t.shadowBlur=0,t.font='bold 24px "JetBrains Mono", monospace',t.fillText("Zzz",194,30)):(t.lineWidth=8,t.beginPath(),t.arc(72,62,22,1.12*Math.PI,1.88*Math.PI),t.stroke(),t.beginPath(),t.arc(184,62,22,1.12*Math.PI,1.88*Math.PI),t.stroke(),t.fillStyle="rgba(255, 130, 175, 0.42)",t.shadowBlur=0,t.beginPath(),t.ellipse(44,82,13,6,0,0,Math.PI*2),t.ellipse(212,82,13,6,0,0,Math.PI*2),t.fill(),t.strokeStyle="#7ef9ff",t.shadowColor="#3de8ff",t.shadowBlur=8,t.lineWidth=5,t.beginPath(),t.arc(120,86,8,.05*Math.PI,.95*Math.PI),t.arc(136,86,8,.05*Math.PI,.95*Math.PI),t.stroke());t.shadowBlur=0,e.needsUpdate=!0}return s("happy",!1),{canvas:i,texture:e,draw:s}}function Rs(i="esp32"){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),n=(o,r,a=5)=>{e.fillStyle="#e6bd53",e.beginPath(),e.arc(o,r,a,0,Math.PI*2),e.fill(),e.fillStyle="#1b2028",e.beginPath(),e.arc(o,r,a*.42,0,Math.PI*2),e.fill()};if(i==="esp32"){e.fillStyle="#1d232f",e.fillRect(0,0,512,256),e.strokeStyle="rgba(95, 112, 138, 0.35)",e.lineWidth=2;for(let o=0;o<15;o++){const r=46+o*28;n(r,18,6),n(r,238,6)}e.strokeStyle="#e5b84b",e.lineWidth=4,e.beginPath(),e.moveTo(46,60),e.lineTo(46,196),e.lineTo(66,196),e.lineTo(66,80),e.lineTo(86,80),e.lineTo(86,196),e.stroke(),e.fillStyle="#dbe4f0",e.font='bold 16px "JetBrains Mono", monospace',e.fillText("ESP32-DEVKIT V1",110,56),e.font='12px "JetBrains Mono", monospace',e.fillText("IO21 IO22 IO18 IO19 VIN",110,212)}else if(i==="pca9685"){e.fillStyle="#143c70",e.fillRect(0,0,512,256);for(const[o,r]of[[20,20],[492,20],[20,236],[492,236]])n(o,r,10);e.strokeStyle="rgba(255,255,255,0.22)",e.lineWidth=2,e.strokeRect(10,10,492,236),e.fillStyle="#ffffff",e.font='bold 18px "JetBrains Mono", monospace',e.fillText("PCA9685 16-CH 12-BIT PWM",110,224),e.font='13px "JetBrains Mono", monospace',e.fillText("V+  GND",22,165),e.fillText("PWM  V+  GND",380,145)}else if(i==="hcsr04"){e.fillStyle="#165a9c",e.fillRect(0,0,512,256);for(const[o,r]of[[22,22],[490,22],[22,234],[490,234]])n(o,r,9);e.fillStyle="#ffffff",e.font='bold 20px "JetBrains Mono", monospace',e.fillText("HC-SR04",214,34),e.font='14px "JetBrains Mono", monospace',e.fillText("VCC  TRIG  ECHO  GND",168,236)}else i==="buck"?(e.fillStyle="#1a5a92",e.fillRect(0,0,512,256),n(24,24,9),n(488,232,9),e.fillStyle="#ffffff",e.font='bold 18px "JetBrains Mono", monospace',e.fillText("LM2596 / 5V 3A BUCK",142,34),e.font='14px "JetBrains Mono", monospace',e.fillText("IN+  IN-",24,230),e.fillText("OUT+ OUT-",390,230)):(e.fillStyle="#b93232",e.fillRect(0,0,512,256),e.strokeStyle="#e5b84b",e.lineWidth=6,e.beginPath(),e.arc(256,128,72,0,Math.PI*2),e.stroke(),e.fillStyle="#ffffff",e.font='bold 18px "JetBrains Mono", monospace',e.fillText("TTP223 TOUCH",188,236));const s=new ss(t);return s.colorSpace=Re,s.anisotropy=4,s}function Bg(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#2563d4",t.fillRect(0,0,256,256);const e=t.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,255,255,0.05)"),e.addColorStop(.35,"rgba(255,255,255,0.22)"),e.addColorStop(.7,"rgba(0,0,0,0.12)"),e.addColorStop(1,"rgba(0,0,0,0.04)"),t.fillStyle=e,t.fillRect(0,0,256,256),t.fillStyle="#13203a",t.fillRect(0,28,256,36),t.fillStyle="#ffffff",t.font='bold 18px "JetBrains Mono", monospace',t.fillText("18650 3.7V 2600mAh",24,52),t.font='bold 15px "Roboto Condensed", sans-serif',t.fillText("LI-ION · PROTECTED",58,138);const n=new ss(i);return n.colorSpace=Re,n}function kg(){const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d");t.fillStyle="#1f2633",t.fillRect(0,0,128,128),t.fillStyle="#8b95a5";for(let n=12;n<120;n+=12)for(let s=12;s<120;s+=12)Math.hypot(s-64,n-64)<52&&(t.beginPath(),t.arc(s,n,2.5,0,Math.PI*2),t.fill());t.strokeStyle="#c8d0dc",t.lineWidth=6,t.beginPath(),t.arc(64,64,58,0,Math.PI*2),t.stroke();const e=new ss(i);return e.colorSpace=Re,e}const xt={cream:new Ht({color:16052192,roughness:.36,metalness:.04}),creamWarm:new Ht({color:15459537,roughness:.42,metalness:.04}),amber:new Ht({color:16171079,roughness:.32,metalness:.06}),amberDeep:new Ht({color:14918955,roughness:.35,metalness:.08}),navy:new Ht({color:1981020,roughness:.4,metalness:.12}),servoBlue:new Ht({color:1590136,roughness:.32,metalness:.08}),brass:new Ht({color:13936196,roughness:.25,metalness:.85}),gold:new Ht({color:15253076,roughness:.22,metalness:.9}),silver:new Ht({color:14015459,roughness:.22,metalness:.88}),darkSteel:new Ht({color:3883597,roughness:.35,metalness:.72}),darkPlastic:new Ht({color:2106671,roughness:.55,metalness:.1}),rubber:new Ht({color:1777188,roughness:.82,metalness:.02}),greenTerm:new Ht({color:2071160,roughness:.38,metalness:.05}),whiteHorn:new Ht({color:16250350,roughness:.3,metalness:.02})};function Ot(i,t,e,n,s,o=3){const r=new bt(new Ie(i,t,e,o,n),s.clone());return r.castShadow=!0,r.receiveShadow=!0,r}function de(i,t,e,n,s){const o=new bt(new un(i,t,e,n),s.clone());return o.castShadow=!0,o.receiveShadow=!0,o}function mi(i=.16){const t=new Xt,e=de(i,i,i*.65,12,xt.silver);t.add(e);const n=Ot(i*1.15,i*.22,i*.22,.02,xt.darkSteel,1);n.position.y=i*.3;const s=Ot(i*.22,i*.22,i*1.15,.02,xt.darkSteel,1);return s.position.y=i*.3,t.add(n,s),t}function ui(i,t=.22,e=2106671,n=.42){const s=new Xt,o=Ot(i*t,.2,t,.03,new Ht({color:e,roughness:.5}),1);o.position.y=.1,s.add(o);const r=new Qe(.055,n,.055);for(let a=0;a<i;a++){const l=new bt(r,xt.gold.clone());l.position.set((a-(i-1)/2)*t,.1+n/2,0),l.castShadow=!0,s.add(l)}return s}function _a(i=.34,t=.78){const e=new Xt,n=de(i,i,t,18,xt.darkPlastic);n.position.y=t/2;const s=de(i*.88,i*.88,.04,18,xt.silver);s.position.y=t+.01;const o=Ot(i*.3,t*.92,.06,.01,xt.whiteHorn,1);return o.position.set(0,t/2,i*.96),e.add(n,s,o),e}function gh(i,t){const e=t/2,n=new Fa;return n.absarc(0,0,e,0,Math.PI,!1),n.lineTo(-e,-i),n.absarc(0,-i,e,Math.PI,Math.PI*2,!1),n.lineTo(e,0),n}function zg(){const i=new Xt,t=Ot(8.2,.34,13.8,.14,xt.cream,3);i.add(t);const e=Ot(4.8,.06,8.6,.06,xt.creamWarm,2);e.position.y=.16,i.add(e);const n=[];for(const h of[-1,1]){const d=Ot(.42,.48,12.6,.14,xt.amber,2);d.position.set(h*4.05,.1,0),d.userData.baseX=h*4.05,d.userData.side=h,i.add(d),n.push(d)}const s=[[-3.4,5.6],[3.4,5.6],[-3.4,1.5],[3.4,1.5],[-3.4,-2.5],[3.4,-2.5],[-3.4,-5.8],[3.4,-5.8]],o=[],r=[];for(const[h,d]of s){const f=de(.22,.22,1.8,6,xt.brass);f.position.set(h,1.05,d),f.userData.baseY=1.05;const u=mi(.16);u.position.set(h,1.98,d),u.userData.baseY=1.98,i.add(f,u),o.push(f),r.push(u)}const a=new Xt;a.position.set(0,.55,-6.75);const l=Ot(.62,1.3,.62,.22,xt.cream,2);l.position.set(0,.55,-.25),l.rotation.x=-.38;const c=Ot(.72,1.15,.72,.28,xt.amber,2);return c.position.set(0,1.48,-.72),c.rotation.x=-.62,a.add(l,c),i.add(a),{group:i,tailPivot:a,rails:n,standoffs:o,screws:r}}function Hg(){const i=new Xt,t=Ot(7.8,2.35,11.4,.95,xt.cream,4);t.position.set(0,2.55,-.45),i.add(t);const e=Ot(2.2,.22,9.4,.1,xt.amber,2);e.position.set(0,3.68,-.5),i.add(e);for(const o of[-1,1]){const r=Ot(.55,1.35,8.8,.25,xt.creamWarm,3);r.position.set(o*3.85,2.05,-.4),i.add(r);for(let a=0;a<3;a++){const l=Ot(.14,.55,.34,.05,xt.navy,1);l.position.set(o*4.12,2.1,1.6-a*.9),l.rotation.x=.25,i.add(l)}}const n=de(.42,.42,.08,16,xt.amberDeep);n.position.set(0,3.79,-3.2),i.add(n);for(const[o,r]of[[-.45,-3.72],[-.16,-3.88],[.16,-3.88],[.45,-3.72]]){const a=de(.14,.14,.08,12,xt.amberDeep);a.position.set(o,3.79,r),i.add(a)}const s=Ot(5.6,.7,1.2,.3,xt.navy,3);return s.position.set(0,2.05,5.25),i.add(s),i}function mc(){const i=new Xt,t=Ot(1.22,2.22,2.26,.12,xt.servoBlue,2);i.add(t);const e=Ot(1.26,.24,3.24,.06,xt.servoBlue,2);e.position.y=.56,i.add(e);for(const c of[-1.42,1.42]){const h=mi(.12);h.position.set(0,.7,c),i.add(h)}const n=de(.56,.58,.48,20,xt.servoBlue);n.position.set(0,1.28,.45);const s=de(.28,.28,.48,14,xt.servoBlue);s.position.set(0,1.28,-.15),i.add(n,s);const o=de(.22,.22,.28,16,xt.brass);o.position.set(0,1.62,.45);const r=Ot(.45,.16,1.4,.07,xt.whiteHorn,2);r.position.set(0,1.72,.15);const a=mi(.11);return a.position.set(0,1.82,.45),i.add(o,r,a),[4861467,14034984,16219904].forEach((c,h)=>{const d=de(.055,.055,.55,8,new Ht({color:c,roughness:.5}));d.rotation.x=Math.PI/2,d.position.set((h-1)*.12,-.75,-1.35),i.add(d)}),i}function Gg(i){const t=new Xt,e=gh(Rn,1.38),n=new Cs(e,{depth:.44,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2,curveSegments:14});n.rotateY(Math.PI/2),n.translate(-.22,0,0);const s=new bt(n,xt.cream.clone());s.castShadow=!0,s.receiveShadow=!0,t.add(s);const o=Ot(.08,Rn*.56,.44,.04,xt.amber,2);o.position.set(i*.25,-Rn*.5,0),t.add(o);const r=de(.24,.24,.86,12,xt.brass);r.rotation.z=Math.PI/2,r.position.set(0,0,0),t.add(r);const a=de(.24,.24,1.48,12,xt.brass);return a.rotation.z=Math.PI/2,a.position.set(i*.08,-Rn,0),t.add(a),t}function Vg(i){const t=new Xt,e=xs-.96,n=gh(e,.86),s=new Cs(n,{depth:.38,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2,curveSegments:14});s.rotateY(Math.PI/2),s.translate(-.19,0,0);const o=new bt(s,xt.navy.clone());o.castShadow=!0,o.receiveShadow=!0,t.add(o);const r=Ot(.94,.74,1.38,.26,xt.rubber,3);r.position.set(0,-xs+.37,.14),t.add(r);const a=Ot(.58,.22,.3,.08,xt.amber,2);a.position.set(0,-xs+.25,.74),t.add(a);const l=mi(.15);return l.rotation.z=i>0?-Math.PI/2:Math.PI/2,l.position.set(i*.28,0,0),t.add(l),t}function Wg(){const i=new Xt,t=Ot(4.8,.2,2.6,.06,new Ht({map:Rs("pca9685"),roughness:.42}),2);i.add(t);const e=[];for(const[l,c]of[[-2.15,-1.05],[2.15,-1.05],[-2.15,1.05],[2.15,1.05]]){const h=mi(.13);h.position.set(l,.14,c),h.userData.baseY=.14,i.add(h),e.push(h)}const n=Ot(.82,.68,1.16,.08,xt.greenTerm,2);n.position.set(-1.85,.44,0),i.add(n);for(const l of[-.28,.28]){const c=mi(.14);c.position.set(-1.85,.79,l),i.add(c)}const s=_a(.32,.75);s.position.set(-1.1,.1,-.55),i.add(s);const o=Ot(.75,.14,.55,.02,xt.darkPlastic,1);o.position.set(.25,.16,-.35),i.add(o);const r=[];for(let l=0;l<4;l++){const c=new Xt,h=-.3+l*.88,d=ui(4,.18,16171079,.36);d.position.set(h,.1,.45);const f=ui(4,.18,13187899,.36);f.position.set(h,.1,.68);const u=ui(4,.18,2106671,.36);u.position.set(h,.1,.91),c.add(d,f,u),i.add(c),r.push(c)}const a=ui(6,.18,2106671,.38);return a.rotation.y=Math.PI/2,a.position.set(2.25,.1,0),i.add(a),{group:i,screws:e,headerBanks:r}}function Xg(){const i=new Xt,t=Ot(5.4,.22,2.8,.07,new Ht({map:Rs("esp32"),roughness:.42}),2);i.add(t);const e=Ot(1.75,.34,1.75,.06,xt.silver,2);e.position.set(.9,.28,0),i.add(e);const n=Ot(.5,.12,.5,.02,xt.darkPlastic,1);n.position.set(-1.35,.16,.2);const s=Ot(.55,.16,.42,.02,xt.darkPlastic,1);s.position.set(-.6,.18,-.55),i.add(n,s);for(const l of[-.75,.75]){const c=Ot(.36,.16,.28,.03,xt.silver,1);c.position.set(-2.15,.18,l),i.add(c)}const o=Ot(.7,.34,.84,.07,xt.silver,2);o.position.set(-2.5,.26,0);const r=ui(15,.26,2106671,.4);r.position.set(0,.11,-1.18);const a=ui(15,.26,2106671,.4);return a.position.set(0,.11,1.18),i.add(o,r,a),i}function $g(){const i=new Xt,t=Ot(6.4,3.8,1.8,.55,xt.cream,4);i.add(t);const e=Ot(5.2,1.55,.75,.35,xt.creamWarm,3);e.position.set(0,-1.05,.65),i.add(e);const n=new Fa;n.moveTo(-.55,0),n.quadraticCurveTo(-.7,1.35,0,1.95),n.quadraticCurveTo(.7,1.35,.55,0),n.closePath();const s=new Cs(n,{depth:.5,bevelEnabled:!0,bevelThickness:.14,bevelSize:.14,bevelSegments:3}),o=new Xt,r=new bt(s,xt.cream.clone());r.castShadow=!0;const a=Ot(.55,1.15,.16,.15,xt.amber,2);a.position.set(0,.9,.54),o.add(r,a),o.position.set(2.55,1.6,-.25),o.rotation.z=-.24;const l=new Xt,c=new bt(s,xt.cream.clone());c.castShadow=!0;const h=Ot(.55,1.15,.16,.15,xt.amber,2);h.position.set(0,.9,.54),l.add(c,h),l.position.set(-2.55,1.6,-.25),l.rotation.z=.24,i.add(o,l);const d=Fg(),f=Ot(4.5,2.35,.3,.14,xt.darkPlastic,2);f.position.set(0,.45,.85);const u=new bt(new ns(3.95,1.98),new Jn({map:d.texture}));u.position.set(0,.45,1.01);const g=Ot(4.3,2.25,.15,.04,xt.servoBlue,1);g.position.set(0,.45,-.82),i.add(f,u,g);for(const[_,m]of[[-1.9,1.35],[1.9,1.35],[-1.9,-.45],[1.9,-.45]]){const p=mi(.11);p.rotation.x=Math.PI/2,p.position.set(_,m,1),i.add(p)}return{group:i,earL:o,earR:l,oledFace:d,oledScreen:u}}function Yg(){const i=new Xt,t=Ot(4.4,1.5,.22,.05,new Ht({map:Rs("hcsr04"),roughness:.42}),2);i.add(t);const e=kg();for(const l of[-1,1]){const c=de(.58,.58,.95,24,xt.silver);c.rotation.x=Math.PI/2,c.position.set(l*1.25,0,.48);const h=new bt(new Oo(.49,20),new Jn({map:e}));h.position.set(l*1.25,0,.96),i.add(c,h)}const n=Ot(.75,.28,.22,.1,xt.silver,2);n.position.set(0,.48,.18),i.add(n);const s=ui(4,.22,2106671,.36);s.rotation.x=-Math.PI/2,s.position.set(0,-.62,-.15),i.add(s);const o=new Fo(4.2,22,24,1,!0);o.translate(0,-11,0),o.rotateX(-Math.PI/2);const r=new Jn({color:15297357,transparent:!0,opacity:.22,side:an,depthWrite:!1}),a=new bt(o,r);return a.position.set(0,0,.95),a.userData.isCone=!0,a.visible=!1,i.add(a),{group:i,beamCone:a}}function qg(){const i=new Xt,t=Ot(1.6,.2,1.6,.06,new Ht({map:Rs("ttp223"),roughness:.4}),2),e=de(.55,.55,.06,20,xt.gold);e.position.y=.11;const n=Ot(.28,.1,.2,.02,xt.darkPlastic,1);return n.position.set(0,.12,.55),i.add(t,e,n),i}function Zg(){const i=new Xt,t=new Xt;t.position.set(-3.2,0,1.8),t.userData.basePos=t.position.clone();const e=de(.66,.66,.92,24,xt.darkPlastic);e.position.set(0,.68,0);const n=de(.52,.52,.04,20,xt.darkSteel);n.position.set(0,1.15,0);const s=de(.13,.13,.06,12,xt.rubber);s.position.set(0,1.16,0),t.add(e,n,s);const o=new Xt;o.position.set(3.2,0,4.1),o.userData.basePos=o.position.clone();const r=new Ht({color:14690344,emissive:0,emissiveIntensity:0,roughness:.18,metalness:.05}),a=new bt(new Xi(.42,18,18),r);a.position.set(0,.8,0);const l=de(.46,.46,.26,18,r);l.position.set(0,.54,0);const c=de(.48,.52,.25,16,xt.darkPlastic);c.position.set(0,.35,0);const h=Ot(.22,.22,.65,.08,new Ht({color:14600348,roughness:.5}),2);h.position.set(-.55,.35,-.5);const d=Ot(.24,.24,.07,.02,new Ht({color:13183530}),1);d.position.set(-.55,.35,-.65);const f=Ot(.24,.24,.07,.02,new Ht({color:13183530}),1);f.position.set(-.55,.35,-.52);const u=Ot(.24,.24,.07,.02,new Ht({color:7028251}),1);return u.position.set(-.55,.35,-.39),o.add(a,l,c,h,d,f,u),i.add(t,o),{group:i,ledMat:r,buzzerSub:t,ledSub:o}}function Kg(){const i=new Xt,t=Ot(4.35,1.55,7.25,.18,xt.darkPlastic,3);t.position.set(0,2.52,-3.6),t.userData.baseY=2.52,i.add(t);const e=new Ht({map:Bg(),roughness:.28,metalness:.12}),n=[];for(const g of[-1.02,1.02]){const _=new Xt,m=de(.9,.9,6.5,22,e);m.rotation.x=Math.PI/2;const p=de(.45,.45,.14,16,xt.silver);p.rotation.x=Math.PI/2,p.position.set(0,0,3.28);const w=de(.84,.84,.08,18,xt.whiteHorn);w.rotation.x=Math.PI/2,w.position.set(0,0,3.24),_.add(m,p,w),_.position.set(g,2.84,-3.6),_.userData.baseY=2.84,i.add(_),n.push(_)}const s=new Xt,o=Ot(2.5,.18,1.8,.05,new Ht({map:Rs("buck"),roughness:.42}),2),r=Ot(.82,.56,.82,.08,xt.darkSteel,2);r.position.set(.1,.36,.15);const a=Ot(.48,.48,.36,.04,xt.servoBlue,1);a.position.set(-.68,.32,-.45);const l=de(.11,.11,.1,12,xt.brass);l.position.set(-.68,.58,-.45);const c=_a(.24,.55);c.position.set(.82,.09,-.48);const h=_a(.24,.55);h.position.set(.82,.09,.48),s.add(o,r,a,l,c,h),s.position.set(-2.45,.36,-4.15),s.userData.baseY=.36,i.add(s);const d=new Xt;d.position.set(-3.75,.44,-1.8),d.userData.baseY=.44;const f=Ot(.82,.52,1.42,.08,xt.darkPlastic,2),u=Ot(.42,.35,.45,.06,xt.silver,1);return u.position.set(0,.34,.18),d.add(f,u),i.add(d),{group:i,holder:t,cells:n,buckGroup:s,swGroup:d,swKnob:u}}function jg(){const i=new Xt,t={},e=[{id:"wire_i2c_driver",strands:[{color:16032353,offset:[.09,0,0]},{color:2792847,offset:[-.09,0,0]}],pts:[[.5,2.05,.4],[.85,1.4,1.8],[.4,.72,3]]},{id:"wire_i2c_oled",strands:[{color:16032353,offset:[.09,0,0]},{color:2792847,offset:[-.09,0,0]}],pts:[[-.5,2.05,.4],[-.4,2.15,3.5],[0,1.65,5.95]]},{id:"wire_us",strands:[{color:14034984,offset:[-.15,0,0]},{color:3835647,offset:[-.05,0,0]},{color:16171079,offset:[.05,0,0]},{color:2106671,offset:[.15,0,0]}],pts:[[.9,2.05,.8],[1.65,1.5,3.8],[.8,.32,6.7]]},{id:"wire_touch",strands:[{color:15087942,offset:[-.06,0,0]},{color:2106671,offset:[.06,0,0]}],pts:[[-.9,2.05,.8],[-1.2,2.85,3.6],[0,3.25,6.1]]},{id:"wire_buzzer",strands:[{color:10182117,offset:[0,0,-.06]},{color:2106671,offset:[0,0,.06]}],pts:[[-1,2.05,-.2],[-2.5,1.5,.8],[-3.2,.9,1.8]]},{id:"wire_led",strands:[{color:16760331,offset:[0,0,-.06]},{color:2106671,offset:[0,0,.06]}],pts:[[1,2.05,.2],[2.4,1.4,2.2],[3.2,.7,4.1]]},{id:"wire_power",strands:[{color:14034984,offset:[-.09,0,0]},{color:2106671,offset:[.09,0,0]}],pts:[[-2.5,.72,-4],[-2.6,.95,-.5],[-1.9,.8,3.2]]}];for(const l of e){const c=new Xt;for(const f of l.strands){const u=l.pts.map(p=>new C(p[0]+f.offset[0],p[1]+f.offset[1],p[2]+f.offset[2])),g=new pa(u),_=new Ao(g,22,.055,8,!1),m=new bt(_,new Ht({color:f.color,roughness:.45}));m.castShadow=!0,m.userData.isWireTube=!0,m.userData.fullDrawCount=_.index?_.index.count:_.attributes.position.count,c.add(m)}const h=l.strands.length*.14+.08,d=[{pt:l.pts[0],role:"start"},{pt:l.pts[l.pts.length-1],role:"end"}];for(const{pt:f,role:u}of d){const g=Ot(h,.28,.28,.04,xt.darkPlastic,1);g.position.set(...f),g.userData.plugRole=u,c.add(g)}c.userData={wireId:l.id},i.add(c),t[l.id]=c}const n=new Xt,s=[16032353,2792847,14034984,3835647,16171079,10182117,15087942,2106671],o=.36,r=6.6;s.forEach((l,c)=>{const h=(c-(s.length-1)/2)*o,d=Math.sin(c*.85)*.14,f=new pa([new C(-r/2,.08,h),new C(-r*.18,.08,h+d),new C(r*.18,.08,h-d),new C(r/2,.08,h)]),u=new bt(new Ao(f,20,.065,8,!1),new Ht({color:l,roughness:.45}));u.castShadow=!0,n.add(u)});const a=s.length*o+.12;for(const l of[-r/2,r/2]){const c=Ot(.54,.28,a,.05,xt.darkPlastic,1);c.position.set(l,.14,0),n.add(c);for(let h=0;h<s.length;h++){const d=(h-(s.length-1)/2)*o,f=Ot(.24,.05,.05,.01,xt.gold,1);f.position.set(l+(l<0?-.34:.34),.14,d),n.add(f)}}return n.visible=!1,i.add(n),{wiresGroup:i,wireGroups:t,matHarness:n}}function Jg(){const i=new Xt,t=Ot(1.65,.32,.92,.08,xt.navy,2);t.position.set(0,-.46,0);const e=Ot(1.88,1.05,.88,.18,xt.darkSteel,3);e.position.set(0,.08,0);const n=Ot(1.72,.14,.72,.05,xt.amber,2);n.position.set(0,.62,0);const s=Ot(1.7,.88,.12,.03,xt.servoBlue,1);s.position.set(0,.06,-.48);const o=Ot(.95,.18,.18,.02,xt.darkPlastic,1);o.position.set(0,-.22,-.52);const r=de(.47,.51,.42,28,xt.darkPlastic);r.rotation.x=Math.PI/2,r.position.set(0,.08,.54);const a=de(.43,.43,.07,28,xt.gold);a.rotation.x=Math.PI/2,a.position.set(0,.08,.74);const l=de(.36,.39,.18,28,xt.darkSteel);l.rotation.x=Math.PI/2,l.position.set(0,.08,.78);const c=new Ht({color:730432,emissive:671074,emissiveIntensity:.45,roughness:.08,metalness:.92}),h=new bt(new Xi(.31,24,16,0,Math.PI*2,0,Math.PI*.42),c);h.rotation.x=Math.PI/2,h.position.set(0,.08,.74);const d=new bt(new Oo(.08,16),new Jn({color:9684477,transparent:!0,opacity:.65}));d.position.set(.11,.19,.98);const f=new Ht({color:4132888,emissive:16723532,emissiveIntensity:.55,roughness:.2,metalness:.1}),u=[[-.64,.28],[.64,.28],[-.64,-.14],[.64,-.14]];for(const[x,y]of u){const D=de(.11,.12,.08,14,xt.darkPlastic);D.rotation.x=Math.PI/2,D.position.set(x,y,.45);const R=new bt(new Xi(.08,12,12),f);R.position.set(x,y,.48),i.add(D,R)}const g=new Ht({color:16171079,emissive:16171079,emissiveIntensity:.8,roughness:.18,metalness:.1}),_=new bt(new Xi(.095,12,12),g);_.position.set(.62,.69,.16);const m=new Fo(5.6,18,32,1,!0);m.translate(0,-9,0),m.rotateX(-Math.PI/2);const p=new Jn({color:16633954,transparent:!0,opacity:.16,side:an,depthWrite:!1}),w=new bt(m,p);return w.position.set(0,.08,.96),w.userData.isCone=!0,w.visible=!1,i.add(t,e,n,s,o,r,a,l,h,d,_,w),{group:i,fovCone:w,statusLedMat:g,irMat:f}}const Ji=i=>Math.max(0,Math.min(1,i)),Wn=i=>1-Math.pow(1-Ji(i),3),gc=i=>{const t=Ji(i);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},Tn=i=>{const t=Ji(i),e=1.70158;return 1+(e+1)*Math.pow(t-1,3)+e*Math.pow(t-1,2)},ge=(i,t,e)=>Ji((i-t)/Math.max(1e-4,e-t));function je(i,t,e){return i+(t-i)*e}const Cn=.16;function Xn(i,t=Cn){i.updateMatrixWorld(!0);const e=new Un,n=new Un;if(i.traverse(s=>{var o;!s.isMesh||!s.visible||(o=s.userData)!=null&&o.isCone||(s.geometry.boundingBox||s.geometry.computeBoundingBox(),n.copy(s.geometry.boundingBox).applyMatrix4(s.matrixWorld),e.union(n))}),!e.isEmpty()){const s=t-e.min.y;return i.position.y+=s,i.updateMatrixWorld(!0),s}return 0}function Qg(){const i=new Xt,t=new Xt;t.position.set(0,We,0),i.add(t);const e={},{group:n,tailPivot:s,rails:o,standoffs:r,screws:a}=zg();n.userData={partId:"chassis",step:2,assembledPos:new C(0,0,0),matPos:new C(-14.8,0,-3.5),explodeOffset:new C(0,-.7,0)},t.add(n),e.chassis=n;const l=new Xt,c=[{key:"fl",x:4.35,z:4.8,side:1},{key:"fr",x:-4.35,z:4.8,side:-1},{key:"rl",x:4.35,z:-4.8,side:1},{key:"rr",x:-4.35,z:-4.8,side:-1}],h=[];for(const F of c){const b=mc();b.rotation.z=F.side>0?-Math.PI/2:Math.PI/2;const M=F.x-F.side*.65;b.position.set(M,-.15,F.z),b.userData.baseX=M,b.userData.basePos=b.position.clone(),b.userData.baseRot=b.rotation.clone(),b.userData.side=F.side,l.add(b),h.push(b)}l.userData={partId:"servos_hip",step:2,assembledPos:new C(0,0,0),matPos:new C(-3.2,0,.4),explodeOffset:new C(0,.35,0)},t.add(l),e.servos_hip=l;const d=new Xt,f={};for(const F of c){const b=new Xt,M=F.x+F.side*.45;b.position.set(M,-.15,F.z),b.userData.baseX=M,b.userData.basePos=b.position.clone(),b.userData.baseRot=b.rotation.clone(),b.userData.side=F.side;const U=new Xt,G=Gg(F.side);U.add(G);const K=mc();K.scale.setScalar(.76),K.rotation.z=F.side>0?-Math.PI/2:Math.PI/2,K.position.set(-F.side*.88,-Rn,0),U.add(K);const W=new Xt,yt=F.side*.62;W.position.set(yt,-Rn,0),W.userData.baseX=yt,W.userData.side=F.side;const ht=Vg(F.side);W.add(ht),U.add(W),b.add(U),d.add(b),f[F.key]={hipPivot:b,thighGroup:U,shinGroup:W}}d.userData={partId:"legs",step:2,assembledPos:new C(0,0,0),matPos:new C(-3.2,0,9.5),explodeOffset:new C(0,-1.2,0)},t.add(d),e.legs=d;const{group:u,screws:g,headerBanks:_}=Wg();u.position.set(0,.48,3.2),u.userData={partId:"driver",step:3,assembledPos:new C(0,.48,3.2),matPos:new C(6.5,0,-9.8),explodeOffset:new C(0,1.8,0)},t.add(u),e.driver=u;const m=new Xt,p=Xg();m.add(p),m.rotation.y=Math.PI/2,m.position.set(0,1.95,-.2),m.userData={partId:"controller",step:3,assembledPos:new C(0,1.95,-.2),matPos:new C(15.5,0,-9.5),explodeOffset:new C(0,2.8,0)},t.add(m),e.controller=m;const w=new Xt;w.position.set(0,1.45,6.4);const{group:x,earL:y,earR:D,oledFace:R,oledScreen:A}=$g();x.userData={partId:"oled",step:4,assembledPos:new C(0,0,0),matPos:new C(15.5,0,-.5),explodeOffset:new C(0,1.5,2)},w.add(x),e.oled=x;const{group:I,beamCone:E}=Yg();I.position.set(0,-1.05,.95),I.userData={partId:"ultrasonic",step:4,assembledPos:new C(0,-1.05,.95),matPos:new C(15.5,0,8.8),explodeOffset:new C(0,.2,2.8)},w.add(I),e.ultrasonic=I;const S=qg();S.position.set(0,1.96,-.38),S.userData={partId:"touch",step:4,assembledPos:new C(0,1.96,-.38),matPos:new C(6.5,0,9.8),explodeOffset:new C(0,2.9,1.2)},w.add(S),e.touch=S;const{group:P,fovCone:O,statusLedMat:B,irMat:k}=Jg();P.position.set(0,2.38,.38),P.userData={partId:"camera",step:4,assembledPos:new C(0,2.38,.38),matPos:new C(6.5,0,-2.5),explodeOffset:new C(0,3.2,2.4)};const j=new ye;j.position.set(0,.08,1.05),P.add(j),w.add(P),e.camera=P,t.add(w);const{group:V,ledMat:st,buzzerSub:Y,ledSub:pt}=Zg();V.userData={partId:"audio_led",step:4,assembledPos:new C(0,0,0),matPos:new C(6.5,0,3.8),explodeOffset:new C(0,1.9,0)},t.add(V),e.audio_led=V;const{group:_t,holder:St,cells:Gt,buckGroup:Yt,swGroup:J,swKnob:lt}=Kg();St.userData.basePos=St.position.clone(),Gt.forEach(F=>F.userData.basePos=F.position.clone()),Yt.userData.basePos=Yt.position.clone(),J.userData.basePos=J.position.clone(),_t.userData={partId:"power",step:3,assembledPos:new C(0,0,0),matPos:new C(-3.2,0,-8.2),explodeOffset:new C(0,3.4,-.8)},t.add(_t),e.power=_t;const{wiresGroup:wt,wireGroups:dt,matHarness:Dt}=jg();wt.userData={partId:"wires",step:3,assembledPos:new C(0,0,0),matPos:new C(-14.8,0,9.5),explodeOffset:new C(0,2.2,0)},t.add(wt),e.wires=wt;const kt=Hg();kt.userData={partId:"shell",step:4,isShell:!0,assembledPos:new C(0,0,0),matPos:new C(0,0,0),explodeOffset:new C(0,4.2,0)},t.add(kt),e.shell=kt,i.traverse(F=>{F.isMesh&&F.material&&(F.userData.origMat={opacity:F.material.opacity??1,transparent:!!F.material.transparent,emissive:F.material.emissive?F.material.emissive.clone():null,emissiveIntensity:F.material.emissiveIntensity??0})});let Bt=0;const Pt={bodyY:We,bodyPitch:0,bodyRoll:0,bodyYaw:0,tailWag:0,headPitch:0,headYaw:0,earWiggle:0,joints:{fl:{hipRad:0,kneeRad:0},fr:{hipRad:0,kneeRad:0},rl:{hipRad:0,kneeRad:0},rr:{hipRad:0,kneeRad:0}}};function nt(F){st.emissive.setHex(F?16722474:0),st.emissiveIntensity=F?2:0}function ct(F,b=120){if(E.visible=F,F){const M=Math.max(4,Math.min(28,b*.42));E.scale.set(M/22,M/22,M/22)}}function L(F,b=!1){O.visible=F,O.material.color.setHex(b?3126159:16633954),O.material.opacity=b?.2:.14,B.color.setHex(b?3126159:16171079),B.emissive.setHex(b?3126159:16171079),B.emissiveIntensity=b?1.8:.85,k.emissiveIntensity=F||b?1.35:.45}let At=null;function rt(F){F?(At={fov:O.visible,beam:E.visible},O.visible=!1,E.visible=!1):At&&(O.visible=At.fov,E.visible=At.beam,At=null)}function Tt(F,b=.016,M=!1){const U=M?1:1-Math.exp(-12*Math.max(.001,b));Pt.bodyY=je(Pt.bodyY,F.bodyY,U),Pt.bodyPitch=je(Pt.bodyPitch,F.bodyPitch,U),Pt.bodyRoll=je(Pt.bodyRoll,F.bodyRoll,U),Pt.bodyYaw=je(Pt.bodyYaw,F.bodyYaw,U),Pt.tailWag=je(Pt.tailWag,F.tailWag,U),Pt.headPitch=je(Pt.headPitch,F.headPitch,U),Pt.headYaw=je(Pt.headYaw,F.headYaw,U),Pt.earWiggle=je(Pt.earWiggle,F.earWiggle,U),t.position.y=Pt.bodyY,t.rotation.set(Pt.bodyPitch,Pt.bodyYaw,Pt.bodyRoll),s.rotation.z=Pt.tailWag,w.rotation.set(Pt.headPitch,Pt.headYaw,0),y.rotation.z=-.24-Pt.earWiggle,D.rotation.z=.24+Pt.earWiggle;for(const[W,yt]of Object.entries(F.joints)){const ht=f[W],vt=Pt.joints[W];!ht||!vt||(vt.hipRad=je(vt.hipRad,yt.hipRad,U),vt.kneeRad=je(vt.kneeRad,yt.kneeRad,U),ht.thighGroup.rotation.x=vt.hipRad,ht.shinGroup.rotation.x=vt.kneeRad)}i.updateMatrixWorld(!0);const G=new C;let K=1/0;for(const W of Object.values(f))G.set(0,-4.6,.14),W.shinGroup.localToWorld(G),G.y<K&&(K=G.y),G.set(0,-Rn-.55,0),W.thighGroup.localToWorld(G),G.y<K&&(K=G.y);G.set(0,-.95,0),t.localToWorld(G),G.y<K&&(K=G.y),Number.isFinite(K)&&K<.02&&(t.position.y+=.02-K)}function Q(){n.rotation.set(0,0,0),o.forEach(F=>F.position.x=F.userData.baseX),r.forEach(F=>F.position.y=F.userData.baseY),a.forEach(F=>{F.position.y=F.userData.baseY,F.rotation.y=0}),h.forEach(F=>{F.position.copy(F.userData.basePos),F.rotation.copy(F.userData.baseRot)});for(const F of Object.values(f))F.hipPivot.position.copy(F.hipPivot.userData.basePos),F.hipPivot.rotation.copy(F.hipPivot.userData.baseRot),F.shinGroup.position.x=F.shinGroup.userData.baseX;u.rotation.set(0,0,0),g.forEach(F=>{F.position.y=F.userData.baseY,F.rotation.y=0}),m.rotation.set(0,Math.PI/2,0),St.position.copy(St.userData.basePos),Gt.forEach(F=>F.position.copy(F.userData.basePos)),Yt.position.copy(Yt.userData.basePos),J.position.copy(J.userData.basePos),lt.position.z=.18,Y.position.copy(Y.userData.basePos),pt.position.copy(pt.userData.basePos);for(const F of Object.values(dt))F.visible=!0,F.traverse(b=>{b.userData.isWireTube&&b.geometry&&b.geometry.setDrawRange(0,1/0),b.userData.plugRole&&b.scale.setScalar(1)});Dt.visible=!1}function gt({stepNum:F,isMatLayout:b,explodeAmt:M,highlightPartId:U,highlightWireId:G,animPhase:K,isPlaying:W=!1,shellXray:yt=!1,dt:ht=.016}){const vt=1-Math.exp(-8.5*Math.max(.001,ht));if(Bt=je(Bt,M,vt),Q(),b){t.position.set(0,0,0),t.rotation.set(0,0,0),w.position.set(0,0,0),w.rotation.set(0,0,0),s.rotation.set(0,0,0);for(const mt of Object.values(f))mt.thighGroup.rotation.set(0,0,0),mt.shinGroup.rotation.set(0,0,0)}else w.position.set(0,1.45,6.4);for(const[mt,Wt]of Object.entries(e)){const N=Wt.userData;if(b)Wt.visible=!N.isShell,Wt.position.copy(N.matPos);else{Wt.visible=N.step<=F;const et=N.assembledPos.clone().addScaledVector(N.explodeOffset,Bt);Wt.position.copy(et)}}if(b){m.rotation.set(0,0,0);for(const et of Object.values(dt))et.visible=!1;Dt.visible=!0;const mt=[[-2.2,0,-1.9],[1.8,0,-1.9],[-2.2,0,1.9],[1.8,0,1.9]];h.forEach((et,Z)=>{const[X,ut,it]=mt[Z];et.position.set(X,ut,it),et.rotation.set(0,0,-Math.PI/2)}),["fl","fr","rl","rr"].forEach((et,Z)=>{const X=f[et];X.hipPivot.position.set(-4.2,0,-3+Z*2),X.hipPivot.rotation.set(0,0,Math.PI/2),X.thighGroup.rotation.set(0,0,0),X.shinGroup.rotation.set(-.32,0,0)}),St.position.set(1.4,.775,0),Gt[0].position.set(.38,1.095,0),Gt[1].position.set(2.42,1.095,0),Yt.position.set(-2.5,.09,-1.2),J.position.set(-2.5,.26,1.4),Y.position.set(-1.1,0,0),pt.position.set(1.1,0,0),i.updateMatrixWorld(!0);for(const et of["chassis","wires","driver","camera","touch","controller","oled","ultrasonic"])Xn(e[et],Cn);h.forEach(et=>Xn(et,Cn)),Object.values(f).forEach(et=>Xn(et.hipPivot,Cn));const N=Xn(St,Cn);Gt.forEach(et=>{et.position.y+=N}),Xn(Yt,Cn),Xn(J,Cn),Xn(Y,Cn),Xn(pt,Cn)}let qt=-1,at=null,Ct=null,zt=null;if(!b&&(W||K<.999)){const mt=Ji(K);if(F===2){const Wt=Wn(ge(mt,0,.22));n.position.y+=(1-Wt)*2.8,o.forEach(it=>{it.position.x=it.userData.baseX+it.userData.side*(1-Wt)*1.6});const N=ge(mt,.16,.42);r.forEach((it,Lt)=>{const te=Tn(ge(N,Lt*.05,Lt*.05+.45));it.position.y=it.userData.baseY+(1-te)*2.2}),a.forEach((it,Lt)=>{const te=Wn(ge(N,Lt*.05+.12,Lt*.05+.55));it.position.y=it.userData.baseY+(1-te)*2.4,it.rotation.y=(1-te)*Math.PI*2});const et=ge(mt,.36,.62);h.forEach((it,Lt)=>{const te=Tn(ge(et,Lt*.12,Lt*.12+.5));it.position.x=it.userData.baseX+it.userData.side*(1-te)*2.4});const Z=ge(mt,.56,.82),X=ge(mt,.72,.96);Object.values(f).forEach((it,Lt)=>{const te=Tn(ge(Z,Lt*.12,Lt*.12+.52));it.hipPivot.position.x=it.hipPivot.userData.baseX+it.hipPivot.userData.side*(1-te)*2.5;const xe=Tn(ge(X,Lt*.12,Lt*.12+.52));it.shinGroup.position.x=it.shinGroup.userData.baseX+it.shinGroup.userData.side*(1-xe)*2});const ut=ge(mt,.88,1);ut>0&&(zt={flex:Math.sin(ut*Math.PI*2)*.12}),qt=mt<.38?0:mt<.65?1:2}else if(F===3){const Wt=Wn(ge(mt,0,.25));u.position.y+=(1-Wt)*2.8,u.rotation.x=(1-Wt)*.18;const N=Tn(ge(mt,.18,.44));m.position.y+=(1-N)*3;const et=Wn(ge(mt,.34,.56));St.position.y=St.userData.baseY+(1-et)*2.5,Gt.forEach((Lt,te)=>{const xe=Tn(ge(mt,.42+te*.08,.62+te*.08));Lt.position.y=Lt.userData.baseY+(1-xe)*2.2});const Z=Wn(ge(mt,.48,.68));Yt.position.y=Yt.userData.baseY+(1-Z)*2;const X=gc(ge(mt,.64,.78));lt.position.z=je(-.22,.18,X);const ut=ge(mt,.62,1),it=["wire_i2c_driver","wire_i2c_oled","wire_us","wire_touch","wire_buzzer","wire_led","wire_power"];if(ut>0){const Lt=1/it.length,te=Math.min(it.length-1,Math.floor(ut/Lt));at=it[te],it.forEach((xe,se)=>{const ze=dt[xe];if(!ze)return;const Ue=Ji((ut-se*Lt)/Lt),Ps=gc(Ue);ze.traverse(en=>{if(en.userData.isWireTube&&en.geometry){const xn=Math.floor(en.userData.fullDrawCount*Ps);en.geometry.setDrawRange(0,xn)}en.userData.plugRole==="start"?en.scale.setScalar(Ue>.02?Math.min(1,Ue*6):.001):en.userData.plugRole==="end"&&en.scale.setScalar(Ue>.82?Math.min(1,(Ue-.82)*6):.001)})})}qt=mt<.28?0:mt<.56?1:2}else if(F===4){const Wt=Tn(ge(mt,0,.28));x.position.z+=(1-Wt)*2.8,y.rotation.z=-.24-Math.sin(Wt*Math.PI)*.2,D.rotation.z=.24+Math.sin(Wt*Math.PI)*.2;const N=Tn(ge(mt,.22,.44));I.position.z+=(1-N)*2.4;const et=Wn(ge(mt,.36,.54));S.position.y+=(1-et)*2.2;const Z=Tn(ge(mt,.46,.72));P.position.y+=(1-Z)*3,P.position.z+=(1-Z)*1.4;const X=Wn(ge(mt,.68,.9));kt.position.y+=(1-X)*4.2;const ut=Wn(ge(mt,.6,.85));V.position.y+=(1-ut)*1.8,mt>.72&&(Ct=!0);const it=ge(mt,.76,1);it>0&&(zt={headYaw:Math.sin(it*Math.PI*2)*.34,tailWag:Math.sin(it*Math.PI*5)*.45}),qt=mt<.45?0:mt<.72?1:2}}const Vt=G||at,Rt=!!U,Jt=!!Vt;for(const[mt,Wt]of Object.entries(e)){if(mt==="wires"&&Jt)continue;const N=Rt&&mt===U,et=Rt&&!N||Jt,Z=Wt.userData.isShell&&yt;Wt.traverse(X=>{if(!X.isMesh||!X.userData.origMat||X===E||X===O||X===A)return;const ut=X.userData.origMat;Z?(X.material.transparent=!0,X.material.opacity=.24,X.material.depthWrite=!1,X.material.emissive&&(X.material.emissiveIntensity=0)):et?(X.material.transparent=!0,X.material.opacity=.22,X.material.depthWrite=!0,X.material.emissive&&(X.material.emissiveIntensity=0)):(X.material.transparent=ut.transparent,X.material.opacity=ut.opacity,X.material.depthWrite=!0,X.material.emissive&&(X.material.emissive.copy(N?new Zt(16633954):ut.emissive),X.material.emissiveIntensity=N?.35:ut.emissiveIntensity))})}if(F===3&&(W||K<.999)&&K<.4){const mt=Math.min(3,Math.floor(K/.4*4));_.forEach((Wt,N)=>{Wt.traverse(et=>{et.isMesh&&et.material&&et.material.emissive&&(et.material.emissive.setHex(N===mt?16633954:0),et.material.emissiveIntensity=N===mt?.5:0)})})}for(const[mt,Wt]of Object.entries(dt)){const N=!Jt||mt===Vt;Wt.traverse(et=>{!et.isMesh||!et.userData.origMat||(et.material.transparent=!N,et.material.opacity=N?1:.14,et.material.emissive&&(et.material.emissive.setHex(Jt&&mt===Vt?16633954:0),et.material.emissiveIntensity=Jt&&mt===Vt?.55:0))})}return{activeTaskIndex:qt,activeAutoWireId:at,stepSelfTestLed:Ct,stepSelfTestPose:zt}}return{root:i,bodyRoot:t,partGroups:e,cameraGroup:P,fpvAnchor:j,oledFace:R,setLedState:nt,setBeamVisible:ct,setFovVisible:L,setConesTemporaryHidden:rt,applyPose:Tt,applyBuildState:gt}}const ai=55,xa=[{kind:"bottle",x:-4.2,z:22,r:2.2,h:10.6,color:"#58b4d1",label:"瓶子"},{kind:"cup",x:4.5,z:21,r:2.8,h:5.8,rot:-.55,color:"#f4f1ea",label:"杯子"},{kind:"bottle_wine",x:-19,z:14,r:1.9,h:11.4,color:"#2b6e44",label:"酒瓶"},{kind:"chair",x:-22,z:25.5,w:8.5,d:8.5,h:12.6,rot:.72,color:"#c48a4e",label:"椅子"},{kind:"car",x:23,z:22.5,w:7.4,d:14.5,h:5.6,rot:-1.88,color:"#c83430",label:"汽车"},{kind:"table",x:0,z:-24,w:15,d:10,h:8.4,rot:.08,color:"#b8834b",label:"餐桌"}];function tv(){const i=document.createElement("canvas");i.width=256,i.height=96;const t=i.getContext("2d");t.fillStyle="#f8f6ee",t.fillRect(0,0,256,96),t.fillStyle="#1e3a5c",t.fillRect(0,0,256,16),t.fillRect(0,80,256,16),t.fillStyle="#3b82b6",t.fillRect(16,30,120,12),t.fillStyle="#8cb4d0",t.fillRect(16,50,88,7),t.fillRect(16,62,68,7),t.fillStyle="#e6b843",t.beginPath(),t.arc(204,48,18,0,Math.PI*2),t.fill();const e=new ss(i);return e.colorSpace=Re,e}function vc(i,t,e,n=!1){const s=new Xt,o=new Ba({color:e,roughness:.14,metalness:.06,transparent:!0,opacity:n?.92:.78,clearcoat:.9,clearcoatRoughness:.12}),r=n?[new tt(0,0),new tt(i,0),new tt(i*1.02,t*.56),new tt(i*.92,t*.64),new tt(i*.42,t*.74),new tt(i*.34,t*.94),new tt(i*.38,t*.96),new tt(i*.34,t),new tt(0,t)]:[new tt(0,0),new tt(i*.96,0),new tt(i,t*.08),new tt(i,t*.58),new tt(i*.94,t*.66),new tt(i*.55,t*.78),new tt(i*.34,t*.85),new tt(i*.34,t*.95),new tt(0,t*.95)],a=new bt(new Uo(r,32),o);if(a.castShadow=!0,a.receiveShadow=!0,s.add(a),!n){const d=new Ht({color:3907010,roughness:.25,transparent:!0,opacity:.52}),f=new bt(new un(i*.88,i*.88,t*.52,24),d);f.position.y=t*.265,s.add(f)}const l=new Ht({map:tv(),roughness:.68,metalness:0}),c=new bt(new un(i+.05,i+.05,t*.24,28,1,!0),l);c.position.y=n?t*.3:t*.36,s.add(c);const h=new bt(new un(i*.39,i*.39,t*.095,24),new Ht({color:n?6035995:1454676,roughness:.36}));return h.position.y=n?t*.96:t*.955,h.castShadow=!0,s.add(h),s}function vh(i,t){const e=new Xt,n=new Ba({color:16250093,roughness:.18,metalness:.04,clearcoat:.8,clearcoatRoughness:.15}),s=new bt(new un(i*1.48,i*1,.42,32),n);s.position.y=.21,s.castShadow=!0,s.receiveShadow=!0,e.add(s);const o=[new tt(0,.38),new tt(i*.82,.38),new tt(i*.96,t*.55),new tt(i,t),new tt(i*.88,t),new tt(i*.84,t*.55),new tt(i*.72,.72),new tt(0,.72)],r=new bt(new Uo(o,32),n);r.castShadow=!0,r.receiveShadow=!0,e.add(r);const a=new bt(new un(i*.86,i*.86,.18,28),new Ht({color:3875090,roughness:.18}));a.position.y=t-.55,e.add(a);const l=new bt(new To(i*.99,.09,10,32),new Ht({color:1981020,roughness:.35}));l.rotation.x=Math.PI/2,l.position.y=t-.1,e.add(l);const c=new bt(new To(t*.3,.34,14,28,Math.PI*1.15),n);return c.rotation.z=-Math.PI*.57,c.position.set(i*.92,t*.54,0),c.castShadow=!0,e.add(c),e}function ev(){const i=new Xt,t=new Ht({color:13143376,roughness:.52}),e=new Ht({color:10184756,roughness:.58}),n=6,s=6.4,o=6;for(const[c,h]of[[-2.7,-2.5],[2.7,-2.5],[-2.7,2.5],[2.7,2.5]]){const d=new bt(new Ie(.68,n,.68,2,.1),e);d.position.set(c,n/2,h),d.castShadow=!0,d.receiveShadow=!0,i.add(d)}for(const c of[-2.5,2.5]){const h=new bt(new Ie(5.2,.38,.38,1,.06),e);h.position.set(0,1.9,c),i.add(h)}const r=new bt(new Ie(s,.58,o,2,.14),t);r.position.y=n+.25,r.castShadow=!0,r.receiveShadow=!0,i.add(r);for(const c of[-2.7,2.7]){const h=new bt(new Ie(.66,6.4,.66,2,.1),t);h.position.set(c,n+3.5,-2.6),h.castShadow=!0,i.add(h)}const a=new bt(new Ie(6.2,.9,.62,2,.14),t);a.position.set(0,n+6.4,-2.6),a.castShadow=!0,i.add(a);const l=new bt(new Ie(5.2,.5,.44,1,.08),e);l.position.set(0,n+2.1,-2.6),i.add(l);for(const c of[-1.4,0,1.4]){const h=new bt(new Ie(.45,4.1,.34,1,.06),t);h.position.set(c,n+4.2,-2.6),h.castShadow=!0,i.add(h)}return i}function nv(){const i=new Xt,t=new Ba({color:13381164,roughness:.24,metalness:.42,clearcoat:.95,clearcoatRoughness:.12}),e=new Ht({color:1451062,roughness:.08,metalness:.85}),n=new Ht({color:1448223,roughness:.85}),s=new Ht({color:14278888,roughness:.22,metalness:.88}),o=new bt(new Ie(6.8,2.2,13.8,3,.55),t);o.position.y=2.05,o.castShadow=!0,o.receiveShadow=!0,i.add(o);const r=new bt(new Ie(5.8,2.1,6.8,3,.6),t);r.position.set(0,3.85,-.5),r.castShadow=!0,i.add(r);const a=new bt(new Qe(5.1,1.65,.2),e);a.position.set(0,3.7,2.9),a.rotation.x=-.35;const l=new bt(new Qe(5,1.55,.2),e);l.position.set(0,3.65,-3.9),l.rotation.x=.38,i.add(a,l);for(const f of[-1,1]){const u=new bt(new Qe(.16,1.35,5.2),e);u.position.set(f*2.86,3.85,-.5),i.add(u)}for(const[f,u]of[[-3.35,4.1],[3.35,4.1],[-3.35,-4.1],[3.35,-4.1]]){const g=new bt(new un(1.42,1.42,.95,24),n);g.rotation.z=Math.PI/2,g.position.set(f,1.42,u),g.castShadow=!0;const _=new bt(new un(.86,.86,1,18),s);_.rotation.z=Math.PI/2,_.position.set(f,1.42,u),i.add(g,_)}const c=new Ht({color:16775388,emissive:16770206,emissiveIntensity:1.8});for(const f of[-2.2,2.2]){const u=new bt(new Ie(1.25,.6,.26,1,.1),c);u.position.set(f,2.15,6.86),i.add(u)}const h=new bt(new Ie(2.6,.72,.2,1,.08),n);h.position.set(0,1.72,6.86),i.add(h);const d=new Ht({color:16726832,emissive:16722464,emissiveIntensity:1.2});for(const f of[-2.3,2.3]){const u=new bt(new Ie(1.2,.52,.22,1,.08),d);u.position.set(f,2.25,-6.86),i.add(u)}return i}function iv(){const i=new Xt,t=new Ht({color:12749394,roughness:.56}),e=new Ht({color:9396274,roughness:.6}),n=7.4;for(const[r,a]of[[-6.2,-4],[6.2,-4],[-6.2,4],[6.2,4]]){const l=new bt(new Ie(.85,n,.85,2,.12),e);l.position.set(r,n/2,a),l.castShadow=!0,l.receiveShadow=!0,i.add(l)}const s=new bt(new Ie(14.8,.85,9.8,2,.2),t);s.position.y=n+.4,s.castShadow=!0,s.receiveShadow=!0,i.add(s);const o=vh(1.5,3.2);return o.position.set(-2.5,n+.82,.8),o.rotation.y=.5,i.add(o),i}function sv(i){let t;if(i.kind==="bottle")t=vc(i.r,i.h,i.color,!1);else if(i.kind==="bottle_wine")t=vc(i.r,i.h,i.color,!0);else if(i.kind==="cup")t=vh(i.r,i.h);else if(i.kind==="chair")t=ev();else if(i.kind==="car")t=nv();else if(i.kind==="table")t=iv();else{t=new Xt;const e=new bt(new Ie(i.w||6,i.h||6,i.d||6,3,.5),new Ht({color:i.color||"#d49a5a",roughness:.58}));e.position.y=(i.h||6)/2,t.add(e)}return t.rotation.y=i.rot||0,t.position.set(i.x,0,i.z),t}const _o=new Uint8ClampedArray(256);for(let i=0;i<256;i++)_o[i]=Math.min(255,Math.round(Math.pow(i/255,1/2.2)*255));function ov(i,t){const e=new oh,n=new Zt(16184296),s=new Zt(329745);e.background=n.clone(),e.fog=new Na(16184296,85,190);const o=new Fe(40,1,.5,400);o.position.set(16,15,22);const r=640,a=400,l=new Fe(50,r/a,.35,150),c=new Kn(r,a),h=new Uint8Array(r*a*4);let d=null;const f=new N0({antialias:!0,powerPreference:"high-performance"});f.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),f.shadowMap.enabled=!0,f.shadowMap.type=Ac,f.toneMapping=Rc,f.toneMappingExposure=1.05,i.appendChild(f.domElement);const u=new ua(f);e.environment=u.fromScene(new Ug,.04).texture,e.environmentIntensity=.62;const g=new Sg(o,f.domElement);g.enableDamping=!0,g.dampingFactor=.08,g.maxPolarAngle=Math.PI/2-.04,g.minDistance=8,g.maxDistance=95,g.target.set(0,3.2,0);const _={active:!1,pos:new C,target:new C};g.addEventListener("start",()=>{_.active=!1});const m=new fg(16776693,14209214,.9);e.add(m);const p=new br(16775402,1.45);p.position.set(22,38,24),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),p.shadow.camera.near=5,p.shadow.camera.far=120,p.shadow.camera.left=-45,p.shadow.camera.right=45,p.shadow.camera.top=45,p.shadow.camera.bottom=-45,p.shadow.bias=-5e-4,e.add(p);const w=new br(15660543,.42);w.position.set(-20,18,-18),e.add(w);const x=new br(10207487,0);x.position.set(-18,22,32),e.add(x);const y=new mg(16773590,0,58,Math.PI/3.4,.65,1.15);y.castShadow=!1;const D=new ye;e.add(y,D),y.target=D;const R=new ns(320,320),A=new Ht({color:16052452,roughness:.92,metalness:0}),I=new bt(R,A);I.rotation.x=-Math.PI/2,I.receiveShadow=!0,e.add(I);const E=new uc(240,48,14736075,15328470);E.position.y=.01,e.add(E);const S=new uc(240,48,2504788,1582394);S.position.y=.012,S.visible=!1,e.add(S);const P=new bt(new Qe(46,.16,32),new Ht({map:Og(),roughness:.78}));P.position.set(0,.08,0),P.receiveShadow=!0,e.add(P);const O=new Xt,B=[];for(const Q of xa){const gt=sv(Q);O.add(gt),gt.traverse(F=>{F.isMesh&&B.push(F)})}O.visible=!1,e.add(O);const k=Qg();e.add(k.root);let j=!1,V=!1;function st(){V&&j?(e.background.copy(s),e.fog.color.copy(s),m.color.setHex(5929384),m.groundColor.setHex(593432),m.intensity=.07,p.intensity=.04,w.intensity=.02,x.intensity=.09,e.environmentIntensity=.05,A.color.setHex(791070),E.visible=!1,S.visible=!0,y.intensity=3.8,f.toneMappingExposure=1.35):(e.background.copy(n),e.fog.color.copy(n),m.color.setHex(16776693),m.groundColor.setHex(14209214),m.intensity=.9,p.intensity=1.45,w.intensity=.42,x.intensity=0,e.environmentIntensity=.62,A.color.setHex(16052452),E.visible=!0,S.visible=!1,y.intensity=0,f.toneMappingExposure=1.05)}function Y(Q){j=!!Q,st()}function pt(Q){Q.updateMatrixWorld(!0);const gt=new Un,F=new Un;return Q.traverse(b=>{var M;!b.isMesh||!b.visible||(M=b.userData)!=null&&M.isCone||(b.geometry.boundingBox||b.geometry.computeBoundingBox(),F.copy(b.geometry.boundingBox).applyMatrix4(b.matrixWorld),gt.union(F))}),gt}const _t=new Map;function St(Q,gt,F){if(!t)return;if(!gt){t.innerHTML="",_t.clear();return}const b=i.clientWidth,M=i.clientHeight;if(b===0||M===0)return;const U=new C;for(const G of Q){const K=k.partGroups[G.id];if(!K)continue;let W=_t.get(G.id);W||(W=document.createElement("button"),W.type="button",W.className="mat-label",W.textContent=G.matLabel,W.dataset.partId=G.id,t.appendChild(W),_t.set(G.id,W));const yt=pt(K);yt.isEmpty()?(K.getWorldPosition(U),U.y+=1.4):(yt.getCenter(U),U.y=yt.max.y+.55),U.project(o);const ht=(U.x*.5+.5)*b,vt=(-U.y*.5+.5)*M,qt=U.z<1&&ht>28&&ht<b-28&&vt>26&&vt<M-24;W.style.display=qt?"block":"none",W.style.left=`${ht}px`,W.style.top=`${vt}px`,W.classList.toggle("is-active",F===G.id)}}function Gt(Q){V=!!Q,P.visible=!Q,O.visible=Q,Q||(k.root.position.set(0,0,0),k.root.rotation.set(0,0,0)),st()}const Yt={parts:{pos:[0,39,27],target:[0,.4,0]},chassis:{pos:[15.5,11.5,18],target:[0,3.6,.2]},electronics:{pos:[13,14.5,13.5],target:[0,5.2,.6]},vision:{pos:[14.5,11.8,22.5],target:[0,6.2,8.2]},deploy:{pos:[15.5,12.2,23.5],target:[0,5.8,7.2]}};function J(Q,gt=null,F=null,b=!1){let M,U;if(gt&&k.partGroups[gt]){const G=pt(k.partGroups[gt]),K=new C;G.isEmpty()?k.partGroups[gt].getWorldPosition(K):G.getCenter(K),M=K,U=new C(K.x+11,K.y+8,K.z+13)}else if(Q==="mat")M=new C(0,.4,0),U=new C(0,39,27);else if(Q==="arena"){const G=k.root.position.x,K=k.root.position.z;M=new C(G,4.2,K+10),U=new C(G+22,17,K-15)}else F&&Yt[F]?(M=new C(...Yt[F].target),U=new C(...Yt[F].pos)):(M=new C(0,4.2,.5),U=new C(16,14,19));b?(_.active=!1,g.target.copy(M),o.position.copy(U)):(_.target.copy(M),_.pos.copy(U),_.active=!0)}function lt(Q){if(!Q)return;const gt=k.root.position.x,F=k.root.position.z,b=k.root.rotation.y,M=gt-Math.sin(b)*22,U=F-Math.cos(b)*22;o.position.lerp(new C(M,15,U),.08),g.target.lerp(new C(gt+Math.sin(b)*8,4.5,F+Math.cos(b)*8),.14)}const wt=new C,dt=new jn,Dt=new C,kt=new C;function Bt(){k.root.updateMatrixWorld(!0),k.fpvAnchor.getWorldPosition(wt),k.cameraGroup.getWorldQuaternion(dt),Dt.set(0,-.14,1).applyQuaternion(dt).normalize(),kt.copy(wt).addScaledVector(Dt,18),y.position.copy(wt),D.position.copy(kt),l.position.copy(wt),l.lookAt(kt)}function Pt(Q){if(!Q)return;Bt();const gt=f.getRenderTarget(),F=f.toneMapping;k.setConesTemporaryHidden(!0),f.toneMapping=Dn,f.setRenderTarget(c),f.render(e,l),f.readRenderTargetPixels(c,0,0,r,a,h),f.setRenderTarget(gt),f.toneMapping=F,k.setConesTemporaryHidden(!1),Q.width!==r&&(Q.width=r),Q.height!==a&&(Q.height=a);const b=Q.getContext("2d");d||(d=b.createImageData(r,a));const M=d.data;for(let U=0;U<a;U++){const G=(a-1-U)*r*4,K=U*r*4;for(let W=0;W<r*4;W+=4){const yt=G+W,ht=K+W;M[ht]=_o[h[yt]],M[ht+1]=_o[h[yt+1]],M[ht+2]=_o[h[yt+2]],M[ht+3]=255}}b.putImageData(d,0,0)}const nt=new xg;function ct(Q=0){const gt=k.root.rotation.y+Q,F=new C(Math.sin(gt),0,Math.cos(gt)).normalize(),b=new C(k.root.position.x+F.x*7.2,4.5,k.root.position.z+F.z*7.2);nt.set(b,F),nt.far=140;const M=nt.intersectObjects(B,!1);let U=140;if(M.length>0&&(U=Math.min(U,M[0].distance)),Math.abs(F.x)>1e-4){const G=((F.x>0?ai:-ai)-b.x)/F.x;G>0&&(U=Math.min(U,G))}if(Math.abs(F.z)>1e-4){const G=((F.z>0?ai:-ai)-b.z)/F.z;G>0&&(U=Math.min(U,G))}return Math.max(2,U)}function L(Q,gt){if(Math.abs(Q)>ai-8||Math.abs(gt)>ai-8)return!0;const F=6.8;for(const b of xa){const M=b.r?b.r:Math.max(b.w,b.d)*.46;if(Math.hypot(Q-b.x,gt-b.z)<F+M)return!0}return!1}function At(){const Q=i.clientWidth,gt=i.clientHeight;Q<=0||gt<=0||(o.aspect=Q/gt,o.updateProjectionMatrix(),f.setSize(Q,gt,!1))}new ResizeObserver(At).observe(i),At();function Tt(Q=.016){if(_.active){const gt=1-Math.exp(-6.5*Math.max(.001,Q));o.position.lerp(_.pos,gt),g.target.lerp(_.target,gt),o.position.distanceTo(_.pos)<.08&&g.target.distanceTo(_.target)<.08&&(_.active=!1)}Bt(),g.update(),f.render(e,o)}return{scene:e,camera:o,controls:g,dog:k,setMode:Gt,setNightMode:Y,frameCamera:J,updateChaseCamera:lt,renderFpvToCanvas:Pt,measureDistanceCm:ct,checkCollision:L,syncMatLabels:St,render:Tt}}function rv(i,{dogX:t,dogZ:e,dogYaw:n,obstacles:s,arenaHalfSize:o}){if(!i)return;const r=i.getContext("2d"),a=i.width,l=i.height;r.clearRect(0,0,a,l),r.fillStyle="#f8f5ea",r.fillRect(0,0,a,l),r.strokeStyle="#e4dfd1",r.lineWidth=1;const c=a/8;for(let u=1;u<8;u++)r.beginPath(),r.moveTo(u*c,0),r.lineTo(u*c,l),r.stroke(),r.beginPath(),r.moveTo(0,u*c),r.lineTo(a,u*c),r.stroke();const h=u=>(u+o)/(o*2)*a;for(const u of s){const g=h(u.x),_=h(u.z);if(r.fillStyle=u.color||"#d59f63",u.kind==="cylinder"){const m=u.r/(o*2)*a;r.beginPath(),r.arc(g,_,Math.max(4,m),0,Math.PI*2),r.fill()}else{const m=u.w/(o*2)*a,p=u.d/(o*2)*l;r.save(),r.translate(g,_),r.rotate(-(u.rot||0)),r.fillRect(-m/2,-p/2,m,p),r.restore()}}const d=h(t),f=h(e);r.save(),r.translate(d,f),r.rotate(-n),r.fillStyle="rgba(235, 112, 82, 0.22)",r.beginPath(),r.moveTo(0,4),r.lineTo(-10,26),r.lineTo(10,26),r.closePath(),r.fill(),r.fillStyle="#1e3a5c",r.beginPath(),r.roundRect(-6,-8,12,16,3),r.fill(),r.fillStyle="#fdd062",r.beginPath(),r.arc(0,6,4,0,Math.PI*2),r.fill(),r.restore()}let Ii=null;function av(){if(!Ii&&typeof window<"u"){const i=window.AudioContext||window.webkitAudioContext;i&&(Ii=new i)}return Ii&&Ii.state==="suspended"&&Ii.resume().catch(()=>{}),Ii}function Co(i=880,t=.09,e="sine",n=.08){const s=av();if(!s)return;const o=s.currentTime,r=s.createOscillator(),a=s.createGain();r.type=e,r.frequency.setValueAtTime(i,o),a.gain.setValueAtTime(n,o),a.gain.exponentialRampToValueAtTime(1e-4,o+t),r.connect(a),a.connect(s.destination),r.start(o),r.stop(o+t+.02)}function Ro(i=!0){i&&(Co(980,.07,"triangle",.07),setTimeout(()=>Co(1320,.09,"triangle",.07),75))}function _h(i=!0){i&&Co(620,.11,"square",.05)}function xh(i=!0){if(!i)return;[659,784,987,1318].forEach((e,n)=>{setTimeout(()=>Co(e,.08,"triangle",.065),n*95)})}const yh="hakimi_vision_state_v3",ao="./workbench/#detection";function lv(){try{return JSON.parse(localStorage.getItem(yh)||"{}")}catch{return{}}}const Ni=lv(),v={stepIdx:0,arenaTab:"vision",lang:Ni.lang==="en"?"en":"zh",partDetailId:null,hoveredPartId:null,hoveredWireId:null,isPlaying:!1,playSpeed:1,animPhase:1,exploded:!1,shellXray:!1,showFov:Ni.showFov??!0,nightMode:Ni.nightMode??!0,settingsOpen:!1,flowModalOpen:!1,selectedFlowId:"way_clear",deploy:{status:"idle",models:Object.fromEntries(Oi.map(i=>[i.file,{state:"pending",sizeMB:null}])),logs:[]},vision:{mode:"auto",view:"raw",live:!0,running:!1,boxes:[],hasEnhanced:!1,enhancing:!1,summaryText:"",provider:"",lastElapsedMs:0,lastModeLabel:"",lastTargetLabel:"—",lastLuma:null,lastEnhancedLuma:null,lastEnhancedRescued:0},simConfig:{target:"sim",buzzerAudio:Ni.buzzerAudio??!0,showBeam:Ni.showBeam??!1,chaseCam:Ni.chaseCam??!1},drive:{mode:"manual",speedPct:70,pitchDeg:0,action:"stand",ledOn:!1,buzzerOn:!1,mood:"happy",gaitLabel:"STAND",frontDistCm:22,keys:{up:!1,down:!1,left:!1,right:!1},dpad:{throttle:0,turn:0},serialLines:[]}};function Je(){try{localStorage.setItem(yh,JSON.stringify({lang:v.lang,buzzerAudio:v.simConfig.buzzerAudio,showBeam:v.simConfig.showBeam,showFov:v.showFov,nightMode:v.nightMode,chaseCam:v.simConfig.chaseCam}))}catch{}}function cn(i){return String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")}function Ce(){var i;return((i=zi[v.stepIdx])==null?void 0:i.id)||"parts"}function Mh(){const i=window.location.hash||"#parts",t=zi.findIndex(e=>e.hash===i);v.stepIdx=t>=0?t:0,v.partDetailId=null,v.hoveredPartId=null,v.hoveredWireId=null,v.isPlaying=!1,v.animPhase=1,v.exploded=!1}function Sh(){return v.drive.serialLines.map(i=>`<div class="${i.level==="warn"?"serial-line--warn":i.level==="ok"?"serial-line--ok":""}">[${i.ts}] ${cn(i.msg)}</div>`).join("")}function bh(){return v.deploy.logs.length===0?`<div>${v.lang==="zh"?"等待部署指令，点击上方按钮校验本地 ONNX 权重…":"Ready. Click Deploy to verify local ONNX weights…"}</div>`:v.deploy.logs.map(i=>`<div class="${i.level==="warn"?"serial-line--warn":i.level==="ok"?"serial-line--ok":""}">[${i.ts}] ${cn(i.msg)}</div>`).join("")}function ve(i,t=""){const n=new Date().toTimeString().slice(0,8);v.drive.serialLines.push({ts:n,msg:i,level:t}),v.drive.serialLines.length>60&&v.drive.serialLines.shift();const s=document.getElementById("serial-log");s&&(s.innerHTML=Sh(),s.scrollTop=s.scrollHeight)}function Ui(i,t=""){const n=new Date().toTimeString().slice(0,8);v.deploy.logs.push({ts:n,msg:i,level:t}),v.deploy.logs.length>40&&v.deploy.logs.shift();const s=document.getElementById("deploy-log");s&&(s.innerHTML=bh(),s.scrollTop=s.scrollHeight)}const wr={zh:{brand:"哈基米视觉平台",subtitlePrefix:"夜间视觉系统",subtitleText:"ESP32 载体 · 算法部署 · 工作台",switchWorkbench:"哈基米工作台 →",navHardware:"硬件载体",navDeploy:"算法部署",navArena:"3D 仿真",navWorkbench:"哈基米工作台",arenaTabVision:"视觉检测",arenaTabControl:"机械狗操控",workbenchTitle:"3D 硬件装配台",arenaTitle:"3D 夜间仿真竞技场",arenaTitleDay:"3D 桌面仿真竞技场",deployTitle:"夜间视觉 · 算法部署台",simPill:"3D 仿真器",realPill:"实车 (ESP32 Wi-Fi)",playTitle:"播放 / 暂停装配动画",speedTitle:"切换播放速度",explodeTitle:"爆炸视图 (E)",xrayTitle:"外壳透视 X-Ray (X)",fovTitle:"视觉视锥体 (V)",chaseTitle:"跟随视角 (C)",nightTitle:"切换夜间 / 白天光照 (N)",flowTitle:"打开自主决策流程图",backBtn:"← 上一步",stepsHint:"方向键切换阶段",nextPrefix:"下一步：",enterWorkbench:"进入哈基米工作台 →",backToStep:"← 返回第 {n} 步 · {short}",escBadge:"Esc",specsHeading:"核心参数",fittedInStep:"集成于第 {n} 步 · {short}",modulesHeading:"包含模块",highlightsHeading:"架构说明",pinMapHeading:"ESP32 总线与引脚映射",flowMiniTitle:"决策流程图",flowAutoOff:"自动巡航未开启",flowModalTitle:"机械狗自主决策逻辑",flowModalSub:"避障与交互状态机",flowPickHint:"点击节点查看对应代码",hudDistance:"前方距离",hudGait:"当前步态",hudMode:"运行模式",hudTarget:"识别目标",driveHeading:"运动控制",speedLabel:"速度",modeLabel:"模式",modeManual:"手动",modeAuto:"自动",modeStop:"急停",nightModeBtn:"夜间",dayModeBtn:"白天",visionHeading:"夜间视觉检测联动",detectModeFast:"快速",detectModeAuto:"自动",detectModePrecision:"高精度",liveOnBtn:"实时检测: 运行中",liveOffBtn:"开启实时检测",singleDetectBtn:"单帧检测",saveFpvBtn:"保存 PNG",fpvTitle:"哈基米第一视角",fpvRaw:"原图",fpvEnhanced:"增强",fpvQuickDetect:"暂停实时",fpvQuickResume:"开启实时",petActionsHeading:"哈基米 互动动作",actStand:"站立",actSit:"坐下",actWave:"招手",actMambo:"曼波舞",actStretch:"伸懒腰",actSleep:"趴下睡觉",actPet:"摸头杀",openVisionBtn:"进入哈基米工作台（完整功能） →",actuatorsHeading:"外设与姿态",ledLabel:"项圈 LED",buzzerLabel:"蜂鸣器",pitchLabel:"俯仰角",serialHeading:"视觉与串口日志",clearBtn:"清空",settingsTitle:"仿真与显示设置",connectLabel:"仿真目标",connectSimDesc:"纯软件模式：在 3D 桌面夜间场景中实时取景并调用本地 ONNX 模型推理，无需任何硬件。",connectRealDesc:"预留接口：后续可通过 WebSocket (ws://192.168.4.1:81) 联动真实 ESP32 载具。",displaySoundHeading:"显示与音效",optBuzzer:"通过浏览器扬声器播放蜂鸣器提示音",optBeam:"显示 HC-SR04 超声波探测光束",optFov:"显示头部夜间视觉摄像头视锥",optNight:"3D 仿真默认启用夜间暗光环境",optChase:"3D 相机自动跟随机械狗移动",resetSimBtn:"重置仿真位置",applyBtn:"应用设置",stepLabel:"阶段 {n} / 6",partsHeading:"全车硬件模块",deployFeaturesHeading:"哈基米工作台能力",deployModelsHeading:"本地 ONNX 模型清单",deployLogHeading:"部署日志",deployBtn:"部署视觉算法到哈基米",deployingBtn:"正在校验与部署…",deployedBtn:"已部署 · 重新校验",modelPending:"待校验",modelChecking:"校验中…",modelReady:"已就绪",modelMissing:"未找到"},en:{brand:"HAKIMI VISION",subtitlePrefix:"NIGHT VISION SYSTEM",subtitleText:"ESP32 Carrier · Deploy · Workbench",switchWorkbench:"Workbench →",navHardware:"Hardware",navDeploy:"Deploy",navArena:"3D Arena",navWorkbench:"Workbench",arenaTabVision:"Vision",arenaTabControl:"Controls",workbenchTitle:"3D ASSEMBLY BENCH",arenaTitle:"3D NIGHT ARENA",arenaTitleDay:"3D TEST ARENA",deployTitle:"VISION DEPLOYMENT",simPill:"3D Simulator",realPill:"Real dog (ESP32 Wi-Fi)",playTitle:"Play / Pause assembly animation",speedTitle:"Playback speed",explodeTitle:"Exploded view (E)",xrayTitle:"Shell X-Ray (X)",fovTitle:"Camera FOV cone (V)",chaseTitle:"Chase view (C)",nightTitle:"Toggle Night / Day lighting (N)",flowTitle:"Open autonomous decision flowchart",backBtn:"← Back",stepsHint:"arrow keys",nextPrefix:"Next: ",enterWorkbench:"Open Hakimi Workbench →",backToStep:"← Back to step {n} · {short}",escBadge:"Esc",specsHeading:"SPECS",fittedInStep:"Integrated in step {n} · {short}",modulesHeading:"MODULES",highlightsHeading:"HIGHLIGHTS",pinMapHeading:"ESP32 BUS & PIN MAP",flowMiniTitle:"PROGRAM FLOW",flowAutoOff:"Auto is off",flowModalTitle:"HOW THE PET DECIDES",flowModalSub:"Obstacle avoider & pet state machine",flowPickHint:"Pick a box to see its code",hudDistance:"DISTANCE",hudGait:"GAIT",hudMode:"MODE",hudTarget:"DETECTED",driveHeading:"DRIVE",speedLabel:"Speed",modeLabel:"Mode",modeManual:"Manual",modeAuto:"Auto",modeStop:"Stop",nightModeBtn:"Night",dayModeBtn:"Day",visionHeading:"NIGHT VISION DETECTION",detectModeFast:"Fast",detectModeAuto:"Auto",detectModePrecision:"Precision",liveOnBtn:"Live: Running",liveOffBtn:"Start Live",singleDetectBtn:"Detect Once",saveFpvBtn:"Save PNG",fpvTitle:"Hakimi FPV Camera",fpvRaw:"Raw",fpvEnhanced:"Enhanced",fpvQuickDetect:"Pause Live",fpvQuickResume:"Resume Live",petActionsHeading:"HAKIMI PET ACTIONS",actStand:"Stand",actSit:"Sit",actWave:"Wave",actMambo:"Mambo",actStretch:"Stretch",actSleep:"Sleep",actPet:"Head Pat",openVisionBtn:"Open Hakimi Workbench (Full) →",actuatorsHeading:"ACTUATORS & POSTURE",ledLabel:"Collar LED",buzzerLabel:"Buzzer",pitchLabel:"Pitch",serialHeading:"VISION & SERIAL LOG",clearBtn:"Clear",settingsTitle:"SETTINGS",connectLabel:"SIMULATION TARGET",connectSimDesc:"Software-only mode: real-time 3D night FPV capture with local ONNX inference, no hardware required.",connectRealDesc:"Reserved WebSocket interface (ws://192.168.4.1:81) for a future ESP32 carrier.",displaySoundHeading:"DISPLAY & SOUND",optBuzzer:"Play the buzzer through the speakers",optBeam:"Show the ultrasonic beam",optFov:"Show the night vision camera FOV cone",optNight:"Use night lighting by default in 3D arena",optChase:"Camera follows the robot dog",resetSimBtn:"Reset simulation",applyBtn:"Apply",stepLabel:"STAGE {n} OF 6",partsHeading:"HARDWARE MODULES",deployFeaturesHeading:"WORKBENCH CAPABILITIES",deployModelsHeading:"LOCAL ONNX MODELS",deployLogHeading:"DEPLOY LOG",deployBtn:"Deploy Vision Models to Hakimi",deployingBtn:"Checking & deploying…",deployedBtn:"Deployed · Re-check",modelPending:"Pending",modelChecking:"Checking…",modelReady:"Ready",modelMissing:"Missing"}};function ot(i,t,e={}){let s=(wr[i]||wr.zh)[t]??wr.zh[t]??t;for(const[o,r]of Object.entries(e))s=s.replaceAll(`{${o}}`,String(r));return s}const cv="modulepreload",hv=function(i,t){return new URL(i,t).href},_c={},dv=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let r=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=r(e.map(h=>{if(h=hv(h,n),h in _c)return;_c[h]=!0;const d=h.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(!!n)for(let _=a.length-1;_>=0;_--){const m=a[_];if(m.href===h&&(!d||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const g=document.createElement("link");if(g.rel=d?"stylesheet":cv,d||(g.as="script"),g.crossOrigin="",g.href=h,c&&g.setAttribute("nonce",c),document.head.appendChild(g),d)return new Promise((_,m)=>{g.addEventListener("load",_),g.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},ya=["自行车","船","瓶子","公交车","汽车","猫","椅子","杯子","狗","摩托车","人","餐桌"],Pe=256,xc=.85;function Ma(i){return new URL(i,window.location.href).href}const uv={B:"快速 · B_original_finetuned",auto:"自动路由",C:"高精度 · U-Net + C_mixed"},Ha=document.createElement("canvas");Ha.width=32;Ha.height=32;const yc=Ha.getContext("2d",{willReadFrequently:!0});function Sa(i){yc.drawImage(i,0,0,32,32);const t=yc.getImageData(0,0,32,32).data;let e=0;for(let n=0;n<t.length;n+=4)e+=.2126*t[n]+.7152*t[n+1]+.0722*t[n+2];return e/(1024*255)}function fv(){if(typeof Worker!="function"||typeof OffscreenCanvas!="function"||typeof createImageBitmap!="function")return null;let i;try{i=new Worker(Ma("./workbench/detection-live-worker.js?v=detection-8"),{type:"module"})}catch{return null}let t=0,e=null,n=!1,s=!1,o=null;function r(a,l){if(!e)return;const{resolve:c,reject:h,timer:d}=e;e=null,clearTimeout(d),a?h(a):c(l)}return i.onmessage=({data:a})=>{(e==null?void 0:e.id)===a.id&&r(a.error?new Error(a.error):null,a.result)},i.onerror=a=>{a.preventDefault(),o=new Error(a.message||"后台检测线程不可用"),r(o)},i.onmessageerror=()=>{o=new Error("后台检测结果读取失败"),r(o)},{async run(a,l="B",c=.25){if(o)throw o;if(n||e||s)return null;s=!0;const h=performance.now();try{const d=Sa(a),f=await createImageBitmap(a);if(n||o)throw f.close(),o||new DOMException("已停止检测","AbortError");const u=++t,g=await new Promise((D,R)=>{e={id:u,resolve:D,reject:R,timer:setTimeout(()=>r(new Error("后台检测超时")),45e3)};try{i.postMessage({id:u,bitmap:f,requested:l},[f])}catch(A){f.close(),r(A)}}),_=Math.round(performance.now()-h),p=(g.fused||g.raw||[]).filter(D=>D.score>=c),w=p.filter(D=>D.source==="enhanced").length,x=g.model||l,y=l==="auto"?x==="C"?"自动 → 高精度 (U-Net+C)":"自动 → 快速 (B)":uv[l]||x;return{boxes:p,elapsedMs:_,provider:String(g.provider||"wasm").toUpperCase(),modelUsed:x,modeLabel:y,luma:d,reason:g.reason||null,enhancedRescued:w}}finally{s=!1}},close(){n||(n=!0,i.terminate(),r(new DOMException("已停止检测","AbortError")))}}}let lo=null;async function pv(){return lo||(lo=(async()=>{const i=Ma("./workbench/vendor/"),t=await dv(()=>import(`${i}ort.all.min.mjs`),[],import.meta.url);t.env.wasm.wasmPaths=i,t.env.wasm.numThreads=crossOriginIsolated?Math.min(4,navigator.hardwareConcurrency||1):1,t.env.logLevel="error";const e=await fetch(Ma("./workbench/model/nightvision_live.onnx"));if(!e.ok)throw new Error("增强模型加载失败");const n=await e.arrayBuffer(),s=["webgpu","webgl","wasm"];let o=null,r="wasm";for(const a of s){if(a==="webgpu")try{if(!navigator.gpu||!await navigator.gpu.requestAdapter())continue}catch{continue}try{o=await t.InferenceSession.create(n,{executionProviders:[a]}),r=a;break}catch{}}if(!o)throw new Error("无法初始化增强推理会话");return{ort:t,session:o,provider:r}})().catch(i=>{throw lo=null,i})),lo}const Ga=document.createElement("canvas");Ga.width=Pe;Ga.height=Pe;const Mc=Ga.getContext("2d",{willReadFrequently:!0}),gs=new Float32Array(3*Pe*Pe);function Sc(i){const t=new Uint16Array(i),e=new Uint16Array(i),n=new Float32Array(i);for(let s=0;s<i;s++){const o=Math.max(0,Math.min(Pe-1,(s+.5)*Pe/i-.5));t[s]=Math.floor(o),e[s]=Math.min(Pe-1,t[s]+1),n[s]=o-t[s]}return{start:t,end:e,frac:n}}async function mv(i,t){const{ort:e,session:n}=await pv(),s=Sa(i),o=Pe*Pe;Mc.drawImage(i,0,0,Pe,Pe);const r=Mc.getImageData(0,0,Pe,Pe).data;for(let x=0,y=0;x<o;x++,y+=4)gs[x]=r[y]/255,gs[o+x]=r[y+1]/255,gs[2*o+x]=r[y+2]/255;const a=new e.Tensor("float32",gs,[1,3,Pe,Pe]);let l,c;try{l=await n.run({photo:a});const x=l.enhanced||l[n.outputNames[0]];c=Float32Array.from(await x.getData())}finally{a.dispose(),l&&Object.values(l).forEach(x=>x.dispose())}const h=new Float32Array(3*o);for(let x=0;x<h.length;x++)h[x]=(c[x]-gs[x])*255;const d=i.width,f=i.height;t.width!==d&&(t.width=d),t.height!==f&&(t.height=f);const u=t.getContext("2d",{willReadFrequently:!0});u.drawImage(i,0,0);const g=u.getImageData(0,0,d,f),_=g.data,m=Sc(d),p=Sc(f);for(let x=0;x<f;x++){const y=p.start[x]*Pe,D=p.end[x]*Pe,R=p.frac[x];for(let A=0;A<d;A++){const I=m.start[A],E=m.end[A],S=m.frac[A],P=(x*d+A)*4;for(let O=0;O<3;O++){const B=O*o+y,k=O*o+D,j=h[B+I]*(1-S)+h[B+E]*S,V=h[k+I]*(1-S)+h[k+E]*S,st=_[P+O],Y=Math.max(0,Math.min(255,st+j*(1-R)+V*R));_[P+O]=Math.round((1-xc)*st+xc*Y)}}}u.putImageData(g,0,0);const w=Sa(t);return{rawLuma:s,enhancedLuma:w}}const bc=["#e7c85b","#65dbd4","#c7a8ff","#f6a06a","#79c5ff","#f6a6cb","#9de47c","#e5d5a0","#adbbff","#f08f81","#68dfbf","#9bd3ec"];function gv(i,t,e,n){const s=i.width,o=i.height,r=i.getContext("2d");if(r.clearRect(0,0,s,o),!t||t.length===0)return;const a=s/e,l=o/n,c=Math.max(12,Math.round(s/32));r.font=`700 ${c}px "Microsoft YaHei UI", system-ui, sans-serif`,r.lineWidth=Math.max(2,Math.round(s/240));for(const h of[...t].reverse()){const d=h.x1*a,f=h.y1*l,u=Math.max(6,(h.x2-h.x1)*a),g=Math.max(6,(h.y2-h.y1)*l),_=bc[h.cls%bc.length];r.strokeStyle=_,r.strokeRect(d,f,u,g);const m=`${ya[h.cls]} ${Math.round(h.score*100)}%`,p=Math.min(s,r.measureText(m).width+12),w=c+8,x=Math.max(0,Math.min(d,s-p)),y=Math.max(0,f-w);r.fillStyle=_,r.fillRect(x,y,p,w),r.fillStyle="#0e1932",r.fillText(m,x+6,y+c+2,p-8)}}function vv({workbench:i}){let t=null,e=null,n="",s=!1,o=!1,r=0,a=0;function l(){return t||(t=fv()),t}function c(){e&&(clearTimeout(e),e=null)}function h(){const w=Ce()==="arena",x=document.getElementById("fpv-card");if(!x||(x.style.display=w?"block":"none",!w))return;const y=document.getElementById("fpv-title-txt"),D=x.querySelector(".fpv-live-dot"),R=document.getElementById("fpv-tab-raw"),A=document.getElementById("fpv-tab-enh"),I=document.getElementById("fpv-canvas"),E=document.getElementById("fpv-enhanced"),S=document.getElementById("fpv-status"),P=document.getElementById("btn-fpv-quick-detect"),O=document.getElementById("btn-detect-fpv"),B=document.getElementById("vision-summary"),k=document.getElementById("hud-target");y&&(y.textContent=ot(v.lang,"fpvTitle")),D&&D.classList.toggle("is-paused",!v.vision.live),R&&(R.textContent=ot(v.lang,"fpvRaw"),R.classList.toggle("is-active",v.vision.view==="raw")),A&&(A.textContent=ot(v.lang,"fpvEnhanced"),A.disabled=!1,A.classList.toggle("is-active",v.vision.view==="enhanced")),I&&E&&(I.hidden=v.vision.view==="enhanced"&&v.vision.hasEnhanced,E.hidden=!(v.vision.view==="enhanced"&&v.vision.hasEnhanced)),P&&(P.disabled=!1,P.textContent=v.vision.live?ot(v.lang,"fpvQuickDetect"):ot(v.lang,"fpvQuickResume")),O&&(O.textContent=s?v.lang==="zh"?"检测中…":"Detecting…":ot(v.lang,"singleDetectBtn"),O.disabled=s);const j=v.vision.provider?`${v.vision.provider} · ${v.vision.lastElapsedMs}ms`:"",V=v.vision.lastLuma!==null?v.vision.lastEnhancedLuma!==null&&v.vision.view==="enhanced"?v.lang==="zh"?`亮度 ${v.vision.lastLuma.toFixed(2)} → ${v.vision.lastEnhancedLuma.toFixed(2)}`:`Luma ${v.vision.lastLuma.toFixed(2)} → ${v.vision.lastEnhancedLuma.toFixed(2)}`:v.lang==="zh"?`亮度 ${v.vision.lastLuma.toFixed(2)}`:`Luma ${v.vision.lastLuma.toFixed(2)}`:"";S&&(S.textContent=v.vision.summaryText?`${V?V+" · ":""}${j?j+" · ":""}${v.vision.summaryText}`:v.vision.running?v.lang==="zh"?"后台加载模型中…":"Loading Worker model…":v.lang==="zh"?"实时检测已暂停":"Live paused"),B&&(v.vision.summaryText?B.innerHTML=`
          <div class="vision-summary__top">
            <span>${cn(v.vision.lastModeLabel||"ONNX")}</span>
            ${j?`<span class="vision-summary__badge">${cn(j)}</span>`:""}
          </div>
          <div class="vision-summary__body">${cn(v.vision.summaryText)}${V?` · ${cn(V)}`:""}</div>
        `:v.vision.running&&(B.innerHTML=`<div class="vision-summary__body">${v.lang==="zh"?"正在后台 Web Worker 中初始化 WebGPU / WASM 模型（不卡顿 3D 画面）…":"Initializing WebGPU / WASM model in background Worker…"}</div>`)),k&&(k.textContent=v.vision.lastTargetLabel)}function d(w=!1){if(Ce()!=="arena"||v.vision.view!=="enhanced"||o)return;const x=document.getElementById("fpv-canvas"),y=document.getElementById("fpv-enhanced");!x||!y||(o=!0,i.renderFpvToCanvas(x),mv(x,y).then(D=>{D&&(v.vision.lastLuma=D.rawLuma,v.vision.lastEnhancedLuma=D.enhancedLuma),v.vision.hasEnhanced||(v.vision.hasEnhanced=!0,ve(`FPV live U-Net enhancement active (${D?`${D.rawLuma.toFixed(2)} -> ${D.enhancedLuma.toFixed(2)}`:"ready"})`,"ok")),Ce()==="arena"&&v.vision.view==="enhanced"&&h()}).catch(D=>{v.vision.view="raw",ve(`Enhance error: ${(D==null?void 0:D.message)||D}`,"warn"),h()}).finally(()=>{o=!1,w&&(r=0)}))}function f(w=70){c(),!(Ce()!=="arena"||!v.vision.live&&!s)&&(e=setTimeout(()=>{e=null,Ce()==="arena"&&!v.vision.running&&(s?_(!1):v.vision.live&&_(!0))},w))}function u(){f(30)}function g(){Ce()==="arena"&&(s=!0,h(),ve("Manual single-frame detect queued…"),v.vision.running||(c(),_(!1)))}async function _(w=!1){if(v.vision.running||Ce()!=="arena")return;const x=document.getElementById("fpv-canvas"),y=document.getElementById("fpv-overlay");if(!x||!y)return;const D=l();if(!D){s=!1,v.vision.summaryText="当前浏览器不支持后台 Web Worker 检测",h();return}const R=s||!w;s=!1,i.renderFpvToCanvas(x),v.vision.running=!0,(R||!v.vision.summaryText)&&h();try{const A=await D.run(x,v.vision.mode,.25);if(!A||Ce()!=="arena")return;if(v.vision.boxes=A.boxes,v.vision.lastElapsedMs=A.elapsedMs,v.vision.provider=A.provider,v.vision.lastModeLabel=A.modeLabel,v.vision.lastLuma=A.luma,v.vision.lastEnhancedRescued=A.enhancedRescued||0,gv(y,A.boxes,x.width,x.height),A.boxes.length>0){const I=new Map;for(const B of A.boxes){const k=ya[B.cls];I.set(k,(I.get(k)||0)+1)}const E=A.boxes[0],S=`${ya[E.cls]} ${Math.round(E.score*100)}%`,P=[...I.entries()].map(([B,k])=>`${B}×${k}`).join(" "),O=v.vision.lastEnhancedRescued>0?v.lang==="zh"?`（含增强路 ${v.vision.lastEnhancedRescued} 个）`:` (${v.vision.lastEnhancedRescued} enhanced)`:"";v.vision.summaryText=`检出 ${A.boxes.length} 个：${P}${O}`,v.vision.lastTargetLabel=S,(R||n!==`${A.provider}:${A.modelUsed}`)&&(ve(`FPV [${A.modeLabel} · ${A.provider}] ${S} (${A.elapsedMs}ms)`,"ok"),n=`${A.provider}:${A.modelUsed}`)}else v.vision.summaryText=v.lang==="zh"?"当前视野未检出目标":"No detections",v.vision.lastTargetLabel=v.lang==="zh"?"无":"None",R&&ve(`FPV [${A.modeLabel} · ${A.provider}] no detections (${A.elapsedMs}ms)`,"warn")}catch(A){(A==null?void 0:A.name)!=="AbortError"&&(v.vision.summaryText=(A==null?void 0:A.message)||"后台推理失败",v.vision.lastTargetLabel="ERR",ve(`FPV worker error: ${(A==null?void 0:A.message)||A}`,"warn"))}finally{v.vision.running=!1,h(),Ce()==="arena"&&(s||v.vision.live)&&f(s?15:70)}}function m(){const w=v.vision.view==="enhanced"&&v.vision.hasEnhanced,x=document.getElementById(w?"fpv-enhanced":"fpv-canvas"),y=document.getElementById("fpv-overlay");if(!x)return;const D=document.createElement("canvas");D.width=x.width,D.height=x.height;const R=D.getContext("2d");R.drawImage(x,0,0),y&&R.drawImage(y,0,0);const A=document.createElement("a");A.href=D.toDataURL("image/png"),A.download=`hakimi-fpv-${v.nightMode?"night":"day"}.png`,A.click(),ve("Saved FPV snapshot PNG","ok")}function p(w){if(a+=w,a>=.055){a=0;const x=document.getElementById("fpv-canvas");x&&i.renderFpvToCanvas(x)}v.vision.view==="enhanced"&&(r+=w,r>=.14&&!o&&(r=0,d(!1)))}return{updateFpvCardState:h,scheduleEnhancedRefresh:d,triggerLiveLoop:u,stopLiveLoop:c,requestManualDetect:g,saveFpvSnapshot:m,tickFpv:p,isRunning:()=>v.vision.running}}const _v=[["measure","way_clear"],["way_clear","drive_on"],["way_clear","stop_beep"],["stop_beep","stuck_check"],["stuck_check","back_off"],["stuck_check","look_around"],["look_around","room_to_turn"],["room_to_turn","back_again"],["room_to_turn","pick_clear_side"]];function xv(i,t,e="zh",n=!1){const s=e==="zh",o=Object.fromEntries(xo.map(l=>[l.id,l])),r=_v.map(([l,c])=>{const h=o[l],d=o[c],f=h.x+56,u=h.y+20,g=d.x+56,_=d.y+20;return`<line x1="${f}" y1="${u}" x2="${g}" y2="${_}" stroke="#b9b29f" stroke-width="2" />`}).join(""),a=xo.map(l=>{const c=i===l.id,h=t===l.id,d=s?l.labelZh:l.labelEn;let f="#faf7ee",u="#cfc7b2",g="#1a2440";l.type==="start"?(f="#1e3a5c",u="#1e3a5c",g="#ffffff"):l.type==="decision"&&(f="#ffd977",u="#e0a928",g="#2b2611"),c&&(u="#1f9a78",l.type==="action"&&(f="#e8f7f1")),h&&(u="#0e1932");const _=l.x+56,m=l.y+20,p=l.type==="decision"?`<polygon points="${_},${m-22} ${_+58},${m} ${_},${m+22} ${_-58},${m}" fill="${f}" stroke="${u}" stroke-width="${c||h?3:1.6}" />`:`<rect x="${l.x}" y="${l.y}" width="112" height="40" rx="${l.type==="start"?20:8}" fill="${f}" stroke="${u}" stroke-width="${c||h?3:1.6}" />`;return`
      <g class="flow-node ${c?"is-active":""} ${h?"is-selected":""}" data-flow-id="${l.id}" style="cursor:${n?"default":"pointer"}">
        ${p}
        <text x="${_}" y="${m+4}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${g}" font-family="'Roboto Condensed','Noto Sans SC',sans-serif">${d}</text>
      </g>
    `}).join("");return`<svg viewBox="0 -10 980 205" class="flow-svg" xmlns="http://www.w3.org/2000/svg">${r}${a}</svg>`}async function yv({onUpdate:i}){if(v.deploy.status==="running")return;v.deploy.status="running",v.deploy.logs=[],v.showFov=!0,Je(),Ui("Starting Hakimi Night Vision model deployment…");for(const e of Oi)v.deploy.models[e.file]={state:"checking",sizeMB:null};i();let t=0;for(const e of Oi){v.deploy.models[e.file]={state:"checking",sizeMB:null},i();const n=`./workbench/model/${e.file}`;try{const s=await fetch(n,{method:"HEAD"});if(s.ok){const o=Number(s.headers.get("content-length")||0),r=o>0?(o/(1024*1024)).toFixed(1):null;v.deploy.models[e.file]={state:"ready",sizeMB:r},t++,Ui(`OK  ${e.file}${r?` (${r} MB)`:""}`,"ok")}else v.deploy.models[e.file]={state:"missing",sizeMB:null},Ui(`ERR ${e.file} -> HTTP ${s.status}`,"warn")}catch(s){v.deploy.models[e.file]={state:"missing",sizeMB:null},Ui(`ERR ${e.file} -> ${(s==null?void 0:s.message)||"network error"}`,"warn")}await new Promise(s=>setTimeout(s,200)),i()}v.deploy.status="done",t===Oi.length?(Ui("All 4 ONNX models verified. Hakimi Vision ready!","ok"),Ro(v.simConfig.buzzerAudio)):Ui(`Verified ${t}/${Oi.length} models.`,"warn"),i(!0)}function Mv({workbench:i,autoController:t,vision:e,goToStep:n}){function s(){const u=document.getElementById("lesson-card");if(!u||Ce()!=="arena")return;const g=v.drive,_=v.vision;u.querySelectorAll("[data-vmode]").forEach(D=>{D.classList.toggle("is-active",D.dataset.vmode===_.mode)});const m=document.getElementById("btn-toggle-live");m&&(m.textContent=_.live?ot(v.lang,"liveOnBtn"):ot(v.lang,"liveOffBtn")),u.querySelectorAll("[data-mode]").forEach(D=>{D.classList.toggle("is-active",D.dataset.mode===g.mode)}),u.querySelectorAll("[data-pet-act]").forEach(D=>{D.classList.toggle("is-active",D.dataset.petAct===g.action)});const p=document.getElementById("tgl-led");p&&p.classList.toggle("is-on",g.ledOn);const w=document.getElementById("tgl-buzzer");w&&w.classList.toggle("is-on",g.buzzerOn);const x=document.getElementById("hud-mode");x&&(x.textContent=g.mode.toUpperCase());const y=document.getElementById("hud-gait");y&&(y.textContent=g.gaitLabel),e.updateFpvCardState()}function o(){const u=document.getElementById("topbar"),g=Ce(),_=g==="parts"||g==="chassis"||g==="electronics"||g==="vision",m=g==="deploy",p=g==="arena";u.innerHTML=`
      <div class="topbar__left">
        <a href="#parts" class="brand">
          <div class="brand__logo">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fdd062" stroke-width="2.2" stroke-linecap="round">
              <path d="M5 10l-1-5 5 2h6l5-2-1 5v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-6z"/>
              <circle cx="9.5" cy="13" r="1" fill="#fdd062"/>
              <circle cx="14.5" cy="13" r="1" fill="#fdd062"/>
            </svg>
          </div>
          <div class="brand__word">${v.lang==="zh"?"哈基米<span>视觉平台</span>":"HAKIMI<span>VISION</span>"}</div>
        </a>
      </div>
      <nav class="platform-nav" aria-label="平台导航">
        <a href="#parts" class="${_?"is-active":""}" data-nav-step="0">${ot(v.lang,"navHardware")}</a>
        <a href="#deploy" class="${m?"is-active":""}" data-nav-step="4">${ot(v.lang,"navDeploy")}</a>
        <a href="#arena" class="${p?"is-active":""}" data-nav-step="5">${ot(v.lang,"navArena")}</a>
        <a href="${ao}" class="platform-nav__wb">${ot(v.lang,"navWorkbench")} →</a>
      </nav>
      <div class="topbar__right">
        <button type="button" class="icon-pill" id="btn-lang">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>
          </svg>
          <span>${v.lang==="zh"?"中文":"EN"}</span>
        </button>
        <button type="button" class="icon-pill icon-pill--sq" id="btn-settings" title="${ot(v.lang,"settingsTitle")}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.2.64.78 1.08 1.45 1.09H21a2 2 0 1 1 0 4h-.09c-.67.01-1.25.45-1.51 1z"/>
          </svg>
        </button>
      </div>
    `,u.querySelectorAll("[data-nav-step]").forEach(w=>{w.onclick=x=>{x.preventDefault(),n(Number(w.dataset.navStep))}}),document.getElementById("btn-lang").onclick=()=>{v.lang=v.lang==="zh"?"en":"zh",Je(),f()},document.getElementById("btn-settings").onclick=()=>{v.settingsOpen=!0,d()}}function r(){const u=Ce(),g=u==="arena",_=u==="deploy",m=document.getElementById("bench-card"),p=document.getElementById("bench-top-left"),w=document.getElementById("bench-tools"),x=document.getElementById("minimap-wrap");if(m&&m.classList.toggle("is-night",g&&v.nightMode),i.setNightMode(g&&v.nightMode),g)p.innerHTML=`
        <div class="bench__title-row">
          <div class="badge-circle">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <circle cx="12" cy="12" r="9"/><path d="M12 3v4M3 12h4M21 12h-4M12 21v-4"/>
            </svg>
          </div>
          <div class="bench__heading">${v.nightMode?ot(v.lang,"arenaTitle"):ot(v.lang,"arenaTitleDay")}</div>
          <div class="night-pill-toggle">
            <button type="button" class="night-pill-btn ${v.nightMode?"is-active":""}" id="btn-mode-night">🌙 ${ot(v.lang,"nightModeBtn")}</button>
            <button type="button" class="night-pill-btn ${v.nightMode?"":"is-active"}" id="btn-mode-day">☀ ${ot(v.lang,"dayModeBtn")}</button>
          </div>
        </div>
        <div class="hud-row">
          <div class="hud__item"><div class="hud__k">${ot(v.lang,"hudDistance")}</div><div class="hud__v" id="hud-dist">${v.drive.frontDistCm.toFixed(1)} cm</div></div>
          <div class="hud__item"><div class="hud__k">${ot(v.lang,"hudGait")}</div><div class="hud__v" id="hud-gait">${v.drive.gaitLabel}</div></div>
          <div class="hud__item"><div class="hud__k">${ot(v.lang,"hudMode")}</div><div class="hud__v" id="hud-mode">${v.drive.mode.toUpperCase()}</div></div>
          <div class="hud__item"><div class="hud__k">${ot(v.lang,"hudTarget")}</div><div class="hud__v" id="hud-target">${cn(v.vision.lastTargetLabel)}</div></div>
        </div>
      `,w.innerHTML=`
        <button type="button" class="tool ${v.nightMode?"is-active":""}" id="tool-night" title="${ot(v.lang,"nightTitle")}">
          ${v.nightMode?"🌙":"☀"}
        </button>
        <button type="button" class="tool ${v.showFov?"is-active":""}" id="tool-fov" title="${ot(v.lang,"fovTitle")}">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/>
          </svg>
        </button>
        <button type="button" class="tool ${v.shellXray?"is-active":""}" id="tool-xray" title="${ot(v.lang,"xrayTitle")}">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>
          </svg>
        </button>
        <button type="button" class="tool ${v.simConfig.chaseCam?"is-active":""}" id="tool-chase" title="${ot(v.lang,"chaseTitle")}">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>
          </svg>
        </button>
        <button type="button" class="tool" id="tool-flow" title="${ot(v.lang,"flowTitle")}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h6v9M6 9v6h9"/>
          </svg>
        </button>
      `,document.getElementById("btn-mode-night").onclick=()=>{v.nightMode=!0,Je(),r()},document.getElementById("btn-mode-day").onclick=()=>{v.nightMode=!1,Je(),r()},document.getElementById("tool-night").onclick=()=>{v.nightMode=!v.nightMode,Je(),r()},document.getElementById("tool-fov").onclick=()=>{v.showFov=!v.showFov,Je(),r()},document.getElementById("tool-xray").onclick=()=>{v.shellXray=!v.shellXray,r()},document.getElementById("tool-chase").onclick=()=>{v.simConfig.chaseCam=!v.simConfig.chaseCam,Je(),r()},document.getElementById("tool-flow").onclick=()=>{v.flowModalOpen=!0,d()},x.style.display="block";else{p.innerHTML=`
        <div class="bench__title-row">
          <div class="badge-circle">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              ${_?'<path d="M4 9V5h4M16 5h4v4M20 15v4h-4M8 19H4v-4"/><circle cx="12" cy="12" r="3"/>':'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'}
            </svg>
          </div>
          <div class="bench__heading">${_?ot(v.lang,"deployTitle"):ot(v.lang,"workbenchTitle")}</div>
          ${_&&v.deploy.status==="done"?`<div class="pill--status"><span class="status-dot"></span><span>${v.lang==="zh"?"视觉算法已挂载":"Models Ready"}</span></div>`:""}
        </div>
      `;const y=v.stepIdx>=1&&v.stepIdx<=3,D=v.stepIdx>=3,R=v.stepIdx>=3,A=v.stepIdx>=1;w.innerHTML=`
        ${y?`<button type="button" class="tool tool--primary" id="tool-play" title="${ot(v.lang,"playTitle")}">
                ${v.isPlaying?'<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>':'<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>'}
               </button>
               <button type="button" class="tool" id="tool-speed" title="${ot(v.lang,"speedTitle")}">${v.playSpeed}×</button>`:""}
        ${R?`<button type="button" class="tool ${v.showFov?"is-active":""}" id="tool-fov" title="${ot(v.lang,"fovTitle")}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/>
                </svg>
               </button>`:""}
        ${D?`<button type="button" class="tool ${v.shellXray?"is-active":""}" id="tool-xray" title="${ot(v.lang,"xrayTitle")}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>
                </svg>
               </button>`:""}
        ${A?`<button type="button" class="tool ${v.exploded?"is-active":""}" id="tool-explode" title="${ot(v.lang,"explodeTitle")}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
               </button>`:""}
      `,R&&(document.getElementById("tool-fov").onclick=()=>{v.showFov=!v.showFov,Je(),r()}),D&&(document.getElementById("tool-xray").onclick=()=>{v.shellXray=!v.shellXray,r()}),y&&(document.getElementById("tool-play").onclick=()=>{v.isPlaying=!v.isPlaying,v.isPlaying&&v.animPhase>=1&&(v.animPhase=0),r()},document.getElementById("tool-speed").onclick=()=>{v.playSpeed=v.playSpeed===1?2:v.playSpeed===2?.5:1,r()}),A&&(document.getElementById("tool-explode").onclick=()=>{v.exploded=!v.exploded,r()}),x.style.display="none"}e.updateFpvCardState()}function a(){const u=ja(v.lang),g=document.getElementById("timeline"),_=u.map((p,w)=>{const x=w<v.stepIdx||p.id==="deploy"&&v.deploy.status==="done";return`
          <button type="button" class="stepcard ${w===v.stepIdx?"is-active":""} ${x?"is-done":""}" data-step-idx="${w}">
            <div class="stepcard__icon">${Rh(p.id)}</div>
            <div class="stepcard__meta">
              <span class="stepcard__num">${x&&w!==v.stepIdx?"✓ ":""}${p.num}</span>
              <span class="stepcard__name">${p.short}</span>
            </div>
          </button>
        `}).join("");g.innerHTML=`
      <button type="button" class="nav-arrow" id="tl-prev" ${v.stepIdx===0?"disabled":""}>‹</button>
      <div class="timeline-track" id="tl-track">${_}</div>
      <button type="button" class="nav-arrow" id="tl-next" ${v.stepIdx===u.length-1?"disabled":""}>›</button>
    `,g.querySelectorAll("[data-step-idx]").forEach(p=>{p.onclick=()=>n(Number(p.dataset.stepIdx))}),document.getElementById("tl-prev").onclick=()=>n(v.stepIdx-1),document.getElementById("tl-next").onclick=()=>n(v.stepIdx+1);const m=g.querySelector(".stepcard.is-active");m&&m.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}function l(){const u=v.drive,g=v.vision,_=`
      <div class="arena-tabs" role="tablist">
        <button type="button" class="arena-tab ${v.arenaTab==="vision"?"is-active":""}" data-arena-tab="vision" role="tab" aria-selected="${v.arenaTab==="vision"}">${ot(v.lang,"arenaTabVision")}</button>
        <button type="button" class="arena-tab ${v.arenaTab==="control"?"is-active":""}" data-arena-tab="control" role="tab" aria-selected="${v.arenaTab==="control"}">${ot(v.lang,"arenaTabControl")}</button>
      </div>
    `;return v.arenaTab==="control"?`
        ${_}
        <div class="section-bar" style="margin-top:10px;"><span class="section-bar__title">${ot(v.lang,"driveHeading")}</span></div>
        <div class="drive-grid">
          <div class="dpad">
            <div></div>
            <button type="button" class="dpad__btn" data-dpad="up">▲</button>
            <div></div>
            <button type="button" class="dpad__btn" data-dpad="left">◀</button>
            <button type="button" class="dpad__btn dpad__stop" data-dpad="stop">■</button>
            <button type="button" class="dpad__btn" data-dpad="right">▶</button>
            <div></div>
            <button type="button" class="dpad__btn" data-dpad="down">▼</button>
            <div></div>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div class="slider-row">
              <div class="slider-row__head"><span>${ot(v.lang,"speedLabel")}</span><span id="val-speed">${u.speedPct}%</span></div>
              <input type="range" min="20" max="100" value="${u.speedPct}" class="slider" id="rng-speed" />
            </div>
            <div>
              <div style="font-size:12.5px;font-weight:600;margin-bottom:4px;">${ot(v.lang,"modeLabel")}</div>
              <div class="seg" style="width:100%;justify-content:space-between;">
                <button type="button" class="seg__btn ${u.mode==="manual"?"is-active":""}" data-mode="manual" style="flex:1;justify-content:center;">${ot(v.lang,"modeManual")}</button>
                <button type="button" class="seg__btn ${u.mode==="auto"?"is-active":""}" data-mode="auto" style="flex:1;justify-content:center;">${ot(v.lang,"modeAuto")}</button>
                <button type="button" class="seg__btn ${u.mode==="stop"?"is-active":""}" data-mode="stop" style="flex:1;justify-content:center;">${ot(v.lang,"modeStop")}</button>
              </div>
            </div>
          </div>
        </div>

        <div class="section-bar"><span class="section-bar__title">${ot(v.lang,"petActionsHeading")}</span></div>
        <div class="pet-actions">
          ${[["stand","actStand"],["sit","actSit"],["wave","actWave"],["mambo","actMambo"],["stretch","actStretch"],["sleep","actSleep"]].map(([m,p])=>`<button type="button" class="pet-btn ${u.action===m?"is-active":""}" data-pet-act="${m}">${ot(v.lang,p)}</button>`).join("")}
          <button type="button" class="pet-btn" id="btn-head-pat">🐾 ${ot(v.lang,"actPet")}</button>
        </div>

        <div class="section-bar"><span class="section-bar__title">${ot(v.lang,"actuatorsHeading")}</span></div>
        <div class="actuators-row">
          <div class="switch-tile">
            <span>${ot(v.lang,"ledLabel")}</span>
            <button type="button" class="toggle ${u.ledOn?"is-on":""}" id="tgl-led"></button>
          </div>
          <div class="switch-tile">
            <span>${ot(v.lang,"buzzerLabel")}</span>
            <button type="button" class="toggle ${u.buzzerOn?"is-on":""}" id="tgl-buzzer"></button>
          </div>
        </div>
        <div class="slider-row" style="margin-top:10px;">
          <div class="slider-row__head"><span>${ot(v.lang,"pitchLabel")}</span><span id="val-pitch">${u.pitchDeg}°</span></div>
          <input type="range" min="-18" max="18" value="${u.pitchDeg}" class="slider" id="rng-pitch" />
        </div>

        <div class="kbd-strip">
          <span><span class="kbd">WASD</span> 移动</span>
          <span><span class="kbd">Space</span> 急停</span>
          <span><span class="kbd">N</span> 夜/昼</span>
          <span><span class="kbd">V</span> 视锥</span>
          <span><span class="kbd">C</span> 跟随</span>
        </div>
      `:`
      ${_}
      <div class="section-bar" style="margin-top:10px;"><span class="section-bar__title">${ot(v.lang,"visionHeading")}</span></div>
      <div class="vision-panel">
        <div class="seg" style="width:100%;">
          <button type="button" class="seg__btn ${g.mode==="B"?"is-active":""}" data-vmode="B" style="flex:1;justify-content:center;">${ot(v.lang,"detectModeFast")}</button>
          <button type="button" class="seg__btn ${g.mode==="auto"?"is-active":""}" data-vmode="auto" style="flex:1;justify-content:center;">${ot(v.lang,"detectModeAuto")}</button>
          <button type="button" class="seg__btn ${g.mode==="C"?"is-active":""}" data-vmode="C" style="flex:1;justify-content:center;">${ot(v.lang,"detectModePrecision")}</button>
        </div>
        <div class="vision-model-note">
          ${v.lang==="zh"?"快速：<code>B_original_finetuned.onnx</code> · 自动：暗光(&lt;0.20)或低置信度切高精度 · 高精度：<code>best_unet.onnx</code> + <code>B</code>/<code>C_mixed_finetuned.onnx</code> 融合 · FPV 增强页：<code>nightvision_live.onnx</code>":"Fast: <code>B_original_finetuned.onnx</code> · Auto: dark(&lt;0.20) or weak det routes to Precision · Precision: <code>best_unet.onnx</code> + <code>B</code>/<code>C_mixed_finetuned.onnx</code> · Enhanced tab: <code>nightvision_live.onnx</code>"}
        </div>
        <div class="vision-btn-row">
          <button type="button" class="btn-primary" id="btn-toggle-live">
            ${g.live?ot(v.lang,"liveOnBtn"):ot(v.lang,"liveOffBtn")}
          </button>
          <button type="button" class="pet-btn" id="btn-detect-fpv">${ot(v.lang,"singleDetectBtn")}</button>
          <button type="button" class="pet-btn" id="btn-save-fpv">${ot(v.lang,"saveFpvBtn")}</button>
        </div>
        <div class="vision-summary" id="vision-summary">
          ${g.summaryText?`<strong>${cn(g.lastModeLabel||"ONNX")}</strong>${g.provider?` · <strong>${cn(g.provider)} · ${g.lastElapsedMs}ms</strong>`:""} · ${cn(g.summaryText)}`:v.lang==="zh"?"进入仿真后自动在后台 Web Worker（WebGPU 优先）连续实时检测，不卡顿 3D 画面。":"Continuous off-thread Worker detection (WebGPU-first) runs automatically in #arena."}
        </div>
        <a href="${ao}" class="btn-deploy-wb" style="width:100%;">${ot(v.lang,"openVisionBtn")}</a>
      </div>

      <div class="section-bar">
        <span class="section-bar__title">${ot(v.lang,"serialHeading")}</span>
        <button type="button" class="term-btn" id="btn-clear-serial" style="background:#edeae0;color:var(--ink);">${ot(v.lang,"clearBtn")}</button>
      </div>
      <div class="terminal">
        <div class="serial-log" id="serial-log">${Sh()}</div>
      </div>
    `}function c(){var I;const u=wc(v.lang),g=ja(v.lang),_=g[v.stepIdx],m=document.getElementById("lesson-card"),p=v.partDetailId?`part:${v.partDetailId}`:_.id==="arena"?`step:arena:${v.arenaTab}`:`step:${_.id}`,w=m.dataset.viewKey===p&&((I=m.querySelector(".lesson__body"))==null?void 0:I.scrollTop)||0;if(v.partDetailId){const E=u.find(S=>S.id===v.partDetailId);if(E){const S=g[E.step-1]||_;m.dataset.viewKey=p,m.innerHTML=`
          <div class="lesson__body">
            <div class="partview__top">
              <button type="button" class="pill-back" id="btn-part-back">${ot(v.lang,"backToStep",{n:_.num,short:_.short})}</button>
              <span class="kbd">${ot(v.lang,"escBadge")}</span>
            </div>
            <div class="lesson__kicker">${E.category}</div>
            <h2 class="lesson__title">${E.name}</h2>
            <p class="lesson__intro" style="margin-top:10px;">${E.desc}</p>
            <div class="section-bar"><span class="section-bar__title">${ot(v.lang,"specsHeading")}</span></div>
            <div class="tile-list">
              ${E.specs.map(P=>`<div class="spec-row"><span class="spec-row__k">${P.k}</span><span class="spec-row__v">${P.v}</span></div>`).join("")}
            </div>
            <div class="note-box">${ot(v.lang,"fittedInStep",{n:S.num,short:S.short})}</div>
          </div>
        `,document.getElementById("btn-part-back").onclick=()=>{v.partDetailId=null,v.hoveredPartId=null,i.frameCamera(_.id==="parts"?"mat":"bench",null,_.id),c()};return}}let x="";if(_.id==="parts")x=`
        <p class="lesson__intro">${_.intro}</p>
        <div class="section-bar">
          <span class="section-bar__title">${ot(v.lang,"partsHeading")}</span>
          <span class="section-bar__count">${u.length} 项</span>
        </div>
        <div class="tile-list">
          ${u.map(E=>`
              <button type="button" class="need-chip" data-part-open="${E.id}" data-part-hover="${E.id}">
                <span class="qty-pill">${E.qty}</span>
                <span class="bom-row__name">${E.name}</span>
              </button>`).join("")}
        </div>
        ${_.note?`<div class="note-box">${_.note}</div>`:""}
      `;else if(_.id==="arena")x=l();else if(_.id==="deploy"){const E=v.lang==="zh",S=v.deploy.status==="running",P=v.deploy.status==="done";x=`
        <p class="lesson__intro">${_.intro}</p>
        <div class="deploy-actions-bar">
          <button type="button" class="btn-primary" id="btn-run-deploy" ${S?"disabled":""}>
            ${S?ot(v.lang,"deployingBtn"):P?ot(v.lang,"deployedBtn"):ot(v.lang,"deployBtn")}
          </button>
          <a href="${ao}" class="btn-deploy-wb ${P?"is-ready":""}">${ot(v.lang,"enterWorkbench")}</a>
        </div>

        <div class="section-bar"><span class="section-bar__title">${ot(v.lang,"deployFeaturesHeading")}</span></div>
        <div class="feature-grid">
          ${Ph.map((O,B)=>`
            <a href="./workbench/${O.hash}" class="feature-card ${B===0?"is-primary":""}">
              <div class="feature-card__body">
                <div class="feature-card__head">
                  <span class="feature-card__title">${E?O.titleZh:O.titleEn}</span>
                  <span class="feature-card__badge">${E?O.badgeZh:O.badgeEn}</span>
                </div>
                <div class="feature-card__desc">${E?O.descZh:O.descEn}</div>
              </div>
              <span class="feature-card__arrow">→</span>
            </a>`).join("")}
        </div>

        <div class="section-bar"><span class="section-bar__title">${ot(v.lang,"deployModelsHeading")}</span></div>
        <div class="tile-list">
          ${Oi.map(O=>{const B=v.deploy.models[O.file]||{state:"pending",sizeMB:null},k=B.state==="checking"?"is-checking":B.state==="ready"?"is-ready":B.state==="missing"?"is-missing":"",j=B.state==="checking"?ot(v.lang,"modelChecking"):B.state==="ready"?B.sizeMB?`${ot(v.lang,"modelReady")} · ${B.sizeMB} MB`:ot(v.lang,"modelReady"):B.state==="missing"?ot(v.lang,"modelMissing"):ot(v.lang,"modelPending");return`
              <div class="model-row">
                <div class="model-row__meta">
                  <div class="model-row__file">${O.file}</div>
                  <div class="model-row__desc">${E?`${O.roleZh} · ${O.descZh}`:`${O.roleEn} · ${O.descEn}`}</div>
                </div>
                <span class="model-status ${k}">${j}</span>
              </div>`}).join("")}
        </div>

        <div class="section-bar"><span class="section-bar__title">${ot(v.lang,"deployLogHeading")}</span></div>
        <div class="terminal">
          <div class="serial-log" id="deploy-log">${bh()}</div>
        </div>
      `}else{const E=(_.need||[]).map(S=>u.find(P=>P.id===S)).filter(Boolean);x=`
        <p class="lesson__intro">${_.intro}</p>
        <div class="section-bar"><span class="section-bar__title">${ot(v.lang,"modulesHeading")}</span></div>
        <div class="tile-list">
          ${E.map(S=>`
              <button type="button" class="need-chip" data-part-open="${S.id}" data-part-hover="${S.id}">
                <span class="qty-pill">${S.qty}</span>
                <span class="bom-row__name">${S.name}</span>
              </button>`).join("")}
        </div>
        ${_.pins?`
          <div class="section-bar">
            <span class="section-bar__title">${ot(v.lang,"pinMapHeading")}</span>
          </div>
          <div class="tile-list">
            ${_.pins.map(S=>`
                <div class="pin-row" data-wire-hover="${S.id}">
                  <span class="pin-row__label">${S.label}</span>
                  <span class="pin-badge">${S.pin}</span>
                </div>`).join("")}
          </div>`:""}
        ${_.highlights?`
          <div class="section-bar"><span class="section-bar__title">${ot(v.lang,"highlightsHeading")}</span></div>
          <div class="highlight-list">
            ${_.highlights.map((S,P)=>`
                <div class="highlight-row">
                  <span class="highlight-dot">${P+1}</span>
                  <span>${S}</span>
                </div>`).join("")}
          </div>`:""}
        ${_.note?`<div class="note-box">${_.note}</div>`:""}
      `}const y=g[v.stepIdx+1];m.dataset.viewKey=p,m.innerHTML=`
      <div class="lesson__head">
        <div class="badge-circle badge-circle--lg">${_.num}</div>
        <div>
          <div class="lesson__kicker">${_.kicker}</div>
          <h1 class="lesson__title">${_.title}</h1>
        </div>
      </div>
      <div class="lesson__body">${x}</div>
      <div class="lesson__foot">
        <button type="button" class="btn-ghost" id="btn-prev-step" ${v.stepIdx===0?"disabled":""}>${ot(v.lang,"backBtn")}</button>
        <span style="font-size:12px;color:var(--muted);">${ot(v.lang,"stepsHint")}</span>
        ${y?`<button type="button" class="btn-primary" id="btn-next-step">${ot(v.lang,"nextPrefix")}${y.short} →</button>`:`<a href="${ao}" class="btn-primary" style="text-decoration:none;display:inline-flex;align-items:center;">${ot(v.lang,"enterWorkbench")}</a>`}
      </div>
    `;const D=m.querySelector(".lesson__body");D&&w>0&&(D.scrollTop=w);const R=document.getElementById("serial-log");R&&(R.scrollTop=R.scrollHeight);const A=document.getElementById("deploy-log");A&&(A.scrollTop=A.scrollHeight),h(_),_.id==="arena"&&e.updateFpvCardState()}function h(u){const g=document.getElementById("lesson-card");g.querySelectorAll("[data-part-open]").forEach(p=>{p.onclick=()=>{v.partDetailId=p.dataset.partOpen,v.hoveredPartId=p.dataset.partOpen,i.frameCamera("bench",v.partDetailId),c()}}),g.querySelectorAll("[data-part-hover]").forEach(p=>{p.onmouseenter=()=>{v.hoveredPartId=p.dataset.partHover},p.onmouseleave=()=>{v.partDetailId||(v.hoveredPartId=null)}}),g.querySelectorAll("[data-wire-hover]").forEach(p=>{p.onmouseenter=()=>{v.hoveredWireId=p.dataset.wireHover},p.onmouseleave=()=>{v.hoveredWireId=null}});const _=document.getElementById("btn-run-deploy");if(_&&(_.onclick=()=>yv({onUpdate:p=>{p&&(r(),a()),c()}})),u.id==="arena"){g.querySelectorAll("[data-arena-tab]").forEach(P=>{P.onclick=()=>{const O=P.dataset.arenaTab;v.arenaTab!==O&&(v.arenaTab=O,c())}}),g.querySelectorAll("[data-vmode]").forEach(P=>{P.onclick=()=>{v.vision.mode=P.dataset.vmode,v.vision.mode==="C"?(v.vision.view="enhanced",e.scheduleEnhancedRefresh(!0)):v.vision.mode==="B"&&(v.vision.view="raw"),ve(`FPV mode -> ${v.vision.mode}`),s(),v.vision.live&&!e.isRunning()&&e.triggerLiveLoop()}});const p=document.getElementById("btn-toggle-live");p&&(p.onclick=()=>{v.vision.live=!v.vision.live,ve(`Live FPV detection -> ${v.vision.live?"ON":"PAUSED"}`),s(),v.vision.live?e.triggerLiveLoop():e.stopLiveLoop()});const w=document.getElementById("btn-detect-fpv");w&&(w.onclick=()=>e.requestManualDetect());const x=document.getElementById("btn-save-fpv");x&&(x.onclick=()=>e.saveFpvSnapshot());const y=(P,O)=>{if(P==="stop"){v.drive.mode="stop",v.drive.dpad={throttle:0,turn:0},ve("EMERGENCY STOP"),s();return}O&&(v.drive.mode="manual"),v.drive.dpad=O?{throttle:P==="up"?1:P==="down"?-1:0,turn:P==="left"?1:P==="right"?-1:0}:{throttle:0,turn:0}};g.querySelectorAll("[data-dpad]").forEach(P=>{const O=P.dataset.dpad;P.onpointerdown=()=>y(O,!0),P.onpointerup=()=>y(O,!1),P.onpointerleave=()=>y(O,!1)});const D=document.getElementById("rng-speed");D&&(D.oninput=()=>{v.drive.speedPct=Number(D.value),document.getElementById("val-speed").textContent=`${v.drive.speedPct}%`});const R=document.getElementById("rng-pitch");R&&(R.oninput=()=>{v.drive.pitchDeg=Number(R.value),document.getElementById("val-pitch").textContent=`${v.drive.pitchDeg}°`}),g.querySelectorAll("[data-mode]").forEach(P=>{P.onclick=()=>{v.drive.mode=P.dataset.mode,v.drive.mode==="auto"?(t.reset(),ve("Mode -> AUTO (Obstacle avoider active)","ok")):ve(`Mode -> ${v.drive.mode.toUpperCase()}`),s()}}),g.querySelectorAll("[data-pet-act]").forEach(P=>{P.onclick=()=>{const O=P.dataset.petAct;v.drive.mode="manual",v.drive.action=O,v.drive.mood=O==="mambo"?"mambo":O==="sleep"?"sleep":"happy",O==="mambo"?xh(v.simConfig.buzzerAudio):Ro(v.simConfig.buzzerAudio),ve(`Pet Action -> ${O.toUpperCase()}`,"ok"),s()}});const A=document.getElementById("btn-head-pat");A&&(A.onclick=()=>{v.drive.mode="manual",v.drive.mood="pet",v.drive.action="wave",Ro(v.simConfig.buzzerAudio),ve("TTP223 Head Touch -> Happy chirp & wave!","ok"),setTimeout(()=>{v.drive.mood==="pet"&&(v.drive.mood="happy")},2200),s()});const I=document.getElementById("tgl-led");I&&(I.onclick=()=>{v.drive.ledOn=!v.drive.ledOn,ve(`Collar LED: ${v.drive.ledOn?"ON":"OFF"}`),s()});const E=document.getElementById("tgl-buzzer");E&&(E.onclick=()=>{v.drive.buzzerOn=!v.drive.buzzerOn,v.drive.buzzerOn&&_h(v.simConfig.buzzerAudio),ve(`Buzzer: ${v.drive.buzzerOn?"ON":"OFF"}`),s()});const S=document.getElementById("btn-clear-serial");S&&(S.onclick=()=>{v.drive.serialLines=[];const P=document.getElementById("serial-log");P&&(P.innerHTML="")})}document.getElementById("btn-prev-step").onclick=()=>n(v.stepIdx-1);const m=document.getElementById("btn-next-step");m&&(m.onclick=()=>n(v.stepIdx+1))}function d(){const u=document.getElementById("modal-root");if(!v.settingsOpen&&!v.flowModalOpen){u.innerHTML="";return}if(v.settingsOpen)u.innerHTML=`
        <div class="modal-backdrop" id="modal-bg">
          <div class="modal-card">
            <div class="modal-head">
              <div class="modal-title">${ot(v.lang,"settingsTitle")}</div>
              <button type="button" class="icon-pill icon-pill--sq" id="btn-close-modal">✕</button>
            </div>
            <div class="section-bar"><span class="section-bar__title">${ot(v.lang,"connectLabel")}</span></div>
            <div class="seg" style="width:100%;">
              <button type="button" class="seg__btn ${v.simConfig.target==="sim"?"is-active":""}" data-target="sim" style="flex:1;justify-content:center;">${ot(v.lang,"simPill")}</button>
              <button type="button" class="seg__btn ${v.simConfig.target==="real"?"is-active":""}" data-target="real" style="flex:1;justify-content:center;">${ot(v.lang,"realPill")}</button>
            </div>
            <p style="font-size:13px;color:var(--muted);margin:8px 0 12px;">
              ${v.simConfig.target==="sim"?ot(v.lang,"connectSimDesc"):ot(v.lang,"connectRealDesc")}
            </p>
            <div class="section-bar"><span class="section-bar__title">${ot(v.lang,"displaySoundHeading")}</span></div>
            <div class="tile-list">
              <div class="switch-tile"><span>${ot(v.lang,"optNight")}</span><button type="button" class="toggle ${v.nightMode?"is-on":""}" id="set-night"></button></div>
              <div class="switch-tile"><span>${ot(v.lang,"optBuzzer")}</span><button type="button" class="toggle ${v.simConfig.buzzerAudio?"is-on":""}" id="set-buzzer"></button></div>
              <div class="switch-tile"><span>${ot(v.lang,"optBeam")}</span><button type="button" class="toggle ${v.simConfig.showBeam?"is-on":""}" id="set-beam"></button></div>
              <div class="switch-tile"><span>${ot(v.lang,"optFov")}</span><button type="button" class="toggle ${v.showFov?"is-on":""}" id="set-fov"></button></div>
              <div class="switch-tile"><span>${ot(v.lang,"optChase")}</span><button type="button" class="toggle ${v.simConfig.chaseCam?"is-on":""}" id="set-chase"></button></div>
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:16px;">
              <button type="button" class="btn-ghost" id="btn-reset-sim">${ot(v.lang,"resetSimBtn")}</button>
              <button type="button" class="btn-primary" id="btn-apply-settings">${ot(v.lang,"applyBtn")}</button>
            </div>
          </div>
        </div>
      `,u.querySelectorAll("[data-target]").forEach(g=>{g.onclick=()=>{v.simConfig.target=g.dataset.target,d()}}),document.getElementById("set-night").onclick=()=>{v.nightMode=!v.nightMode,d()},document.getElementById("set-buzzer").onclick=()=>{v.simConfig.buzzerAudio=!v.simConfig.buzzerAudio,d()},document.getElementById("set-beam").onclick=()=>{v.simConfig.showBeam=!v.simConfig.showBeam,d()},document.getElementById("set-fov").onclick=()=>{v.showFov=!v.showFov,d()},document.getElementById("set-chase").onclick=()=>{v.simConfig.chaseCam=!v.simConfig.chaseCam,d()},document.getElementById("btn-reset-sim").onclick=()=>{i.dog.root.position.set(0,0,0),i.dog.root.rotation.set(0,0,0),t.reset(),ve("Simulation pose reset to origin"),v.settingsOpen=!1,d()},document.getElementById("btn-close-modal").onclick=document.getElementById("btn-apply-settings").onclick=()=>{Je(),v.settingsOpen=!1,d(),r()},document.getElementById("modal-bg").onclick=g=>{g.target.id==="modal-bg"&&(v.settingsOpen=!1,d())};else if(v.flowModalOpen){const g=xo.find(p=>p.id===v.selectedFlowId)||xo[1],_=v.drive.mode==="auto"?t.activeNode:null,m=v.lang==="zh";u.innerHTML=`
        <div class="modal-backdrop" id="modal-bg">
          <div class="modal-card modal-card--wide">
            <div class="modal-head">
              <div>
                <span class="modal-title">${ot(v.lang,"flowModalTitle")}</span>
                <span style="margin-left:10px;font-size:13px;color:var(--muted);">${ot(v.lang,"flowModalSub")}</span>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <span style="font-size:12.5px;color:var(--muted);">${ot(v.lang,"flowPickHint")}</span>
                <button type="button" class="icon-pill icon-pill--sq" id="btn-close-modal">✕</button>
              </div>
            </div>
            <div class="flow-svg-box" id="flow-modal-svg">${xv(_,v.selectedFlowId,v.lang,!1)}</div>
            <div class="flow-detail-grid">
              <div class="card" style="padding:12px 14px;">
                <span class="qty-pill" style="background:var(--yellow);color:var(--yellow-ink);">${g.type.toUpperCase()}</span>
                <h3 style="margin:8px 0 6px;color:var(--ink);">${m?g.labelZh:g.labelEn}</h3>
                <p style="margin:0;font-size:13.5px;color:var(--ink-soft);">${m?g.descZh:g.descEn}</p>
              </div>
              <div class="terminal">
                <div class="terminal__bar"><span>hakimi_esp32_vision.ino · ${g.lines}</span></div>
                <pre class="terminal__pre"><code>${cn(g.code)}</code></pre>
              </div>
            </div>
          </div>
        </div>
      `,u.querySelectorAll("[data-flow-id]").forEach(p=>{p.onclick=()=>{v.selectedFlowId=p.dataset.flowId,d()}}),document.getElementById("btn-close-modal").onclick=()=>{v.flowModalOpen=!1,d()},document.getElementById("modal-bg").onclick=p=>{p.target.id==="modal-bg"&&(v.flowModalOpen=!1,d())}}}function f(){o(),r(),a(),c(),d()}return{renderTopbar:o,renderBenchOverlays:r,renderTimeline:a,renderLessonCard:c,renderModals:d,renderAll:f,syncArenaControlsDom:s}}Mh();const Sv=document.getElementById("app");Sv.innerHTML=`
  <header class="topbar" id="topbar"></header>
  <main class="workspace">
    <section class="left-col">
      <div class="card card--bench" id="bench-card">
        <div class="bench__canvas-wrap" id="canvas-wrap"></div>
        <div class="bench__labels" id="label-layer"></div>
        <div class="bench__top-left" id="bench-top-left"></div>
        <div class="bench__tools" id="bench-tools"></div>
        <div class="bench__progress" id="bench-progress"><div class="bench__progress-fill" id="bench-progress-fill"></div></div>
        <div class="minimap-wrap minimap-wrap--compact" id="minimap-wrap" style="display:none;">
          <canvas id="minimap-canvas" width="142" height="142"></canvas>
        </div>
        <div class="fpv-card" id="fpv-card" style="display:none;">
          <div class="fpv-card__head">
            <span class="fpv-card__title"><span class="fpv-live-dot"></span><span id="fpv-title-txt">哈基米第一视角</span></span>
            <div class="fpv-view-tabs">
              <button type="button" class="fpv-tab is-active" id="fpv-tab-raw" data-fpv-view="raw">原图</button>
              <button type="button" class="fpv-tab" id="fpv-tab-enh" data-fpv-view="enhanced" disabled>增强</button>
            </div>
          </div>
          <div class="fpv-stage">
            <canvas id="fpv-canvas" width="640" height="400"></canvas>
            <canvas id="fpv-enhanced" width="640" height="400" hidden></canvas>
            <canvas id="fpv-overlay" width="640" height="400"></canvas>
            <div class="fpv-crosshair"></div>
          </div>
          <div class="fpv-card__foot">
            <span class="fpv-status" id="fpv-status">等待检测</span>
            <button type="button" class="fpv-detect-btn" id="btn-fpv-quick-detect">检测视野</button>
          </div>
        </div>
      </div>
      <div class="card card--timeline" id="timeline"></div>
    </section>
    <aside class="card card--lesson" id="lesson-card"></aside>
  </main>
  <div id="modal-root"></div>
`;const ee=ov(document.getElementById("canvas-wrap"),document.getElementById("label-layer")),Eh=new Ih,tn=vv({workbench:ee});let Ae;function ba(i,t=!0){const e=Math.max(0,Math.min(zi.length-1,i));v.stepIdx=e,v.partDetailId=null,v.hoveredPartId=null,v.hoveredWireId=null,v.exploded=!1;const n=zi[e].id,s=e>=1&&e<=3;t&&s?(v.isPlaying=!0,v.animPhase=0):(v.isPlaying=!1,v.animPhase=1),n!=="arena"&&tn.stopLiveLoop(),t&&n==="arena"&&(v.drive.mode="manual",v.drive.action="stand",v.drive.mood="happy",Ro(v.simConfig.buzzerAudio));const o=zi[e].hash;window.location.hash!==o&&(window.location.hash=o);const r=n==="arena",a=n==="parts";ee.setMode(r),ee.frameCamera(a?"mat":r?"arena":"bench",null,n,!1),Ae.renderAll(),r&&v.vision.live&&tn.triggerLiveLoop()}Ae=Mv({workbench:ee,autoController:Eh,vision:tn,goToStep:ba});ve("Hakimi Vision 3D Simulator ready","ok");ve("Controller: ESP32-WROOM-32 · Inference: Browser ONNX");ve("Night Vision Camera + Head SpotLight mounted","ok");document.getElementById("fpv-tab-raw").onclick=()=>{v.vision.view="raw",tn.updateFpvCardState()};document.getElementById("fpv-tab-enh").onclick=()=>{v.vision.view="enhanced",tn.updateFpvCardState(),tn.scheduleEnhancedRefresh(!0)};document.getElementById("btn-fpv-quick-detect").onclick=()=>{v.vision.live=!v.vision.live,ve(`Live FPV detection -> ${v.vision.live?"ON":"PAUSED"}`),Ae.syncArenaControlsDom(),v.vision.live?tn.triggerLiveLoop():tn.stopLiveLoop()};window.addEventListener("hashchange",()=>{if(window.location.hash===zi[v.stepIdx].hash)return;const i=v.stepIdx;Mh(),i!==v.stepIdx&&v.stepIdx>=1&&v.stepIdx<=3&&(v.isPlaying=!0,v.animPhase=0);const t=Ce();t!=="arena"&&tn.stopLiveLoop();const e=t==="arena",n=t==="parts";ee.setMode(e),ee.frameCamera(n?"mat":e?"arena":"bench",null,t,!1),Ae.renderAll(),e&&v.vision.live&&tn.triggerLiveLoop()});window.addEventListener("keydown",i=>{if(i.target.tagName==="INPUT"||i.target.tagName==="TEXTAREA")return;const t=i.key.toLowerCase();if(i.key==="Escape"){if(v.settingsOpen||v.flowModalOpen){v.settingsOpen=!1,v.flowModalOpen=!1,Ae.renderModals();return}if(v.partDetailId){v.partDetailId=null,v.hoveredPartId=null,ee.frameCamera(Ce()==="parts"?"mat":"bench",null,Ce()),Ae.renderLessonCard();return}}if(t==="v"&&v.stepIdx>=3){v.showFov=!v.showFov,Je(),Ae.renderBenchOverlays();return}if(Ce()!=="arena"){i.key==="ArrowRight"?ba(v.stepIdx+1):i.key==="ArrowLeft"?ba(v.stepIdx-1):t==="e"&&v.stepIdx>=1?(v.exploded=!v.exploded,Ae.renderBenchOverlays()):t==="x"&&v.stepIdx>=3&&(v.shellXray=!v.shellXray,Ae.renderBenchOverlays());return}t==="n"?(v.nightMode=!v.nightMode,Je(),Ae.renderBenchOverlays()):t==="w"||i.key==="ArrowUp"?(v.drive.mode="manual",v.drive.keys.up=!0):t==="s"||i.key==="ArrowDown"?(v.drive.mode="manual",v.drive.keys.down=!0):t==="a"||i.key==="ArrowLeft"?(v.drive.mode="manual",v.drive.keys.left=!0):t==="d"||i.key==="ArrowRight"?(v.drive.mode="manual",v.drive.keys.right=!0):i.code==="Space"?(i.preventDefault(),v.drive.mode="stop",ve("EMERGENCY STOP"),Ae.syncArenaControlsDom()):t==="l"?(v.drive.ledOn=!v.drive.ledOn,Ae.syncArenaControlsDom()):t==="m"?(v.drive.mode="manual",v.drive.action="mambo",v.drive.mood="mambo",xh(v.simConfig.buzzerAudio),ve("Pet Action -> MAMBO!","ok"),Ae.syncArenaControlsDom()):t==="x"?(v.shellXray=!v.shellXray,Ae.renderBenchOverlays()):t==="c"&&(v.simConfig.chaseCam=!v.simConfig.chaseCam,Je(),Ae.renderBenchOverlays())});window.addEventListener("keyup",i=>{const t=i.key.toLowerCase();(t==="w"||i.key==="ArrowUp")&&(v.drive.keys.up=!1),(t==="s"||i.key==="ArrowDown")&&(v.drive.keys.down=!1),(t==="a"||i.key==="ArrowLeft")&&(v.drive.keys.left=!1),(t==="d"||i.key==="ArrowRight")&&(v.drive.keys.right=!1)});document.getElementById("label-layer").addEventListener("click",i=>{const t=i.target.closest("[data-part-id]");t&&(v.partDetailId=t.dataset.partId,v.hoveredPartId=t.dataset.partId,Ae.renderLessonCard())});const Va=Ce(),Wa=Va==="arena",bv=Va==="parts";ee.setMode(Wa);ee.frameCamera(bv?"mat":Wa?"arena":"bench",null,Va,!0);Ae.renderAll();Wa&&v.vision.live&&tn.triggerLiveLoop();let Ec=performance.now(),co=0,Tr=0;const Ev=xa.map(i=>({kind:i.r?"cylinder":"box",x:i.x,z:i.z,w:i.w||4,d:i.d||4,r:i.r||4,rot:i.rot||0,color:i.color||"#d49a5a"}));function wh(i){requestAnimationFrame(wh);const t=Math.min(.05,(i-Ec)/1e3);Ec=i,co+=t;const e=Ce(),n=e==="arena",s=e==="deploy",o=e==="parts";if(v.isPlaying){const d=e==="electronics"?3.8:2.8;v.animPhase+=t/d*v.playSpeed,v.animPhase>=1&&(v.animPhase=1,v.isPlaying=!1,Ae.renderBenchOverlays())}else v.animPhase=1;const r=document.getElementById("bench-progress"),a=document.getElementById("bench-progress-fill");r&&a&&(r.classList.toggle("is-visible",v.isPlaying),a.style.width=`${Math.round(v.animPhase*100)}%`);const l=Math.min(4,v.stepIdx+1),c=ee.dog.applyBuildState({stepNum:l,isMatLayout:o,explodeAmt:o||n?0:v.exploded?1:0,highlightPartId:v.hoveredPartId,highlightWireId:v.hoveredWireId,animPhase:Math.min(1,v.animPhase),isPlaying:v.isPlaying,shellXray:v.shellXray,dt:t}),h=document.getElementById("lesson-card");if(h&&h.querySelectorAll(".pin-row").forEach(f=>{f.classList.toggle("is-animating",v.isPlaying&&f.dataset.wireHover===c.activeAutoWireId)}),o)ee.dog.setBeamVisible(!1),ee.dog.setFovVisible(!1,!1),ee.dog.oledFace.draw("happy",!1);else{let d=0,f=0,u=0,g="stand",_="happy",m=!1;if(n){const x=ee.measureDistanceCm(0),y=ee.measureDistanceCm(Math.PI/4),D=ee.measureDistanceCm(-Math.PI/4);if(v.drive.frontDistCm=x,v.drive.mode==="auto"){const R=Eh.step(t,{frontDistCm:x,leftDistCm:y,rightDistCm:D});d=R.throttle,f=R.turn,u=R.headYawDeg,g=R.action,_=R.mood,m=R.ledAlert||v.drive.ledOn,R.beep&&(_h(v.simConfig.buzzerAudio),ve(R.statusText,"warn"))}else v.drive.mode==="manual"?(d=(v.drive.keys.up?1:0)-(v.drive.keys.down?1:0)+v.drive.dpad.throttle,f=(v.drive.keys.left?1:0)-(v.drive.keys.right?1:0)+v.drive.dpad.turn,d=Math.max(-1,Math.min(1,d)),f=Math.max(-1,Math.min(1,f)),g=v.drive.action,_=v.drive.mood,m=v.drive.ledOn):(g="stand",_="alert",m=!0);if(Math.abs(f)>.02&&(ee.dog.root.rotation.y+=f*t*2.1*(.5+v.drive.speedPct/100)),Math.abs(d)>.02){const R=d*t*14*(.4+v.drive.speedPct/120),A=ee.dog.root.rotation.y,I=ee.dog.root.position.x+Math.sin(A)*R,E=ee.dog.root.position.z+Math.cos(A)*R;ee.checkCollision(I,E)||(ee.dog.root.position.x=I,ee.dog.root.position.z=E)}ee.dog.setBeamVisible(v.simConfig.showBeam,x),ee.updateChaseCamera(v.simConfig.chaseCam),rv(document.getElementById("minimap-canvas"),{dogX:ee.dog.root.position.x,dogZ:ee.dog.root.position.z,dogYaw:ee.dog.root.rotation.y,obstacles:Ev,arenaHalfSize:ai})}else ee.dog.setBeamVisible(!1),s&&(u=Math.sin(co*.9)*18,v.deploy.status==="done"&&(_="mambo"));ee.dog.setFovVisible(v.stepIdx>=3&&v.showFov,v.deploy.status==="done"||n&&v.nightMode);const p=Dh({action:g,time:co,moveThrottle:d,moveTurn:f,speedPct:v.drive.speedPct,pitchDeg:n?v.drive.pitchDeg:0,headYawDeg:u});if(!n&&c.stepSelfTestPose&&(typeof c.stepSelfTestPose.headYaw=="number"&&(p.headYaw=c.stepSelfTestPose.headYaw),typeof c.stepSelfTestPose.tailWag=="number"&&(p.tailWag=c.stepSelfTestPose.tailWag),typeof c.stepSelfTestPose.flex=="number"))for(const x of["fl","fr","rl","rr"])p.joints[x].hipRad+=c.stepSelfTestPose.flex,p.joints[x].kneeRad-=c.stepSelfTestPose.flex*1.4;ee.dog.applyPose(p,t,!1),ee.dog.setLedState(!!c.stepSelfTestLed||m),v.drive.gaitLabel=p.gaitLabel,v.drive.mood=_;const w=co%4.2>4.02;if(ee.dog.oledFace.draw(_,w),n&&tn.tickFpv(t),Tr+=t,n&&Tr>.1){Tr=0;const x=document.getElementById("hud-dist"),y=document.getElementById("hud-gait"),D=document.getElementById("hud-mode"),R=document.getElementById("hud-target");x&&(x.textContent=`${v.drive.frontDistCm.toFixed(1)} cm`,x.classList.toggle("is-alert",v.drive.frontDistCm<24)),y&&(y.textContent=v.drive.gaitLabel),D&&(D.textContent=v.drive.mode.toUpperCase()),R&&(R.textContent=v.vision.lastTargetLabel)}}ee.render(t),ee.syncMatLabels(wc(v.lang),o&&!v.partDetailId,v.hoveredPartId)}requestAnimationFrame(wh);
