(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();function Ih(i){const t={parts:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="3" y="6" width="30" height="24" rx="3" fill="#317660"/><path d="M9 12h18M9 18h18M9 24h18" stroke="#9ad4bf" stroke-width="1.2"/><rect x="7" y="10" width="7" height="5" rx="1" fill="#f6c047"/><rect x="17" y="10" width="9" height="5" rx="1" fill="#1e3a5c"/><circle cx="22" cy="22" r="3" fill="#e5e7eb"/></svg>',chassis:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="7" y="11" width="22" height="10" rx="3" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.6"/><rect x="6" y="13" width="24" height="2.4" rx="1" fill="#f6c047"/><path d="M11 21l-2.5 7M15 21l1.5 7M21 21l-1.5 7M25 21l2.5 7" stroke="#1e3a5c" stroke-width="2.2" stroke-linecap="round"/></svg>',controller:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="9" width="28" height="18" rx="2.5" fill="#1d232f"/><rect x="16" y="12" width="11" height="12" rx="1.5" fill="#c8d0dc"/><path d="M7 13v10h3v-7h3v7" fill="none" stroke="#e8be54" stroke-width="1.5"/><path d="M7 10h22M7 26h22" stroke="#e8be54" stroke-width="2" stroke-dasharray="2 2"/></svg>',electronics:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="9" width="28" height="18" rx="2.5" fill="#1d232f"/><rect x="16" y="12" width="11" height="12" rx="1.5" fill="#c8d0dc"/><path d="M7 13v10h3v-7h3v7" fill="none" stroke="#e8be54" stroke-width="1.5"/><path d="M7 10h22M7 26h22" stroke="#e8be54" stroke-width="2" stroke-dasharray="2 2"/></svg>',vision:'<svg viewBox="0 0 36 36" width="28" height="28"><path d="M9 12l3-5 4 4h4l4-4 3 5v13a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3z" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.5"/><rect x="11.5" y="14" width="13" height="8" rx="1.5" fill="#09111e"/><path d="M13.5 18a2 2 0 0 1 2.8 0M19.7 18a2 2 0 0 1 2.8 0" stroke="#fdd062" stroke-width="1.6" stroke-linecap="round"/><circle cx="18" cy="10" r="3.4" fill="#1e3a5c" stroke="#fdd062" stroke-width="1.2"/><circle cx="18" cy="10" r="1.4" fill="#38bdf8"/></svg>',arena:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="8" y="13" width="20" height="10" rx="4" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.5"/><rect x="12" y="12" width="12" height="3" rx="1.5" fill="#f6c047"/><path d="M12 23l-2 6M24 23l2 6M14 13l-1-5 4 3M22 13l1-5-4 3" stroke="#1e3a5c" stroke-width="2.2" stroke-linecap="round"/><circle cx="18" cy="10" r="1.7" fill="#1f9a78"/></svg>',deploy:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="6" width="28" height="24" rx="4" fill="#13203a"/><path d="M9 13V9h4M23 9h4v4M27 23v4h-4M13 27H9v-4" fill="none" stroke="#fdd062" stroke-width="2" stroke-linecap="round"/><rect x="13" y="13" width="10" height="10" rx="2" fill="none" stroke="#6ee7b7" stroke-width="1.8"/><circle cx="18" cy="18" r="2.2" fill="#fdd062"/></svg>'};return t[i]||t.chassis}function Ac(i="zh"){const t=i==="zh";return[{id:"camera",qty:"1×",step:4,category:t?"夜间视觉核心":"NIGHT VISION",name:t?"夜间广角视觉摄像头模组（IR 补光）":"Wide-angle night vision camera (IR ring)",matLabel:t?"夜间视觉摄像头":"Night vision cam",desc:t?"3D 概念中，额头安装广角相机和四颗补光灯。真实近红外补光需要选用能响应相应波长的相机。当前仿真由虚拟相机取景，工作台支持本机摄像头或上传素材。":"The concept shows a wide-angle camera with four illuminators. Real near-IR needs a compatible sensor and optics. The simulation uses a virtual camera, and the Workbench accepts local camera input or files.",specs:[{k:t?"光学镜头":"OPTICS",v:t?"广角镜头，具体型号待选":"Wide-angle lens, model to be selected"},{k:t?"辅助照明":"ILLUMINATION",v:t?"4× 补光灯（概念造型）":"4× illuminators (concept)"},{k:t?"推理后端":"PIPELINE",v:t?"U-Net 低光增强 + YOLO 双路检测":"U-Net + two-pass YOLO fusion"}]},{id:"chassis",qty:"1×",step:2,category:t?"结构件":"STRUCTURE",name:t?"机身底板与铜柱框架（参考设计）":"Chassis deck and brass standoffs (reference design)",matLabel:t?"机身底板与铜柱":"Chassis & standoffs",desc:t?"3D 模型演示底板、八根铜柱以及髋关节和电控模块的位置。":"The model shows the deck, eight standoffs, and mounting locations for the hip joints and electronics.",specs:[{k:t?"仿真底板尺寸（长 × 宽 × 厚）":"SIMULATED DECK (L × W × T)",v:"138 × 82 × 3.4 mm"},{k:t?"候选材料":"MATERIAL OPTIONS",v:t?"PLA+ 或亚克力，待结构验证":"PLA+ or acrylic, pending structural checks"},{k:t?"铜柱规格":"STANDOFFS",v:t?"仿真 8 根，高 18 mm":"8 standoffs, 18 mm tall in the model"}]},{id:"servos_hip",qty:"4×",step:2,category:t?"执行器":"ACTUATORS",name:t?"MG90S 金属齿舵机（髋关节 ×4）":"MG90S metal-gear servos (4× hip)",matLabel:t?"4× 髋关节舵机":"4× hip MG90S",desc:t?"负责四条腿前后摆动的高扭矩金属齿舵机，对称安装于底板四角。":"Metal-gear 9g servos driving fore-aft hip swing at all four corners.",specs:[{k:t?"工作电压":"VOLTAGE",v:"4.8 V (TowerPro)"},{k:t?"堵转扭矩":"TORQUE",v:"1.8 kgf·cm @ 4.8 V"},{k:t?"供电核算":"CURRENT BUDGET",v:t?"按实际批次和负载测量":"Measure for actual units and loads"}]},{id:"legs",qty:"4套",step:2,category:t?"连杆机构":"LINKAGE",name:t?"2-DOF 四足连杆 + 4× 膝舵机 + 防滑脚垫":"4× 2-DOF leg links + knee servos + paws",matLabel:t?"4× 腿部连杆与膝舵机":"4× leg links & knees",desc:t?"2-DOF 平面连杆腿（大腿 42 mm、小腿 46 mm），采用肘式向后构型搭配硅胶脚垫。连杆长度为仿真参数。":"Planar 2-DOF legs (42 mm thigh, 46 mm shin) with silicone paw pads. Link lengths are simulation parameters.",specs:[{k:t?"连杆长度":"LINK LENGTHS",v:"L1 = 42 mm · L2 = 46 mm"},{k:t?"仿真摆动幅度":"SIMULATED SWING",v:"±24 mm"},{k:t?"自由度":"DOF",v:"8-DOF (2 per leg)"}]},{id:"driver",qty:"1×",step:3,category:t?"核心电路":"ELECTRONICS",name:t?"PCA9685 16 路 I2C 舵机驱动板":"PCA9685 16-ch I2C PWM servo driver",matLabel:"PCA9685 驱动板",desc:t?"主控通过 I²C 配置 PCA9685。芯片能输出 16 路 12 位 PWM，频率共用，各路脉宽可调。设计用其中 8 路，频率按舵机规格设定。":"The MCU configures a shared PWM frequency over I²C. Each of the 16 outputs has independent 12-bit pulse control. Eight outputs are assigned to the servos.",specs:[{k:t?"I2C 地址":"I2C ADDRESS",v:"0x40 (default)"},{k:t?"舵机供电 (V+)":"SERVO RAIL",v:t?"外部供电，按舵机规格选压":"External supply sized for the servos"},{k:t?"逻辑供电 (VCC)":"LOGIC SUPPLY",v:"3.3 V"},{k:t?"通道分配":"CHANNELS",v:"CH0–CH7"}]},{id:"controller",qty:"1×",step:3,category:t?"无线主控":"WIRELESS MCU",name:t?"ESP32 DevKit V1（Wi-Fi / BLE 控制端）":"ESP32 DevKit V1 (Wi-Fi / BLE)",matLabel:"ESP32-WROOM-32",desc:t?"硬件设想中，ESP32 负责步态控制、外设和 Wi‑Fi 通信。当前视觉算法在浏览器运行，实体相机及视频传输链路待选型。":"The proposed ESP32 handles motion, peripherals, and Wi-Fi communication. ONNX inference runs in the browser. Hardware camera and streaming interfaces are TBD.",specs:[{k:"MCU",v:"ESP32-WROOM-32 (up to 240 MHz, dual-core)"},{k:"WIRELESS",v:"Wi-Fi 802.11 b/g/n + BLE"},{k:"I2C",v:"GPIO22 (SCL) · GPIO21 (SDA)"},{k:t?"视觉算力位置":"CV INFERENCE",v:t?"上位机 / 浏览器 ONNX":"Host / Browser ONNX"}]},{id:"power",qty:"1套",step:3,category:t?"电源管理":"POWER",name:t?"2S 电池组与稳压供电（参考设计）":"2S battery and regulated supplies (reference design)",matLabel:t?"电池盒与 5V 降压":"Battery & 5V buck",desc:t?"电池包需要与电芯规格匹配的 2S 保护和充电方案。舵机电源与主控电源分支供电并共地。稳压器选型需要核算同时起动、堵转电流、发热和低电量时的压差。":"Use pack protection and charging matched to the cells. Servo and controller supply branches share ground. Size regulators for concurrent start/stall current, heat, and low-battery voltage headroom.",specs:[{k:t?"输入":"INPUT",v:t?"典型 2S 为 7.4 V 标称、8.4 V 满充（以电芯规格为准）":"Typical 2S: 7.4 V nominal, 8.4 V charged; check cell specs"},{k:t?"输出":"OUTPUT",v:t?"按开发板与舵机规格选定，容量待核算":"Check board and servo ratings; current budget TBD"}]},{id:"wires",qty:"1束",step:3,category:t?"线束":"WIRING",name:t?"I2C 共享总线与传感器排线束":"Shared I2C bus & sensor harness",matLabel:t?"总线与信号排线":"Signal harness",desc:t?"OLED 与 PCA9685 并联共用 I2C 总线，传感器与电源独立分色走线。":"Color-coded harness linking the shared I2C bus, sensors, and regulated 5 V rail.",specs:[{k:t?"线规":"GAUGE",v:t?"电源线按电流、压降和接头额定值选定":"Size power wiring for current, voltage drop, and connector ratings"}]},{id:"oled",qty:"1×",step:4,category:t?"交互屏幕":"DISPLAY",name:t?"0.96 寸 SSD1306 OLED 表情屏":'0.96" SSD1306 OLED faceplate',matLabel:t?'0.96" OLED 表情屏':'0.96" OLED face',desc:t?"128×64 OLED 屏幕与 PCA9685 共用 I2C 总线，实时显示眨眼、开心、警觉等表情状态。":"128×64 I2C OLED rendering live blinking, happy, alert, and sleep faces.",specs:[{k:t?"分辨率":"RESOLUTION",v:"128 × 64 px"},{k:t?"I2C 地址":"I2C ADDRESS",v:t?"0x3C 或 0x3D，视模块配置":"0x3C or 0x3D, depending on module"}]},{id:"ultrasonic",qty:"1×",step:4,category:t?"环境测距":"SENSOR",name:t?"HC-SR04 超声波测距模块":"HC-SR04 ultrasonic sensor",matLabel:t?"HC-SR04 超声波":"HC-SR04 nose",desc:t?"常见 5 V 版 HC-SR04 通过测量回波脉宽估算距离。接 ESP32 前需转换 Echo 电平。浏览器用射线求交模拟前方距离。":"The common 5 V HC-SR04 estimates distance from echo pulse width. Shift Echo to 3.3 V logic before connecting to an ESP32. The browser simulates distance with a raycast.",specs:[{k:t?"模块标称测距范围":"MODULE SPECIFIED RANGE",v:"2 – 400 cm"}]},{id:"touch",qty:"1×",step:4,category:t?"人机交互":"INTERACTION",name:t?"TTP223 头顶电容触摸模块":"TTP223 capacitive touch pad",matLabel:t?"TTP223 触摸传感器":"TTP223 touch",desc:t?"隐藏于头顶壳体内侧，轻触可触发开心摇尾与互动动作。":"Hidden beneath the head shell to trigger happy interactions.",specs:[{k:t?"信号":"OUTPUT",v:t?"3.3 V 供电，选直接高有效模式":"3.3 V supply, configure direct active-high mode"}]},{id:"audio_led",qty:"1组",step:4,category:t?"声光反馈":"FEEDBACK",name:t?"有源蜂鸣器 + 项圈状态 LED":"Active buzzer + collar LED",matLabel:t?"蜂鸣器与项圈 LED":"Buzzer & LED",desc:t?"用于开机提示音、避障警报与状态灯指示。":"Provides startup chimes, obstacle alerts, and visual status.",specs:[{k:t?"蜂鸣器":"BUZZER",v:t?"按器件额定电压供电，GPIO 经驱动控制":"Supply per buzzer rating; GPIO controls a driver"}]}]}const zi=[{id:"parts",num:"01",hash:"#parts"},{id:"chassis",num:"02",hash:"#chassis"},{id:"electronics",num:"03",hash:"#electronics"},{id:"vision",num:"04",hash:"#vision"},{id:"deploy",num:"05",hash:"#deploy"},{id:"arena",num:"06",hash:"#arena"}],Nh=[{id:"detection",hash:"#detection",badgeZh:"默认入口",badgeEn:"Default",titleZh:"目标检测",titleEn:"Object Detection",descZh:"支持照片、视频与摄像头实时检测，内置亮度自动路由与双路融合策略。",descEn:"Photo, video, and live camera detection with adaptive routing and dual-branch fusion."},{id:"photo",hash:"#photo",badgeZh:"离线增强",badgeEn:"Offline",titleZh:"照片增强",titleEn:"Photo Enhance",descZh:"暗光照片一键提亮，支持强度调节、场景模式、局部框选增强与前后对比导出。",descEn:"Low-light enhancement with strength slider, scene modes, region selection, and before/after compare."},{id:"video",hash:"#video",badgeZh:"逐帧处理",badgeEn:"Frame-by-frame",titleZh:"视频增强",titleEn:"Video Enhance",descZh:"逐帧提亮暗光视频，处理完成后支持同步对比播放与保存导出。",descEn:"Frame-by-frame dark video enhancement with synchronized playback comparison and export."},{id:"camera",hash:"#camera",badgeZh:"实时取景",badgeEn:"Live",titleZh:"实时取景",titleEn:"Live Camera",descZh:"实时低光取景增强，支持增强画面拍照与录像保存。",descEn:"Real-time low-light viewfinder enhancement with photo capture and video recording."},{id:"scan",hash:"#scan",badgeZh:"OCR 导出",badgeEn:"OCR",titleZh:"文字扫描",titleEn:"Text Scan",descZh:"支持原图/增强图识别、框选旋转与 TXT / 可编辑 Word 文档导出。",descEn:"Text recognition with optional low-light pre-enhancement, crop/rotate, and TXT/DOCX export."}],Oi=[{file:"B_original_finetuned.onnx",roleZh:"快速目标检测模型（分支 B）",roleEn:"Fast Detector (Branch B)",descZh:"原图微调 YOLO 检测器 · 640×640",descEn:"Original-image fine-tuned YOLO · 640×640"},{file:"C_mixed_finetuned.onnx",roleZh:"融合高精度检测模型（分支 C）",roleEn:"Precision Detector (Branch C)",descZh:"增强混合微调 YOLO 检测器 · 640×640",descEn:"Mixed-enhanced fine-tuned YOLO · 640×640"},{file:"best_unet.onnx",roleZh:"静态低光增强网络",roleEn:"Photo / Detection Enhancer",descZh:"轻量化 U-Net 校正场 · 256×256",descEn:"Lightweight U-Net correction field · 256×256"},{file:"nightvision_live.onnx",roleZh:"实时取景增强网络",roleEn:"Live Stream Enhancer",descZh:"面向视频与摄像头的实时低光增强权重",descEn:"Live enhancement weights for video & camera"}];function Ja(i="zh"){const t=i==="zh";return[{id:"parts",num:"01",hash:"#parts",short:t?"零件总览":"Parts",kicker:t?"硬件清单 · 阶段 1 / 6":"HARDWARE · STAGE 1 OF 6",title:t?"概念载体硬件总览":"HARDWARE OVERVIEW",intro:t?"绿色切割垫上平铺展示了哈基米夜间视觉载体的全部 12 个核心模块（含新增的夜间广角视觉摄像头）。悬停列表或点击 3D 标签即可定位查看参数。":"All 12 modules of the Hakimi night vision quadruped laid out on the cutting mat. Hover a row or click any 3D label to inspect specs.",note:t?"提示：无需逐项勾选或准备工具，本页用于快速了解硬件组成；点击右侧「下一步：机身四足」即可预览整机装配动画。":"No checklist required — hover or click any module to inspect specs, then proceed to assembly."},{id:"chassis",num:"02",hash:"#chassis",short:t?"机身四足":"Chassis",kicker:t?"硬件载体 · 阶段 2 / 6":"HARDWARE · STAGE 2 OF 6",title:t?"四足载体结构与舵机":"QUADRUPED CHASSIS & LEGS",intro:t?"在浏览器中模拟一个 8 自由度四足载体。每条腿有髋、膝两个主动关节，头、耳和尾部动作另作动画展示。":"A simulated quadruped has two actuated joints per leg, at hip and knee. Head, ear, and tail animations are separate.",need:["chassis","servos_hip","legs"],highlights:t?["仿真设定大腿 42 mm、小腿 46 mm。程序用平面两连杆逆运动学从目标足点求髋、膝角。","每条腿采用向后弯曲的关节构型，小跑时两组对角腿交替摆动。实体稳定性还需要实测。","右上角可点击播放按钮预览整机机械装配动画，或开启爆炸视图。"]:["The simulated thigh and shin are 42 mm and 46 mm. Planar two-link inverse kinematics computes the joint angles from a target foot position.","The knees use the backward-bending configuration. Diagonal leg pairs alternate at the trot. Real stability requires physical tests.","Use Play or Exploded view on the toolbar to inspect the mechanical assembly."]},{id:"electronics",num:"03",hash:"#electronics",short:t?"电控供电":"Electronics",kicker:t?"硬件载体 · 阶段 3 / 6":"HARDWARE · STAGE 3 OF 6",title:t?"ESP32 无线主控、驱动与供电":"ESP32, DRIVER & POWER",intro:t?"参考电控方案使用搭载 ESP32-WROOM-32 的开发板控制步态和外设。当前浏览器模拟控制与测距，并实际运行 ONNX 视觉模型。":"The reference design uses a board with ESP32-WROOM-32 for motion and I/O. The browser simulates control and ranging and runs the ONNX vision models.",need:["driver","controller","power","wires"],pins:[{id:"wire_power",label:t?"2S 电池经保护和稳压，舵机与主控分支供电并共地":"Protected 2S pack, regulated servo and MCU branches, common ground",pin:"V+ / VIN / GND"},{id:"wire_i2c_driver",label:t?"PCA9685 逻辑 VCC 用 3.3 V，SCL 和 SDA 上拉到 3.3 V":"PCA9685 logic VCC and SCL/SDA pull-ups use 3.3 V",pin:"SCL GPIO22 · SDA GPIO21"},{id:"wire_i2c_oled",label:t?"选用兼容 3.3 V 逻辑的 OLED 与 PCA9685 并联共用 I²C":"Use a 3.3 V logic-compatible OLED on the shared I²C bus",pin:"VCC / GND / SCL / SDA"},{id:"wire_servos",label:t?"四条腿的髋、膝舵机分别接 PWM，V+ 来自外部舵机电源":"Hip and knee servo signals use PWM; V+ comes from the servo supply",pin:"CH0–CH7 · PWM / V+ / GND"},{id:"wire_us",label:t?"5 V 版 HC-SR04 的 Echo 需降为 3.3 V 逻辑，再接 ESP32":"Level-shift the 5 V HC-SR04 Echo to 3.3 V logic before connecting the MCU",pin:"Trig GPIO18 · Echo GPIO19"},{id:"wire_touch",label:t?"TTP223 参考接法为 3.3 V 供电，输出送 GPIO4":"TTP223 reference wiring uses a 3.3 V supply and GPIO4 input",pin:"3V3 / GPIO4 / GND"},{id:"wire_buzzer",label:t?"GPIO25 控制驱动电路，蜂鸣器按额定电压供电":"GPIO25 controls a driver; supply the buzzer at its rated voltage",pin:"GPIO25 → driver"},{id:"wire_led",label:t?"项圈 LED 串联限流电阻。若沿用 GPIO2，需核对其启动电平":"Use a series resistor on the LED and verify boot strapping if using GPIO2",pin:"GPIO2 → R → LED"}],note:t?"悬停查看 3D 走线示意。实装时需按所选开发板核对 VIN 和针脚定义，按负载选稳压器，并补齐电平转换、驱动和保护电路。当前课程项目运行在浏览器。":"Hover to highlight a conceptual wire path. Real assembly requires the specific board pinout, regulator sizing, level shifting, drivers, and protection. This coursework runs in the browser."},{id:"vision",num:"04",hash:"#vision",short:t?"头部视觉":"Vision",kicker:t?"感知系统 · 阶段 4 / 6":"PERCEPTION · STAGE 4 OF 6",title:t?"夜间视觉摄像头与头部感知":"NIGHT VISION CAMERA & HEAD",intro:t?"头部概念设计包含相机、补光灯、OLED 表情屏和超声波传感器。仿真用虚拟相机和场景灯光表现暗光场景。":"The concept shows a camera, illuminators, an OLED faceplate and an ultrasonic sensor. The virtual camera and scene lighting simulate low-light conditions.",need:["camera","oled","ultrasonic","touch","audio_led"],highlights:t?["3D 画面由虚拟相机生成。工作台可在浏览器内对照片、视频和本机摄像头画面进行增强和检测。","点击右上角眼睛图标可开启外壳 X-Ray 透视，点击锥体图标可开关视觉视野视锥。","超声波模块用于测距。暗光增强和目标检测由浏览器处理相机画面。"]:["The simulation generates a virtual camera feed. The Workbench processes photos, videos and local camera frames in the browser.","Toggle X-Ray or camera FOV cone in the top-right toolbar to inspect sightlines.","Ultrasonic sensing measures distance. The browser enhances frames and runs object detection."]},{id:"deploy",num:"05",hash:"#deploy",short:t?"算法部署":"Deploy",kicker:t?"视觉算法 · 阶段 5 / 6":"DEPLOYMENT · STAGE 5 OF 6",title:t?"部署夜间视觉算法到哈基米":"DEPLOY NIGHT VISION MODELS",intro:t?"检查 4 个 ONNX 模型文件能否加载。检查完成后，可前往「3D 仿真」或「哈基米工作台」在浏览器中运行视觉模型。":"Check that the four ONNX model files are available, then run browser inference in the 3D Arena or Hakimi Workbench."},{id:"arena",num:"06",hash:"#arena",short:t?"3D 仿真":"3D Arena",kicker:t?"夜间仿真 · 阶段 6 / 6":"NIGHT SIM · STAGE 6 OF 6",title:t?"夜间桌面仿真与第一视角检测":"NIGHT ARENA & FPV DETECTION",intro:t?"模拟哈基米在暗光桌面漫游：开启头灯照亮前方目标，右下角实时输出狗头第一视角（FPV）画面，可直接调用已部署的本地 ONNX 夜间目标检测与低光增强算法。":"Explore a dark desk with the head lamp on, watch Hakimi’s live FPV camera, and run the deployed local ONNX night object detection & enhancement directly on the feed."}]}const Mo=[{id:"measure",labelZh:"超声波测距",labelEn:"Measure distance",type:"start",x:40,y:78,descZh:"浏览器用射线求交模拟前方距离。实物 HC-SR04 则用至少 10 µs 的 Trig 高电平触发，并用回波往返时间估算距离。",descEn:"The browser uses a raycast. A physical HC-SR04 is triggered by a high pulse of at least 10 µs and estimates distance from echo round-trip time.",code:"const frontDistCm = scene.raycastDistance(0);"},{id:"way_clear",labelZh:"前方畅通?",labelEn:"Way clear?",type:"decision",x:175,y:78,descZh:"仿真中，前方距离至少 24 cm 且未判定卡住时，进入前进状态。",descEn:"Clear means no obstacle closer than 24 cm (STOP_CM) and not stuck.",code:`if (d >= STOP_CM && !stuck) {
  LED_Off();
  Gait_TrotStep(70);
}`},{id:"drive_on",labelZh:"对角小跑前进",labelEn:"Trot forward",type:"action",x:175,y:16,descZh:"保持笑脸表情，以对角步态 (FL+RR / FR+RL) 向前小跑并循环测距。",descEn:"Keep happy OLED face and trot forward using diagonal leg pairs.",code:`OLED_ShowFace(FACE_HAPPY);
Gait_TrotStep(speedPct);`},{id:"stop_beep",labelZh:"急停·亮灯·嘀",labelEn:"Stop · LED · Beep",type:"action",x:310,y:78,descZh:"检测到近距障碍物，立即停止步态，点亮项圈红灯，切换惊讶表情并鸣笛。",descEn:"Obstacle detected: halt trot, turn on collar LED, show alert eyes, and beep.",code:`Gait_Stop();
LED_On();
OLED_ShowFace(FACE_ALERT);
Buzzer_Beep(120);`},{id:"stuck_check",labelZh:"卡住了?",labelEn:"Stuck?",type:"decision",x:440,y:78,descZh:"仿真巡航时，若前距连续 45 次更新的变化均小于 0.04 cm，则按卡住处理并后退。",descEn:"During simulated cruising, back off if distance changes by less than 0.04 cm for 45 consecutive updates.",code:`if (stuckFrames >= 45) {
  Gait_BackOff(650);
}`},{id:"back_off",labelZh:"后退脱困",labelEn:"Back off",type:"action",x:440,y:146,descZh:"倒退一小段距离，为狗头左右扫视留出安全空间。",descEn:"Trot backward briefly to create clearance for scanning.",code:"Gait_TrotBack(650);"},{id:"look_around",labelZh:"右看再左看",labelEn:"Look right, left",type:"action",x:575,y:78,descZh:"转动头部/上身分别向右侧 (-45°) 和左侧 (+45°) 扫描空旷距离。",descEn:"Sweep head yaw -45° right then +45° left to measure side clearance.",code:`float rightCm = Scan_Angle(-45);
float leftCm  = Scan_Angle(+45);`},{id:"room_to_turn",labelZh:"够宽转向?",labelEn:"Room to turn?",type:"decision",x:710,y:78,descZh:"仿真中，左右至少一侧达到 22 cm 才尝试转向。两侧均不足则先后退。",descEn:"Needs at least 22 cm on either side; otherwise back up again.",code:`if (fmax(leftCm, rightCm) < 22.0f) {
  Gait_TrotBack(500);
}`},{id:"back_again",labelZh:"再后退扫视",labelEn:"Back up again",type:"action",x:710,y:146,descZh:"两侧空间均不足 22 cm，倒退后重新扫描。",descEn:"Both sides too tight; back up and re-scan.",code:"Gait_TrotBack(500);"},{id:"pick_clear_side",labelZh:"转向更宽侧",labelEn:"Turn clearer side",type:"action",x:845,y:78,descZh:"比较 leftCm 与 rightCm，朝空间更大的一侧原地差速转向后恢复巡航。",descEn:"Compare leftCm vs rightCm and pivot toward the wider opening.",code:`int dir = (leftCm >= rightCm) ? +1 : -1;
Gait_Turn(dir, 650);`}],Cn=4.2,ys=4.6,ls=1.2,Vo=Cn+ys-.15,We=6.2;function Uh(i,t,e=-1,n=Cn,s=ys){let o=i,r=t,a=Math.hypot(o,r);if(a<1e-5)o=-ls,r=0,a=ls;else if(a<ls){const p=ls/a;o*=p,r*=p,a=ls}else if(a>Vo){const p=Vo/a;o*=p,r*=p,a=Vo}const l=Math.max(-1,Math.min(1,(a*a-n*n-s*s)/(2*n*s))),c=e*Math.acos(l),h=Math.atan2(-r,-o),u=Math.atan2(s*Math.sin(c),n+s*Math.cos(c));return{hipRad:h-u,kneeRad:c}}const Qa=["fl","fr","rl","rr"],Ns={fl:{y:-We,z:.4},fr:{y:-We,z:.4},rl:{y:-We,z:-.4},rr:{y:-We,z:-.4}};function tl(i,t,e){return i+(t-i)*e}function Oh({action:i="stand",time:t=0,moveThrottle:e=0,moveTurn:n=0,speedPct:s=70,pitchDeg:o=0,headYawDeg:r=0}={}){const a=.45+s/100*1.15,l={fl:{...Ns.fl},fr:{...Ns.fr},rl:{...Ns.rl},rr:{...Ns.rr}};let c=We;const h=o*Math.PI/180;let u=h,d=0,p=0,v=0,_=Math.sin(t*4.5)*.25,m=0,f=r*Math.PI/180,E="STAND";if((Math.abs(e)>.05||Math.abs(n)>.05)&&i!=="sleep"){E=Math.abs(n)>Math.abs(e)?"TURN":"TROT";const C=t*8.5*a,L=2*e,w=1.6*n,S=1.65,P={fl:0,rr:0,fr:Math.PI,rl:Math.PI};for(const k of Qa){const I=L+(k==="fl"||k==="rl"?w:-w),V=Math.max(-2.4,Math.min(2.4,I)),G=C+P[k],J=Math.sin(G),$=Math.max(0,Math.cos(G));l[k].z+=J*V,l[k].y+=$*S}c=We+Math.sin(C*2)*.22,d=Math.sin(C)*.045,_=Math.sin(t*12)*.55,v=Math.sin(C*2)*.1}else if(i==="sit")E="SIT",l.fl={y:-6.4,z:.7},l.fr={y:-6.4,z:.7},l.rl={y:-3.9,z:.8},l.rr={y:-3.9,z:.8},c=5.45,u-=.24,m=.16,_=Math.sin(t*6)*.45;else if(i==="wave")E="WAVE",l.fl={y:-6.2,z:.4},l.rl={y:-4.1,z:.7},l.rr={y:-4.1,z:.7},l.fr={y:-2.2+Math.sin(t*8.5)*.75,z:4.3},c=5.5,u-=.2,d=-.06,m=.14,v=Math.sin(t*8.5)*.16,_=Math.sin(t*9)*.65;else if(i==="mambo"){E="MAMBO";const C=t*9,L=Math.abs(Math.sin(C)),w=Math.sin(C*.5);l.fl={y:-We+Math.max(0,Math.sin(C))*1.2,z:.65*Math.cos(C)},l.fr={y:-We+Math.max(0,-Math.sin(C))*1.2,z:-.65*Math.cos(C)},l.rl={y:-We+Math.max(0,-Math.sin(C))*.95,z:-.4},l.rr={y:-We+Math.max(0,Math.sin(C))*.95,z:-.4},c=We-.35+L*.7,d=w*.12,u+=Math.sin(C)*.08,p=w*.12,v=Math.sin(C*2)*.28,_=Math.sin(C*1.5)*.85}else i==="stretch"?(E="STRETCH",l.fl={y:-3.2,z:2.9},l.fr={y:-3.2,z:2.9},l.rl={y:-6.5,z:-1.1},l.rr={y:-6.5,z:-1.1},c=5.1,u+=.26,m=-.18,_=Math.sin(t*3.5)*.35):i==="sleep"?(E="SLEEP",l.fl={y:-2.9,z:1.4},l.fr={y:-2.9,z:1.4},l.rl={y:-2.9,z:-.9},l.rr={y:-2.9,z:-.9},c=2.95+Math.sin(t*1.8)*.06,m=-.12,_=Math.sin(t*1.2)*.08):(c=We+Math.sin(t*2.2)*.12,v=Math.sin(t*1.7)*.05);const y=-.15,N={fl:4.8,fr:4.8,rl:-4.8,rr:-4.8},A={};for(const C of Qa){let L=l[C].y,w=l[C].z;if(Math.abs(h)>1e-4){const S=N[C],P=y+L,k=S+w,F=Math.cos(h),I=Math.sin(h),V=y*F-S*I,G=y*I+S*F,J=P-V,$=k-G;L=J*F+$*I,w=-J*I+$*F}A[C]=Uh(L,w,-1)}return{joints:A,targets:l,bodyY:c,bodyPitch:u,bodyRoll:d,bodyYaw:p,earWiggle:v,tailWag:_,headPitch:m,headYaw:f,gaitLabel:E}}class Fh{constructor(){this.reset()}reset(){this.state="MEASURE",this.timer=0,this.activeNode="measure",this.scanRightCm=120,this.scanLeftCm=120,this.turnDir=1,this.justTurned=!1,this.lastDist=100,this.stuckFrames=0,this.headYawDeg=0,this.action="stand",this.throttle=0,this.turn=0,this.ledAlert=!1,this.beep=!1,this.mood="happy",this.statusText="Measuring distance"}step(t,{frontDistCm:e,leftDistCm:n,rightDistCm:s}){this.timer+=t,this.beep=!1;const o=24,r=22;switch(this.state){case"MEASURE":{this.headYawDeg=0,this.activeNode="way_clear",e>=o&&this.stuckFrames<45?(this.state="TROT_ON",this.timer=0,this.throttle=.9,this.turn=0,this.justTurned=!1,this.ledAlert=!1,this.mood="happy",this.activeNode="drive_on",this.statusText=`Path clear (${e.toFixed(1)} cm) · Trotting`):(this.state="ALERT_STOP",this.timer=0,this.throttle=0,this.turn=0,this.ledAlert=!0,this.beep=!0,this.mood="alert",this.activeNode="stop_beep",this.statusText=`Obstacle at ${e.toFixed(1)} cm · Stop & alert`);break}case"TROT_ON":{this.headYawDeg=0,this.throttle=.9,this.turn=0,this.action="stand",this.activeNode="drive_on",this.mood="happy",Math.abs(e-this.lastDist)<.04?this.stuckFrames++:this.stuckFrames=0,this.lastDist=e,(e<o||this.stuckFrames>=45)&&(this.state="ALERT_STOP",this.timer=0,this.throttle=0,this.ledAlert=!0,this.beep=!0,this.mood="alert",this.activeNode="stop_beep",this.statusText=this.stuckFrames>=45?"Stuck detected · Backing off":`Obstacle at ${e.toFixed(1)} cm`);break}case"ALERT_STOP":{this.throttle=0,this.turn=0,this.activeNode=this.timer<.25?"stop_beep":"stuck_check",this.timer>=.45&&(this.stuckFrames>=45?(this.state="BACK_OFF",this.timer=0,this.stuckFrames=0,this.activeNode="back_off"):(this.state="LOOK_RIGHT",this.timer=0,this.activeNode="look_around"));break}case"BACK_OFF":{this.throttle=-.75,this.turn=0,this.headYawDeg=0,this.activeNode="back_off",this.statusText="Backing up safely",this.timer>=.65&&(this.throttle=0,this.state="LOOK_RIGHT",this.timer=0);break}case"LOOK_RIGHT":{this.throttle=0,this.headYawDeg=tl(0,-45,Math.min(1,this.timer/.35)),this.activeNode="look_around",this.statusText="Scanning right side...",this.timer>=.45&&(this.scanRightCm=s,this.state="LOOK_LEFT",this.timer=0);break}case"LOOK_LEFT":{this.throttle=0,this.headYawDeg=tl(-45,45,Math.min(1,this.timer/.45)),this.activeNode="look_around",this.statusText="Scanning left side...",this.timer>=.55&&(this.scanLeftCm=n,this.headYawDeg=0,this.state="DECIDE_TURN",this.timer=0,this.activeNode="room_to_turn");break}case"DECIDE_TURN":{this.activeNode="room_to_turn",Math.max(this.scanLeftCm,this.scanRightCm)<r?(this.state="BACK_OFF",this.timer=0,this.activeNode="back_again",this.statusText="Too tight · Backing up"):(this.justTurned?this.activeNode="same_way":(this.turnDir=this.scanLeftCm>=this.scanRightCm?1:-1,this.activeNode="pick_clear_side"),this.justTurned=!0,this.state="TURN",this.timer=0,this.statusText=`Left ${this.scanLeftCm.toFixed(0)} cm · Right ${this.scanRightCm.toFixed(0)} cm`);break}case"TURN":{this.throttle=0,this.turn=this.turnDir*.9,this.activeNode="do_turn",this.ledAlert=!1,this.mood="happy",this.timer>=.65&&(this.turn=0,this.state="MEASURE",this.timer=0);break}}return{action:this.action,throttle:this.throttle,turn:this.turn,headYawDeg:this.headYawDeg,ledAlert:this.ledAlert,beep:this.beep,mood:this.mood,activeNode:this.activeNode,statusText:this.statusText,scanLeftCm:this.scanLeftCm,scanRightCm:this.scanRightCm}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ea="170",Hi={ROTATE:0,DOLLY:1,PAN:2},Fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bh=0,el=1,kh=2,Cc=1,Rc=2,Tn=3,Kn=0,ke=1,ln=2,Zn=0,Vi=1,nl=2,il=3,sl=4,zh=5,ci=100,Hh=101,Vh=102,Gh=103,Wh=104,Xh=200,$h=201,Yh=202,qh=203,Cr=204,Rr=205,Zh=206,Kh=207,jh=208,Jh=209,Qh=210,td=211,ed=212,nd=213,id=214,Pr=0,Lr=1,Dr=2,$i=3,Ir=4,Nr=5,Ur=6,Or=7,Pc=0,sd=1,od=2,Dn=0,rd=1,ad=2,ld=3,Lc=4,cd=5,hd=6,dd=7,Dc=300,Yi=301,qi=302,Fr=303,Br=304,Do=306,kr=1e3,di=1001,zr=1002,dn=1003,ud=1004,Us=1005,mn=1006,Go=1007,ui=1008,Nn=1009,Ic=1010,Nc=1011,Es=1012,wa=1013,fi=1014,Rn=1015,Cs=1016,Ta=1017,Aa=1018,Zi=1020,Uc=35902,Oc=1021,Fc=1022,hn=1023,Bc=1024,kc=1025,Gi=1026,Ki=1027,zc=1028,Ca=1029,Hc=1030,Ra=1031,Pa=1033,ho=33776,uo=33777,fo=33778,po=33779,Hr=35840,Vr=35841,Gr=35842,Wr=35843,Xr=36196,$r=37492,Yr=37496,qr=37808,Zr=37809,Kr=37810,jr=37811,Jr=37812,Qr=37813,ta=37814,ea=37815,na=37816,ia=37817,sa=37818,oa=37819,ra=37820,aa=37821,mo=36492,la=36494,ca=36495,Vc=36283,ha=36284,da=36285,ua=36286,fd=3200,pd=3201,Gc=0,md=1,qn="",Pe="srgb",Qi="srgb-linear",Io="linear",he="srgb",_i=7680,ol=519,gd=512,vd=513,_d=514,Wc=515,xd=516,yd=517,Md=518,Sd=519,rl=35044,al="300 es",Pn=2e3,So=2001;class gi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],go=Math.PI/180,bo=180/Math.PI;function ts(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function bd(i,t){return(i%t+t)%t}function Wo(i,t,e){return(1-e)*i+e*t}function cs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ed={DEG2RAD:go};class et{constructor(t=0,e=0){et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(t,e,n,s,o,r,a,l,c){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c)}set(t,e,n,s,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],v=n[8],_=s[0],m=s[3],f=s[6],E=s[1],x=s[4],y=s[7],N=s[2],A=s[5],C=s[8];return o[0]=r*_+a*E+l*N,o[3]=r*m+a*x+l*A,o[6]=r*f+a*y+l*C,o[1]=c*_+h*E+u*N,o[4]=c*m+h*x+u*A,o[7]=c*f+h*y+u*C,o[2]=d*_+p*E+v*N,o[5]=d*m+p*x+v*A,o[8]=d*f+p*y+v*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,d=a*l-h*o,p=c*o-r*l,v=e*u+n*d+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*r)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*o-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xo.makeScale(t,e)),this}rotate(t){return this.premultiply(Xo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Xo=new Jt;function Xc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Eo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){const i=Eo("canvas");return i.style.display="block",i}const ll={};function _s(i){i in ll||(ll[i]=!0,console.warn(i))}function Td(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Ad(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Cd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ie={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(i.r=In(i.r),i.g=In(i.g),i.b=In(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?Io:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function In(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const cl=[.64,.33,.3,.6,.15,.06],hl=[.2126,.7152,.0722],dl=[.3127,.329],ul=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fl=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[Qi]:{primaries:cl,whitePoint:dl,transfer:Io,toXYZ:ul,fromXYZ:fl,luminanceCoefficients:hl,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:cl,whitePoint:dl,transfer:he,toXYZ:ul,fromXYZ:fl,luminanceCoefficients:hl,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});let xi;class Rd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xi===void 0&&(xi=Eo("canvas")),xi.width=t.width,xi.height=t.height;const n=xi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=xi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Eo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=In(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(In(e[n]/255)*255):e[n]=In(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Pd=0;class $c{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=ts(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push($o(s[r].image)):o.push($o(s[r]))}else o=$o(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function $o(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ld=0;class ze extends gi{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=di,s=di,o=mn,r=ui,a=hn,l=Nn,c=ze.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=ts(),this.name="",this.source=new $c(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kr:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case zr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kr:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case zr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Dc;ze.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,n=0,s=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],v=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,y=(p+1)/2,N=(f+1)/2,A=(h+d)/4,C=(u+_)/4,L=(v+m)/4;return x>y&&x>N?x<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(x),s=A/n,o=C/n):y>N?y<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),n=A/s,o=L/s):N<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(N),n=C/o,s=L/o),this.set(n,s,o,e),this}let E=Math.sqrt((m-v)*(m-v)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-v)/E,this.y=(u-_)/E,this.z=(d-h)/E,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Dd extends gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new $c(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jn extends Dd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Yc extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Id extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=o[r+0],p=o[r+1],v=o[r+2],_=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=v,t[e+3]=_;return}if(u!==_||l!==d||c!==p||h!==v){let m=1-a;const f=l*d+c*p+h*v+u*_,E=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){const N=Math.sqrt(x),A=Math.atan2(N,f*E);m=Math.sin(m*A)/N,a=Math.sin(a*A)/N}const y=a*E;if(l=l*m+d*y,c=c*m+p*y,h=h*m+v*y,u=u*m+_*y,m===1-a){const N=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=N,c*=N,h*=N,u*=N}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=o[r],d=o[r+1],p=o[r+2],v=o[r+3];return t[e]=a*v+h*u+l*p-c*d,t[e+1]=l*v+h*d+c*u-a*p,t[e+2]=c*v+h*p+a*d-l*u,t[e+3]=h*v-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(o/2),d=l(n/2),p=l(s/2),v=l(o/2);switch(r){case"XYZ":this._x=d*h*u+c*p*v,this._y=c*p*u-d*h*v,this._z=c*h*v+d*p*u,this._w=c*h*u-d*p*v;break;case"YXZ":this._x=d*h*u+c*p*v,this._y=c*p*u-d*h*v,this._z=c*h*v-d*p*u,this._w=c*h*u+d*p*v;break;case"ZXY":this._x=d*h*u-c*p*v,this._y=c*p*u+d*h*v,this._z=c*h*v+d*p*u,this._w=c*h*u-d*p*v;break;case"ZYX":this._x=d*h*u-c*p*v,this._y=c*p*u+d*h*v,this._z=c*h*v-d*p*u,this._w=c*h*u+d*p*v;break;case"YZX":this._x=d*h*u+c*p*v,this._y=c*p*u+d*h*v,this._z=c*h*v-d*p*u,this._w=c*h*u-d*p*v;break;case"XZY":this._x=d*h*u-c*p*v,this._y=c*p*u-d*h*v,this._z=c*h*v+d*p*u,this._w=c*h*u+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(o-c)*p,this._z=(r-s)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(o-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(r-s)/p,this._x=(o+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-s*a,this._w=r*h-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*n),h=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=s+l*u+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yo.copy(this).projectOnVector(t),this.sub(Yo)}reflect(t){return this.sub(Yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Yo=new R,pl=new Jn;class Un{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,on):on.fromBufferAttribute(o,r),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Os.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Os.copy(n.boundingBox)),Os.applyMatrix4(t.matrixWorld),this.union(Os)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hs),Fs.subVectors(this.max,hs),yi.subVectors(t.a,hs),Mi.subVectors(t.b,hs),Si.subVectors(t.c,hs),kn.subVectors(Mi,yi),zn.subVectors(Si,Mi),ei.subVectors(yi,Si);let e=[0,-kn.z,kn.y,0,-zn.z,zn.y,0,-ei.z,ei.y,kn.z,0,-kn.x,zn.z,0,-zn.x,ei.z,0,-ei.x,-kn.y,kn.x,0,-zn.y,zn.x,0,-ei.y,ei.x,0];return!qo(e,yi,Mi,Si,Fs)||(e=[1,0,0,0,1,0,0,0,1],!qo(e,yi,Mi,Si,Fs))?!1:(Bs.crossVectors(kn,zn),e=[Bs.x,Bs.y,Bs.z],qo(e,yi,Mi,Si,Fs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const yn=[new R,new R,new R,new R,new R,new R,new R,new R],on=new R,Os=new Un,yi=new R,Mi=new R,Si=new R,kn=new R,zn=new R,ei=new R,hs=new R,Fs=new R,Bs=new R,ni=new R;function qo(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){ni.fromArray(i,o);const a=s.x*Math.abs(ni.x)+s.y*Math.abs(ni.y)+s.z*Math.abs(ni.z),l=t.dot(ni),c=e.dot(ni),h=n.dot(ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Nd=new Un,ds=new R,Zo=new R;class No{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Nd.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);const e=ds.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ds,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(Zo)),this.expandByPoint(ds.copy(t.center).sub(Zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mn=new R,Ko=new R,ks=new R,Hn=new R,jo=new R,zs=new R,Jo=new R;class Uo{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mn.copy(this.origin).addScaledVector(this.direction,e),Mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ko.copy(t).add(e).multiplyScalar(.5),ks.copy(e).sub(t).normalize(),Hn.copy(this.origin).sub(Ko);const o=t.distanceTo(e)*.5,r=-this.direction.dot(ks),a=Hn.dot(this.direction),l=-Hn.dot(ks),c=Hn.lengthSq(),h=Math.abs(1-r*r);let u,d,p,v;if(h>0)if(u=r*l-a,d=r*a-l,v=o*h,u>=0)if(d>=-v)if(d<=v){const _=1/h;u*=_,d*=_,p=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=o,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*l)+c;else d=-o,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-v?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),p=-u*u+d*(d+2*l)+c):d<=v?(u=0,d=Math.min(Math.max(-o,-l),o),p=d*(d+2*l)+c):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),p=-u*u+d*(d+2*l)+c);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ko).addScaledVector(ks,d),p}intersectSphere(t,e){Mn.subVectors(t.center,this.origin);const n=Mn.dot(this.direction),s=Mn.dot(Mn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mn)!==null}intersectTriangle(t,e,n,s,o){jo.subVectors(e,t),zs.subVectors(n,t),Jo.crossVectors(jo,zs);let r=this.direction.dot(Jo),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Hn.subVectors(this.origin,t);const l=a*this.direction.dot(zs.crossVectors(Hn,zs));if(l<0)return null;const c=a*this.direction.dot(jo.cross(Hn));if(c<0||l+c>r)return null;const h=-a*Hn.dot(Jo);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,s,o,r,a,l,c,h,u,d,p,v,_,m){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c,h,u,d,p,v,_,m)}set(t,e,n,s,o,r,a,l,c,h,u,d,p,v,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=o,f[5]=r,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=v,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/bi.setFromMatrixColumn(t,0).length(),o=1/bi.setFromMatrixColumn(t,1).length(),r=1/bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=r*h,p=r*u,v=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+v*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=v+p*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,v=c*h,_=c*u;e[0]=d+_*a,e[4]=v*a-p,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=p*a-v,e[6]=_+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,v=c*h,_=c*u;e[0]=d-_*a,e[4]=-r*u,e[8]=v+p*a,e[1]=p+v*a,e[5]=r*h,e[9]=_-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,p=r*u,v=a*h,_=a*u;e[0]=l*h,e[4]=v*c-p,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=p*c-v,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,p=r*c,v=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=v*u+p,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+v,e[10]=d-_*u}else if(t.order==="XZY"){const d=r*l,p=r*c,v=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=r*h,e[9]=p*u-v,e[2]=v*u-p,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ud,t,Od)}lookAt(t,e,n){const s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Vn.crossVectors(n,Ye),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Vn.crossVectors(n,Ye)),Vn.normalize(),Hs.crossVectors(Ye,Vn),s[0]=Vn.x,s[4]=Hs.x,s[8]=Ye.x,s[1]=Vn.y,s[5]=Hs.y,s[9]=Ye.y,s[2]=Vn.z,s[6]=Hs.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],v=n[2],_=n[6],m=n[10],f=n[14],E=n[3],x=n[7],y=n[11],N=n[15],A=s[0],C=s[4],L=s[8],w=s[12],S=s[1],P=s[5],k=s[9],F=s[13],I=s[2],V=s[6],G=s[10],J=s[14],$=s[3],rt=s[7],ht=s[11],_t=s[15];return o[0]=r*A+a*S+l*I+c*$,o[4]=r*C+a*P+l*V+c*rt,o[8]=r*L+a*k+l*G+c*ht,o[12]=r*w+a*F+l*J+c*_t,o[1]=h*A+u*S+d*I+p*$,o[5]=h*C+u*P+d*V+p*rt,o[9]=h*L+u*k+d*G+p*ht,o[13]=h*w+u*F+d*J+p*_t,o[2]=v*A+_*S+m*I+f*$,o[6]=v*C+_*P+m*V+f*rt,o[10]=v*L+_*k+m*G+f*ht,o[14]=v*w+_*F+m*J+f*_t,o[3]=E*A+x*S+y*I+N*$,o[7]=E*C+x*P+y*V+N*rt,o[11]=E*L+x*k+y*G+N*ht,o[15]=E*w+x*F+y*J+N*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],v=t[3],_=t[7],m=t[11],f=t[15];return v*(+o*l*u-s*c*u-o*a*d+n*c*d+s*a*p-n*l*p)+_*(+e*l*p-e*c*d+o*r*d-s*r*p+s*c*h-o*l*h)+m*(+e*c*u-e*a*p-o*r*u+n*r*p+o*a*h-n*c*h)+f*(-s*a*h-e*l*u+e*a*d+s*r*u-n*r*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],v=t[12],_=t[13],m=t[14],f=t[15],E=u*m*c-_*d*c+_*l*p-a*m*p-u*l*f+a*d*f,x=v*d*c-h*m*c-v*l*p+r*m*p+h*l*f-r*d*f,y=h*_*c-v*u*c+v*a*p-r*_*p-h*a*f+r*u*f,N=v*u*l-h*_*l-v*a*d+r*_*d+h*a*m-r*u*m,A=e*E+n*x+s*y+o*N;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=E*C,t[1]=(_*d*o-u*m*o-_*s*p+n*m*p+u*s*f-n*d*f)*C,t[2]=(a*m*o-_*l*o+_*s*c-n*m*c-a*s*f+n*l*f)*C,t[3]=(u*l*o-a*d*o-u*s*c+n*d*c+a*s*p-n*l*p)*C,t[4]=x*C,t[5]=(h*m*o-v*d*o+v*s*p-e*m*p-h*s*f+e*d*f)*C,t[6]=(v*l*o-r*m*o-v*s*c+e*m*c+r*s*f-e*l*f)*C,t[7]=(r*d*o-h*l*o+h*s*c-e*d*c-r*s*p+e*l*p)*C,t[8]=y*C,t[9]=(v*u*o-h*_*o-v*n*p+e*_*p+h*n*f-e*u*f)*C,t[10]=(r*_*o-v*a*o+v*n*c-e*_*c-r*n*f+e*a*f)*C,t[11]=(h*a*o-r*u*o-h*n*c+e*u*c+r*n*p-e*a*p)*C,t[12]=N*C,t[13]=(h*_*s-v*u*s+v*n*d-e*_*d-h*n*m+e*u*m)*C,t[14]=(v*a*s-r*_*s-v*n*l+e*_*l+r*n*m-e*a*m)*C,t[15]=(r*u*s-h*a*s+h*n*l-e*u*l-r*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,u=a+a,d=o*c,p=o*h,v=o*u,_=r*h,m=r*u,f=a*u,E=l*c,x=l*h,y=l*u,N=n.x,A=n.y,C=n.z;return s[0]=(1-(_+f))*N,s[1]=(p+y)*N,s[2]=(v-x)*N,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(d+f))*A,s[6]=(m+E)*A,s[7]=0,s[8]=(v+x)*C,s[9]=(m-E)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=bi.set(s[0],s[1],s[2]).length();const r=bi.set(s[4],s[5],s[6]).length(),a=bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],rn.copy(this);const c=1/o,h=1/r,u=1/a;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=u,rn.elements[9]*=u,rn.elements[10]*=u,e.setFromRotationMatrix(rn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Pn){const l=this.elements,c=2*o/(e-t),h=2*o/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,v;if(a===Pn)p=-(r+o)/(r-o),v=-2*r*o/(r-o);else if(a===So)p=-r/(r-o),v=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Pn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(r-o),d=(e+t)*c,p=(n+s)*h;let v,_;if(a===Pn)v=(r+o)*u,_=-2*u;else if(a===So)v=o*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const bi=new R,rn=new pe,Ud=new R(0,0,0),Od=new R(1,1,1),Vn=new R,Hs=new R,Ye=new R,ml=new pe,gl=new Jn;class vn{constructor(t=0,e=0,n=0,s=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Te(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ml,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gl.setFromEuler(this),this.setFromQuaternion(gl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class La{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Fd=0;const vl=new R,Ei=new Jn,Sn=new pe,Vs=new R,us=new R,Bd=new R,kd=new Jn,_l=new R(1,0,0),xl=new R(0,1,0),yl=new R(0,0,1),Ml={type:"added"},zd={type:"removed"},wi={type:"childadded",child:null},Qo={type:"childremoved",child:null};class ye extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new R,e=new vn,n=new Jn,s=new R(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Jt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new La,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(_l,t)}rotateY(t){return this.rotateOnAxis(xl,t)}rotateZ(t){return this.rotateOnAxis(yl,t)}translateOnAxis(t,e){return vl.copy(t).applyQuaternion(this.quaternion),this.position.add(vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_l,t)}translateY(t){return this.translateOnAxis(xl,t)}translateZ(t){return this.translateOnAxis(yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vs.copy(t):Vs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(us,Vs,this.up):Sn.lookAt(Vs,us,this.up),this.quaternion.setFromRotationMatrix(Sn),s&&(Sn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(Sn),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ml),wi.child=t,this.dispatchEvent(wi),wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zd),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ml),wi.child=t,this.dispatchEvent(wi),wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,t,Bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),p=r(t.animations),v=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ye.DEFAULT_UP=new R(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new R,bn=new R,tr=new R,En=new R,Ti=new R,Ai=new R,Sl=new R,er=new R,nr=new R,ir=new R,sr=new ue,or=new ue,rr=new ue;class cn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){an.subVectors(s,e),bn.subVectors(n,e),tr.subVectors(t,e);const r=an.dot(an),a=an.dot(bn),l=an.dot(tr),c=bn.dot(bn),h=bn.dot(tr),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,p=(c*l-a*h)*d,v=(r*h-a*l)*d;return o.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,En.x),l.addScaledVector(r,En.y),l.addScaledVector(a,En.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return sr.setScalar(0),or.setScalar(0),rr.setScalar(0),sr.fromBufferAttribute(t,e),or.fromBufferAttribute(t,n),rr.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(sr,o.x),r.addScaledVector(or,o.y),r.addScaledVector(rr,o.z),r}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),bn.subVectors(t,e),an.cross(bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),an.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return cn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Ti.subVectors(s,n),Ai.subVectors(o,n),er.subVectors(t,n);const l=Ti.dot(er),c=Ai.dot(er);if(l<=0&&c<=0)return e.copy(n);nr.subVectors(t,s);const h=Ti.dot(nr),u=Ai.dot(nr);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Ti,r);ir.subVectors(t,o);const p=Ti.dot(ir),v=Ai.dot(ir);if(v>=0&&p<=v)return e.copy(o);const _=p*c-l*v;if(_<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(Ai,a);const m=h*v-p*u;if(m<=0&&u-h>=0&&p-v>=0)return Sl.subVectors(o,s),a=(u-h)/(u-h+(p-v)),e.copy(s).addScaledVector(Sl,a);const f=1/(m+_+d);return r=_*f,a=d*f,e.copy(n).addScaledVector(Ti,r).addScaledVector(Ai,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function ar(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=bd(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=ar(r,o,t+1/3),this.g=ar(r,o,t),this.b=ar(r,o,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Pe){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const n=qc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ie.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Te(Ne.r*255,0,255))*65536+Math.round(Te(Ne.g*255,0,255))*256+Math.round(Te(Ne.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Ne.copy(this),e);const n=Ne.r,s=Ne.g,o=Ne.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-n)/u+2;break;case o:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Pe){ie.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,n=Ne.g,s=Ne.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(Gs);const n=Wo(Gn.h,Gs.h,e),s=Wo(Gn.s,Gs.s,e),o=Wo(Gn.l,Gs.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new Kt;Kt.NAMES=qc;let Hd=0;class es extends gi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=ts(),this.name="",this.blending=Vi,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cr,this.blendDst=Rr,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cr&&(n.blendSrc=this.blendSrc),this.blendDst!==Rr&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ol&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Qn extends es{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new R,Ws=new et;class gn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rl,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ws.fromBufferAttribute(this,e),Ws.applyMatrix3(t),this.setXY(e,Ws.x,Ws.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=cs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=cs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=cs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=cs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=cs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),o=Ve(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rl&&(t.usage=this.usage),t}}class Zc extends gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Kc extends gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends gn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Vd=0;const Je=new pe,lr=new ye,Ci=new R,qe=new Un,fs=new Un,Re=new R;class Oe extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xc(t)?Kc:Zc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Jt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return lr.lookAt(t),lr.updateMatrix(),this.applyMatrix4(lr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ci).negate(),this.translate(Ci.x,Ci.y,Ci.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new oe(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];qe.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new No);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(qe.min,fs.min),qe.expandByPoint(Re),Re.addVectors(qe.max,fs.max),qe.expandByPoint(Re)):(qe.expandByPoint(fs.min),qe.expandByPoint(fs.max))}qe.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Re.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Re));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Re.fromBufferAttribute(a,c),l&&(Ci.fromBufferAttribute(t,c),Re.add(Ci)),s=Math.max(s,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new R,l[L]=new R;const c=new R,h=new R,u=new R,d=new et,p=new et,v=new et,_=new R,m=new R;function f(L,w,S){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,S),d.fromBufferAttribute(o,L),p.fromBufferAttribute(o,w),v.fromBufferAttribute(o,S),h.sub(c),u.sub(c),p.sub(d),v.sub(d);const P=1/(p.x*v.y-v.x*p.y);isFinite(P)&&(_.copy(h).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(P),a[L].add(_),a[w].add(_),a[S].add(_),l[L].add(m),l[w].add(m),l[S].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,w=E.length;L<w;++L){const S=E[L],P=S.start,k=S.count;for(let F=P,I=P+k;F<I;F+=3)f(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const x=new R,y=new R,N=new R,A=new R;function C(L){N.fromBufferAttribute(s,L),A.copy(N);const w=a[L];x.copy(w),x.sub(N.multiplyScalar(N.dot(w))).normalize(),y.crossVectors(A,w);const P=y.dot(l[L])<0?-1:1;r.setXYZW(L,x.x,x.y,x.z,P)}for(let L=0,w=E.length;L<w;++L){const S=E[L],P=S.start,k=S.count;for(let F=P,I=P+k;F<I;F+=3)C(t.getX(F+0)),C(t.getX(F+1)),C(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new R,o=new R,r=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,p=t.count;d<p;d+=3){const v=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,m),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let p=0,v=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let f=0;f<h;f++)d[v++]=c[p++]}return new gn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Oe,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],u=o[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bl=new pe,ii=new Uo,Xs=new No,El=new R,$s=new R,Ys=new R,qs=new R,cr=new R,Zs=new R,wl=new R,Ks=new R;class wt extends ye{constructor(t=new Oe,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Zs.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],u=o[l];h!==0&&(cr.fromBufferAttribute(u,t),r?Zs.addScaledVector(cr,h):Zs.addScaledVector(cr.sub(e),h))}e.add(Zs)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(o),ii.copy(t.ray).recast(t.near),!(Xs.containsPoint(ii.origin)===!1&&(ii.intersectSphere(Xs,El)===null||ii.origin.distanceToSquared(El)>(t.far-t.near)**2))&&(bl.copy(o).invert(),ii.copy(t.ray).applyMatrix4(bl),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ii)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let v=0,_=d.length;v<_;v++){const m=d[v],f=r[m.materialIndex],E=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=E,N=x;y<N;y+=3){const A=a.getX(y),C=a.getX(y+1),L=a.getX(y+2);s=js(this,f,t,n,c,h,u,A,C,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=v,f=_;m<f;m+=3){const E=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);s=js(this,r,t,n,c,h,u,E,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,_=d.length;v<_;v++){const m=d[v],f=r[m.materialIndex],E=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=E,N=x;y<N;y+=3){const A=y,C=y+1,L=y+2;s=js(this,f,t,n,c,h,u,A,C,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=v,f=_;m<f;m+=3){const E=m,x=m+1,y=m+2;s=js(this,r,t,n,c,h,u,E,x,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Gd(i,t,e,n,s,o,r,a){let l;if(t.side===ke?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===Kn,a),l===null)return null;Ks.copy(a),Ks.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ks);return c<e.near||c>e.far?null:{distance:c,point:Ks.clone(),object:i}}function js(i,t,e,n,s,o,r,a,l,c){i.getVertexPosition(a,$s),i.getVertexPosition(l,Ys),i.getVertexPosition(c,qs);const h=Gd(i,t,e,n,$s,Ys,qs,wl);if(h){const u=new R;cn.getBarycoord(wl,$s,Ys,qs,u),s&&(h.uv=cn.getInterpolatedAttribute(s,a,l,c,u,new et)),o&&(h.uv1=cn.getInterpolatedAttribute(o,a,l,c,u,new et)),r&&(h.normal=cn.getInterpolatedAttribute(r,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new R,materialIndex:0};cn.getNormal($s,Ys,qs,d.normal),h.face=d,h.barycoord=u}return h}class nn extends Oe{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,p=0;v("z","y","x",-1,-1,n,e,t,r,o,0),v("z","y","x",1,-1,n,e,-t,r,o,1),v("x","z","y",1,1,t,n,e,s,r,2),v("x","z","y",1,-1,t,n,-e,s,r,3),v("x","y","z",1,-1,t,e,n,s,o,4),v("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function v(_,m,f,E,x,y,N,A,C,L,w){const S=y/C,P=N/L,k=y/2,F=N/2,I=A/2,V=C+1,G=L+1;let J=0,$=0;const rt=new R;for(let ht=0;ht<G;ht++){const _t=ht*P-F;for(let Bt=0;Bt<V;Bt++){const Xt=Bt*S-k;rt[_]=Xt*E,rt[m]=_t*x,rt[f]=I,c.push(rt.x,rt.y,rt.z),rt[_]=0,rt[m]=0,rt[f]=A>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Bt/C),u.push(1-ht/L),J+=1}}for(let ht=0;ht<L;ht++)for(let _t=0;_t<C;_t++){const Bt=d+_t+V*ht,Xt=d+_t+V*(ht+1),W=d+(_t+1)+V*(ht+1),ot=d+(_t+1)+V*ht;l.push(Bt,Xt,ot),l.push(Xt,W,ot),$+=6}a.addGroup(p,$,w),p+=$,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ji(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Fe(i){const t={};for(let e=0;e<i.length;e++){const n=ji(i[e]);for(const s in n)t[s]=n[s]}return t}function Wd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const Xd={clone:ji,merge:Fe};var $d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ti extends es{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$d,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=Wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Jc extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wn=new R,Tl=new et,Al=new et;class Be extends Jc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,Tl,Al),e.subVectors(Al,Tl)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(go*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ri=-90,Pi=1;class qd extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Be(Ri,Pi,t,e);s.layers=this.layers,this.add(s);const o=new Be(Ri,Pi,t,e);o.layers=this.layers,this.add(o);const r=new Be(Ri,Pi,t,e);r.layers=this.layers,this.add(r);const a=new Be(Ri,Pi,t,e);a.layers=this.layers,this.add(a);const l=new Be(Ri,Pi,t,e);l.layers=this.layers,this.add(l);const c=new Be(Ri,Pi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Qc extends ze{constructor(t,e,n,s,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Yi,super(t,e,n,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zd extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),o=new ti({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:Zn});o.uniforms.tEquirect.value=e;const r=new wt(s,o),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=mn),new qd(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const hr=new R,Kd=new R,jd=new Jt;class Yn{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=hr.subVectors(n,e).cross(Kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(hr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||jd.getNormalMatrix(t),s=this.coplanarPoint(hr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const si=new No,Js=new R;class Da{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,o=new Yn,r=new Yn){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],v=s[9],_=s[10],m=s[11],f=s[12],E=s[13],x=s[14],y=s[15];if(n[0].setComponents(l-o,d-c,m-p,y-f).normalize(),n[1].setComponents(l+o,d+c,m+p,y+f).normalize(),n[2].setComponents(l+r,d+h,m+v,y+E).normalize(),n[3].setComponents(l-r,d-h,m-v,y-E).normalize(),n[4].setComponents(l-a,d-u,m-_,y-x).normalize(),e===Pn)n[5].setComponents(l+a,d+u,m+_,y+x).normalize();else if(e===So)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(t){return si.center.set(0,0,0),si.radius=.7071067811865476,si.applyMatrix4(t.matrixWorld),this.intersectsSphere(si)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Js.x=s.normal.x>0?t.max.x:t.min.x,Js.y=s.normal.y>0?t.max.y:t.min.y,Js.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Js)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function th(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Jd(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,v)=>p.start-v.start);let d=0;for(let p=1;p<u.length;p++){const v=u[d],_=u[p];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){const _=u[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class ns extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,p=[],v=[],_=[],m=[];for(let f=0;f<h;f++){const E=f*d-r;for(let x=0;x<c;x++){const y=x*u-o;v.push(y,-E,0),_.push(0,0,1),m.push(x/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<a;E++){const x=E+c*f,y=E+c*(f+1),N=E+1+c*(f+1),A=E+1+c*f;p.push(x,y,A),p.push(y,N,A)}this.setIndex(p),this.setAttribute("position",new oe(v,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ns(t.width,t.height,t.widthSegments,t.heightSegments)}}var Qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tu=`#ifdef USE_ALPHAHASH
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
#endif`,eu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,su=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ou=`#ifdef USE_AOMAP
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
#endif`,ru=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,au=`#ifdef USE_BATCHING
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
#endif`,lu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,du=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uu=`#ifdef USE_IRIDESCENCE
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
#endif`,fu=`#ifdef USE_BUMPMAP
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
#endif`,pu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_u=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Su=`#define PI 3.141592653589793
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
} // validated`,bu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Eu=`vec3 transformedNormal = objectNormal;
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
#endif`,wu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Au=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ru="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lu=`#ifdef USE_ENVMAP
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
#endif`,Du=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Iu=`#ifdef USE_ENVMAP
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
#endif`,Nu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uu=`#ifdef USE_ENVMAP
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
#endif`,Ou=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ku=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zu=`#ifdef USE_GRADIENTMAP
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
}`,Hu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wu=`uniform bool receiveShadow;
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
#endif`,Xu=`#ifdef USE_ENVMAP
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
#endif`,$u=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ku=`PhysicalMaterial material;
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
#endif`,ju=`struct PhysicalMaterial {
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
}`,Ju=`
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
#endif`,Qu=`#if defined( RE_IndirectDiffuse )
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
#endif`,tf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ef=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,of=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,af=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cf=`#if defined( USE_POINTS_UV )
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
#endif`,hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,df=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ff=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mf=`#ifdef USE_MORPHTARGETS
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
#endif`,gf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_f=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sf=`#ifdef USE_NORMALMAP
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
#endif`,bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ef=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Af=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Df=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,If=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Of=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ff=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bf=`float getShadowMask() {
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
}`,kf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zf=`#ifdef USE_SKINNING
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
#endif`,Hf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vf=`#ifdef USE_SKINNING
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
#endif`,Gf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$f=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yf=`#ifdef USE_TRANSMISSION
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
#endif`,qf=`#ifdef USE_TRANSMISSION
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
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tp=`uniform sampler2D t2D;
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,op=`#include <common>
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
}`,rp=`#if DEPTH_PACKING == 3200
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
}`,ap=`#define DISTANCE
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
}`,lp=`#define DISTANCE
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dp=`uniform float scale;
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
}`,up=`uniform vec3 diffuse;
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
}`,fp=`#include <common>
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
}`,pp=`uniform vec3 diffuse;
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
}`,mp=`#define LAMBERT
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
}`,gp=`#define LAMBERT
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
}`,vp=`#define MATCAP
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
}`,_p=`#define MATCAP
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
}`,xp=`#define NORMAL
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
}`,yp=`#define NORMAL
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
}`,Mp=`#define PHONG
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
}`,Sp=`#define PHONG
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
}`,bp=`#define STANDARD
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
}`,Ep=`#define STANDARD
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
}`,wp=`#define TOON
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
}`,Tp=`#define TOON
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
}`,Ap=`uniform float size;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Rp=`#include <common>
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
}`,Pp=`uniform vec3 color;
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
}`,Lp=`uniform float rotation;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Qd,alphahash_pars_fragment:tu,alphamap_fragment:eu,alphamap_pars_fragment:nu,alphatest_fragment:iu,alphatest_pars_fragment:su,aomap_fragment:ou,aomap_pars_fragment:ru,batching_pars_vertex:au,batching_vertex:lu,begin_vertex:cu,beginnormal_vertex:hu,bsdfs:du,iridescence_fragment:uu,bumpmap_pars_fragment:fu,clipping_planes_fragment:pu,clipping_planes_pars_fragment:mu,clipping_planes_pars_vertex:gu,clipping_planes_vertex:vu,color_fragment:_u,color_pars_fragment:xu,color_pars_vertex:yu,color_vertex:Mu,common:Su,cube_uv_reflection_fragment:bu,defaultnormal_vertex:Eu,displacementmap_pars_vertex:wu,displacementmap_vertex:Tu,emissivemap_fragment:Au,emissivemap_pars_fragment:Cu,colorspace_fragment:Ru,colorspace_pars_fragment:Pu,envmap_fragment:Lu,envmap_common_pars_fragment:Du,envmap_pars_fragment:Iu,envmap_pars_vertex:Nu,envmap_physical_pars_fragment:Xu,envmap_vertex:Uu,fog_vertex:Ou,fog_pars_vertex:Fu,fog_fragment:Bu,fog_pars_fragment:ku,gradientmap_pars_fragment:zu,lightmap_pars_fragment:Hu,lights_lambert_fragment:Vu,lights_lambert_pars_fragment:Gu,lights_pars_begin:Wu,lights_toon_fragment:$u,lights_toon_pars_fragment:Yu,lights_phong_fragment:qu,lights_phong_pars_fragment:Zu,lights_physical_fragment:Ku,lights_physical_pars_fragment:ju,lights_fragment_begin:Ju,lights_fragment_maps:Qu,lights_fragment_end:tf,logdepthbuf_fragment:ef,logdepthbuf_pars_fragment:nf,logdepthbuf_pars_vertex:sf,logdepthbuf_vertex:of,map_fragment:rf,map_pars_fragment:af,map_particle_fragment:lf,map_particle_pars_fragment:cf,metalnessmap_fragment:hf,metalnessmap_pars_fragment:df,morphinstance_vertex:uf,morphcolor_vertex:ff,morphnormal_vertex:pf,morphtarget_pars_vertex:mf,morphtarget_vertex:gf,normal_fragment_begin:vf,normal_fragment_maps:_f,normal_pars_fragment:xf,normal_pars_vertex:yf,normal_vertex:Mf,normalmap_pars_fragment:Sf,clearcoat_normal_fragment_begin:bf,clearcoat_normal_fragment_maps:Ef,clearcoat_pars_fragment:wf,iridescence_pars_fragment:Tf,opaque_fragment:Af,packing:Cf,premultiplied_alpha_fragment:Rf,project_vertex:Pf,dithering_fragment:Lf,dithering_pars_fragment:Df,roughnessmap_fragment:If,roughnessmap_pars_fragment:Nf,shadowmap_pars_fragment:Uf,shadowmap_pars_vertex:Of,shadowmap_vertex:Ff,shadowmask_pars_fragment:Bf,skinbase_vertex:kf,skinning_pars_vertex:zf,skinning_vertex:Hf,skinnormal_vertex:Vf,specularmap_fragment:Gf,specularmap_pars_fragment:Wf,tonemapping_fragment:Xf,tonemapping_pars_fragment:$f,transmission_fragment:Yf,transmission_pars_fragment:qf,uv_pars_fragment:Zf,uv_pars_vertex:Kf,uv_vertex:jf,worldpos_vertex:Jf,background_vert:Qf,background_frag:tp,backgroundCube_vert:ep,backgroundCube_frag:np,cube_vert:ip,cube_frag:sp,depth_vert:op,depth_frag:rp,distanceRGBA_vert:ap,distanceRGBA_frag:lp,equirect_vert:cp,equirect_frag:hp,linedashed_vert:dp,linedashed_frag:up,meshbasic_vert:fp,meshbasic_frag:pp,meshlambert_vert:mp,meshlambert_frag:gp,meshmatcap_vert:vp,meshmatcap_frag:_p,meshnormal_vert:xp,meshnormal_frag:yp,meshphong_vert:Mp,meshphong_frag:Sp,meshphysical_vert:bp,meshphysical_frag:Ep,meshtoon_vert:wp,meshtoon_frag:Tp,points_vert:Ap,points_frag:Cp,shadow_vert:Rp,shadow_frag:Pp,sprite_vert:Lp,sprite_frag:Dp},St={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},pn={basic:{uniforms:Fe([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Fe([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Kt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Fe([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Fe([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Fe([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Kt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Fe([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Fe([St.points,St.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Fe([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Fe([St.common,St.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Fe([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Fe([St.sprite,St.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Fe([St.common,St.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Fe([St.lights,St.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};pn.physical={uniforms:Fe([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Qs={r:0,b:0,g:0},oi=new vn,Ip=new pe;function Np(i,t,e,n,s,o,r){const a=new Kt(0);let l=o===!0?0:1,c,h,u=null,d=0,p=null;function v(E){let x=E.isScene===!0?E.background:null;return x&&x.isTexture&&(x=(E.backgroundBlurriness>0?e:t).get(x)),x}function _(E){let x=!1;const y=v(E);y===null?f(a,l):y&&y.isColor&&(f(y,1),x=!0);const N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,r):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,x){const y=v(x);y&&(y.isCubeTexture||y.mapping===Do)?(h===void 0&&(h=new wt(new nn(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:ji(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),oi.copy(x.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ip.makeRotationFromEuler(oi)),h.material.toneMapped=ie.getTransfer(y.colorSpace)!==he,(u!==y||d!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new wt(new ns(2,2),new ti({name:"BackgroundMaterial",uniforms:ji(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ie.getTransfer(y.colorSpace)!==he,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function f(E,x){E.getRGB(Qs,jc(i)),n.buffers.color.setClear(Qs.r,Qs.g,Qs.b,x,r)}return{getClearColor:function(){return a},setClearColor:function(E,x=1){a.set(E),l=x,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,f(a,l)},render:_,addToRenderList:m}}function Up(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,r=!1;function a(S,P,k,F,I){let V=!1;const G=u(F,k,P);o!==G&&(o=G,c(o.object)),V=p(S,F,k,I),V&&v(S,F,k,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,y(S,P,k,F),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,P,k){const F=k.wireframe===!0;let I=n[S.id];I===void 0&&(I={},n[S.id]=I);let V=I[P.id];V===void 0&&(V={},I[P.id]=V);let G=V[F];return G===void 0&&(G=d(l()),V[F]=G),G}function d(S){const P=[],k=[],F=[];for(let I=0;I<e;I++)P[I]=0,k[I]=0,F[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:F,object:S,attributes:{},index:null}}function p(S,P,k,F){const I=o.attributes,V=P.attributes;let G=0;const J=k.getAttributes();for(const $ in J)if(J[$].location>=0){const ht=I[$];let _t=V[$];if(_t===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor)),ht===void 0||ht.attribute!==_t||_t&&ht.data!==_t.data)return!0;G++}return o.attributesNum!==G||o.index!==F}function v(S,P,k,F){const I={},V=P.attributes;let G=0;const J=k.getAttributes();for(const $ in J)if(J[$].location>=0){let ht=V[$];ht===void 0&&($==="instanceMatrix"&&S.instanceMatrix&&(ht=S.instanceMatrix),$==="instanceColor"&&S.instanceColor&&(ht=S.instanceColor));const _t={};_t.attribute=ht,ht&&ht.data&&(_t.data=ht.data),I[$]=_t,G++}o.attributes=I,o.attributesNum=G,o.index=F}function _(){const S=o.newAttributes;for(let P=0,k=S.length;P<k;P++)S[P]=0}function m(S){f(S,0)}function f(S,P){const k=o.newAttributes,F=o.enabledAttributes,I=o.attributeDivisors;k[S]=1,F[S]===0&&(i.enableVertexAttribArray(S),F[S]=1),I[S]!==P&&(i.vertexAttribDivisor(S,P),I[S]=P)}function E(){const S=o.newAttributes,P=o.enabledAttributes;for(let k=0,F=P.length;k<F;k++)P[k]!==S[k]&&(i.disableVertexAttribArray(k),P[k]=0)}function x(S,P,k,F,I,V,G){G===!0?i.vertexAttribIPointer(S,P,k,I,V):i.vertexAttribPointer(S,P,k,F,I,V)}function y(S,P,k,F){_();const I=F.attributes,V=k.getAttributes(),G=P.defaultAttributeValues;for(const J in V){const $=V[J];if($.location>=0){let rt=I[J];if(rt===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor)),rt!==void 0){const ht=rt.normalized,_t=rt.itemSize,Bt=t.get(rt);if(Bt===void 0)continue;const Xt=Bt.buffer,W=Bt.type,ot=Bt.bytesPerElement,yt=W===i.INT||W===i.UNSIGNED_INT||rt.gpuType===wa;if(rt.isInterleavedBufferAttribute){const at=rt.data,Dt=at.stride,It=rt.offset;if(at.isInstancedInterleavedBuffer){for(let Nt=0;Nt<$.locationSize;Nt++)f($.location+Nt,at.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Nt=0;Nt<$.locationSize;Nt++)m($.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let Nt=0;Nt<$.locationSize;Nt++)x($.location+Nt,_t/$.locationSize,W,ht,Dt*ot,(It+_t/$.locationSize*Nt)*ot,yt)}else{if(rt.isInstancedBufferAttribute){for(let at=0;at<$.locationSize;at++)f($.location+at,rt.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let at=0;at<$.locationSize;at++)m($.location+at);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let at=0;at<$.locationSize;at++)x($.location+at,_t/$.locationSize,W,ht,_t*ot,_t/$.locationSize*at*ot,yt)}}else if(G!==void 0){const ht=G[J];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv($.location,ht);break;case 3:i.vertexAttrib3fv($.location,ht);break;case 4:i.vertexAttrib4fv($.location,ht);break;default:i.vertexAttrib1fv($.location,ht)}}}}E()}function N(){L();for(const S in n){const P=n[S];for(const k in P){const F=P[k];for(const I in F)h(F[I].object),delete F[I];delete P[k]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const k in P){const F=P[k];for(const I in F)h(F[I].object),delete F[I];delete P[k]}delete n[S.id]}function C(S){for(const P in n){const k=n[P];if(k[S.id]===void 0)continue;const F=k[S.id];for(const I in F)h(F[I].object),delete F[I];delete k[S.id]}}function L(){w(),r=!0,o!==s&&(o=s,c(o.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:N,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function Op(i,t,e){let n;function s(c){n=c}function o(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)r(c[v],h[v],d[v]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let v=0;for(let _=0;_<u;_++)v+=h[_]*d[_];e.update(v,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Fp(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==hn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const L=C===Cs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Nn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Rn&&!L)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=v>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:N,maxSamples:A}}function Bp(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Yn,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const v=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||v===null||v.length===0||o&&!m)o?h(null):c();else{const E=o?0:n,x=E*4;let y=f.clippingState||null;l.value=y,y=h(v,d,x,p);for(let N=0;N!==x;++N)y[N]=e[N];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,v){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,v!==!0||m===null){const f=p+_*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,y=p;x!==_;++x,y+=4)r.copy(u[x]).applyMatrix4(E,a),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function kp(i){let t=new WeakMap;function e(r,a){return a===Fr?r.mapping=Yi:a===Br&&(r.mapping=qi),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Fr||a===Br)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Zd(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class eh extends Jc{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Bi=4,Cl=[.125,.215,.35,.446,.526,.582],hi=20,dr=new eh,Rl=new Kt;let ur=null,fr=0,pr=0,mr=!1;const ai=(1+Math.sqrt(5))/2,Li=1/ai,Pl=[new R(-ai,Li,0),new R(ai,Li,0),new R(-Li,0,ai),new R(Li,0,ai),new R(0,ai,-Li),new R(0,ai,Li),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class fa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ur=this._renderer.getRenderTarget(),fr=this._renderer.getActiveCubeFace(),pr=this._renderer.getActiveMipmapLevel(),mr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Il(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ur,fr,pr),this._renderer.xr.enabled=mr,t.scissorTest=!1,to(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yi||t.mapping===qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ur=this._renderer.getRenderTarget(),fr=this._renderer.getActiveCubeFace(),pr=this._renderer.getActiveMipmapLevel(),mr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Cs,format:hn,colorSpace:Qi,depthBuffer:!1},s=Ll(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ll(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zp(o)),this._blurMaterial=Hp(o,t,e)}return s}_compileMaterial(t){const e=new wt(this._lodPlanes[0],t);this._renderer.compile(e,dr)}_sceneToCubeUV(t,e,n,s){const a=new Be(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Rl),h.toneMapping=Dn,h.autoClear=!1;const p=new Qn({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),v=new wt(new nn,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Rl),_=!0);for(let f=0;f<6;f++){const E=f%3;E===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):E===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));const x=this._cubeSize;to(s,E*x,f>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(v,a),h.render(t,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Yi||t.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Il()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dl());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new wt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;to(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,dr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Pl[(s-o-1)%Pl.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new wt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,v=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*hi-1),_=o/v,m=isFinite(o)?1+Math.floor(h*_):hi;m>hi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hi}`);const f=[];let E=0;for(let C=0;C<hi;++C){const L=C/_,w=Math.exp(-L*L/2);f.push(w),C===0?E+=w:C<m&&(E+=2*w)}for(let C=0;C<f.length;C++)f[C]=f[C]/E;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=v,d.mipInt.value=x-n;const y=this._sizeLods[s],N=3*y*(s>x-Bi?s-x+Bi:0),A=4*(this._cubeSize-y);to(e,N,A,3*y,2*y),l.setRenderTarget(e),l.render(u,dr)}}function zp(i){const t=[],e=[],n=[];let s=i;const o=i-Bi+1+Cl.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>i-Bi?l=Cl[r-i+Bi-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,v=6,_=3,m=2,f=1,E=new Float32Array(_*v*p),x=new Float32Array(m*v*p),y=new Float32Array(f*v*p);for(let A=0;A<p;A++){const C=A%3*2/3-1,L=A>2?0:-1,w=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];E.set(w,_*v*A),x.set(d,m*v*A);const S=[A,A,A,A,A,A];y.set(S,f*v*A)}const N=new Oe;N.setAttribute("position",new gn(E,_)),N.setAttribute("uv",new gn(x,m)),N.setAttribute("faceIndex",new gn(y,f)),t.push(N),s>Bi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ll(i,t,e){const n=new jn(i,t,e);return n.texture.mapping=Do,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function to(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Hp(i,t,e){const n=new Float32Array(hi),s=new R(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ia(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Dl(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ia(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Il(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ia(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Ia(){return`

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
	`}function Vp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Fr||l===Br,h=l===Yi||l===qi;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new fa(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new fa(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Gp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&_s("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wp(i,t,e,n){const s={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);for(const v in d.morphAttributes){const _=d.morphAttributes[v];for(let m=0,f=_.length;m<f;m++)t.remove(_[m])}d.removeEventListener("dispose",r),delete s[d.id];const p=o.get(d);p&&(t.remove(p),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const v in d)t.update(d[v],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const v in p){const _=p[v];for(let m=0,f=_.length;m<f;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(u){const d=[],p=u.index,v=u.attributes.position;let _=0;if(p!==null){const E=p.array;_=p.version;for(let x=0,y=E.length;x<y;x+=3){const N=E[x+0],A=E[x+1],C=E[x+2];d.push(N,A,A,C,C,N)}}else if(v!==void 0){const E=v.array;_=v.version;for(let x=0,y=E.length/3-1;x<y;x+=3){const N=x+0,A=x+1,C=x+2;d.push(N,A,A,C,C,N)}}else return;const m=new(Xc(d)?Kc:Zc)(d,1);m.version=_;const f=o.get(u);f&&t.remove(f),o.set(u,m)}function h(u){const d=o.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Xp(i,t,e){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,p){i.drawElements(n,p,o,d*r),e.update(p,n,1)}function c(d,p,v){v!==0&&(i.drawElementsInstanced(n,p,o,d*r,v),e.update(p,n,v))}function h(d,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,o,d,0,v);let m=0;for(let f=0;f<v;f++)m+=p[f];e.update(m,n,1)}function u(d,p,v,_){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/r,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,o,d,0,_,0,v);let f=0;for(let E=0;E<v;E++)f+=p[E]*_[E];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $p(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yp(i,t,e){const n=new WeakMap,s=new ue;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let x=0;p===!0&&(x=1),v===!0&&(x=2),_===!0&&(x=3);let y=a.attributes.position.count*x,N=1;y>t.maxTextureSize&&(N=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const A=new Float32Array(y*N*4*u),C=new Yc(A,y,N,u);C.type=Rn,C.needsUpdate=!0;const L=x*4;for(let S=0;S<u;S++){const P=m[S],k=f[S],F=E[S],I=y*N*4*S;for(let V=0;V<P.count;V++){const G=V*L;p===!0&&(s.fromBufferAttribute(P,V),A[I+G+0]=s.x,A[I+G+1]=s.y,A[I+G+2]=s.z,A[I+G+3]=0),v===!0&&(s.fromBufferAttribute(k,V),A[I+G+4]=s.x,A[I+G+5]=s.y,A[I+G+6]=s.z,A[I+G+7]=0),_===!0&&(s.fromBufferAttribute(F,V),A[I+G+8]=s.x,A[I+G+9]=s.y,A[I+G+10]=s.z,A[I+G+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new et(y,N)},n.set(a,d),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function qp(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}class nh extends ze{constructor(t,e,n,s,o,r,a,l,c,h=Gi){if(h!==Gi&&h!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gi&&(n=fi),n===void 0&&h===Ki&&(n=Zi),super(null,s,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:dn,this.minFilter=l!==void 0?l:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const ih=new ze,Nl=new nh(1,1),sh=new Yc,oh=new Id,rh=new Qc,Ul=[],Ol=[],Fl=new Float32Array(16),Bl=new Float32Array(9),kl=new Float32Array(4);function is(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Ul[s];if(o===void 0&&(o=new Float32Array(s),Ul[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oo(i,t){let e=Ol[t];e===void 0&&(e=new Int32Array(t),Ol[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Zp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Kp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function Jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function Qp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;kl.set(n),i.uniformMatrix2fv(this.addr,!1,kl),Ce(e,n)}}function tm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;Bl.set(n),i.uniformMatrix3fv(this.addr,!1,Bl),Ce(e,n)}}function em(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,n))return;Fl.set(n),i.uniformMatrix4fv(this.addr,!1,Fl),Ce(e,n)}}function nm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function rm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function hm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Nl.compareFunction=Wc,o=Nl):o=ih,e.setTexture2D(t||o,s)}function dm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||oh,s)}function um(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||rh,s)}function fm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sh,s)}function pm(i){switch(i){case 5126:return Zp;case 35664:return Kp;case 35665:return jp;case 35666:return Jp;case 35674:return Qp;case 35675:return tm;case 35676:return em;case 5124:case 35670:return nm;case 35667:case 35671:return im;case 35668:case 35672:return sm;case 35669:case 35673:return om;case 5125:return rm;case 36294:return am;case 36295:return lm;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return um;case 36289:case 36303:case 36311:case 36292:return fm}}function mm(i,t){i.uniform1fv(this.addr,t)}function gm(i,t){const e=is(t,this.size,2);i.uniform2fv(this.addr,e)}function vm(i,t){const e=is(t,this.size,3);i.uniform3fv(this.addr,e)}function _m(i,t){const e=is(t,this.size,4);i.uniform4fv(this.addr,e)}function xm(i,t){const e=is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ym(i,t){const e=is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Mm(i,t){const e=is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sm(i,t){i.uniform1iv(this.addr,t)}function bm(i,t){i.uniform2iv(this.addr,t)}function Em(i,t){i.uniform3iv(this.addr,t)}function wm(i,t){i.uniform4iv(this.addr,t)}function Tm(i,t){i.uniform1uiv(this.addr,t)}function Am(i,t){i.uniform2uiv(this.addr,t)}function Cm(i,t){i.uniform3uiv(this.addr,t)}function Rm(i,t){i.uniform4uiv(this.addr,t)}function Pm(i,t,e){const n=this.cache,s=t.length,o=Oo(e,s);Ae(n,o)||(i.uniform1iv(this.addr,o),Ce(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||ih,o[r])}function Lm(i,t,e){const n=this.cache,s=t.length,o=Oo(e,s);Ae(n,o)||(i.uniform1iv(this.addr,o),Ce(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||oh,o[r])}function Dm(i,t,e){const n=this.cache,s=t.length,o=Oo(e,s);Ae(n,o)||(i.uniform1iv(this.addr,o),Ce(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||rh,o[r])}function Im(i,t,e){const n=this.cache,s=t.length,o=Oo(e,s);Ae(n,o)||(i.uniform1iv(this.addr,o),Ce(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||sh,o[r])}function Nm(i){switch(i){case 5126:return mm;case 35664:return gm;case 35665:return vm;case 35666:return _m;case 35674:return xm;case 35675:return ym;case 35676:return Mm;case 5124:case 35670:return Sm;case 35667:case 35671:return bm;case 35668:case 35672:return Em;case 35669:case 35673:return wm;case 5125:return Tm;case 36294:return Am;case 36295:return Cm;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Im}}class Um{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pm(e.type)}}class Om{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nm(e.type)}}class Fm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const gr=/(\w+)(\])?(\[|\.)?/g;function zl(i,t){i.seq.push(t),i.map[t.id]=t}function Bm(i,t,e){const n=i.name,s=n.length;for(gr.lastIndex=0;;){const o=gr.exec(n),r=gr.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){zl(e,c===void 0?new Um(a,i,t):new Om(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Fm(a),zl(e,u)),e=u}}}class vo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Bm(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Hl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const km=37297;let zm=0;function Hm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Vl=new Jt;function Vm(i){ie._getMatrix(Vl,ie.workingColorSpace,i);const t=`mat3( ${Vl.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Io:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Hm(i.getShaderSource(t),r)}else return s}function Gm(i,t){const e=Vm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wm(i,t){let e;switch(t){case rd:e="Linear";break;case ad:e="Reinhard";break;case ld:e="Cineon";break;case Lc:e="ACESFilmic";break;case hd:e="AgX";break;case dd:e="Neutral";break;case cd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const eo=new R;function Xm(){ie.getLuminanceCoefficients(eo);const i=eo.x.toFixed(4),t=eo.y.toFixed(4),e=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $m(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function Ym(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function xs(i){return i!==""}function Wl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function pa(i){return i.replace(Zm,jm)}const Km=new Map;function jm(i,t){let e=te[t];if(e===void 0){const n=Km.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pa(e)}const Jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $l(i){return i.replace(Jm,Qm)}function Qm(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Yl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function t0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Tn&&(t="SHADOWMAP_TYPE_VSM"),t}function e0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yi:case qi:t="ENVMAP_TYPE_CUBE";break;case Do:t="ENVMAP_TYPE_CUBE_UV";break}return t}function n0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qi:t="ENVMAP_MODE_REFRACTION";break}return t}function i0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pc:t="ENVMAP_BLENDING_MULTIPLY";break;case sd:t="ENVMAP_BLENDING_MIX";break;case od:t="ENVMAP_BLENDING_ADD";break}return t}function s0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function o0(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=t0(e),c=e0(e),h=n0(e),u=i0(e),d=s0(e),p=$m(e),v=Ym(o),_=s.createProgram();let m,f,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(xs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(xs).join(`
`),f.length>0&&(f+=`
`)):(m=[Yl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),f=[Yl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?te.tonemapping_pars_fragment:"",e.toneMapping!==Dn?Wm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Gm("linearToOutputTexel",e.outputColorSpace),Xm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xs).join(`
`)),r=pa(r),r=Wl(r,e),r=Xl(r,e),a=pa(a),a=Wl(a,e),a=Xl(a,e),r=$l(r),a=$l(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===al?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const x=E+m+r,y=E+f+a,N=Hl(s,s.VERTEX_SHADER,x),A=Hl(s,s.FRAGMENT_SHADER,y);s.attachShader(_,N),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(P){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(_).trim(),F=s.getShaderInfoLog(N).trim(),I=s.getShaderInfoLog(A).trim();let V=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,N,A);else{const J=Gl(s,N,"vertex"),$=Gl(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+J+`
`+$)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||I==="")&&(G=!1);G&&(P.diagnostics={runnable:V,programLog:k,vertexShader:{log:F,prefix:m},fragmentShader:{log:I,prefix:f}})}s.deleteShader(N),s.deleteShader(A),L=new vo(s,_),w=qm(s,_)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,km)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=N,this.fragmentShader=A,this}let r0=0;class a0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new l0(t),e.set(t,n)),n}}class l0{constructor(t){this.id=r0++,this.code=t,this.usedTimes=0}}function c0(i,t,e,n,s,o,r){const a=new La,l=new a0,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,S,P,k,F){const I=k.fog,V=F.geometry,G=w.isMeshStandardMaterial?k.environment:null,J=(w.isMeshStandardMaterial?e:t).get(w.envMap||G),$=J&&J.mapping===Do?J.image.height:null,rt=v[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const ht=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,_t=ht!==void 0?ht.length:0;let Bt=0;V.morphAttributes.position!==void 0&&(Bt=1),V.morphAttributes.normal!==void 0&&(Bt=2),V.morphAttributes.color!==void 0&&(Bt=3);let Xt,W,ot,yt;if(rt){const ee=pn[rt];Xt=ee.vertexShader,W=ee.fragmentShader}else Xt=w.vertexShader,W=w.fragmentShader,l.update(w),ot=l.getVertexShaderID(w),yt=l.getFragmentShaderID(w);const at=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),It=F.isInstancedMesh===!0,Nt=F.isBatchedMesh===!0,Ct=!!w.map,it=!!w.matcap,ut=!!J,D=!!w.aoMap,Rt=!!w.lightMap,ct=!!w.bumpMap,At=!!w.normalMap,tt=!!w.displacementMap,gt=!!w.emissiveMap,B=!!w.metalnessMap,b=!!w.roughnessMap,M=w.anisotropy>0,O=w.clearcoat>0,Y=w.dispersion>0,j=w.iridescence>0,q=w.sheen>0,Mt=w.transmission>0,ft=M&&!!w.anisotropyMap,vt=O&&!!w.clearcoatMap,Yt=O&&!!w.clearcoatNormalMap,dt=O&&!!w.clearcoatRoughnessMap,Pt=j&&!!w.iridescenceMap,Gt=j&&!!w.iridescenceThicknessMap,Wt=q&&!!w.sheenColorMap,Lt=q&&!!w.sheenRoughnessMap,Qt=!!w.specularMap,qt=!!w.specularColorMap,Et=!!w.specularIntensityMap,U=Mt&&!!w.transmissionMap,lt=Mt&&!!w.thicknessMap,X=!!w.gradientMap,Q=!!w.alphaMap,nt=w.alphaTest>0,pt=!!w.alphaHash,bt=!!w.extensions;let Zt=Dn;w.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Zt=i.toneMapping);const re={shaderID:rt,shaderType:w.type,shaderName:w.name,vertexShader:Xt,fragmentShader:W,defines:w.defines,customVertexShaderID:ot,customFragmentShaderID:yt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Nt,batchingColor:Nt&&F._colorsTexture!==null,instancing:It,instancingColor:It&&F.instanceColor!==null,instancingMorph:It&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Qi,alphaToCoverage:!!w.alphaToCoverage,map:Ct,matcap:it,envMap:ut,envMapMode:ut&&J.mapping,envMapCubeUVHeight:$,aoMap:D,lightMap:Rt,bumpMap:ct,normalMap:At,displacementMap:d&&tt,emissiveMap:gt,normalMapObjectSpace:At&&w.normalMapType===md,normalMapTangentSpace:At&&w.normalMapType===Gc,metalnessMap:B,roughnessMap:b,anisotropy:M,anisotropyMap:ft,clearcoat:O,clearcoatMap:vt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:dt,dispersion:Y,iridescence:j,iridescenceMap:Pt,iridescenceThicknessMap:Gt,sheen:q,sheenColorMap:Wt,sheenRoughnessMap:Lt,specularMap:Qt,specularColorMap:qt,specularIntensityMap:Et,transmission:Mt,transmissionMap:U,thicknessMap:lt,gradientMap:X,opaque:w.transparent===!1&&w.blending===Vi&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:nt,alphaHash:pt,combine:w.combine,mapUv:Ct&&_(w.map.channel),aoMapUv:D&&_(w.aoMap.channel),lightMapUv:Rt&&_(w.lightMap.channel),bumpMapUv:ct&&_(w.bumpMap.channel),normalMapUv:At&&_(w.normalMap.channel),displacementMapUv:tt&&_(w.displacementMap.channel),emissiveMapUv:gt&&_(w.emissiveMap.channel),metalnessMapUv:B&&_(w.metalnessMap.channel),roughnessMapUv:b&&_(w.roughnessMap.channel),anisotropyMapUv:ft&&_(w.anisotropyMap.channel),clearcoatMapUv:vt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&_(w.sheenRoughnessMap.channel),specularMapUv:Qt&&_(w.specularMap.channel),specularColorMapUv:qt&&_(w.specularColorMap.channel),specularIntensityMapUv:Et&&_(w.specularIntensityMap.channel),transmissionMapUv:U&&_(w.transmissionMap.channel),thicknessMapUv:lt&&_(w.thicknessMap.channel),alphaMapUv:Q&&_(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(At||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(Ct||Q),fog:!!I,useFog:w.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Dt,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Bt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Ct&&w.map.isVideoTexture===!0&&ie.getTransfer(w.map.colorSpace)===he,decodeVideoTextureEmissive:gt&&w.emissiveMap.isVideoTexture===!0&&ie.getTransfer(w.emissiveMap.colorSpace)===he,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ln,flipSided:w.side===ke,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:bt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&w.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function f(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)S.push(P),S.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(E(S,w),x(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function E(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function x(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){const S=v[w.type];let P;if(S){const k=pn[S];P=Xd.clone(k.uniforms)}else P=w.uniforms;return P}function N(w,S){let P;for(let k=0,F=h.length;k<F;k++){const I=h[k];if(I.cacheKey===S){P=I,++P.usedTimes;break}}return P===void 0&&(P=new o0(i,S,w,o),h.push(P)),P}function A(w){if(--w.usedTimes===0){const S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:N,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:L}}function h0(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function d0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ql(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zl(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,d,p,v,_,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:v,renderOrder:u.renderOrder,z:_,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=v,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function a(u,d,p,v,_,m){const f=r(u,d,p,v,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,v,_,m){const f=r(u,d,p,v,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||d0),n.length>1&&n.sort(d||ql),s.length>1&&s.sort(d||ql)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function u0(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Zl,i.set(n,[r])):s>=o.length?(r=new Zl,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function f0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Kt};break;case"SpotLight":e={position:new R,direction:new R,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function p0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let m0=0;function g0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function v0(i){const t=new f0,e=p0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const s=new R,o=new pe,r=new pe;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,v=0,_=0,m=0,f=0,E=0,x=0,y=0,N=0,A=0,C=0;c.sort(g0);for(let w=0,S=c.length;w<S;w++){const P=c[w],k=P.color,F=P.intensity,I=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=k.r*F,u+=k.g*F,d+=k.b*F;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],F);C++}else if(P.isDirectionalLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const J=P.shadow,$=e.get(P);$.shadowIntensity=J.intensity,$.shadowBias=J.bias,$.shadowNormalBias=J.normalBias,$.shadowRadius=J.radius,$.shadowMapSize=J.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=P.shadow.matrix,E++}n.directional[p]=G,p++}else if(P.isSpotLight){const G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(k).multiplyScalar(F),G.distance=I,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[_]=G;const J=P.shadow;if(P.map&&(n.spotLightMap[N]=P.map,N++,J.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[_]=J.matrix,P.castShadow){const $=e.get(P);$.shadowIntensity=J.intensity,$.shadowBias=J.bias,$.shadowNormalBias=J.normalBias,$.shadowRadius=J.radius,$.shadowMapSize=J.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=V,y++}_++}else if(P.isRectAreaLight){const G=t.get(P);G.color.copy(k).multiplyScalar(F),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=G,m++}else if(P.isPointLight){const G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const J=P.shadow,$=e.get(P);$.shadowIntensity=J.intensity,$.shadowBias=J.bias,$.shadowNormalBias=J.normalBias,$.shadowRadius=J.radius,$.shadowMapSize=J.mapSize,$.shadowCameraNear=J.camera.near,$.shadowCameraFar=J.camera.far,n.pointShadow[v]=$,n.pointShadowMap[v]=V,n.pointShadowMatrix[v]=P.shadow.matrix,x++}n.point[v]=G,v++}else if(P.isHemisphereLight){const G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(F),G.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[f]=G,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==p||L.pointLength!==v||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==E||L.numPointShadows!==x||L.numSpotShadows!==y||L.numSpotMaps!==N||L.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=v,n.hemi.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+N-A,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,L.directionalLength=p,L.pointLength=v,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=E,L.numPointShadows=x,L.numSpotShadows=y,L.numSpotMaps=N,L.numLightProbes=C,n.version=m0++)}function l(c,h){let u=0,d=0,p=0,v=0,_=0;const m=h.matrixWorldInverse;for(let f=0,E=c.length;f<E;f++){const x=c[f];if(x.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(x.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const y=n.rectArea[v];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),r.identity(),o.copy(x.matrixWorld),o.premultiply(m),r.extractRotation(o),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),v++}else if(x.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Kl(i){const t=new v0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function _0(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Kl(i),t.set(s,[a])):o>=r.length?(a=new Kl(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class x0 extends es{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class y0 extends es{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const M0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S0=`uniform sampler2D shadow_pass;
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
}`;function b0(i,t,e){let n=new Da;const s=new et,o=new et,r=new ue,a=new x0({depthPacking:pd}),l=new y0,c={},h=e.maxTextureSize,u={[Kn]:ke,[ke]:Kn,[ln]:ln},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:M0,fragmentShader:S0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const v=new Oe;v.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new wt(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cc;let f=this.type;this.render=function(A,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const w=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Zn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const F=f!==Tn&&this.type===Tn,I=f===Tn&&this.type!==Tn;for(let V=0,G=A.length;V<G;V++){const J=A[V],$=J.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const rt=$.getFrameExtents();if(s.multiply(rt),o.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/rt.x),s.x=o.x*rt.x,$.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/rt.y),s.y=o.y*rt.y,$.mapSize.y=o.y)),$.map===null||F===!0||I===!0){const _t=this.type!==Tn?{minFilter:dn,magFilter:dn}:{};$.map!==null&&$.map.dispose(),$.map=new jn(s.x,s.y,_t),$.map.texture.name=J.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();const ht=$.getViewportCount();for(let _t=0;_t<ht;_t++){const Bt=$.getViewport(_t);r.set(o.x*Bt.x,o.y*Bt.y,o.x*Bt.z,o.y*Bt.w),k.viewport(r),$.updateMatrices(J,_t),n=$.getFrustum(),y(C,L,$.camera,J,this.type)}$.isPointLightShadow!==!0&&this.type===Tn&&E($,L),$.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(w,S,P)};function E(A,C){const L=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new jn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,L,d,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,L,p,_,null)}function x(A,C,L,w){let S=null;const P=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)S=P;else if(S=L.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const k=S.uuid,F=C.uuid;let I=c[k];I===void 0&&(I={},c[k]=I);let V=I[F];V===void 0&&(V=S.clone(),I[F]=V,C.addEventListener("dispose",N)),S=V}if(S.visible=C.visible,S.wireframe=C.wireframe,w===Tn?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const k=i.properties.get(S);k.light=L}return S}function y(A,C,L,w,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Tn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const F=t.update(A),I=A.material;if(Array.isArray(I)){const V=F.groups;for(let G=0,J=V.length;G<J;G++){const $=V[G],rt=I[$.materialIndex];if(rt&&rt.visible){const ht=x(A,rt,w,S);A.onBeforeShadow(i,A,C,L,F,ht,$),i.renderBufferDirect(L,null,F,ht,A,$),A.onAfterShadow(i,A,C,L,F,ht,$)}}}else if(I.visible){const V=x(A,I,w,S);A.onBeforeShadow(i,A,C,L,F,V,null),i.renderBufferDirect(L,null,F,V,A,null),A.onAfterShadow(i,A,C,L,F,V,null)}}const k=A.children;for(let F=0,I=k.length;F<I;F++)y(k[F],C,L,w,S)}function N(A){A.target.removeEventListener("dispose",N);for(const L in c){const w=c[L],S=A.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const E0={[Pr]:Lr,[Dr]:Ur,[Ir]:Or,[$i]:Nr,[Lr]:Pr,[Ur]:Dr,[Or]:Ir,[Nr]:$i};function w0(i,t){function e(){let U=!1;const lt=new ue;let X=null;const Q=new ue(0,0,0,0);return{setMask:function(nt){X!==nt&&!U&&(i.colorMask(nt,nt,nt,nt),X=nt)},setLocked:function(nt){U=nt},setClear:function(nt,pt,bt,Zt,re){re===!0&&(nt*=Zt,pt*=Zt,bt*=Zt),lt.set(nt,pt,bt,Zt),Q.equals(lt)===!1&&(i.clearColor(nt,pt,bt,Zt),Q.copy(lt))},reset:function(){U=!1,X=null,Q.set(-1,0,0,0)}}}function n(){let U=!1,lt=!1,X=null,Q=null,nt=null;return{setReversed:function(pt){if(lt!==pt){const bt=t.get("EXT_clip_control");lt?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT);const Zt=nt;nt=null,this.setClear(Zt)}lt=pt},getReversed:function(){return lt},setTest:function(pt){pt?at(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(pt){X!==pt&&!U&&(i.depthMask(pt),X=pt)},setFunc:function(pt){if(lt&&(pt=E0[pt]),Q!==pt){switch(pt){case Pr:i.depthFunc(i.NEVER);break;case Lr:i.depthFunc(i.ALWAYS);break;case Dr:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case Ir:i.depthFunc(i.EQUAL);break;case Nr:i.depthFunc(i.GEQUAL);break;case Ur:i.depthFunc(i.GREATER);break;case Or:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=pt}},setLocked:function(pt){U=pt},setClear:function(pt){nt!==pt&&(lt&&(pt=1-pt),i.clearDepth(pt),nt=pt)},reset:function(){U=!1,X=null,Q=null,nt=null,lt=!1}}}function s(){let U=!1,lt=null,X=null,Q=null,nt=null,pt=null,bt=null,Zt=null,re=null;return{setTest:function(ee){U||(ee?at(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(ee){lt!==ee&&!U&&(i.stencilMask(ee),lt=ee)},setFunc:function(ee,Xe,Ke){(X!==ee||Q!==Xe||nt!==Ke)&&(i.stencilFunc(ee,Xe,Ke),X=ee,Q=Xe,nt=Ke)},setOp:function(ee,Xe,Ke){(pt!==ee||bt!==Xe||Zt!==Ke)&&(i.stencilOp(ee,Xe,Ke),pt=ee,bt=Xe,Zt=Ke)},setLocked:function(ee){U=ee},setClear:function(ee){re!==ee&&(i.clearStencil(ee),re=ee)},reset:function(){U=!1,lt=null,X=null,Q=null,nt=null,pt=null,bt=null,Zt=null,re=null}}}const o=new e,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],v=null,_=!1,m=null,f=null,E=null,x=null,y=null,N=null,A=null,C=new Kt(0,0,0),L=0,w=!1,S=null,P=null,k=null,F=null,I=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,J=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec($)[1]),G=J>=1):$.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=J>=2);let rt=null,ht={};const _t=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),Xt=new ue().fromArray(_t),W=new ue().fromArray(Bt);function ot(U,lt,X,Q){const nt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(U,pt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<X;bt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(lt+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return pt}const yt={};yt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),at(i.DEPTH_TEST),r.setFunc($i),ct(!1),At(el),at(i.CULL_FACE),D(Zn);function at(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Dt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function It(U,lt){return u[U]!==lt?(i.bindFramebuffer(U,lt),u[U]=lt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Nt(U,lt){let X=p,Q=!1;if(U){X=d.get(lt),X===void 0&&(X=[],d.set(lt,X));const nt=U.textures;if(X.length!==nt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,bt=nt.length;pt<bt;pt++)X[pt]=i.COLOR_ATTACHMENT0+pt;X.length=nt.length,Q=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,Q=!0);Q&&i.drawBuffers(X)}function Ct(U){return v!==U?(i.useProgram(U),v=U,!0):!1}const it={[ci]:i.FUNC_ADD,[Hh]:i.FUNC_SUBTRACT,[Vh]:i.FUNC_REVERSE_SUBTRACT};it[Gh]=i.MIN,it[Wh]=i.MAX;const ut={[Xh]:i.ZERO,[$h]:i.ONE,[Yh]:i.SRC_COLOR,[Cr]:i.SRC_ALPHA,[Qh]:i.SRC_ALPHA_SATURATE,[jh]:i.DST_COLOR,[Zh]:i.DST_ALPHA,[qh]:i.ONE_MINUS_SRC_COLOR,[Rr]:i.ONE_MINUS_SRC_ALPHA,[Jh]:i.ONE_MINUS_DST_COLOR,[Kh]:i.ONE_MINUS_DST_ALPHA,[td]:i.CONSTANT_COLOR,[ed]:i.ONE_MINUS_CONSTANT_COLOR,[nd]:i.CONSTANT_ALPHA,[id]:i.ONE_MINUS_CONSTANT_ALPHA};function D(U,lt,X,Q,nt,pt,bt,Zt,re,ee){if(U===Zn){_===!0&&(Dt(i.BLEND),_=!1);return}if(_===!1&&(at(i.BLEND),_=!0),U!==zh){if(U!==m||ee!==w){if((f!==ci||y!==ci)&&(i.blendEquation(i.FUNC_ADD),f=ci,y=ci),ee)switch(U){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFunc(i.ONE,i.ONE);break;case il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,x=null,N=null,A=null,C.set(0,0,0),L=0,m=U,w=ee}return}nt=nt||lt,pt=pt||X,bt=bt||Q,(lt!==f||nt!==y)&&(i.blendEquationSeparate(it[lt],it[nt]),f=lt,y=nt),(X!==E||Q!==x||pt!==N||bt!==A)&&(i.blendFuncSeparate(ut[X],ut[Q],ut[pt],ut[bt]),E=X,x=Q,N=pt,A=bt),(Zt.equals(C)===!1||re!==L)&&(i.blendColor(Zt.r,Zt.g,Zt.b,re),C.copy(Zt),L=re),m=U,w=!1}function Rt(U,lt){U.side===ln?Dt(i.CULL_FACE):at(i.CULL_FACE);let X=U.side===ke;lt&&(X=!X),ct(X),U.blending===Vi&&U.transparent===!1?D(Zn):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),o.setMask(U.colorWrite);const Q=U.stencilWrite;a.setTest(Q),Q&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),gt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(U){S!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),S=U)}function At(U){U!==Bh?(at(i.CULL_FACE),U!==P&&(U===el?i.cullFace(i.BACK):U===kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),P=U}function tt(U){U!==k&&(G&&i.lineWidth(U),k=U)}function gt(U,lt,X){U?(at(i.POLYGON_OFFSET_FILL),(F!==lt||I!==X)&&(i.polygonOffset(lt,X),F=lt,I=X)):Dt(i.POLYGON_OFFSET_FILL)}function B(U){U?at(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function b(U){U===void 0&&(U=i.TEXTURE0+V-1),rt!==U&&(i.activeTexture(U),rt=U)}function M(U,lt,X){X===void 0&&(rt===null?X=i.TEXTURE0+V-1:X=rt);let Q=ht[X];Q===void 0&&(Q={type:void 0,texture:void 0},ht[X]=Q),(Q.type!==U||Q.texture!==lt)&&(rt!==X&&(i.activeTexture(X),rt=X),i.bindTexture(U,lt||yt[U]),Q.type=U,Q.texture=lt)}function O(){const U=ht[rt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Yt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Wt(U){Xt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Xt.copy(U))}function Lt(U){W.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),W.copy(U))}function Qt(U,lt){let X=c.get(lt);X===void 0&&(X=new WeakMap,c.set(lt,X));let Q=X.get(U);Q===void 0&&(Q=i.getUniformBlockIndex(lt,U.name),X.set(U,Q))}function qt(U,lt){const Q=c.get(lt).get(U);l.get(lt)!==Q&&(i.uniformBlockBinding(lt,Q,U.__bindingPointIndex),l.set(lt,Q))}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,ht={},u={},d=new WeakMap,p=[],v=null,_=!1,m=null,f=null,E=null,x=null,y=null,N=null,A=null,C=new Kt(0,0,0),L=0,w=!1,S=null,P=null,k=null,F=null,I=null,Xt.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:at,disable:Dt,bindFramebuffer:It,drawBuffers:Nt,useProgram:Ct,setBlending:D,setMaterial:Rt,setFlipSided:ct,setCullFace:At,setLineWidth:tt,setPolygonOffset:gt,setScissorTest:B,activeTexture:b,bindTexture:M,unbindTexture:O,compressedTexImage2D:Y,compressedTexImage3D:j,texImage2D:Pt,texImage3D:Gt,updateUBOMapping:Qt,uniformBlockBinding:qt,texStorage2D:Yt,texStorage3D:dt,texSubImage2D:q,texSubImage3D:Mt,compressedTexSubImage2D:ft,compressedTexSubImage3D:vt,scissor:Wt,viewport:Lt,reset:Et}}function jl(i,t,e,n){const s=T0(n);switch(e){case Oc:return i*t;case Bc:return i*t;case kc:return i*t*2;case zc:return i*t/s.components*s.byteLength;case Ca:return i*t/s.components*s.byteLength;case Hc:return i*t*2/s.components*s.byteLength;case Ra:return i*t*2/s.components*s.byteLength;case Fc:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case Pa:return i*t*4/s.components*s.byteLength;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vr:case Wr:return Math.max(i,16)*Math.max(t,8)/4;case Hr:case Gr:return Math.max(i,8)*Math.max(t,8)/2;case Xr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Kr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ta:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ea:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case na:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ia:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ra:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case aa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mo:case la:case ca:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vc:case ha:return Math.ceil(i/4)*Math.ceil(t/4)*8;case da:case ua:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T0(i){switch(i){case Nn:case Ic:return{byteLength:1,components:1};case Es:case Nc:case Cs:return{byteLength:2,components:1};case Ta:case Aa:return{byteLength:2,components:4};case fi:case wa:case Rn:return{byteLength:4,components:1};case Uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function A0(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(b,M){return p?new OffscreenCanvas(b,M):Eo("canvas")}function _(b,M,O){let Y=1;const j=B(b);if((j.width>O||j.height>O)&&(Y=O/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const q=Math.floor(Y*j.width),Mt=Math.floor(Y*j.height);u===void 0&&(u=v(q,Mt));const ft=M?v(q,Mt):u;return ft.width=q,ft.height=Mt,ft.getContext("2d").drawImage(b,0,0,q,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+Mt+")."),ft}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),b;return b}function m(b){return b.generateMipmaps}function f(b){i.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(b,M,O,Y,j=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let q=M;if(M===i.RED&&(O===i.FLOAT&&(q=i.R32F),O===i.HALF_FLOAT&&(q=i.R16F),O===i.UNSIGNED_BYTE&&(q=i.R8)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.R8UI),O===i.UNSIGNED_SHORT&&(q=i.R16UI),O===i.UNSIGNED_INT&&(q=i.R32UI),O===i.BYTE&&(q=i.R8I),O===i.SHORT&&(q=i.R16I),O===i.INT&&(q=i.R32I)),M===i.RG&&(O===i.FLOAT&&(q=i.RG32F),O===i.HALF_FLOAT&&(q=i.RG16F),O===i.UNSIGNED_BYTE&&(q=i.RG8)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RG8UI),O===i.UNSIGNED_SHORT&&(q=i.RG16UI),O===i.UNSIGNED_INT&&(q=i.RG32UI),O===i.BYTE&&(q=i.RG8I),O===i.SHORT&&(q=i.RG16I),O===i.INT&&(q=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGB8UI),O===i.UNSIGNED_SHORT&&(q=i.RGB16UI),O===i.UNSIGNED_INT&&(q=i.RGB32UI),O===i.BYTE&&(q=i.RGB8I),O===i.SHORT&&(q=i.RGB16I),O===i.INT&&(q=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),O===i.UNSIGNED_INT&&(q=i.RGBA32UI),O===i.BYTE&&(q=i.RGBA8I),O===i.SHORT&&(q=i.RGBA16I),O===i.INT&&(q=i.RGBA32I)),M===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),M===i.RGBA){const Mt=j?Io:ie.getTransfer(Y);O===i.FLOAT&&(q=i.RGBA32F),O===i.HALF_FLOAT&&(q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(q=Mt===he?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function y(b,M){let O;return b?M===null||M===fi||M===Zi?O=i.DEPTH24_STENCIL8:M===Rn?O=i.DEPTH32F_STENCIL8:M===Es&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===fi||M===Zi?O=i.DEPTH_COMPONENT24:M===Rn?O=i.DEPTH_COMPONENT32F:M===Es&&(O=i.DEPTH_COMPONENT16),O}function N(b,M){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==dn&&b.minFilter!==mn?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function A(b){const M=b.target;M.removeEventListener("dispose",A),L(M),M.isVideoTexture&&h.delete(M)}function C(b){const M=b.target;M.removeEventListener("dispose",C),S(M)}function L(b){const M=n.get(b);if(M.__webglInit===void 0)return;const O=b.source,Y=d.get(O);if(Y){const j=Y[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&w(b),Object.keys(Y).length===0&&d.delete(O)}n.remove(b)}function w(b){const M=n.get(b);i.deleteTexture(M.__webglTexture);const O=b.source,Y=d.get(O);delete Y[M.__cacheKey],r.memory.textures--}function S(b){const M=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let j=0;j<M.__webglFramebuffer[Y].length;j++)i.deleteFramebuffer(M.__webglFramebuffer[Y][j]);else i.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)i.deleteFramebuffer(M.__webglFramebuffer[Y]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const O=b.textures;for(let Y=0,j=O.length;Y<j;Y++){const q=n.get(O[Y]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),r.memory.textures--),n.remove(O[Y])}n.remove(b)}let P=0;function k(){P=0}function F(){const b=P;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),P+=1,b}function I(b){const M=[];return M.push(b.wrapS),M.push(b.wrapT),M.push(b.wrapR||0),M.push(b.magFilter),M.push(b.minFilter),M.push(b.anisotropy),M.push(b.internalFormat),M.push(b.format),M.push(b.type),M.push(b.generateMipmaps),M.push(b.premultiplyAlpha),M.push(b.flipY),M.push(b.unpackAlignment),M.push(b.colorSpace),M.join()}function V(b,M){const O=n.get(b);if(b.isVideoTexture&&tt(b),b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){const Y=b.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(O,b,M);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function G(b,M){const O=n.get(b);if(b.version>0&&O.__version!==b.version){W(O,b,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function J(b,M){const O=n.get(b);if(b.version>0&&O.__version!==b.version){W(O,b,M);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function $(b,M){const O=n.get(b);if(b.version>0&&O.__version!==b.version){ot(O,b,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}const rt={[kr]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[zr]:i.MIRRORED_REPEAT},ht={[dn]:i.NEAREST,[ud]:i.NEAREST_MIPMAP_NEAREST,[Us]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Go]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},_t={[gd]:i.NEVER,[Sd]:i.ALWAYS,[vd]:i.LESS,[Wc]:i.LEQUAL,[_d]:i.EQUAL,[Md]:i.GEQUAL,[xd]:i.GREATER,[yd]:i.NOTEQUAL};function Bt(b,M){if(M.type===Rn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===mn||M.magFilter===Go||M.magFilter===Us||M.magFilter===ui||M.minFilter===mn||M.minFilter===Go||M.minFilter===Us||M.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,rt[M.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,rt[M.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,rt[M.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,ht[M.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,ht[M.minFilter]),M.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,_t[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===dn||M.minFilter!==Us&&M.minFilter!==ui||M.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Xt(b,M){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",A));const Y=M.source;let j=d.get(Y);j===void 0&&(j={},d.set(Y,j));const q=I(M);if(q!==b.__cacheKey){j[q]===void 0&&(j[q]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,O=!0),j[q].usedTimes++;const Mt=j[b.__cacheKey];Mt!==void 0&&(j[b.__cacheKey].usedTimes--,Mt.usedTimes===0&&w(M)),b.__cacheKey=q,b.__webglTexture=j[q].texture}return O}function W(b,M,O){let Y=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=i.TEXTURE_3D);const j=Xt(b,M),q=M.source;e.bindTexture(Y,b.__webglTexture,i.TEXTURE0+O);const Mt=n.get(q);if(q.version!==Mt.__version||j===!0){e.activeTexture(i.TEXTURE0+O);const ft=ie.getPrimaries(ie.workingColorSpace),vt=M.colorSpace===qn?null:ie.getPrimaries(M.colorSpace),Yt=M.colorSpace===qn||ft===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let dt=_(M.image,!1,s.maxTextureSize);dt=gt(M,dt);const Pt=o.convert(M.format,M.colorSpace),Gt=o.convert(M.type);let Wt=x(M.internalFormat,Pt,Gt,M.colorSpace,M.isVideoTexture);Bt(Y,M);let Lt;const Qt=M.mipmaps,qt=M.isVideoTexture!==!0,Et=Mt.__version===void 0||j===!0,U=q.dataReady,lt=N(M,dt);if(M.isDepthTexture)Wt=y(M.format===Ki,M.type),Et&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Wt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Wt,dt.width,dt.height,0,Pt,Gt,null));else if(M.isDataTexture)if(Qt.length>0){qt&&Et&&e.texStorage2D(i.TEXTURE_2D,lt,Wt,Qt[0].width,Qt[0].height);for(let X=0,Q=Qt.length;X<Q;X++)Lt=Qt[X],qt?U&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Lt.width,Lt.height,Pt,Gt,Lt.data):e.texImage2D(i.TEXTURE_2D,X,Wt,Lt.width,Lt.height,0,Pt,Gt,Lt.data);M.generateMipmaps=!1}else qt?(Et&&e.texStorage2D(i.TEXTURE_2D,lt,Wt,dt.width,dt.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,Pt,Gt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,dt.width,dt.height,0,Pt,Gt,dt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){qt&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Wt,Qt[0].width,Qt[0].height,dt.depth);for(let X=0,Q=Qt.length;X<Q;X++)if(Lt=Qt[X],M.format!==hn)if(Pt!==null)if(qt){if(U)if(M.layerUpdates.size>0){const nt=jl(Lt.width,Lt.height,M.format,M.type);for(const pt of M.layerUpdates){const bt=Lt.data.subarray(pt*nt/Lt.data.BYTES_PER_ELEMENT,(pt+1)*nt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,pt,Lt.width,Lt.height,1,Pt,bt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Lt.width,Lt.height,dt.depth,Pt,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Wt,Lt.width,Lt.height,dt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Lt.width,Lt.height,dt.depth,Pt,Gt,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,Wt,Lt.width,Lt.height,dt.depth,0,Pt,Gt,Lt.data)}else{qt&&Et&&e.texStorage2D(i.TEXTURE_2D,lt,Wt,Qt[0].width,Qt[0].height);for(let X=0,Q=Qt.length;X<Q;X++)Lt=Qt[X],M.format!==hn?Pt!==null?qt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,Lt.width,Lt.height,Pt,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,Wt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?U&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Lt.width,Lt.height,Pt,Gt,Lt.data):e.texImage2D(i.TEXTURE_2D,X,Wt,Lt.width,Lt.height,0,Pt,Gt,Lt.data)}else if(M.isDataArrayTexture)if(qt){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Wt,dt.width,dt.height,dt.depth),U)if(M.layerUpdates.size>0){const X=jl(dt.width,dt.height,M.format,M.type);for(const Q of M.layerUpdates){const nt=dt.data.subarray(Q*X/dt.data.BYTES_PER_ELEMENT,(Q+1)*X/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,dt.width,dt.height,1,Pt,Gt,nt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Pt,Gt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,dt.width,dt.height,dt.depth,0,Pt,Gt,dt.data);else if(M.isData3DTexture)qt?(Et&&e.texStorage3D(i.TEXTURE_3D,lt,Wt,dt.width,dt.height,dt.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Pt,Gt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,dt.width,dt.height,dt.depth,0,Pt,Gt,dt.data);else if(M.isFramebufferTexture){if(Et)if(qt)e.texStorage2D(i.TEXTURE_2D,lt,Wt,dt.width,dt.height);else{let X=dt.width,Q=dt.height;for(let nt=0;nt<lt;nt++)e.texImage2D(i.TEXTURE_2D,nt,Wt,X,Q,0,Pt,Gt,null),X>>=1,Q>>=1}}else if(Qt.length>0){if(qt&&Et){const X=B(Qt[0]);e.texStorage2D(i.TEXTURE_2D,lt,Wt,X.width,X.height)}for(let X=0,Q=Qt.length;X<Q;X++)Lt=Qt[X],qt?U&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Pt,Gt,Lt):e.texImage2D(i.TEXTURE_2D,X,Wt,Pt,Gt,Lt);M.generateMipmaps=!1}else if(qt){if(Et){const X=B(dt);e.texStorage2D(i.TEXTURE_2D,lt,Wt,X.width,X.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Gt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Pt,Gt,dt);m(M)&&f(Y),Mt.__version=q.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function ot(b,M,O){if(M.image.length!==6)return;const Y=Xt(b,M),j=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+O);const q=n.get(j);if(j.version!==q.__version||Y===!0){e.activeTexture(i.TEXTURE0+O);const Mt=ie.getPrimaries(ie.workingColorSpace),ft=M.colorSpace===qn?null:ie.getPrimaries(M.colorSpace),vt=M.colorSpace===qn||Mt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const Yt=M.isCompressedTexture||M.image[0].isCompressedTexture,dt=M.image[0]&&M.image[0].isDataTexture,Pt=[];for(let Q=0;Q<6;Q++)!Yt&&!dt?Pt[Q]=_(M.image[Q],!0,s.maxCubemapSize):Pt[Q]=dt?M.image[Q].image:M.image[Q],Pt[Q]=gt(M,Pt[Q]);const Gt=Pt[0],Wt=o.convert(M.format,M.colorSpace),Lt=o.convert(M.type),Qt=x(M.internalFormat,Wt,Lt,M.colorSpace),qt=M.isVideoTexture!==!0,Et=q.__version===void 0||Y===!0,U=j.dataReady;let lt=N(M,Gt);Bt(i.TEXTURE_CUBE_MAP,M);let X;if(Yt){qt&&Et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Qt,Gt.width,Gt.height);for(let Q=0;Q<6;Q++){X=Pt[Q].mipmaps;for(let nt=0;nt<X.length;nt++){const pt=X[nt];M.format!==hn?Wt!==null?qt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt,0,0,pt.width,pt.height,Wt,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt,Qt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt,0,0,pt.width,pt.height,Wt,Lt,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt,Qt,pt.width,pt.height,0,Wt,Lt,pt.data)}}}else{if(X=M.mipmaps,qt&&Et){X.length>0&&lt++;const Q=B(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Qt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(dt){qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Pt[Q].width,Pt[Q].height,Wt,Lt,Pt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Qt,Pt[Q].width,Pt[Q].height,0,Wt,Lt,Pt[Q].data);for(let nt=0;nt<X.length;nt++){const bt=X[nt].image[Q].image;qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt+1,0,0,bt.width,bt.height,Wt,Lt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt+1,Qt,bt.width,bt.height,0,Wt,Lt,bt.data)}}else{qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Wt,Lt,Pt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Qt,Wt,Lt,Pt[Q]);for(let nt=0;nt<X.length;nt++){const pt=X[nt];qt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt+1,0,0,Wt,Lt,pt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt+1,Qt,Wt,Lt,pt.image[Q])}}}m(M)&&f(i.TEXTURE_CUBE_MAP),q.__version=j.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function yt(b,M,O,Y,j,q){const Mt=o.convert(O.format,O.colorSpace),ft=o.convert(O.type),vt=x(O.internalFormat,Mt,ft,O.colorSpace),Yt=n.get(M),dt=n.get(O);if(dt.__renderTarget=M,!Yt.__hasExternalTextures){const Pt=Math.max(1,M.width>>q),Gt=Math.max(1,M.height>>q);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,q,vt,Pt,Gt,M.depth,0,Mt,ft,null):e.texImage2D(j,q,vt,Pt,Gt,0,Mt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),At(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,j,dt.__webglTexture,0,ct(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,j,dt.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(b,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,b),M.depthBuffer){const Y=M.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,q=y(M.stencilBuffer,j),Mt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=ct(M);At(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,q,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,b)}else{const Y=M.textures;for(let j=0;j<Y.length;j++){const q=Y[j],Mt=o.convert(q.format,q.colorSpace),ft=o.convert(q.type),vt=x(q.internalFormat,Mt,ft,q.colorSpace),Yt=ct(M);O&&At(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,vt,M.width,M.height):At(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt,vt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,vt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(b,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),V(M.depthTexture,0);const j=Y.__webglTexture,q=ct(M);if(M.depthTexture.format===Gi)At(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(M.depthTexture.format===Ki)At(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function It(b){const M=n.get(b),O=b.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==b.depthTexture){const Y=b.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){const j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=Y}if(b.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Dt(M.__webglFramebuffer,b)}else if(O){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=i.createRenderbuffer(),at(M.__webglDepthbuffer[Y],b,!1);else{const j=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),at(M.__webglDepthbuffer,b,!1);else{const Y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,j)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(b,M,O){const Y=n.get(b);M!==void 0&&yt(Y.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&It(b)}function Ct(b){const M=b.texture,O=n.get(b),Y=n.get(M);b.addEventListener("dispose",C);const j=b.textures,q=b.isWebGLCubeRenderTarget===!0,Mt=j.length>1;if(Mt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=M.version,r.memory.textures++),q){O.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[ft]=[];for(let vt=0;vt<M.mipmaps.length;vt++)O.__webglFramebuffer[ft][vt]=i.createFramebuffer()}else O.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let ft=0;ft<M.mipmaps.length;ft++)O.__webglFramebuffer[ft]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ft=0,vt=j.length;ft<vt;ft++){const Yt=n.get(j[ft]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),r.memory.textures++)}if(b.samples>0&&At(b)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ft=0;ft<j.length;ft++){const vt=j[ft];O.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ft]);const Yt=o.convert(vt.format,vt.colorSpace),dt=o.convert(vt.type),Pt=x(vt.internalFormat,Yt,dt,vt.colorSpace,b.isXRRenderTarget===!0),Gt=ct(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Pt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,O.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),at(O.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,M);for(let ft=0;ft<6;ft++)if(M.mipmaps&&M.mipmaps.length>0)for(let vt=0;vt<M.mipmaps.length;vt++)yt(O.__webglFramebuffer[ft][vt],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,vt);else yt(O.__webglFramebuffer[ft],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(M)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ft=0,vt=j.length;ft<vt;ft++){const Yt=j[ft],dt=n.get(Yt);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),Bt(i.TEXTURE_2D,Yt),yt(O.__webglFramebuffer,b,Yt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),m(Yt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ft=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,Y.__webglTexture),Bt(ft,M),M.mipmaps&&M.mipmaps.length>0)for(let vt=0;vt<M.mipmaps.length;vt++)yt(O.__webglFramebuffer[vt],b,M,i.COLOR_ATTACHMENT0,ft,vt);else yt(O.__webglFramebuffer,b,M,i.COLOR_ATTACHMENT0,ft,0);m(M)&&f(ft),e.unbindTexture()}b.depthBuffer&&It(b)}function it(b){const M=b.textures;for(let O=0,Y=M.length;O<Y;O++){const j=M[O];if(m(j)){const q=E(b),Mt=n.get(j).__webglTexture;e.bindTexture(q,Mt),f(q),e.unbindTexture()}}}const ut=[],D=[];function Rt(b){if(b.samples>0){if(At(b)===!1){const M=b.textures,O=b.width,Y=b.height;let j=i.COLOR_BUFFER_BIT;const q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(b),ft=M.length>1;if(ft)for(let vt=0;vt<M.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let vt=0;vt<M.length;vt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);const Yt=n.get(M[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,O,Y,0,0,O,Y,j,i.NEAREST),l===!0&&(ut.length=0,D.length=0,ut.push(i.COLOR_ATTACHMENT0+vt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(ut.push(q),D.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let vt=0;vt<M.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);const Yt=n.get(M[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const M=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ct(b){return Math.min(s.maxSamples,b.samples)}function At(b){const M=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function tt(b){const M=r.render.frame;h.get(b)!==M&&(h.set(b,M),b.update())}function gt(b,M){const O=b.colorSpace,Y=b.format,j=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||O!==Qi&&O!==qn&&(ie.getTransfer(O)===he?(Y!==hn||j!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function B(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=J,this.setTextureCube=$,this.rebindTextures=Nt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=At}function C0(i,t){function e(n,s=qn){let o;const r=ie.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Ta)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Aa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ic)return i.BYTE;if(n===Nc)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===wa)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Cs)return i.HALF_FLOAT;if(n===Oc)return i.ALPHA;if(n===Fc)return i.RGB;if(n===hn)return i.RGBA;if(n===Bc)return i.LUMINANCE;if(n===kc)return i.LUMINANCE_ALPHA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===zc)return i.RED;if(n===Ca)return i.RED_INTEGER;if(n===Hc)return i.RG;if(n===Ra)return i.RG_INTEGER;if(n===Pa)return i.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(r===he)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ho)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ho)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hr||n===Vr||n===Gr||n===Wr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Hr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xr||n===$r||n===Yr)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Xr||n===$r)return r===he?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Yr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qr||n===Zr||n===Kr||n===jr||n===Jr||n===Qr||n===ta||n===ea||n===na||n===ia||n===sa||n===oa||n===ra||n===aa)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===qr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ta)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ea)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===na)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ia)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sa)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oa)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ra)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===aa)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mo||n===la||n===ca)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===mo)return r===he?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===la)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ca)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vc||n===ha||n===da||n===ua)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===mo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===ha)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ua)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class R0 extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ht extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const P0={type:"move"};class vr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,v=.005;c.inputState.pinching&&d>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(P0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const L0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D0=`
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

}`;class I0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ze,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ti({vertexShader:L0,fragmentShader:D0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new wt(new ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class N0 extends gi{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,v=null;const _=new I0,m=e.getContextAttributes();let f=null,E=null;const x=[],y=[],N=new et;let A=null;const C=new Be;C.viewport=new ue;const L=new Be;L.viewport=new ue;const w=[C,L],S=new R0;let P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ot=x[W];return ot===void 0&&(ot=new vr,x[W]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(W){let ot=x[W];return ot===void 0&&(ot=new vr,x[W]=ot),ot.getGripSpace()},this.getHand=function(W){let ot=x[W];return ot===void 0&&(ot=new vr,x[W]=ot),ot.getHandSpace()};function F(W){const ot=y.indexOf(W.inputSource);if(ot===-1)return;const yt=x[ot];yt!==void 0&&(yt.update(W.inputSource,W.frame,c||r),yt.dispatchEvent({type:W.type,data:W.inputSource}))}function I(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",V);for(let W=0;W<x.length;W++){const ot=y[W];ot!==null&&(y[W]=null,x[W].disconnect(ot))}P=null,k=null,_.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,E=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",I),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){const ot={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new jn(p.framebufferWidth,p.framebufferHeight,{format:hn,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ot=null,yt=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=m.stencil?Ki:Gi,yt=m.stencil?Zi:fi);const Dt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:o};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new jn(d.textureWidth,d.textureHeight,{format:hn,type:Nn,depthTexture:new nh(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function V(W){for(let ot=0;ot<W.removed.length;ot++){const yt=W.removed[ot],at=y.indexOf(yt);at>=0&&(y[at]=null,x[at].disconnect(yt))}for(let ot=0;ot<W.added.length;ot++){const yt=W.added[ot];let at=y.indexOf(yt);if(at===-1){for(let It=0;It<x.length;It++)if(It>=y.length){y.push(yt),at=It;break}else if(y[It]===null){y[It]=yt,at=It;break}if(at===-1)break}const Dt=x[at];Dt&&Dt.connect(yt)}}const G=new R,J=new R;function $(W,ot,yt){G.setFromMatrixPosition(ot.matrixWorld),J.setFromMatrixPosition(yt.matrixWorld);const at=G.distanceTo(J),Dt=ot.projectionMatrix.elements,It=yt.projectionMatrix.elements,Nt=Dt[14]/(Dt[10]-1),Ct=Dt[14]/(Dt[10]+1),it=(Dt[9]+1)/Dt[5],ut=(Dt[9]-1)/Dt[5],D=(Dt[8]-1)/Dt[0],Rt=(It[8]+1)/It[0],ct=Nt*D,At=Nt*Rt,tt=at/(-D+Rt),gt=tt*-D;if(ot.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(gt),W.translateZ(tt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Dt[10]===-1)W.projectionMatrix.copy(ot.projectionMatrix),W.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const B=Nt+tt,b=Ct+tt,M=ct-gt,O=At+(at-gt),Y=it*Ct/b*B,j=ut*Ct/b*B;W.projectionMatrix.makePerspective(M,O,Y,j,B,b),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function rt(W,ot){ot===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ot.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ot=W.near,yt=W.far;_.texture!==null&&(_.depthNear>0&&(ot=_.depthNear),_.depthFar>0&&(yt=_.depthFar)),S.near=L.near=C.near=ot,S.far=L.far=C.far=yt,(P!==S.near||k!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,k=S.far),C.layers.mask=W.layers.mask|2,L.layers.mask=W.layers.mask|4,S.layers.mask=C.layers.mask|L.layers.mask;const at=W.parent,Dt=S.cameras;rt(S,at);for(let It=0;It<Dt.length;It++)rt(Dt[It],at);Dt.length===2?$(S,C,L):S.projectionMatrix.copy(C.projectionMatrix),ht(W,S,at)};function ht(W,ot,yt){yt===null?W.matrix.copy(ot.matrixWorld):(W.matrix.copy(yt.matrixWorld),W.matrix.invert(),W.matrix.multiply(ot.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ot.projectionMatrix),W.projectionMatrixInverse.copy(ot.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=bo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let _t=null;function Bt(W,ot){if(h=ot.getViewerPose(c||r),v=ot,h!==null){const yt=h.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let at=!1;yt.length!==S.cameras.length&&(S.cameras.length=0,at=!0);for(let It=0;It<yt.length;It++){const Nt=yt[It];let Ct=null;if(p!==null)Ct=p.getViewport(Nt);else{const ut=u.getViewSubImage(d,Nt);Ct=ut.viewport,It===0&&(t.setRenderTargetTextures(E,ut.colorTexture,d.ignoreDepthValues?void 0:ut.depthStencilTexture),t.setRenderTarget(E))}let it=w[It];it===void 0&&(it=new Be,it.layers.enable(It),it.viewport=new ue,w[It]=it),it.matrix.fromArray(Nt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Nt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),It===0&&(S.matrix.copy(it.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),at===!0&&S.cameras.push(it)}const Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const It=u.getDepthInformation(yt[0]);It&&It.isValid&&It.texture&&_.init(t,It,s.renderState)}}for(let yt=0;yt<x.length;yt++){const at=y[yt],Dt=x[yt];at!==null&&Dt!==void 0&&Dt.update(at,ot,c||r)}_t&&_t(W,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),v=null}const Xt=new th;Xt.setAnimationLoop(Bt),this.setAnimationLoop=function(W){_t=W},this.dispose=function(){}}}const ri=new vn,U0=new pe;function O0(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,jc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,E,x,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(m,f):f.isMeshToonMaterial?(o(m,f),u(m,f)):f.isMeshPhongMaterial?(o(m,f),h(m,f)):f.isMeshStandardMaterial?(o(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(o(m,f),v(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),_(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,E,x):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ke&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ke&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const E=t.get(f),x=E.envMap,y=E.envMapRotation;x&&(m.envMap.value=x,ri.copy(y),ri.x*=-1,ri.y*=-1,ri.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),m.envMapRotation.value.setFromMatrix4(U0.makeRotationFromEuler(ri)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,E,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=x*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ke&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const E=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F0(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,x){const y=x.program;n.uniformBlockBinding(E,y)}function c(E,x){let y=s[E.id];y===void 0&&(v(E),y=h(E),s[E.id]=y,E.addEventListener("dispose",m));const N=x.program;n.updateUBOMapping(E,N);const A=t.render.frame;o[E.id]!==A&&(d(E),o[E.id]=A)}function h(E){const x=u();E.__bindingPointIndex=x;const y=i.createBuffer(),N=E.__size,A=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,N,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function u(){for(let E=0;E<a;E++)if(r.indexOf(E)===-1)return r.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const x=s[E.id],y=E.uniforms,N=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,C=y.length;A<C;A++){const L=Array.isArray(y[A])?y[A]:[y[A]];for(let w=0,S=L.length;w<S;w++){const P=L[w];if(p(P,A,w,N)===!0){const k=P.__offset,F=Array.isArray(P.value)?P.value:[P.value];let I=0;for(let V=0;V<F.length;V++){const G=F[V],J=_(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,k+I,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,I),I+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,x,y,N){const A=E.value,C=x+"_"+y;if(N[C]===void 0)return typeof A=="number"||typeof A=="boolean"?N[C]=A:N[C]=A.clone(),!0;{const L=N[C];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return N[C]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function v(E){const x=E.uniforms;let y=0;const N=16;for(let C=0,L=x.length;C<L;C++){const w=Array.isArray(x[C])?x[C]:[x[C]];for(let S=0,P=w.length;S<P;S++){const k=w[S],F=Array.isArray(k.value)?k.value:[k.value];for(let I=0,V=F.length;I<V;I++){const G=F[I],J=_(G),$=y%N,rt=$%J.boundary,ht=$+rt;y+=rt,ht!==0&&N-ht<J.storage&&(y+=N-ht),k.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=J.storage}}}const A=y%N;return A>0&&(y+=N-A),E.__size=y,E.__cache={},this}function _(E){const x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=48,x.storage=48):E.isMatrix4?(x.boundary=64,x.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),x}function m(E){const x=E.target;x.removeEventListener("dispose",m);const y=r.indexOf(x.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete o[x.id]}function f(){for(const E in s)i.deleteBuffer(s[E]);r=[],s={},o={}}return{bind:l,update:c,dispose:f}}class B0{constructor(t={}){const{canvas:e=wd(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const v=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const E=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=Dn,this.toneMappingExposure=1;const y=this;let N=!1,A=0,C=0,L=null,w=-1,S=null;const P=new ue,k=new ue;let F=null;const I=new Kt(0);let V=0,G=e.width,J=e.height,$=1,rt=null,ht=null;const _t=new ue(0,0,G,J),Bt=new ue(0,0,G,J);let Xt=!1;const W=new Da;let ot=!1,yt=!1;const at=new pe,Dt=new pe,It=new R,Nt=new ue,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function ut(){return L===null?$:1}let D=n;function Rt(T,z){return e.getContext(T,z)}try{const T={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ea}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",nt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),D===null){const z="webgl2";if(D=Rt(z,T),D===null)throw Rt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ct,At,tt,gt,B,b,M,O,Y,j,q,Mt,ft,vt,Yt,dt,Pt,Gt,Wt,Lt,Qt,qt,Et,U;function lt(){ct=new Gp(D),ct.init(),qt=new C0(D,ct),At=new Fp(D,ct,t,qt),tt=new w0(D,ct),At.reverseDepthBuffer&&d&&tt.buffers.depth.setReversed(!0),gt=new $p(D),B=new h0,b=new A0(D,ct,tt,B,At,qt,gt),M=new kp(y),O=new Vp(y),Y=new Jd(D),Et=new Up(D,Y),j=new Wp(D,Y,gt,Et),q=new qp(D,j,Y,gt),Wt=new Yp(D,At,b),dt=new Bp(B),Mt=new c0(y,M,O,ct,At,Et,dt),ft=new O0(y,B),vt=new u0,Yt=new _0(ct),Gt=new Np(y,M,O,tt,q,p,l),Pt=new b0(y,q,At),U=new F0(D,gt,At,tt),Lt=new Op(D,ct,gt),Qt=new Xp(D,ct,gt),gt.programs=Mt.programs,y.capabilities=At,y.extensions=ct,y.properties=B,y.renderLists=vt,y.shadowMap=Pt,y.state=tt,y.info=gt}lt();const X=new N0(y,D);this.xr=X,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=ct.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ct.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(T){T!==void 0&&($=T,this.setSize(G,J,!1))},this.getSize=function(T){return T.set(G,J)},this.setSize=function(T,z,Z=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=T,J=z,e.width=Math.floor(T*$),e.height=Math.floor(z*$),Z===!0&&(e.style.width=T+"px",e.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(G*$,J*$).floor()},this.setDrawingBufferSize=function(T,z,Z){G=T,J=z,$=Z,e.width=Math.floor(T*Z),e.height=Math.floor(z*Z),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(_t)},this.setViewport=function(T,z,Z,K){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,z,Z,K),tt.viewport(P.copy(_t).multiplyScalar($).round())},this.getScissor=function(T){return T.copy(Bt)},this.setScissor=function(T,z,Z,K){T.isVector4?Bt.set(T.x,T.y,T.z,T.w):Bt.set(T,z,Z,K),tt.scissor(k.copy(Bt).multiplyScalar($).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(T){tt.setScissorTest(Xt=T)},this.setOpaqueSort=function(T){rt=T},this.setTransparentSort=function(T){ht=T},this.getClearColor=function(T){return T.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(T=!0,z=!0,Z=!0){let K=0;if(T){let H=!1;if(L!==null){const mt=L.texture.format;H=mt===Pa||mt===Ra||mt===Ca}if(H){const mt=L.texture.type,Tt=mt===Nn||mt===fi||mt===Es||mt===Zi||mt===Ta||mt===Aa,Ut=Gt.getClearColor(),Ot=Gt.getClearAlpha(),$t=Ut.r,jt=Ut.g,Ft=Ut.b;Tt?(v[0]=$t,v[1]=jt,v[2]=Ft,v[3]=Ot,D.clearBufferuiv(D.COLOR,0,v)):(_[0]=$t,_[1]=jt,_[2]=Ft,_[3]=Ot,D.clearBufferiv(D.COLOR,0,_))}else K|=D.COLOR_BUFFER_BIT}z&&(K|=D.DEPTH_BUFFER_BIT),Z&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",nt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),vt.dispose(),Yt.dispose(),B.dispose(),M.dispose(),O.dispose(),q.dispose(),Et.dispose(),U.dispose(),Mt.dispose(),X.dispose(),X.removeEventListener("sessionstart",On),X.removeEventListener("sessionend",Ls),De.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function nt(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const T=gt.autoReset,z=Pt.enabled,Z=Pt.autoUpdate,K=Pt.needsUpdate,H=Pt.type;lt(),gt.autoReset=T,Pt.enabled=z,Pt.autoUpdate=Z,Pt.needsUpdate=K,Pt.type=H}function pt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function bt(T){const z=T.target;z.removeEventListener("dispose",bt),Zt(z)}function Zt(T){re(T),B.remove(T)}function re(T){const z=B.get(T).programs;z!==void 0&&(z.forEach(function(Z){Mt.releaseProgram(Z)}),T.isShaderMaterial&&Mt.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,Z,K,H,mt){z===null&&(z=Ct);const Tt=H.isMesh&&H.matrixWorld.determinant()<0,Ut=Ph(T,z,Z,K,H);tt.setMaterial(K,Tt);let Ot=Z.index,$t=1;if(K.wireframe===!0){if(Ot=j.getWireframeAttribute(Z),Ot===void 0)return;$t=2}const jt=Z.drawRange,Ft=Z.attributes.position;let se=jt.start*$t,fe=(jt.start+jt.count)*$t;mt!==null&&(se=Math.max(se,mt.start*$t),fe=Math.min(fe,(mt.start+mt.count)*$t)),Ot!==null?(se=Math.max(se,0),fe=Math.min(fe,Ot.count)):Ft!=null&&(se=Math.max(se,0),fe=Math.min(fe,Ft.count));const me=fe-se;if(me<0||me===1/0)return;Et.setup(H,K,Ut,Z,Ot);let He,ae=Lt;if(Ot!==null&&(He=Y.get(Ot),ae=Qt,ae.setIndex(He)),H.isMesh)K.wireframe===!0?(tt.setLineWidth(K.wireframeLinewidth*ut()),ae.setMode(D.LINES)):ae.setMode(D.TRIANGLES);else if(H.isLine){let zt=K.linewidth;zt===void 0&&(zt=1),tt.setLineWidth(zt*ut()),H.isLineSegments?ae.setMode(D.LINES):H.isLineLoop?ae.setMode(D.LINE_LOOP):ae.setMode(D.LINE_STRIP)}else H.isPoints?ae.setMode(D.POINTS):H.isSprite&&ae.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ae.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))ae.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const zt=H._multiDrawStarts,xn=H._multiDrawCounts,le=H._multiDrawCount,sn=Ot?Y.get(Ot).bytesPerElement:1,vi=B.get(K).currentProgram.getUniforms();for(let $e=0;$e<le;$e++)vi.setValue(D,"_gl_DrawID",$e),ae.render(zt[$e]/sn,xn[$e])}else if(H.isInstancedMesh)ae.renderInstances(se,me,H.count);else if(Z.isInstancedBufferGeometry){const zt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,xn=Math.min(Z.instanceCount,zt);ae.renderInstances(se,me,xn)}else ae.render(se,me)};function ee(T,z,Z){T.transparent===!0&&T.side===ln&&T.forceSinglePass===!1?(T.side=ke,T.needsUpdate=!0,Is(T,z,Z),T.side=Kn,T.needsUpdate=!0,Is(T,z,Z),T.side=ln):Is(T,z,Z)}this.compile=function(T,z,Z=null){Z===null&&(Z=T),f=Yt.get(Z),f.init(z),x.push(f),Z.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),T!==Z&&T.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),f.setupLights();const K=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const mt=H.material;if(mt)if(Array.isArray(mt))for(let Tt=0;Tt<mt.length;Tt++){const Ut=mt[Tt];ee(Ut,Z,H),K.add(Ut)}else ee(mt,Z,H),K.add(mt)}),x.pop(),f=null,K},this.compileAsync=function(T,z,Z=null){const K=this.compile(T,z,Z);return new Promise(H=>{function mt(){if(K.forEach(function(Tt){B.get(Tt).currentProgram.isReady()&&K.delete(Tt)}),K.size===0){H(T);return}setTimeout(mt,10)}ct.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Xe=null;function Ke(T){Xe&&Xe(T)}function On(){De.stop()}function Ls(){De.start()}const De=new th;De.setAnimationLoop(Ke),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(T){Xe=T,X.setAnimationLoop(T),T===null?De.stop():De.start()},X.addEventListener("sessionstart",On),X.addEventListener("sessionend",Ls),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(z),z=X.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,z,L),f=Yt.get(T,x.length),f.init(z),x.push(f),Dt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),W.setFromProjectionMatrix(Dt),yt=this.localClippingEnabled,ot=dt.init(this.clippingPlanes,yt),m=vt.get(T,E.length),m.init(),E.push(m),X.enabled===!0&&X.isPresenting===!0){const mt=y.xr.getDepthSensingMesh();mt!==null&&os(mt,z,-1/0,y.sortObjects)}os(T,z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(rt,ht),it=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,it&&Gt.addToRenderList(m,T),this.info.render.frame++,ot===!0&&dt.beginShadows();const Z=f.state.shadowsArray;Pt.render(Z,T,z),ot===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=m.opaque,H=m.transmissive;if(f.setupLights(),z.isArrayCamera){const mt=z.cameras;if(H.length>0)for(let Tt=0,Ut=mt.length;Tt<Ut;Tt++){const Ot=mt[Tt];Ya(K,H,T,Ot)}it&&Gt.render(T);for(let Tt=0,Ut=mt.length;Tt<Ut;Tt++){const Ot=mt[Tt];$a(m,T,Ot,Ot.viewport)}}else H.length>0&&Ya(K,H,T,z),it&&Gt.render(T),$a(m,T,z);L!==null&&(b.updateMultisampleRenderTarget(L),b.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(y,T,z),Et.resetDefaultState(),w=-1,S=null,x.pop(),x.length>0?(f=x[x.length-1],ot===!0&&dt.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function os(T,z,Z,K){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||W.intersectsSprite(T)){K&&Nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Dt);const Tt=q.update(T),Ut=T.material;Ut.visible&&m.push(T,Tt,Ut,Z,Nt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||W.intersectsObject(T))){const Tt=q.update(T),Ut=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Nt.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Nt.copy(Tt.boundingSphere.center)),Nt.applyMatrix4(T.matrixWorld).applyMatrix4(Dt)),Array.isArray(Ut)){const Ot=Tt.groups;for(let $t=0,jt=Ot.length;$t<jt;$t++){const Ft=Ot[$t],se=Ut[Ft.materialIndex];se&&se.visible&&m.push(T,Tt,se,Z,Nt.z,Ft)}}else Ut.visible&&m.push(T,Tt,Ut,Z,Nt.z,null)}}const mt=T.children;for(let Tt=0,Ut=mt.length;Tt<Ut;Tt++)os(mt[Tt],z,Z,K)}function $a(T,z,Z,K){const H=T.opaque,mt=T.transmissive,Tt=T.transparent;f.setupLightsView(Z),ot===!0&&dt.setGlobalState(y.clippingPlanes,Z),K&&tt.viewport(P.copy(K)),H.length>0&&Ds(H,z,Z),mt.length>0&&Ds(mt,z,Z),Tt.length>0&&Ds(Tt,z,Z),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Ya(T,z,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[K.id]===void 0&&(f.state.transmissionRenderTarget[K.id]=new jn(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?Cs:Nn,minFilter:ui,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const mt=f.state.transmissionRenderTarget[K.id],Tt=K.viewport||P;mt.setSize(Tt.z,Tt.w);const Ut=y.getRenderTarget();y.setRenderTarget(mt),y.getClearColor(I),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),it&&Gt.render(Z);const Ot=y.toneMapping;y.toneMapping=Dn;const $t=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),f.setupLightsView(K),ot===!0&&dt.setGlobalState(y.clippingPlanes,K),Ds(T,Z,K),b.updateMultisampleRenderTarget(mt),b.updateRenderTargetMipmap(mt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Ft=0,se=z.length;Ft<se;Ft++){const fe=z[Ft],me=fe.object,He=fe.geometry,ae=fe.material,zt=fe.group;if(ae.side===ln&&me.layers.test(K.layers)){const xn=ae.side;ae.side=ke,ae.needsUpdate=!0,qa(me,Z,K,He,ae,zt),ae.side=xn,ae.needsUpdate=!0,jt=!0}}jt===!0&&(b.updateMultisampleRenderTarget(mt),b.updateRenderTargetMipmap(mt))}y.setRenderTarget(Ut),y.setClearColor(I,V),$t!==void 0&&(K.viewport=$t),y.toneMapping=Ot}function Ds(T,z,Z){const K=z.isScene===!0?z.overrideMaterial:null;for(let H=0,mt=T.length;H<mt;H++){const Tt=T[H],Ut=Tt.object,Ot=Tt.geometry,$t=K===null?Tt.material:K,jt=Tt.group;Ut.layers.test(Z.layers)&&qa(Ut,z,Z,Ot,$t,jt)}}function qa(T,z,Z,K,H,mt){T.onBeforeRender(y,z,Z,K,H,mt),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(y,z,Z,K,T,mt),H.transparent===!0&&H.side===ln&&H.forceSinglePass===!1?(H.side=ke,H.needsUpdate=!0,y.renderBufferDirect(Z,z,K,H,T,mt),H.side=Kn,H.needsUpdate=!0,y.renderBufferDirect(Z,z,K,H,T,mt),H.side=ln):y.renderBufferDirect(Z,z,K,H,T,mt),T.onAfterRender(y,z,Z,K,H,mt)}function Is(T,z,Z){z.isScene!==!0&&(z=Ct);const K=B.get(T),H=f.state.lights,mt=f.state.shadowsArray,Tt=H.state.version,Ut=Mt.getParameters(T,H.state,mt,z,Z),Ot=Mt.getProgramCacheKey(Ut);let $t=K.programs;K.environment=T.isMeshStandardMaterial?z.environment:null,K.fog=z.fog,K.envMap=(T.isMeshStandardMaterial?O:M).get(T.envMap||K.environment),K.envMapRotation=K.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,$t===void 0&&(T.addEventListener("dispose",bt),$t=new Map,K.programs=$t);let jt=$t.get(Ot);if(jt!==void 0){if(K.currentProgram===jt&&K.lightsStateVersion===Tt)return Ka(T,Ut),jt}else Ut.uniforms=Mt.getUniforms(T),T.onBeforeCompile(Ut,y),jt=Mt.acquireProgram(Ut,Ot),$t.set(Ot,jt),K.uniforms=Ut.uniforms;const Ft=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ft.clippingPlanes=dt.uniform),Ka(T,Ut),K.needsLights=Dh(T),K.lightsStateVersion=Tt,K.needsLights&&(Ft.ambientLightColor.value=H.state.ambient,Ft.lightProbe.value=H.state.probe,Ft.directionalLights.value=H.state.directional,Ft.directionalLightShadows.value=H.state.directionalShadow,Ft.spotLights.value=H.state.spot,Ft.spotLightShadows.value=H.state.spotShadow,Ft.rectAreaLights.value=H.state.rectArea,Ft.ltc_1.value=H.state.rectAreaLTC1,Ft.ltc_2.value=H.state.rectAreaLTC2,Ft.pointLights.value=H.state.point,Ft.pointLightShadows.value=H.state.pointShadow,Ft.hemisphereLights.value=H.state.hemi,Ft.directionalShadowMap.value=H.state.directionalShadowMap,Ft.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ft.spotShadowMap.value=H.state.spotShadowMap,Ft.spotLightMatrix.value=H.state.spotLightMatrix,Ft.spotLightMap.value=H.state.spotLightMap,Ft.pointShadowMap.value=H.state.pointShadowMap,Ft.pointShadowMatrix.value=H.state.pointShadowMatrix),K.currentProgram=jt,K.uniformsList=null,jt}function Za(T){if(T.uniformsList===null){const z=T.currentProgram.getUniforms();T.uniformsList=vo.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Ka(T,z){const Z=B.get(T);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Ph(T,z,Z,K,H){z.isScene!==!0&&(z=Ct),b.resetTextureUnits();const mt=z.fog,Tt=K.isMeshStandardMaterial?z.environment:null,Ut=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Qi,Ot=(K.isMeshStandardMaterial?O:M).get(K.envMap||Tt),$t=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,jt=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ft=!!Z.morphAttributes.position,se=!!Z.morphAttributes.normal,fe=!!Z.morphAttributes.color;let me=Dn;K.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(me=y.toneMapping);const He=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ae=He!==void 0?He.length:0,zt=B.get(K),xn=f.state.lights;if(ot===!0&&(yt===!0||T!==S)){const je=T===S&&K.id===w;dt.setState(K,T,je)}let le=!1;K.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==xn.state.version||zt.outputColorSpace!==Ut||H.isBatchedMesh&&zt.batching===!1||!H.isBatchedMesh&&zt.batching===!0||H.isBatchedMesh&&zt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&zt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&zt.instancing===!1||!H.isInstancedMesh&&zt.instancing===!0||H.isSkinnedMesh&&zt.skinning===!1||!H.isSkinnedMesh&&zt.skinning===!0||H.isInstancedMesh&&zt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&zt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&zt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&zt.instancingMorph===!1&&H.morphTexture!==null||zt.envMap!==Ot||K.fog===!0&&zt.fog!==mt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==dt.numPlanes||zt.numIntersection!==dt.numIntersection)||zt.vertexAlphas!==$t||zt.vertexTangents!==jt||zt.morphTargets!==Ft||zt.morphNormals!==se||zt.morphColors!==fe||zt.toneMapping!==me||zt.morphTargetsCount!==ae)&&(le=!0):(le=!0,zt.__version=K.version);let sn=zt.currentProgram;le===!0&&(sn=Is(K,z,H));let vi=!1,$e=!1,rs=!1;const ge=sn.getUniforms(),fn=zt.uniforms;if(tt.useProgram(sn.program)&&(vi=!0,$e=!0,rs=!0),K.id!==w&&(w=K.id,$e=!0),vi||S!==T){tt.buffers.depth.getReversed()?(at.copy(T.projectionMatrix),Ad(at),Cd(at),ge.setValue(D,"projectionMatrix",at)):ge.setValue(D,"projectionMatrix",T.projectionMatrix),ge.setValue(D,"viewMatrix",T.matrixWorldInverse);const Fn=ge.map.cameraPosition;Fn!==void 0&&Fn.setValue(D,It.setFromMatrixPosition(T.matrixWorld)),At.logarithmicDepthBuffer&&ge.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ge.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,$e=!0,rs=!0)}if(H.isSkinnedMesh){ge.setOptional(D,H,"bindMatrix"),ge.setOptional(D,H,"bindMatrixInverse");const je=H.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),ge.setValue(D,"boneTexture",je.boneTexture,b))}H.isBatchedMesh&&(ge.setOptional(D,H,"batchingTexture"),ge.setValue(D,"batchingTexture",H._matricesTexture,b),ge.setOptional(D,H,"batchingIdTexture"),ge.setValue(D,"batchingIdTexture",H._indirectTexture,b),ge.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&ge.setValue(D,"batchingColorTexture",H._colorsTexture,b));const as=Z.morphAttributes;if((as.position!==void 0||as.normal!==void 0||as.color!==void 0)&&Wt.update(H,Z,sn),($e||zt.receiveShadow!==H.receiveShadow)&&(zt.receiveShadow=H.receiveShadow,ge.setValue(D,"receiveShadow",H.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(fn.envMap.value=Ot,fn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&z.environment!==null&&(fn.envMapIntensity.value=z.environmentIntensity),$e&&(ge.setValue(D,"toneMappingExposure",y.toneMappingExposure),zt.needsLights&&Lh(fn,rs),mt&&K.fog===!0&&ft.refreshFogUniforms(fn,mt),ft.refreshMaterialUniforms(fn,K,$,J,f.state.transmissionRenderTarget[T.id]),vo.upload(D,Za(zt),fn,b)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(vo.upload(D,Za(zt),fn,b),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ge.setValue(D,"center",H.center),ge.setValue(D,"modelViewMatrix",H.modelViewMatrix),ge.setValue(D,"normalMatrix",H.normalMatrix),ge.setValue(D,"modelMatrix",H.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const je=K.uniformsGroups;for(let Fn=0,Bn=je.length;Fn<Bn;Fn++){const ja=je[Fn];U.update(ja,sn),U.bind(ja,sn)}}return sn}function Lh(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Dh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,z,Z){B.get(T.texture).__webglTexture=z,B.get(T.depthTexture).__webglTexture=Z;const K=B.get(T);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=Z===void 0,K.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,z){const Z=B.get(T);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,Z=0){L=T,A=z,C=Z;let K=!0,H=null,mt=!1,Tt=!1;if(T){const Ot=B.get(T);if(Ot.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(D.FRAMEBUFFER,null),K=!1;else if(Ot.__webglFramebuffer===void 0)b.setupRenderTarget(T);else if(Ot.__hasExternalTextures)b.rebindTextures(T,B.get(T.texture).__webglTexture,B.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ft=T.depthTexture;if(Ot.__boundDepthTexture!==Ft){if(Ft!==null&&B.has(Ft)&&(T.width!==Ft.image.width||T.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(T)}}const $t=T.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Tt=!0);const jt=B.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(jt[z])?H=jt[z][Z]:H=jt[z],mt=!0):T.samples>0&&b.useMultisampledRTT(T)===!1?H=B.get(T).__webglMultisampledFramebuffer:Array.isArray(jt)?H=jt[Z]:H=jt,P.copy(T.viewport),k.copy(T.scissor),F=T.scissorTest}else P.copy(_t).multiplyScalar($).floor(),k.copy(Bt).multiplyScalar($).floor(),F=Xt;if(tt.bindFramebuffer(D.FRAMEBUFFER,H)&&K&&tt.drawBuffers(T,H),tt.viewport(P),tt.scissor(k),tt.setScissorTest(F),mt){const Ot=B.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ot.__webglTexture,Z)}else if(Tt){const Ot=B.get(T.texture),$t=z||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ot.__webglTexture,Z||0,$t)}w=-1},this.readRenderTargetPixels=function(T,z,Z,K,H,mt,Tt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=B.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ut=Ut[Tt]),Ut){tt.bindFramebuffer(D.FRAMEBUFFER,Ut);try{const Ot=T.texture,$t=Ot.format,jt=Ot.type;if(!At.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-K&&Z>=0&&Z<=T.height-H&&D.readPixels(z,Z,K,H,qt.convert($t),qt.convert(jt),mt)}finally{const Ot=L!==null?B.get(L).__webglFramebuffer:null;tt.bindFramebuffer(D.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(T,z,Z,K,H,mt,Tt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=B.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ut=Ut[Tt]),Ut){const Ot=T.texture,$t=Ot.format,jt=Ot.type;if(!At.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=T.width-K&&Z>=0&&Z<=T.height-H){tt.bindFramebuffer(D.FRAMEBUFFER,Ut);const Ft=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.bufferData(D.PIXEL_PACK_BUFFER,mt.byteLength,D.STREAM_READ),D.readPixels(z,Z,K,H,qt.convert($t),qt.convert(jt),0);const se=L!==null?B.get(L).__webglFramebuffer:null;tt.bindFramebuffer(D.FRAMEBUFFER,se);const fe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Td(D,fe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,mt),D.deleteBuffer(Ft),D.deleteSync(fe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,z=null,Z=0){T.isTexture!==!0&&(_s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,T=arguments[1]);const K=Math.pow(2,-Z),H=Math.floor(T.image.width*K),mt=Math.floor(T.image.height*K),Tt=z!==null?z.x:0,Ut=z!==null?z.y:0;b.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,Tt,Ut,H,mt),tt.unbindTexture()},this.copyTextureToTexture=function(T,z,Z=null,K=null,H=0){T.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,T=arguments[1],z=arguments[2],H=arguments[3]||0,Z=null);let mt,Tt,Ut,Ot,$t,jt,Ft,se,fe;const me=T.isCompressedTexture?T.mipmaps[H]:T.image;Z!==null?(mt=Z.max.x-Z.min.x,Tt=Z.max.y-Z.min.y,Ut=Z.isBox3?Z.max.z-Z.min.z:1,Ot=Z.min.x,$t=Z.min.y,jt=Z.isBox3?Z.min.z:0):(mt=me.width,Tt=me.height,Ut=me.depth||1,Ot=0,$t=0,jt=0),K!==null?(Ft=K.x,se=K.y,fe=K.z):(Ft=0,se=0,fe=0);const He=qt.convert(z.format),ae=qt.convert(z.type);let zt;z.isData3DTexture?(b.setTexture3D(z,0),zt=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(b.setTexture2DArray(z,0),zt=D.TEXTURE_2D_ARRAY):(b.setTexture2D(z,0),zt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);const xn=D.getParameter(D.UNPACK_ROW_LENGTH),le=D.getParameter(D.UNPACK_IMAGE_HEIGHT),sn=D.getParameter(D.UNPACK_SKIP_PIXELS),vi=D.getParameter(D.UNPACK_SKIP_ROWS),$e=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ot),D.pixelStorei(D.UNPACK_SKIP_ROWS,$t),D.pixelStorei(D.UNPACK_SKIP_IMAGES,jt);const rs=T.isDataArrayTexture||T.isData3DTexture,ge=z.isDataArrayTexture||z.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const fn=B.get(T),as=B.get(z),je=B.get(fn.__renderTarget),Fn=B.get(as.__renderTarget);tt.bindFramebuffer(D.READ_FRAMEBUFFER,je.__webglFramebuffer),tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let Bn=0;Bn<Ut;Bn++)rs&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,B.get(T).__webglTexture,H,jt+Bn),T.isDepthTexture?(ge&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,B.get(z).__webglTexture,H,fe+Bn),D.blitFramebuffer(Ot,$t,mt,Tt,Ft,se,mt,Tt,D.DEPTH_BUFFER_BIT,D.NEAREST)):ge?D.copyTexSubImage3D(zt,H,Ft,se,fe+Bn,Ot,$t,mt,Tt):D.copyTexSubImage2D(zt,H,Ft,se,fe+Bn,Ot,$t,mt,Tt);tt.bindFramebuffer(D.READ_FRAMEBUFFER,null),tt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ge?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(zt,H,Ft,se,fe,mt,Tt,Ut,He,ae,me.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(zt,H,Ft,se,fe,mt,Tt,Ut,He,me.data):D.texSubImage3D(zt,H,Ft,se,fe,mt,Tt,Ut,He,ae,me):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,H,Ft,se,mt,Tt,He,ae,me.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,H,Ft,se,me.width,me.height,He,me.data):D.texSubImage2D(D.TEXTURE_2D,H,Ft,se,mt,Tt,He,ae,me);D.pixelStorei(D.UNPACK_ROW_LENGTH,xn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,le),D.pixelStorei(D.UNPACK_SKIP_PIXELS,sn),D.pixelStorei(D.UNPACK_SKIP_ROWS,vi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,$e),H===0&&z.generateMipmaps&&D.generateMipmap(zt),tt.unbindTexture()},this.copyTextureToTexture3D=function(T,z,Z=null,K=null,H=0){return T.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,K=arguments[1]||null,T=arguments[2],z=arguments[3],H=arguments[4]||0),_s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,z,Z,K,H)},this.initRenderTarget=function(T){B.get(T).__webglFramebuffer===void 0&&b.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?b.setTextureCube(T,0):T.isData3DTexture?b.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?b.setTexture2DArray(T,0):b.setTexture2D(T,0),tt.unbindTexture()},this.resetState=function(){A=0,C=0,L=null,tt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}class Na{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Kt(t),this.near=e,this.far=n}clone(){return new Na(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ah extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class lh extends es{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const wo=new R,To=new R,Jl=new pe,ps=new Uo,no=new No,_r=new R,Ql=new R;class k0 extends ye{constructor(t=new Oe,e=new lh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)wo.fromBufferAttribute(e,s-1),To.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=wo.distanceTo(To);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),no.radius+=o,t.ray.intersectsSphere(no)===!1)return;Jl.copy(s).invert(),ps.copy(t.ray).applyMatrix4(Jl);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,r.start),v=Math.min(h.count,r.start+r.count);for(let _=p,m=v-1;_<m;_+=c){const f=h.getX(_),E=h.getX(_+1),x=io(this,t,ps,l,f,E);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(v-1),m=h.getX(p),f=io(this,t,ps,l,_,m);f&&e.push(f)}}else{const p=Math.max(0,r.start),v=Math.min(d.count,r.start+r.count);for(let _=p,m=v-1;_<m;_+=c){const f=io(this,t,ps,l,_,_+1);f&&e.push(f)}if(this.isLineLoop){const _=io(this,t,ps,l,v-1,p);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function io(i,t,e,n,s,o){const r=i.geometry.attributes.position;if(wo.fromBufferAttribute(r,s),To.fromBufferAttribute(r,o),e.distanceSqToSegment(wo,To,_r,Ql)>n)return;_r.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(_r);if(!(l<t.near||l>t.far))return{distance:l,point:Ql.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const tc=new R,ec=new R;class z0 extends k0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)tc.fromBufferAttribute(e,s),ec.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+tc.distanceTo(ec);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ss extends ze{constructor(t,e,n,s,o,r,a,l,c){super(t,e,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _n{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const h=n[s],d=n[s+1]-h,p=(r-h)/d;return(s+p)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new et:new R);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new R,s=[],o=[],r=[],a=new R,l=new pe;for(let p=0;p<=t;p++){const v=p/t;s[p]=this.getTangentAt(v,new R)}o[0]=new R,r[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Te(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(a,v))}r[p].crossVectors(s[p],o[p])}if(e===!0){let p=Math.acos(Te(o[0].dot(o[t]),-1,1));p/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(p=-p);for(let v=1;v<=t;v++)o[v].applyMatrix4(l.makeRotationAxis(s[v],p*v)),r[v].crossVectors(s[v],o[v])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ua extends _n{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new et){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class H0 extends Ua{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Oa(){let i=0,t=0,e=0,n=0;function s(o,r,a,l){i=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let d=(r-o)/c-(a-o)/(c+h)+(a-r)/h,p=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,p*=h,s(r,a,d,p)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const so=new R,xr=new Oa,yr=new Oa,Mr=new Oa;class ch extends _n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(so.subVectors(s[0],s[1]).add(s[0]),c=so);const u=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(so.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=so),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),v<1e-4&&(v=_),m<1e-4&&(m=_),xr.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,v,_,m),yr.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,v,_,m),Mr.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,v,_,m)}else this.curveType==="catmullrom"&&(xr.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),yr.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Mr.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(xr.calc(l),yr.calc(l),Mr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function nc(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*i+e}function V0(i,t){const e=1-i;return e*e*t}function G0(i,t){return 2*(1-i)*i*t}function W0(i,t){return i*i*t}function Ms(i,t,e,n){return V0(i,t)+G0(i,e)+W0(i,n)}function X0(i,t){const e=1-i;return e*e*e*t}function $0(i,t){const e=1-i;return 3*e*e*i*t}function Y0(i,t){return 3*(1-i)*i*i*t}function q0(i,t){return i*i*i*t}function Ss(i,t,e,n,s){return X0(i,t)+$0(i,e)+Y0(i,n)+q0(i,s)}class hh extends _n{constructor(t=new et,e=new et,n=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new et){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ss(t,s.x,o.x,r.x,a.x),Ss(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Z0 extends _n{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ss(t,s.x,o.x,r.x,a.x),Ss(t,s.y,o.y,r.y,a.y),Ss(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class dh extends _n{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ma extends _n{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uh extends _n{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Ms(t,s.x,o.x,r.x),Ms(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fa extends _n{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Ms(t,s.x,o.x,r.x),Ms(t,s.y,o.y,r.y),Ms(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fh extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(nc(a,l.x,c.x,h.x,u.x),nc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new et().fromArray(s))}return this}}var Ao=Object.freeze({__proto__:null,ArcCurve:H0,CatmullRomCurve3:ch,CubicBezierCurve:hh,CubicBezierCurve3:Z0,EllipseCurve:Ua,LineCurve:dh,LineCurve3:ma,QuadraticBezierCurve:uh,QuadraticBezierCurve3:Fa,SplineCurve:fh});class ph extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ao[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Ao[s.type]().fromJSON(s))}return this}}class ic extends ph{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new dh(this.currentPoint.clone(),new et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new uh(this.currentPoint.clone(),new et(t,e),new et(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new hh(this.currentPoint.clone(),new et(t,e),new et(n,s),new et(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new fh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,o,r,a,l),this}absellipse(t,e,n,s,o,r,a,l){const c=new Ua(t,e,n,s,o,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Fo extends Oe{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Te(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/e,u=new R,d=new et,p=new R,v=new R,_=new R;let m=0,f=0;for(let E=0;E<=t.length-1;E++)switch(E){case 0:m=t[E+1].x-t[E].x,f=t[E+1].y-t[E].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[E+1].x-t[E].x,f=t[E+1].y-t[E].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(v)}for(let E=0;E<=e;E++){const x=n+E*h*s,y=Math.sin(x),N=Math.cos(x);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*y,u.y=t[A].y,u.z=t[A].x*N,r.push(u.x,u.y,u.z),d.x=E/e,d.y=A/(t.length-1),a.push(d.x,d.y);const C=l[3*A+0]*y,L=l[3*A+1],w=l[3*A+0]*N;c.push(C,L,w)}}for(let E=0;E<e;E++)for(let x=0;x<t.length-1;x++){const y=x+E*t.length,N=y,A=y+t.length,C=y+t.length+1,L=y+1;o.push(N,A,L),o.push(C,L,A)}this.setIndex(o),this.setAttribute("position",new oe(r,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fo(t.points,t.segments,t.phiStart,t.phiLength)}}class Bo extends Oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new R,h=new et;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class un extends Oe{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],u=[],d=[],p=[];let v=0;const _=[],m=n/2;let f=0;E(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(p,2));function E(){const y=new R,N=new R;let A=0;const C=(e-t)/n;for(let L=0;L<=o;L++){const w=[],S=L/o,P=S*(e-t)+t;for(let k=0;k<=s;k++){const F=k/s,I=F*l+a,V=Math.sin(I),G=Math.cos(I);N.x=P*V,N.y=-S*n+m,N.z=P*G,u.push(N.x,N.y,N.z),y.set(V,C,G).normalize(),d.push(y.x,y.y,y.z),p.push(F,1-S),w.push(v++)}_.push(w)}for(let L=0;L<s;L++)for(let w=0;w<o;w++){const S=_[w][L],P=_[w+1][L],k=_[w+1][L+1],F=_[w][L+1];(t>0||w!==0)&&(h.push(S,P,F),A+=3),(e>0||w!==o-1)&&(h.push(P,k,F),A+=3)}c.addGroup(f,A,0),f+=A}function x(y){const N=v,A=new et,C=new R;let L=0;const w=y===!0?t:e,S=y===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),v++;const P=v;for(let k=0;k<=s;k++){const I=k/s*l+a,V=Math.cos(I),G=Math.sin(I);C.x=w*G,C.y=m*S,C.z=w*V,u.push(C.x,C.y,C.z),d.push(0,S,0),A.x=V*.5+.5,A.y=G*.5*S+.5,p.push(A.x,A.y),v++}for(let k=0;k<s;k++){const F=N+k,I=P+k;y===!0?h.push(I,I+1,F):h.push(I+1,I,F),L+=3}c.addGroup(f,L,y===!0?1:2),f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ko extends un{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new ko(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ba extends ic{constructor(t){super(t),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new ic().fromJSON(s))}return this}}const K0={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=mh(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,u,d,p;if(n&&(o=eg(i,t,o,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let v=e;v<s;v+=e)u=i[v],d=i[v+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return ws(o,r,e,a,l,p,0),r}};function mh(i,t,e,n,s){let o,r;if(s===ug(i,t,e,n)>0)for(o=t;o<e;o+=n)r=sc(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=sc(o,i[o],i[o+1],r);return r&&zo(r,r.next)&&(As(r),r=r.next),r}function pi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(zo(e,e.next)||xe(e.prev,e,e.next)===0)){if(As(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ws(i,t,e,n,s,o,r){if(!i)return;!r&&o&&rg(i,n,s,o);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,o?J0(i,n,s,o):j0(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),As(i),i=c.next,a=c.next;continue}if(i=c,i===a){r?r===1?(i=Q0(pi(i),t,e),ws(i,t,e,n,s,o,2)):r===2&&tg(i,t,e,n,s,o):ws(pi(i),t,e,n,s,o,1);break}}}function j0(i){const t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,l=e.y,c=n.y,h=s<o?s<r?s:r:o<r?o:r,u=a<l?a<c?a:c:l<c?l:c,d=s>o?s>r?s:r:o>r?o:r,p=a>l?a>c?a:c:l>c?l:c;let v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=d&&v.y>=u&&v.y<=p&&ki(s,a,o,l,r,c,v.x,v.y)&&xe(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function J0(i,t,e,n){const s=i.prev,o=i,r=i.next;if(xe(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,h=s.y,u=o.y,d=r.y,p=a<l?a<c?a:c:l<c?l:c,v=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,f=ga(p,v,t,e,n),E=ga(_,m,t,e,n);let x=i.prevZ,y=i.nextZ;for(;x&&x.z>=f&&y&&y.z<=E;){if(x.x>=p&&x.x<=_&&x.y>=v&&x.y<=m&&x!==s&&x!==r&&ki(a,h,l,u,c,d,x.x,x.y)&&xe(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=_&&y.y>=v&&y.y<=m&&y!==s&&y!==r&&ki(a,h,l,u,c,d,y.x,y.y)&&xe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=_&&x.y>=v&&x.y<=m&&x!==s&&x!==r&&ki(a,h,l,u,c,d,x.x,x.y)&&xe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=E;){if(y.x>=p&&y.x<=_&&y.y>=v&&y.y<=m&&y!==s&&y!==r&&ki(a,h,l,u,c,d,y.x,y.y)&&xe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Q0(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!zo(s,o)&&gh(s,n,n.next,o)&&Ts(s,o)&&Ts(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),As(n),As(n.next),n=i=o),n=n.next}while(n!==i);return pi(n)}function tg(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&cg(r,a)){let l=vh(r,a);r=pi(r,r.next),l=pi(l,l.next),ws(r,t,e,n,s,o,0),ws(l,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function eg(i,t,e,n){const s=[];let o,r,a,l,c;for(o=0,r=t.length;o<r;o++)a=t[o]*n,l=o<r-1?t[o+1]*n:i.length,c=mh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(lg(c));for(s.sort(ng),o=0;o<s.length;o++)e=ig(s[o],e);return e}function ng(i,t){return i.x-t.x}function ig(i,t){const e=sg(i,t);if(!e)return t;const n=vh(e,i);return pi(n,n.next),pi(e,e.next)}function sg(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=o&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&ki(r<c?o:n,r,l,c,r<c?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),Ts(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&og(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function og(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function rg(i,t,e,n){let s=i;do s.z===0&&(s.z=ga(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ag(s)}function ag(i){let t,e,n,s,o,r,a,l,c=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,c*=2}while(r>1);return i}function ga(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function lg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ki(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function cg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hg(i,t)&&(Ts(i,t)&&Ts(t,i)&&dg(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||zo(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function zo(i,t){return i.x===t.x&&i.y===t.y}function gh(i,t,e,n){const s=ro(xe(i,t,e)),o=ro(xe(i,t,n)),r=ro(xe(e,n,i)),a=ro(xe(e,n,t));return!!(s!==o&&r!==a||s===0&&oo(i,e,t)||o===0&&oo(i,n,t)||r===0&&oo(e,i,n)||a===0&&oo(e,t,n))}function oo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ro(i){return i>0?1:i<0?-1:0}function hg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&gh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ts(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function dg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function vh(i,t){const e=new va(i.i,i.x,i.y),n=new va(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function sc(i,t,e,n){const s=new va(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function As(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function va(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ug(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class bs{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return bs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];oc(t),rc(n,t);let r=t.length;e.forEach(oc);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,rc(n,e[l]);const a=K0.triangulate(n,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function oc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function rc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Rs extends Oe{constructor(t=new Ba([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:fg;let x,y=!1,N,A,C,L;f&&(x=f.getSpacedPoints(h),y=!0,d=!1,N=f.computeFrenetFrames(h,!1),A=new R,C=new R,L=new R),d||(m=0,p=0,v=0,_=0);const w=a.extractPoints(c);let S=w.shape;const P=w.holes;if(!bs.isClockWise(S)){S=S.reverse();for(let it=0,ut=P.length;it<ut;it++){const D=P[it];bs.isClockWise(D)&&(P[it]=D.reverse())}}const F=bs.triangulateShape(S,P),I=S;for(let it=0,ut=P.length;it<ut;it++){const D=P[it];S=S.concat(D)}function V(it,ut,D){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(ut,D)}const G=S.length,J=F.length;function $(it,ut,D){let Rt,ct,At;const tt=it.x-ut.x,gt=it.y-ut.y,B=D.x-it.x,b=D.y-it.y,M=tt*tt+gt*gt,O=tt*b-gt*B;if(Math.abs(O)>Number.EPSILON){const Y=Math.sqrt(M),j=Math.sqrt(B*B+b*b),q=ut.x-gt/Y,Mt=ut.y+tt/Y,ft=D.x-b/j,vt=D.y+B/j,Yt=((ft-q)*b-(vt-Mt)*B)/(tt*b-gt*B);Rt=q+tt*Yt-it.x,ct=Mt+gt*Yt-it.y;const dt=Rt*Rt+ct*ct;if(dt<=2)return new et(Rt,ct);At=Math.sqrt(dt/2)}else{let Y=!1;tt>Number.EPSILON?B>Number.EPSILON&&(Y=!0):tt<-Number.EPSILON?B<-Number.EPSILON&&(Y=!0):Math.sign(gt)===Math.sign(b)&&(Y=!0),Y?(Rt=-gt,ct=tt,At=Math.sqrt(M)):(Rt=tt,ct=gt,At=Math.sqrt(M/2))}return new et(Rt/At,ct/At)}const rt=[];for(let it=0,ut=I.length,D=ut-1,Rt=it+1;it<ut;it++,D++,Rt++)D===ut&&(D=0),Rt===ut&&(Rt=0),rt[it]=$(I[it],I[D],I[Rt]);const ht=[];let _t,Bt=rt.concat();for(let it=0,ut=P.length;it<ut;it++){const D=P[it];_t=[];for(let Rt=0,ct=D.length,At=ct-1,tt=Rt+1;Rt<ct;Rt++,At++,tt++)At===ct&&(At=0),tt===ct&&(tt=0),_t[Rt]=$(D[Rt],D[At],D[tt]);ht.push(_t),Bt=Bt.concat(_t)}for(let it=0;it<m;it++){const ut=it/m,D=p*Math.cos(ut*Math.PI/2),Rt=v*Math.sin(ut*Math.PI/2)+_;for(let ct=0,At=I.length;ct<At;ct++){const tt=V(I[ct],rt[ct],Rt);at(tt.x,tt.y,-D)}for(let ct=0,At=P.length;ct<At;ct++){const tt=P[ct];_t=ht[ct];for(let gt=0,B=tt.length;gt<B;gt++){const b=V(tt[gt],_t[gt],Rt);at(b.x,b.y,-D)}}}const Xt=v+_;for(let it=0;it<G;it++){const ut=d?V(S[it],Bt[it],Xt):S[it];y?(C.copy(N.normals[0]).multiplyScalar(ut.x),A.copy(N.binormals[0]).multiplyScalar(ut.y),L.copy(x[0]).add(C).add(A),at(L.x,L.y,L.z)):at(ut.x,ut.y,0)}for(let it=1;it<=h;it++)for(let ut=0;ut<G;ut++){const D=d?V(S[ut],Bt[ut],Xt):S[ut];y?(C.copy(N.normals[it]).multiplyScalar(D.x),A.copy(N.binormals[it]).multiplyScalar(D.y),L.copy(x[it]).add(C).add(A),at(L.x,L.y,L.z)):at(D.x,D.y,u/h*it)}for(let it=m-1;it>=0;it--){const ut=it/m,D=p*Math.cos(ut*Math.PI/2),Rt=v*Math.sin(ut*Math.PI/2)+_;for(let ct=0,At=I.length;ct<At;ct++){const tt=V(I[ct],rt[ct],Rt);at(tt.x,tt.y,u+D)}for(let ct=0,At=P.length;ct<At;ct++){const tt=P[ct];_t=ht[ct];for(let gt=0,B=tt.length;gt<B;gt++){const b=V(tt[gt],_t[gt],Rt);y?at(b.x,b.y+x[h-1].y,x[h-1].x+D):at(b.x,b.y,u+D)}}}W(),ot();function W(){const it=s.length/3;if(d){let ut=0,D=G*ut;for(let Rt=0;Rt<J;Rt++){const ct=F[Rt];Dt(ct[2]+D,ct[1]+D,ct[0]+D)}ut=h+m*2,D=G*ut;for(let Rt=0;Rt<J;Rt++){const ct=F[Rt];Dt(ct[0]+D,ct[1]+D,ct[2]+D)}}else{for(let ut=0;ut<J;ut++){const D=F[ut];Dt(D[2],D[1],D[0])}for(let ut=0;ut<J;ut++){const D=F[ut];Dt(D[0]+G*h,D[1]+G*h,D[2]+G*h)}}n.addGroup(it,s.length/3-it,0)}function ot(){const it=s.length/3;let ut=0;yt(I,ut),ut+=I.length;for(let D=0,Rt=P.length;D<Rt;D++){const ct=P[D];yt(ct,ut),ut+=ct.length}n.addGroup(it,s.length/3-it,1)}function yt(it,ut){let D=it.length;for(;--D>=0;){const Rt=D;let ct=D-1;ct<0&&(ct=it.length-1);for(let At=0,tt=h+m*2;At<tt;At++){const gt=G*At,B=G*(At+1),b=ut+Rt+gt,M=ut+ct+gt,O=ut+ct+B,Y=ut+Rt+B;It(b,M,O,Y)}}}function at(it,ut,D){l.push(it),l.push(ut),l.push(D)}function Dt(it,ut,D){Nt(it),Nt(ut),Nt(D);const Rt=s.length/3,ct=E.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);Ct(ct[0]),Ct(ct[1]),Ct(ct[2])}function It(it,ut,D,Rt){Nt(it),Nt(ut),Nt(Rt),Nt(ut),Nt(D),Nt(Rt);const ct=s.length/3,At=E.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);Ct(At[0]),Ct(At[1]),Ct(At[3]),Ct(At[1]),Ct(At[2]),Ct(At[3])}function Nt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function Ct(it){o.push(it.x),o.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return pg(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ao[s.type]().fromJSON(s)),new Rs(n,t.options)}}const fg={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new et(o,r),new et(a,l),new et(c,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],v=t[s*3+2],_=t[o*3],m=t[o*3+1],f=t[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new et(r,1-l),new et(c,1-u),new et(d,1-v),new et(_,1-f)]:[new et(a,1-l),new et(h,1-u),new et(p,1-v),new et(m,1-f)]}};function pg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Xi extends Oe{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new R,d=new R,p=[],v=[],_=[],m=[];for(let f=0;f<=n;f++){const E=[],x=f/n;let y=0;f===0&&r===0?y=.5/e:f===n&&l===Math.PI&&(y=-.5/e);for(let N=0;N<=e;N++){const A=N/e;u.x=-t*Math.cos(s+A*o)*Math.sin(r+x*a),u.y=t*Math.cos(r+x*a),u.z=t*Math.sin(s+A*o)*Math.sin(r+x*a),v.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+y,1-x),E.push(c++)}h.push(E)}for(let f=0;f<n;f++)for(let E=0;E<e;E++){const x=h[f][E+1],y=h[f][E],N=h[f+1][E],A=h[f+1][E+1];(f!==0||r>0)&&p.push(x,y,A),(f!==n-1||l<Math.PI)&&p.push(y,N,A)}this.setIndex(p),this.setAttribute("position",new oe(v,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Co extends Oe{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],l=[],c=[],h=new R,u=new R,d=new R;for(let p=0;p<=n;p++)for(let v=0;v<=s;v++){const _=v/s*o,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(v/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let v=1;v<=s;v++){const _=(s+1)*p+v-1,m=(s+1)*(p-1)+v-1,f=(s+1)*(p-1)+v,E=(s+1)*p+v;r.push(_,m,E),r.push(m,f,E)}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ro extends Oe{constructor(t=new Fa(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new R,l=new R,c=new et;let h=new R;const u=[],d=[],p=[],v=[];_(),this.setIndex(v),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(p,2));function _(){for(let x=0;x<e;x++)m(x);m(o===!1?e:0),E(),f()}function m(x){h=t.getPointAt(x/e,h);const y=r.normals[x],N=r.binormals[x];for(let A=0;A<=s;A++){const C=A/s*Math.PI*2,L=Math.sin(C),w=-Math.cos(C);l.x=w*y.x+L*N.x,l.y=w*y.y+L*N.y,l.z=w*y.z+L*N.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let x=1;x<=e;x++)for(let y=1;y<=s;y++){const N=(s+1)*(x-1)+(y-1),A=(s+1)*x+(y-1),C=(s+1)*x+y,L=(s+1)*(x-1)+y;v.push(N,A,L),v.push(A,C,L)}}function E(){for(let x=0;x<=e;x++)for(let y=0;y<=s;y++)c.x=x/e,c.y=y/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ro(new Ao[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Vt extends es{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ka extends Vt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ho extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class mg extends Ho{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Sr=new pe,ac=new R,lc=new R;class za{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Da,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ac.setFromMatrixPosition(t.matrixWorld),e.position.copy(ac),lc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lc),e.updateMatrixWorld(),Sr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class gg extends za{constructor(){super(new Be(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=bo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class vg extends Ho{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new gg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const cc=new pe,ms=new R,br=new R;class _g extends za{constructor(){super(new Be(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),ms.setFromMatrixPosition(t.matrixWorld),n.position.copy(ms),br.copy(n.position),br.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(br),n.updateMatrixWorld(),s.makeTranslation(-ms.x,-ms.y,-ms.z),cc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc)}}class xg extends Ho{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _g}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class yg extends za{constructor(){super(new eh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Er extends Ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new yg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const hc=new pe;class Mg{constructor(t,e,n=0,s=1/0){this.ray=new Uo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new La,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hc),this}intersectObject(t,e=!0,n=[]){return _a(t,this,n,e),n.sort(dc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)_a(t[s],this,n,e);return n.sort(dc),n}}function dc(i,t){return i.distance-t.distance}function _a(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)_a(o[r],t,e,!0)}}class uc{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class fc extends z0{constructor(t=10,e=10,n=4473924,s=8947848){n=new Kt(n),s=new Kt(s);const o=e/2,r=t/e,a=t/2,l=[],c=[];for(let d=0,p=0,v=-a;d<=e;d++,v+=r){l.push(-a,0,v,a,0,v),l.push(v,0,-a,v,0,a);const _=d===o?n:s;_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3}const h=new Oe;h.setAttribute("position",new oe(l,3)),h.setAttribute("color",new oe(c,3));const u=new lh({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Sg extends gi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ea}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ea);const pc={type:"change"},Ha={type:"start"},_h={type:"end"},ao=new Uo,mc=new Yn,bg=Math.cos(70*Ed.DEG2RAD),we=new R,Ge=2*Math.PI,de={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wr=1e-6;class Eg extends Sg{constructor(t,e=null){super(t,e),this.state=de.NONE,this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hi.ROTATE,MIDDLE:Hi.DOLLY,RIGHT:Hi.PAN},this.touches={ONE:Fi.ROTATE,TWO:Fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Jn,this._lastTargetPosition=new R,this._quat=new Jn().setFromUnitVectors(t.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new uc,this._sphericalDelta=new uc,this._scale=1,this._panOffset=new R,this._rotateStart=new et,this._rotateEnd=new et,this._rotateDelta=new et,this._panStart=new et,this._panEnd=new et,this._panDelta=new et,this._dollyStart=new et,this._dollyEnd=new et,this._dollyDelta=new et,this._dollyDirection=new R,this._mouse=new et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Tg.bind(this),this._onPointerDown=wg.bind(this),this._onPointerUp=Ag.bind(this),this._onContextMenu=Ng.bind(this),this._onMouseWheel=Pg.bind(this),this._onKeyDown=Lg.bind(this),this._onTouchStart=Dg.bind(this),this._onTouchMove=Ig.bind(this),this._onMouseDown=Cg.bind(this),this._onMouseMove=Rg.bind(this),this._interceptControlDown=Ug.bind(this),this._interceptControlUp=Og.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pc),this.update(),this.state=de.NONE}update(t=null){const e=this.object.position;we.copy(e).sub(this.target),we.applyQuaternion(this._quat),this._spherical.setFromVector3(we),this.autoRotate&&this.state===de.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ge:n>Math.PI&&(n-=Ge),s<-Math.PI?s+=Ge:s>Math.PI&&(s-=Ge),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(we.setFromSpherical(this._spherical),we.applyQuaternion(this._quatInverse),e.copy(this.target).add(we),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=we.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new R(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=we.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(ao.origin.copy(this.object.position),ao.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ao.direction))<bg?this.object.lookAt(this.target):(mc.setFromNormalAndCoplanarPoint(this.object.up,this.target),ao.intersectPlane(mc,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>wr||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wr||this._lastTargetPosition.distanceToSquared(this.target)>wr?(this.dispatchEvent(pc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ge/60*this.autoRotateSpeed*t:Ge/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){we.setFromMatrixColumn(e,0),we.multiplyScalar(-t),this._panOffset.add(we)}_panUp(t,e){this.screenSpacePanning===!0?we.setFromMatrixColumn(e,1):(we.setFromMatrixColumn(e,0),we.crossVectors(this.object.up,we)),we.multiplyScalar(t),this._panOffset.add(we)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;we.copy(s).sub(this.target);let o=we.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ge*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ge*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Ge*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Ge*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Ge*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Ge*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ge*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ge*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function wg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Tg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ag(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_h),this.state=de.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Cg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Hi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=de.DOLLY;break;case Hi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=de.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=de.ROTATE}break;case Hi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=de.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=de.PAN}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Ha)}function Rg(i){switch(this.state){case de.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case de.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case de.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Pg(i){this.enabled===!1||this.enableZoom===!1||this.state!==de.NONE||(i.preventDefault(),this.dispatchEvent(Ha),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(_h))}function Lg(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Dg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=de.TOUCH_ROTATE;break;case Fi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=de.TOUCH_PAN;break;default:this.state=de.NONE}break;case 2:switch(this.touches.TWO){case Fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=de.TOUCH_DOLLY_PAN;break;case Fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=de.TOUCH_DOLLY_ROTATE;break;default:this.state=de.NONE}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(Ha)}function Ig(i){switch(this._trackPointer(i),this.state){case de.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case de.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case de.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case de.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=de.NONE}}function Ng(i){this.enabled!==!1&&i.preventDefault()}function Ug(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Og(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Fg extends ah{constructor(){super();const t=new nn;t.deleteAttribute("uv");const e=new Vt({side:ke}),n=new Vt,s=new xg(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const o=new wt(t,e);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);const r=new wt(t,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);const a=new wt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new wt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new wt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new wt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new wt(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new wt(t,Di(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const p=new wt(t,Di(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const v=new wt(t,Di(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const _=new wt(t,Di(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new wt(t,Di(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const f=new wt(t,Di(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Di(i){const t=new Qn;return t.color.setScalar(i),t}const gs=new R;function Qe(i,t,e,n,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;gs.copy(t),gs[n]=0,gs.normalize();const c=.5*r/(r+a),h=1-gs.angleTo(i)/l;return Math.sign(gs[e])===1?h*c:a/(r+a)+c+c*(1-h)}class Ue extends nn{constructor(t=1,e=1,n=1,s=2,o=.1){if(s=s*2+1,o=Math.min(t/2,e/2,n/2,o),super(1,1,1,s,s,s),s===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const a=new R,l=new R,c=new R(t,e,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,v=new R,_=.5/s;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*o,h[m+1]=c.y*Math.sign(a.y)+l.y*o,h[m+2]=c.z*Math.sign(a.z)+l.z*o,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:v.set(1,0,0),d[f+0]=Qe(v,l,"z","y",o,n),d[f+1]=1-Qe(v,l,"y","z",o,e);break;case 1:v.set(-1,0,0),d[f+0]=1-Qe(v,l,"z","y",o,n),d[f+1]=1-Qe(v,l,"y","z",o,e);break;case 2:v.set(0,1,0),d[f+0]=1-Qe(v,l,"x","z",o,t),d[f+1]=Qe(v,l,"z","x",o,n);break;case 3:v.set(0,-1,0),d[f+0]=1-Qe(v,l,"x","z",o,t),d[f+1]=1-Qe(v,l,"z","x",o,n);break;case 4:v.set(0,0,1),d[f+0]=1-Qe(v,l,"x","y",o,t),d[f+1]=1-Qe(v,l,"y","x",o,e);break;case 5:v.set(0,0,-1),d[f+0]=Qe(v,l,"x","y",o,t),d[f+1]=1-Qe(v,l,"y","x",o,e);break}}}function Bg(){const i=document.createElement("canvas");i.width=1472,i.height=1024;const t=i.getContext("2d");t.fillStyle="#317660",t.fillRect(0,0,i.width,i.height);const e=36,n=46,s=32,o=(i.width-e*2)/n,r=(i.height-e*2)/s;t.strokeStyle="rgba(235, 245, 240, 0.22)",t.lineWidth=1;for(let l=0;l<=n;l++){const c=e+l*o;t.beginPath(),t.moveTo(c,e),t.lineTo(c,i.height-e),t.stroke()}for(let l=0;l<=s;l++){const c=e+l*r;t.beginPath(),t.moveTo(e,c),t.lineTo(i.width-e,c),t.stroke()}t.strokeStyle="rgba(245, 250, 248, 0.45)",t.lineWidth=2;for(let l=0;l<=n;l+=5){const c=e+l*o;t.beginPath(),t.moveTo(c,e),t.lineTo(c,i.height-e),t.stroke()}for(let l=0;l<=s;l+=5){const c=e+l*r;t.beginPath(),t.moveTo(e,c),t.lineTo(i.width-e,c),t.stroke()}t.strokeStyle="rgba(255, 255, 255, 0.65)",t.lineWidth=3,t.strokeRect(e,e,i.width-e*2,i.height-e*2),t.fillStyle="rgba(245, 252, 248, 0.85)",t.font='bold 20px "Oswald", sans-serif',t.textAlign="center",t.textBaseline="middle";for(let l=5;l<=40;l+=5)t.fillText(String(l),e+l*o,i.height-e/2);t.font='bold 16px "JetBrains Mono", monospace',t.textAlign="left",t.fillText("HAKIMI · NIGHT VISION MAT · CM",e+8,e-16);const a=new ss(i);return a.colorSpace=Pe,a.anisotropy=8,a}function kg(){const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d"),e=new ss(i);e.colorSpace=Pe;let n="";function s(o="happy",r=!1){const a=`${o}:${r?1:0}`;if(a===n)return;n=a;const l=t.createRadialGradient(128,64,16,128,64,140);l.addColorStop(0,"#0c182c"),l.addColorStop(1,"#060c17"),t.fillStyle=l,t.fillRect(0,0,256,128),t.fillStyle="rgba(120, 235, 255, 0.04)";for(let h=0;h<128;h+=3)t.fillRect(0,h,256,1);t.strokeStyle="#7ef9ff",t.fillStyle="#7ef9ff",t.lineCap="round",t.lineJoin="round",t.shadowColor="#3de8ff",t.shadowBlur=10;const c=r&&o!=="sleep"&&o!=="alert"?"blink":o;if(c==="blink")t.lineWidth=8,t.beginPath(),t.moveTo(46,58),t.lineTo(96,58),t.moveTo(160,58),t.lineTo(210,58),t.stroke(),t.lineWidth=5,t.beginPath(),t.arc(128,86,14,.15*Math.PI,.85*Math.PI),t.stroke();else if(c==="mambo"){const h=(u,d,p)=>{t.beginPath(),t.moveTo(u,d+p*.35),t.bezierCurveTo(u-p,d-p*.3,u-p*.5,d-p,u,d-p*.35),t.bezierCurveTo(u+p*.5,d-p,u+p,d-p*.3,u,d+p*.35),t.fill()};t.fillStyle="#ff7eb6",t.shadowColor="#ff5ea3",h(72,54,24),h(184,54,24),t.fillStyle="rgba(255, 126, 182, 0.45)",t.shadowBlur=0,t.beginPath(),t.ellipse(42,82,13,6,0,0,Math.PI*2),t.ellipse(214,82,13,6,0,0,Math.PI*2),t.fill(),t.strokeStyle="#7ef9ff",t.shadowColor="#3de8ff",t.shadowBlur=8,t.lineWidth=5,t.beginPath(),t.arc(120,88,9,0,Math.PI),t.arc(138,88,9,0,Math.PI),t.stroke()}else c==="pet"?(t.lineWidth=8,t.beginPath(),t.moveTo(52,40),t.lineTo(86,56),t.lineTo(52,72),t.moveTo(204,40),t.lineTo(170,56),t.lineTo(204,72),t.stroke(),t.fillStyle="rgba(255, 126, 182, 0.72)",t.shadowBlur=0,t.beginPath(),t.ellipse(44,84,14,7,0,0,Math.PI*2),t.ellipse(212,84,14,7,0,0,Math.PI*2),t.fill(),t.lineWidth=5,t.shadowBlur=8,t.beginPath(),t.arc(128,84,16,.1*Math.PI,.9*Math.PI),t.stroke()):c==="alert"?(t.lineWidth=7,t.strokeStyle="#ffd166",t.shadowColor="#ffb703",t.beginPath(),t.arc(72,54,22,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(184,54,22,0,Math.PI*2),t.stroke(),t.fillStyle="#ffd166",t.beginPath(),t.arc(72,54,8,0,Math.PI*2),t.arc(184,54,8,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.shadowBlur=0,t.beginPath(),t.arc(68,49,3,0,Math.PI*2),t.arc(180,49,3,0,Math.PI*2),t.fill(),t.strokeStyle="#ffd166",t.beginPath(),t.arc(128,94,8,0,Math.PI*2),t.stroke()):c==="sleep"?(t.lineWidth=6,t.beginPath(),t.arc(72,56,18,.1*Math.PI,.9*Math.PI),t.stroke(),t.beginPath(),t.arc(184,56,18,.1*Math.PI,.9*Math.PI),t.stroke(),t.shadowBlur=0,t.font='bold 24px "JetBrains Mono", monospace',t.fillText("Zzz",194,30)):(t.lineWidth=8,t.beginPath(),t.arc(72,62,22,1.12*Math.PI,1.88*Math.PI),t.stroke(),t.beginPath(),t.arc(184,62,22,1.12*Math.PI,1.88*Math.PI),t.stroke(),t.fillStyle="rgba(255, 130, 175, 0.42)",t.shadowBlur=0,t.beginPath(),t.ellipse(44,82,13,6,0,0,Math.PI*2),t.ellipse(212,82,13,6,0,0,Math.PI*2),t.fill(),t.strokeStyle="#7ef9ff",t.shadowColor="#3de8ff",t.shadowBlur=8,t.lineWidth=5,t.beginPath(),t.arc(120,86,8,.05*Math.PI,.95*Math.PI),t.arc(136,86,8,.05*Math.PI,.95*Math.PI),t.stroke());t.shadowBlur=0,e.needsUpdate=!0}return s("happy",!1),{canvas:i,texture:e,draw:s}}function Ps(i="esp32"){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),n=(o,r,a=5)=>{e.fillStyle="#e6bd53",e.beginPath(),e.arc(o,r,a,0,Math.PI*2),e.fill(),e.fillStyle="#1b2028",e.beginPath(),e.arc(o,r,a*.42,0,Math.PI*2),e.fill()};if(i==="esp32"){e.fillStyle="#1d232f",e.fillRect(0,0,512,256),e.strokeStyle="rgba(95, 112, 138, 0.35)",e.lineWidth=2;for(let o=0;o<15;o++){const r=46+o*28;n(r,18,6),n(r,238,6)}e.strokeStyle="#e5b84b",e.lineWidth=4,e.beginPath(),e.moveTo(46,60),e.lineTo(46,196),e.lineTo(66,196),e.lineTo(66,80),e.lineTo(86,80),e.lineTo(86,196),e.stroke(),e.fillStyle="#dbe4f0",e.font='bold 15px "JetBrains Mono", monospace',e.fillText("ESP32-DEVKIT V1",112,62),e.font='bold 11px "JetBrains Mono", monospace',e.fillStyle="#ffd166",e.fillText("VIN  GND  IO25  IO26  IO27  EN",112,40),e.fillStyle="#7ef9ff",e.fillText("3V3  GND  IO22  IO21  IO19  IO18  IO4  IO2",112,214)}else if(i==="pca9685"){e.fillStyle="#143c70",e.fillRect(0,0,512,256);for(const[o,r]of[[20,20],[492,20],[20,236],[492,236]])n(o,r,10);e.strokeStyle="rgba(255,255,255,0.22)",e.lineWidth=2,e.strokeRect(10,10,492,236),e.fillStyle="#ffffff",e.font='bold 18px "JetBrains Mono", monospace',e.fillText("PCA9685 16-CH 12-BIT PWM",110,224),e.font='13px "JetBrains Mono", monospace',e.fillText("V+  GND",22,165),e.fillText("PWM  V+  GND",380,145)}else if(i==="hcsr04"){e.fillStyle="#165a9c",e.fillRect(0,0,512,256);for(const[o,r]of[[22,22],[490,22],[22,234],[490,234]])n(o,r,9);e.fillStyle="#ffffff",e.font='bold 20px "JetBrains Mono", monospace',e.fillText("HC-SR04",214,34),e.font='14px "JetBrains Mono", monospace',e.fillText("VCC  TRIG  ECHO  GND",168,236)}else i==="buck"?(e.fillStyle="#1a5a92",e.fillRect(0,0,512,256),n(24,24,9),n(488,232,9),e.fillStyle="#ffffff",e.font='bold 18px "JetBrains Mono", monospace',e.fillText("LM2596 BUCK · REF.",142,34),e.font='14px "JetBrains Mono", monospace',e.fillText("IN+  IN-",24,230),e.fillText("OUT+ OUT-",390,230)):(e.fillStyle="#b93232",e.fillRect(0,0,512,256),e.strokeStyle="#e5b84b",e.lineWidth=6,e.beginPath(),e.arc(256,128,72,0,Math.PI*2),e.stroke(),e.fillStyle="#ffffff",e.font='bold 18px "JetBrains Mono", monospace',e.fillText("TTP223 TOUCH",188,236));const s=new ss(t);return s.colorSpace=Pe,s.anisotropy=4,s}function zg(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#2563d4",t.fillRect(0,0,256,256);const e=t.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,255,255,0.05)"),e.addColorStop(.35,"rgba(255,255,255,0.22)"),e.addColorStop(.7,"rgba(0,0,0,0.12)"),e.addColorStop(1,"rgba(0,0,0,0.04)"),t.fillStyle=e,t.fillRect(0,0,256,256),t.fillStyle="#13203a",t.fillRect(0,28,256,36),t.fillStyle="#ffffff",t.font='bold 18px "JetBrains Mono", monospace',t.fillText("18650 3.7V 2600mAh",24,52),t.font='bold 15px "Roboto Condensed", sans-serif',t.fillText("LI-ION · PROTECTED",58,138);const n=new ss(i);return n.colorSpace=Pe,n}function Hg(){const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d");t.fillStyle="#1f2633",t.fillRect(0,0,128,128),t.fillStyle="#8b95a5";for(let n=12;n<120;n+=12)for(let s=12;s<120;s+=12)Math.hypot(s-64,n-64)<52&&(t.beginPath(),t.arc(s,n,2.5,0,Math.PI*2),t.fill());t.strokeStyle="#c8d0dc",t.lineWidth=6,t.beginPath(),t.arc(64,64,58,0,Math.PI*2),t.stroke();const e=new ss(i);return e.colorSpace=Pe,e}const xt={cream:new Vt({color:16052192,roughness:.36,metalness:.04}),creamWarm:new Vt({color:15459537,roughness:.42,metalness:.04}),amber:new Vt({color:16171079,roughness:.32,metalness:.06}),amberDeep:new Vt({color:14918955,roughness:.35,metalness:.08}),navy:new Vt({color:1981020,roughness:.4,metalness:.12}),servoBlue:new Vt({color:1590136,roughness:.32,metalness:.08}),brass:new Vt({color:13936196,roughness:.25,metalness:.85}),gold:new Vt({color:15253076,roughness:.22,metalness:.9}),silver:new Vt({color:14015459,roughness:.22,metalness:.88}),darkSteel:new Vt({color:3883597,roughness:.35,metalness:.72}),darkPlastic:new Vt({color:2106671,roughness:.55,metalness:.1}),rubber:new Vt({color:1777188,roughness:.82,metalness:.02}),greenTerm:new Vt({color:2071160,roughness:.38,metalness:.05}),whiteHorn:new Vt({color:16250350,roughness:.3,metalness:.02})};function kt(i,t,e,n,s,o=3){const r=new wt(new Ue(i,t,e,o,n),s.clone());return r.castShadow=!0,r.receiveShadow=!0,r}function ce(i,t,e,n,s){const o=new wt(new un(i,t,e,n),s.clone());return o.castShadow=!0,o.receiveShadow=!0,o}function mi(i=.16){const t=new Ht,e=ce(i,i,i*.65,12,xt.silver);t.add(e);const n=kt(i*1.15,i*.22,i*.22,.02,xt.darkSteel,1);n.position.y=i*.3;const s=kt(i*.22,i*.22,i*1.15,.02,xt.darkSteel,1);return s.position.y=i*.3,t.add(n,s),t}function Ln(i,t=.22,e=2106671,n=.42){const s=new Ht,o=kt(i*t,.2,t,.03,new Vt({color:e,roughness:.5}),1);o.position.y=.1,s.add(o);const r=new nn(.055,n,.055);for(let a=0;a<i;a++){const l=new wt(r,xt.gold.clone());l.position.set((a-(i-1)/2)*t,.1+n/2,0),l.castShadow=!0,s.add(l)}return s}function xa(i=.34,t=.78){const e=new Ht,n=ce(i,i,t,18,xt.darkPlastic);n.position.y=t/2;const s=ce(i*.88,i*.88,.04,18,xt.silver);s.position.y=t+.01;const o=kt(i*.3,t*.92,.06,.01,xt.whiteHorn,1);return o.position.set(0,t/2,i*.96),e.add(n,s,o),e}function xh(i,t){const e=t/2,n=new Ba;return n.absarc(0,0,e,0,Math.PI,!1),n.lineTo(-e,-i),n.absarc(0,-i,e,Math.PI,Math.PI*2,!1),n.lineTo(e,0),n}function Vg(){const i=new Ht,t=kt(8.2,.34,13.8,.14,xt.cream,3);i.add(t);const e=kt(4.8,.06,8.6,.06,xt.creamWarm,2);e.position.y=.16,i.add(e);const n=[];for(const h of[-1,1]){const u=kt(.42,.48,12.6,.14,xt.amber,2);u.position.set(h*4.05,.1,0),u.userData.baseX=h*4.05,u.userData.side=h,i.add(u),n.push(u)}const s=[[-3.4,5.6],[3.4,5.6],[-3.4,1.5],[3.4,1.5],[-3.4,-2.5],[3.4,-2.5],[-3.4,-5.8],[3.4,-5.8]],o=[],r=[];for(const[h,u]of s){const d=ce(.22,.22,1.8,6,xt.brass);d.position.set(h,1.05,u),d.userData.baseY=1.05;const p=mi(.16);p.position.set(h,1.98,u),p.userData.baseY=1.98,i.add(d,p),o.push(d),r.push(p)}const a=new Ht;a.position.set(0,.55,-6.75);const l=kt(.62,1.3,.62,.22,xt.cream,2);l.position.set(0,.55,-.25),l.rotation.x=-.38;const c=kt(.72,1.15,.72,.28,xt.amber,2);return c.position.set(0,1.48,-.72),c.rotation.x=-.62,a.add(l,c),i.add(a),{group:i,tailPivot:a,rails:n,standoffs:o,screws:r}}function Gg(){const i=new Ht,t=kt(7.8,2.35,11.4,.95,xt.cream,4);t.position.set(0,2.55,-.45),i.add(t);const e=kt(2.2,.22,9.4,.1,xt.amber,2);e.position.set(0,3.68,-.5),i.add(e);for(const o of[-1,1]){const r=kt(.55,1.35,8.8,.25,xt.creamWarm,3);r.position.set(o*3.85,2.05,-.4),i.add(r);for(let a=0;a<3;a++){const l=kt(.14,.55,.34,.05,xt.navy,1);l.position.set(o*4.12,2.1,1.6-a*.9),l.rotation.x=.25,i.add(l)}}const n=ce(.42,.42,.08,16,xt.amberDeep);n.position.set(0,3.79,-3.2),i.add(n);for(const[o,r]of[[-.45,-3.72],[-.16,-3.88],[.16,-3.88],[.45,-3.72]]){const a=ce(.14,.14,.08,12,xt.amberDeep);a.position.set(o,3.79,r),i.add(a)}const s=kt(5.6,.7,1.2,.3,xt.navy,3);return s.position.set(0,2.05,5.25),i.add(s),i}function gc(){const i=new Ht,t=kt(1.22,2.22,2.26,.12,xt.servoBlue,2);i.add(t);const e=kt(1.26,.24,3.24,.06,xt.servoBlue,2);e.position.y=.56,i.add(e);for(const c of[-1.42,1.42]){const h=mi(.12);h.position.set(0,.7,c),i.add(h)}const n=ce(.56,.58,.48,20,xt.servoBlue);n.position.set(0,1.28,.45);const s=ce(.28,.28,.48,14,xt.servoBlue);s.position.set(0,1.28,-.15),i.add(n,s);const o=ce(.22,.22,.28,16,xt.brass);o.position.set(0,1.62,.45);const r=kt(.45,.16,1.4,.07,xt.whiteHorn,2);r.position.set(0,1.72,.15);const a=mi(.11);return a.position.set(0,1.82,.45),i.add(o,r,a),[4861467,14034984,16219904].forEach((c,h)=>{const u=ce(.055,.055,.55,8,new Vt({color:c,roughness:.5}));u.rotation.x=Math.PI/2,u.position.set((h-1)*.12,-.75,-1.35),i.add(u)}),i}function Wg(i){const t=new Ht,e=xh(Cn,1.38),n=new Rs(e,{depth:.44,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2,curveSegments:14});n.rotateY(Math.PI/2),n.translate(-.22,0,0);const s=new wt(n,xt.cream.clone());s.castShadow=!0,s.receiveShadow=!0,t.add(s);const o=kt(.08,Cn*.56,.44,.04,xt.amber,2);o.position.set(i*.25,-Cn*.5,0),t.add(o);const r=ce(.24,.24,.86,12,xt.brass);r.rotation.z=Math.PI/2,r.position.set(0,0,0),t.add(r);const a=ce(.24,.24,1.48,12,xt.brass);return a.rotation.z=Math.PI/2,a.position.set(i*.08,-Cn,0),t.add(a),t}function Xg(i){const t=new Ht,e=ys-.96,n=xh(e,.86),s=new Rs(n,{depth:.38,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2,curveSegments:14});s.rotateY(Math.PI/2),s.translate(-.19,0,0);const o=new wt(s,xt.navy.clone());o.castShadow=!0,o.receiveShadow=!0,t.add(o);const r=kt(.94,.74,1.38,.26,xt.rubber,3);r.position.set(0,-ys+.37,.14),t.add(r);const a=kt(.58,.22,.3,.08,xt.amber,2);a.position.set(0,-ys+.25,.74),t.add(a);const l=mi(.15);return l.rotation.z=i>0?-Math.PI/2:Math.PI/2,l.position.set(i*.28,0,0),t.add(l),t}const yh=i=>-1.24+i*.88,_o=.18,vc=.23;function $g(){const i=new Ht,t=kt(4.8,.2,2.6,.06,new Vt({map:Ps("pca9685"),roughness:.42}),2);i.add(t);const e=[];for(const[l,c]of[[-2.15,-1.05],[2.15,-1.05],[-2.15,1.05],[2.15,1.05]]){const h=mi(.13);h.position.set(l,.14,c),h.userData.baseY=.14,i.add(h),e.push(h)}const n=kt(.82,.68,1.16,.08,xt.greenTerm,2);n.position.set(-1.85,.44,0),i.add(n);for(const l of[-.28,.28]){const c=mi(.14);c.position.set(-1.85,.79,l),i.add(c)}const s=xa(.32,.75);s.position.set(-1.1,.1,-.55),i.add(s);const o=kt(.75,.14,.55,.02,xt.darkPlastic,1);o.position.set(.25,.16,-.35),i.add(o);const r=[];for(let l=0;l<4;l++){const c=new Ht,h=yh(l),u=Ln(4,_o,16171079,.36);u.position.set(h,.1,.45);const d=Ln(4,_o,13187899,.36);d.position.set(h,.1,.68);const p=Ln(4,_o,2106671,.36);p.position.set(h,.1,.91),c.add(u,d,p),i.add(c),r.push(c)}const a=Ln(6,.18,2106671,.38);return a.rotation.y=Math.PI/2,a.position.set(2.25,.1,0),i.add(a),{group:i,screws:e,headerBanks:r}}function Yg(){const i=new Ht,t=kt(5.4,.22,2.8,.07,new Vt({map:Ps("esp32"),roughness:.42}),2);i.add(t);const e=kt(1.75,.34,1.75,.06,xt.silver,2);e.position.set(.9,.28,0),i.add(e);const n=kt(.5,.12,.5,.02,xt.darkPlastic,1);n.position.set(-1.35,.16,.2);const s=kt(.55,.16,.42,.02,xt.darkPlastic,1);s.position.set(-.6,.18,-.55),i.add(n,s);for(const l of[-.75,.75]){const c=kt(.36,.16,.28,.03,xt.silver,1);c.position.set(-2.15,.18,l),i.add(c)}const o=kt(.7,.34,.84,.07,xt.silver,2);o.position.set(-2.5,.26,0);const r=Ln(15,.26,2106671,.4);r.position.set(0,.11,-1.18);const a=Ln(15,.26,2106671,.4);return a.position.set(0,.11,1.18),i.add(o,r,a),i}function qg(){const i=new Ht,t=kt(6.4,3.8,1.8,.55,xt.cream,4);i.add(t);const e=kt(5.2,1.55,.75,.35,xt.creamWarm,3);e.position.set(0,-1.05,.65),i.add(e);const n=new Ba;n.moveTo(-.55,0),n.quadraticCurveTo(-.7,1.35,0,1.95),n.quadraticCurveTo(.7,1.35,.55,0),n.closePath();const s=new Rs(n,{depth:.5,bevelEnabled:!0,bevelThickness:.14,bevelSize:.14,bevelSegments:3}),o=new Ht,r=new wt(s,xt.cream.clone());r.castShadow=!0;const a=kt(.55,1.15,.16,.15,xt.amber,2);a.position.set(0,.9,.54),o.add(r,a),o.position.set(2.55,1.6,-.25),o.rotation.z=-.24;const l=new Ht,c=new wt(s,xt.cream.clone());c.castShadow=!0;const h=kt(.55,1.15,.16,.15,xt.amber,2);h.position.set(0,.9,.54),l.add(c,h),l.position.set(-2.55,1.6,-.25),l.rotation.z=.24,i.add(o,l);const u=kg(),d=kt(4.5,2.35,.3,.14,xt.darkPlastic,2);d.position.set(0,.45,.85);const p=new wt(new ns(3.95,1.98),new Qn({map:u.texture}));p.position.set(0,.45,1.01);const v=kt(4.3,2.25,.15,.04,xt.servoBlue,1);v.position.set(0,.45,-.82);const _=Ln(4,.2,2106671,.34);_.rotation.x=-Math.PI/2,_.position.set(0,-.58,-.92),i.add(d,p,v,_);for(const[m,f]of[[-1.9,1.35],[1.9,1.35],[-1.9,-.45],[1.9,-.45]]){const E=mi(.11);E.rotation.x=Math.PI/2,E.position.set(m,f,1),i.add(E)}return{group:i,earL:o,earR:l,oledFace:u,oledScreen:p}}function Zg(){const i=new Ht,t=kt(4.4,1.5,.22,.05,new Vt({map:Ps("hcsr04"),roughness:.42}),2);i.add(t);const e=Hg();for(const l of[-1,1]){const c=ce(.58,.58,.95,24,xt.silver);c.rotation.x=Math.PI/2,c.position.set(l*1.25,0,.48);const h=new wt(new Bo(.49,20),new Qn({map:e}));h.position.set(l*1.25,0,.96),i.add(c,h)}const n=kt(.75,.28,.22,.1,xt.silver,2);n.position.set(0,.48,.18),i.add(n);const s=Ln(4,.22,2106671,.36);s.rotation.x=-Math.PI/2,s.position.set(0,-.62,-.15),i.add(s);const o=new ko(4.2,22,24,1,!0);o.translate(0,-11,0),o.rotateX(-Math.PI/2);const r=new Qn({color:15297357,transparent:!0,opacity:.22,side:ln,depthWrite:!1}),a=new wt(o,r);return a.position.set(0,0,.95),a.userData.isCone=!0,a.visible=!1,i.add(a),{group:i,beamCone:a}}function Kg(){const i=new Ht,t=kt(1.6,.2,1.6,.06,new Vt({map:Ps("ttp223"),roughness:.4}),2),e=ce(.55,.55,.06,20,xt.gold);e.position.y=.11;const n=kt(.28,.1,.2,.02,xt.darkPlastic,1);n.position.set(0,.12,.55);const s=Ln(3,.2,2106671,.3);return s.rotation.x=-Math.PI/2,s.position.set(0,0,-.78),i.add(t,e,n,s),i}function jg(){const i=new Ht,t=new Ht;t.position.set(-1.1,0,1.05),t.userData.basePos=t.position.clone();const e=ce(.66,.66,.92,24,xt.darkPlastic);e.position.set(0,.68,0);const n=ce(.52,.52,.04,20,xt.darkSteel);n.position.set(0,1.15,0);const s=ce(.13,.13,.06,12,xt.rubber);s.position.set(0,1.16,0),t.add(e,n,s);const o=new Ht;o.position.set(3.54,0,3.44),o.userData.basePos=o.position.clone();const r=new Vt({color:14690344,emissive:0,emissiveIntensity:0,roughness:.18,metalness:.05}),a=new wt(new Xi(.42,18,18),r);a.position.set(0,.8,0);const l=ce(.46,.46,.26,18,r);l.position.set(0,.54,0);const c=ce(.48,.52,.25,16,xt.darkPlastic);c.position.set(0,.35,0);const h=kt(.22,.22,.65,.08,new Vt({color:14600348,roughness:.5}),2);h.position.set(-.55,.35,-.5);const u=kt(.24,.24,.07,.02,new Vt({color:13183530}),1);u.position.set(-.55,.35,-.65);const d=kt(.24,.24,.07,.02,new Vt({color:13183530}),1);d.position.set(-.55,.35,-.52);const p=kt(.24,.24,.07,.02,new Vt({color:7028251}),1);return p.position.set(-.55,.35,-.39),o.add(a,l,c,h,u,d,p),i.add(t,o),{group:i,ledMat:r,buzzerSub:t,ledSub:o}}function Jg(){const i=new Ht,t=kt(4.35,1.55,7.25,.18,xt.darkPlastic,3);t.position.set(0,2.52,-3.6),t.userData.baseY=2.52;const e=ce(.14,.14,.26,12,new Vt({color:14034984,roughness:.35}));e.position.set(-1.5,-.52,3.6);const n=ce(.14,.14,.26,12,xt.darkPlastic);n.position.set(-1.1,-.52,3.6),t.add(e,n),i.add(t);const s=new Vt({map:zg(),roughness:.28,metalness:.12}),o=[];for(const m of[-1.02,1.02]){const f=new Ht,E=ce(.9,.9,6.5,22,s);E.rotation.x=Math.PI/2;const x=ce(.45,.45,.14,16,xt.silver);x.rotation.x=Math.PI/2,x.position.set(0,0,3.28);const y=ce(.84,.84,.08,18,xt.whiteHorn);y.rotation.x=Math.PI/2,y.position.set(0,0,3.24),f.add(E,x,y),f.position.set(m,2.84,-3.6),f.userData.baseY=2.84,i.add(f),o.push(f)}const r=new Ht,a=kt(2.5,.18,1.8,.05,new Vt({map:Ps("buck"),roughness:.42}),2),l=kt(.82,.56,.82,.08,xt.darkSteel,2);l.position.set(.1,.36,.15);const c=kt(.48,.48,.36,.04,xt.servoBlue,1);c.position.set(-.68,.32,-.45);const h=ce(.11,.11,.1,12,xt.brass);h.position.set(-.68,.58,-.45);const u=xa(.24,.55);u.position.set(.82,.09,-.48);const d=xa(.24,.55);d.position.set(.82,.09,.48),r.add(a,l,c,h,u,d),r.position.set(-2.45,.36,-4.15),r.userData.baseY=.36,i.add(r);const p=new Ht;p.position.set(-3.75,.44,-1.8),p.userData.baseY=.44;const v=kt(.82,.52,1.42,.08,xt.darkPlastic,2),_=kt(.42,.35,.45,.06,xt.silver,1);return _.position.set(0,.34,.18),p.add(v,_),i.add(p),{group:i,holder:t,cells:o,buckGroup:r,swGroup:p,swKnob:_}}function Qg(){const i=new Ht,t={};function e(c){const h=new ph;let u=c[0];for(let d=1;d<c.length-1;d++){const p=c[d-1],v=c[d],_=c[d+1],m=Math.min(.28,p.distanceTo(v)*.38,v.distanceTo(_)*.38),f=v.clone().lerp(p,m/p.distanceTo(v)),E=v.clone().lerp(_,m/v.distanceTo(_));h.add(new ma(u,f)),h.add(new Fa(f,v,E)),u=E}return h.add(new ma(u,c.at(-1))),h}function n(c,h,u,d=!0,p=!0,v={}){for(const m of h){const f=u.map((N,A)=>{var L;const C=((L=m.offsets)==null?void 0:L[A])??(A===u.length-1&&m.endOffset||m.offset);return new R(N[0]+C[0],N[1]+C[1],N[2]+C[2])}),E=e(f),x=new Ro(E,Math.max(32,Math.ceil(E.getLength()*5)),m.radius||.052,8,!1),y=new wt(x,new Vt({color:m.color,roughness:.44}));y.castShadow=!0,y.userData.isWireTube=!0,y.userData.fullDrawCount=x.index.count,c.add(y)}function _(m,f){const E=f==="end",x=h.map(C=>{var L;return((L=C.offsets)==null?void 0:L[E?u.length-1:0])??(E&&C.endOffset||C.offset)}),y=C=>Math.max(...x.map(L=>L[C]))-Math.min(...x.map(L=>L[C])),N=v[f]==="top",A=kt(y(0)+.16,N?.26:.24,y(2)+.16,.035,xt.darkPlastic,1);A.position.set(m[0],m[1]-(N?.105:0),m[2]),A.userData.plugRole=f,c.add(A)}d&&_(u[0],"start"),p&&_(u.at(-1),"end")}{const c=new Ht;n(c,[{color:14034984,offset:[0,0,0],radius:.07}],[[-1.5,2,.04],[-1.58,2,.23],[-2.92,1.84,.23],[-3.75,.58,-.96],[-3.75,.58,-1.12]]),n(c,[{color:14034984,offset:[0,0,0],radius:.07}],[[-3.75,.56,-2.52],[-3.95,.54,-3.04],[-3.95,.53,-3.55],[-3.66,.53,-3.55]]),n(c,[{color:2106671,offset:[0,0,0],radius:.064}],[[-1.1,2,.04],[-1.1,1.89,.48],[-2.2,.47,.5],[-2.24,.47,-2.56],[-2.67,.9,-3.05],[-3.78,.96,-3.24],[-4.17,.92,-4.8],[-4.17,.55,-4.94],[-3.65,.55,-4.94]],!0,!1),n(c,[14034984,2106671].map((h,u)=>{const d=u===0?-1:1;return{color:h,radius:.052,offsets:[[0,0,d*.14],[-d*.1,0,d*.1],[-d*.1,d*.115,0],[0,d*.1,0],[0,d*.1,0],[0,d*.1,d*.08],[0,d*.08,d*.24],[0,0,d*.28]]}}),[[-1.27,.53,-4.3],[-1,.53,-4.3],[-.93,.58,-3.12],[-2.97,.53,-2.95],[-2.97,.53,2.3],[-2.83,.61,2.73],[-2.62,.92,3.2],[-2.25,.92,3.2]],!1,!1),n(c,[14034984,2106671].map((h,u)=>{const d=u===0?-1:1;return{color:h,radius:.046,offsets:[[0,0,d*.13],[0,0,d*.13],[0,d*.12,0],[0,d*.12,0],[0,d*.12,d*.11],[0,0,d*.13],[0,0,d*.13],[0,0,d*.13],[0,0,d*.13]]}}),[[-1.27,.85,-3.44],[-.63,.86,-3.44],[-.41,.71,-2.84],[-.49,.67,.52],[-1.7,.7,1.04],[-1.9,.9,1.49],[-1.9,2.84,1.49],[-1.18,2.84,1.49],[-1.18,2.47,1.49]],!1,!0,{end:"top"}),c.userData={wireId:"wire_power"},i.add(c),t.wire_power=c}{const c=new Ht;n(c,[14034984,2106671,16032353,2792847].map((u,d)=>({color:u,offset:[0,0,(d-1.5)*.26],endOffset:[0,0,(d-1.5)*.18]})),[[1.18,2.47,1.23],[1.18,2.9,1.23],[1.77,2.9,1.23],[2.72,1.72,2.91],[2.72,1.52,3.02],[2.25,1.52,3.02],[2.25,1.07,3.02]],!0,!0,{start:"top",end:"top"}),c.userData={wireId:"wire_i2c_driver"},i.add(c),t.wire_i2c_driver=c}{const c=new Ht;n(c,[14034984,2106671,16032353,2792847].map((h,u)=>({color:h,offset:[0,0,(u-1.5)*.18],endOffset:[(u-1.5)*.2,0,0]})),[[2.72,1.72,2.91],[2.54,3.03,3.31],[2.16,3.05,4.86],[1.42,3.02,5.48],[-.58,2.98,5.3],[-.58,.9,5.23],[0,.87,5.13]],!1,!0),c.userData={wireId:"wire_i2c_oled"},i.add(c),t.wire_i2c_oled=c}{const c=new Ht,h=[{side:-1,rear:!0},{side:-1,rear:!1},{side:1,rear:!1},{side:1,rear:!0}];for(const[u,{side:d,rear:p}]of h.entries())for(let v=0;v<2;v++){const _=u*2+v,m=yh(Math.floor(_/4))+(_%4-1.5)*_o,E=d*((p?2.72:2.22)+v*.24),x=(p?5:4.51)+v*.23,y=(p?-4.64:4.09)+v*.34,N=p?d<0?1.32:.64:1.02,A=d*(3.74+v*.12),C=(p?1.42:2.14)+v*.32,L=[[m,1.03,3.88],[m,C,3.88],[m,C,x],[E,C,x],[E,N,x-.13],[E,N,y],[A,N,y],[A,.58,y]];n(c,[16219904,14034984,4861467].map((w,S)=>{const P=S-1;return{color:w,radius:.027,offsets:[[0,0,P*vc],[0,-P*.123,P*vc],[0,-P*.123,P*.09],[0,-P*.123,P*.09],[P*.095,-P*.072,P*.09],[P*.095,-P*.072,P*.09],[0,-P*.074,P*.13],[0,0,P*.13]]}}),L,!0,!0,{start:"top"})}c.userData={wireId:"wire_servos"},i.add(c),t.wire_servos=c}{const c=new Ht;n(c,[14034984,3835647,16171079,2106671].map((h,u)=>({color:h,offset:[0,0,(u-1.5)*.26],endOffset:[(u-1.5)*.22,0,0]})),[[1.18,2.47,.19],[1.18,2.83,.19],[2.92,2.64,.65],[3.12,1.72,3.73],[3.11,1.71,5.98],[2.78,.62,6.85],[2.46,-.23,7.18],[.64,-.22,7.24],[0,-.22,6.77]],!0,!0,{start:"top"}),c.userData={wireId:"wire_us"},i.add(c),t.wire_us=c}{const c=new Ht;n(c,[{color:14034984,offset:[-.12,0,0]},{color:15087942,offset:[0,0,0]},{color:2106671,offset:[.12,0,0]}],[[1.18,2.47,-.72],[1.18,2.84,-.72],[1.92,2.85,.43],[2.52,2.86,3.22],[1.78,3.41,4.64],[0,3.41,4.94],[0,3.41,5.26]]),c.userData={wireId:"wire_touch"},i.add(c),t.wire_touch=c}{const c=new Ht;n(c,[{color:10182117,offset:[0,0,-.07]},{color:2106671,offset:[0,0,.07]}],[[-1.18,2.47,.06],[-1.18,2.8,.06],[-2.12,2.8,.19],[-2.06,.63,1.05],[-1.72,.43,1.05]]),c.userData={wireId:"wire_buzzer"},i.add(c),t.wire_buzzer=c}{const c=new Ht;n(c,[{color:16760331,offset:[0,0,0]}],[[1.18,2.47,.84],[1.18,2.88,.84],[2.3,2.84,.92],[3.32,1.55,2.25],[3.26,.52,2.69],[3,.35,2.64]],!0,!1),n(c,[{color:16760331,offset:[0,0,0],radius:.045}],[[2.99,.35,3.26],[3.12,.35,3.32],[3.09,.35,3.42]],!1,!1),n(c,[{color:2106671,offset:[0,0,0]}],[[3.54,.34,2.96],[3.46,.61,2.62],[3.2,1.46,2.38],[2.35,2.88,.65],[1.18,2.82,.58],[1.18,2.47,.58]],!1,!0),c.userData={wireId:"wire_led"},i.add(c),t.wire_led=c}const s=new Ht,o=[16032353,2792847,14034984,3835647,16171079,10182117,15087942,2106671],r=.36,a=6.6;o.forEach((c,h)=>{const u=(h-(o.length-1)/2)*r,d=Math.sin(h*.85)*.14,p=new ch([new R(-a/2,.08,u),new R(-a*.18,.08,u+d),new R(a*.18,.08,u-d),new R(a/2,.08,u)]),v=new wt(new Ro(p,20,.065,8,!1),new Vt({color:c,roughness:.45}));v.castShadow=!0,s.add(v)});const l=o.length*r+.12;for(const c of[-a/2,a/2]){const h=kt(.54,.28,l,.05,xt.darkPlastic,1);h.position.set(c,.14,0),s.add(h);for(let u=0;u<o.length;u++){const d=(u-(o.length-1)/2)*r,p=kt(.24,.05,.05,.01,xt.gold,1);p.position.set(c+(c<0?-.34:.34),.14,d),s.add(p)}}return s.visible=!1,i.add(s),{wiresGroup:i,wireGroups:t,matHarness:s}}function tv(){const i=new Ht,t=kt(1.65,.32,.92,.08,xt.navy,2);t.position.set(0,-.46,0);const e=kt(1.88,1.05,.88,.18,xt.darkSteel,3);e.position.set(0,.08,0);const n=kt(1.72,.14,.72,.05,xt.amber,2);n.position.set(0,.62,0);const s=kt(1.7,.88,.12,.03,xt.servoBlue,1);s.position.set(0,.06,-.48);const o=kt(.95,.18,.18,.02,xt.darkPlastic,1);o.position.set(0,-.22,-.52);const r=ce(.47,.51,.42,28,xt.darkPlastic);r.rotation.x=Math.PI/2,r.position.set(0,.08,.54);const a=ce(.43,.43,.07,28,xt.gold);a.rotation.x=Math.PI/2,a.position.set(0,.08,.74);const l=ce(.36,.39,.18,28,xt.darkSteel);l.rotation.x=Math.PI/2,l.position.set(0,.08,.78);const c=new Vt({color:730432,emissive:671074,emissiveIntensity:.45,roughness:.08,metalness:.92}),h=new wt(new Xi(.31,24,16,0,Math.PI*2,0,Math.PI*.42),c);h.rotation.x=Math.PI/2,h.position.set(0,.08,.74);const u=new wt(new Bo(.08,16),new Qn({color:9684477,transparent:!0,opacity:.65}));u.position.set(.11,.19,.98);const d=new Vt({color:4132888,emissive:16723532,emissiveIntensity:.55,roughness:.2,metalness:.1}),p=[[-.64,.28],[.64,.28],[-.64,-.14],[.64,-.14]];for(const[x,y]of p){const N=ce(.11,.12,.08,14,xt.darkPlastic);N.rotation.x=Math.PI/2,N.position.set(x,y,.45);const A=new wt(new Xi(.08,12,12),d);A.position.set(x,y,.48),i.add(N,A)}const v=new Vt({color:16171079,emissive:16171079,emissiveIntensity:.8,roughness:.18,metalness:.1}),_=new wt(new Xi(.095,12,12),v);_.position.set(.62,.69,.16);const m=new ko(5.6,18,32,1,!0);m.translate(0,-9,0),m.rotateX(-Math.PI/2);const f=new Qn({color:16633954,transparent:!0,opacity:.16,side:ln,depthWrite:!1}),E=new wt(m,f);return E.position.set(0,.08,.96),E.userData.isCone=!0,E.visible=!1,i.add(t,e,n,s,o,r,a,l,h,u,_,E),{group:i,fovCone:E,statusLedMat:v,irMat:d}}const Ji=i=>Math.max(0,Math.min(1,i)),Xn=i=>1-Math.pow(1-Ji(i),3),_c=i=>{const t=Ji(i);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},wn=i=>{const t=Ji(i),e=1.70158;return 1+(e+1)*Math.pow(t-1,3)+e*Math.pow(t-1,2)},ve=(i,t,e)=>Ji((i-t)/Math.max(1e-4,e-t));function tn(i,t,e){return i+(t-i)*e}const An=.16;function $n(i,t=An){i.updateMatrixWorld(!0);const e=new Un,n=new Un;if(i.traverse(s=>{var o;!s.isMesh||!s.visible||(o=s.userData)!=null&&o.isCone||(s.geometry.boundingBox||s.geometry.computeBoundingBox(),n.copy(s.geometry.boundingBox).applyMatrix4(s.matrixWorld),e.union(n))}),!e.isEmpty()){const s=t-e.min.y;return i.position.y+=s,i.updateMatrixWorld(!0),s}return 0}function ev(){const i=new Ht,t=new Ht;t.position.set(0,We,0),i.add(t);const e={},{group:n,tailPivot:s,rails:o,standoffs:r,screws:a}=Vg();n.userData={partId:"chassis",step:2,assembledPos:new R(0,0,0),matPos:new R(-14.8,0,-3.5),explodeOffset:new R(0,-.7,0)},t.add(n),e.chassis=n;const l=new Ht,c=[{key:"fl",x:4.35,z:4.8,side:1},{key:"fr",x:-4.35,z:4.8,side:-1},{key:"rl",x:4.35,z:-4.8,side:1},{key:"rr",x:-4.35,z:-4.8,side:-1}],h=[];for(const B of c){const b=gc();b.rotation.z=B.side>0?-Math.PI/2:Math.PI/2;const M=B.x-B.side*.65;b.position.set(M,-.15,B.z),b.userData.baseX=M,b.userData.basePos=b.position.clone(),b.userData.baseRot=b.rotation.clone(),b.userData.side=B.side,l.add(b),h.push(b)}l.userData={partId:"servos_hip",step:2,assembledPos:new R(0,0,0),matPos:new R(-3.2,0,.4),explodeOffset:new R(0,.35,0)},t.add(l),e.servos_hip=l;const u=new Ht,d={};for(const B of c){const b=new Ht,M=B.x+B.side*.45;b.position.set(M,-.15,B.z),b.userData.baseX=M,b.userData.basePos=b.position.clone(),b.userData.baseRot=b.rotation.clone(),b.userData.side=B.side;const O=new Ht,Y=Wg(B.side);O.add(Y);const j=gc();j.scale.setScalar(.76),j.rotation.z=B.side>0?-Math.PI/2:Math.PI/2,j.position.set(-B.side*.88,-Cn,0),O.add(j);const q=new Ht,Mt=B.side*.62;q.position.set(Mt,-Cn,0),q.userData.baseX=Mt,q.userData.side=B.side;const ft=Xg(B.side);q.add(ft),O.add(q),b.add(O),u.add(b),d[B.key]={hipPivot:b,thighGroup:O,shinGroup:q}}u.userData={partId:"legs",step:2,assembledPos:new R(0,0,0),matPos:new R(-3.2,0,9.5),explodeOffset:new R(0,-1.2,0)},t.add(u),e.legs=u;const{group:p,screws:v,headerBanks:_}=$g();p.position.set(0,.48,3.2),p.userData={partId:"driver",step:3,assembledPos:new R(0,.48,3.2),matPos:new R(6.5,0,-9.8),explodeOffset:new R(0,1.8,0)},t.add(p),e.driver=p;const m=new Ht,f=Yg();m.add(f),m.rotation.y=Math.PI/2,m.position.set(0,1.95,-.2),m.userData={partId:"controller",step:3,assembledPos:new R(0,1.95,-.2),matPos:new R(15.5,0,-9.5),explodeOffset:new R(0,2.8,0)},t.add(m),e.controller=m;const E=new Ht;E.position.set(0,1.45,6.4);const{group:x,earL:y,earR:N,oledFace:A,oledScreen:C}=qg();x.userData={partId:"oled",step:4,assembledPos:new R(0,0,0),matPos:new R(15.5,0,-.5),explodeOffset:new R(0,1.5,2)},E.add(x),e.oled=x;const{group:L,beamCone:w}=Zg();L.position.set(0,-1.05,.95),L.userData={partId:"ultrasonic",step:4,assembledPos:new R(0,-1.05,.95),matPos:new R(15.5,0,8.8),explodeOffset:new R(0,.2,2.8)},E.add(L),e.ultrasonic=L;const S=Kg();S.position.set(0,1.96,-.38),S.userData={partId:"touch",step:4,assembledPos:new R(0,1.96,-.38),matPos:new R(6.5,0,9.8),explodeOffset:new R(0,2.9,1.2)},E.add(S),e.touch=S;const{group:P,fovCone:k,statusLedMat:F,irMat:I}=tv();P.position.set(0,2.38,.38),P.userData={partId:"camera",step:4,assembledPos:new R(0,2.38,.38),matPos:new R(6.5,0,-2.5),explodeOffset:new R(0,3.2,2.4)};const V=new ye;V.position.set(0,.08,1.05),P.add(V),E.add(P),e.camera=P,t.add(E);const{group:G,ledMat:J,buzzerSub:$,ledSub:rt}=jg();G.userData={partId:"audio_led",step:4,assembledPos:new R(0,0,0),matPos:new R(6.5,0,3.8),explodeOffset:new R(0,1.9,0)},t.add(G),e.audio_led=G;const{group:ht,holder:_t,cells:Bt,buckGroup:Xt,swGroup:W,swKnob:ot}=Jg();_t.userData.basePos=_t.position.clone(),Bt.forEach(B=>B.userData.basePos=B.position.clone()),Xt.userData.basePos=Xt.position.clone(),W.userData.basePos=W.position.clone(),ht.userData={partId:"power",step:3,assembledPos:new R(0,0,0),matPos:new R(-3.2,0,-8.2),explodeOffset:new R(0,3.4,-.8)},t.add(ht),e.power=ht;const{wiresGroup:yt,wireGroups:at,matHarness:Dt}=Qg();yt.userData={partId:"wires",step:3,assembledPos:new R(0,0,0),matPos:new R(-14.8,0,9.5),explodeOffset:new R(0,2.2,0)},t.add(yt),e.wires=yt;const It=Gg();It.userData={partId:"shell",step:4,isShell:!0,assembledPos:new R(0,0,0),matPos:new R(0,0,0),explodeOffset:new R(0,4.2,0)},t.add(It),e.shell=It,i.traverse(B=>{B.isMesh&&B.material&&(B.userData.origMat={opacity:B.material.opacity??1,transparent:!!B.material.transparent,emissive:B.material.emissive?B.material.emissive.clone():null,emissiveIntensity:B.material.emissiveIntensity??0})});let Nt=0;const Ct={bodyY:We,bodyPitch:0,bodyRoll:0,bodyYaw:0,tailWag:0,headPitch:0,headYaw:0,earWiggle:0,joints:{fl:{hipRad:0,kneeRad:0},fr:{hipRad:0,kneeRad:0},rl:{hipRad:0,kneeRad:0},rr:{hipRad:0,kneeRad:0}}};function it(B){J.emissive.setHex(B?16722474:0),J.emissiveIntensity=B?2:0}function ut(B,b=120){if(w.visible=B,B){const M=Math.max(4,Math.min(28,b*.42));w.scale.set(M/22,M/22,M/22)}}function D(B,b=!1){k.visible=B,k.material.color.setHex(b?3126159:16633954),k.material.opacity=b?.2:.14,F.color.setHex(b?3126159:16171079),F.emissive.setHex(b?3126159:16171079),F.emissiveIntensity=b?1.8:.85,I.emissiveIntensity=B||b?1.35:.45}let Rt=null;function ct(B){B?(Rt={fov:k.visible,beam:w.visible},k.visible=!1,w.visible=!1):Rt&&(k.visible=Rt.fov,w.visible=Rt.beam,Rt=null)}function At(B,b=.016,M=!1){const O=M?1:1-Math.exp(-12*Math.max(.001,b));Ct.bodyY=tn(Ct.bodyY,B.bodyY,O),Ct.bodyPitch=tn(Ct.bodyPitch,B.bodyPitch,O),Ct.bodyRoll=tn(Ct.bodyRoll,B.bodyRoll,O),Ct.bodyYaw=tn(Ct.bodyYaw,B.bodyYaw,O),Ct.tailWag=tn(Ct.tailWag,B.tailWag,O),Ct.headPitch=tn(Ct.headPitch,B.headPitch,O),Ct.headYaw=tn(Ct.headYaw,B.headYaw,O),Ct.earWiggle=tn(Ct.earWiggle,B.earWiggle,O),t.position.y=Ct.bodyY,t.rotation.set(Ct.bodyPitch,Ct.bodyYaw,Ct.bodyRoll),s.rotation.z=Ct.tailWag,E.rotation.set(Ct.headPitch,Ct.headYaw,0),y.rotation.z=-.24-Ct.earWiggle,N.rotation.z=.24+Ct.earWiggle;for(const[q,Mt]of Object.entries(B.joints)){const ft=d[q],vt=Ct.joints[q];!ft||!vt||(vt.hipRad=tn(vt.hipRad,Mt.hipRad,O),vt.kneeRad=tn(vt.kneeRad,Mt.kneeRad,O),ft.thighGroup.rotation.x=vt.hipRad,ft.shinGroup.rotation.x=vt.kneeRad)}i.updateMatrixWorld(!0);const Y=new R;let j=1/0;for(const q of Object.values(d))Y.set(0,-4.6,.14),q.shinGroup.localToWorld(Y),Y.y<j&&(j=Y.y),Y.set(0,-Cn-.55,0),q.thighGroup.localToWorld(Y),Y.y<j&&(j=Y.y);Y.set(0,-.95,0),t.localToWorld(Y),Y.y<j&&(j=Y.y),Number.isFinite(j)&&j<.02&&(t.position.y+=.02-j)}function tt(){n.rotation.set(0,0,0),o.forEach(B=>B.position.x=B.userData.baseX),r.forEach(B=>B.position.y=B.userData.baseY),a.forEach(B=>{B.position.y=B.userData.baseY,B.rotation.y=0}),h.forEach(B=>{B.position.copy(B.userData.basePos),B.rotation.copy(B.userData.baseRot)});for(const B of Object.values(d))B.hipPivot.position.copy(B.hipPivot.userData.basePos),B.hipPivot.rotation.copy(B.hipPivot.userData.baseRot),B.shinGroup.position.x=B.shinGroup.userData.baseX;p.rotation.set(0,0,0),v.forEach(B=>{B.position.y=B.userData.baseY,B.rotation.y=0}),m.rotation.set(0,Math.PI/2,0),_t.position.copy(_t.userData.basePos),Bt.forEach(B=>B.position.copy(B.userData.basePos)),Xt.position.copy(Xt.userData.basePos),W.position.copy(W.userData.basePos),ot.position.z=.18,$.position.copy($.userData.basePos),rt.position.copy(rt.userData.basePos);for(const B of Object.values(at))B.visible=!0,B.traverse(b=>{b.userData.isWireTube&&b.geometry&&b.geometry.setDrawRange(0,1/0),b.userData.plugRole&&b.scale.setScalar(1)});Dt.visible=!1}function gt({stepNum:B,isMatLayout:b,explodeAmt:M,highlightPartId:O,highlightWireId:Y,animPhase:j,isPlaying:q=!1,shellXray:Mt=!1,dt:ft=.016}){const vt=1-Math.exp(-8.5*Math.max(.001,ft));if(Nt=tn(Nt,M,vt),tt(),b){t.position.set(0,0,0),t.rotation.set(0,0,0),E.position.set(0,0,0),E.rotation.set(0,0,0),s.rotation.set(0,0,0);for(const Et of Object.values(d))Et.thighGroup.rotation.set(0,0,0),Et.shinGroup.rotation.set(0,0,0)}else E.position.set(0,1.45,6.4);for(const[Et,U]of Object.entries(e)){const lt=U.userData;if(b)U.visible=!lt.isShell,U.position.copy(lt.matPos);else{U.visible=lt.step<=B;const X=lt.assembledPos.clone().addScaledVector(lt.explodeOffset,Nt);U.position.copy(X)}}if(b){m.rotation.set(0,0,0);for(const X of Object.values(at))X.visible=!1;Dt.visible=!0;const Et=[[-2.2,0,-1.9],[1.8,0,-1.9],[-2.2,0,1.9],[1.8,0,1.9]];h.forEach((X,Q)=>{const[nt,pt,bt]=Et[Q];X.position.set(nt,pt,bt),X.rotation.set(0,0,-Math.PI/2)}),["fl","fr","rl","rr"].forEach((X,Q)=>{const nt=d[X];nt.hipPivot.position.set(-4.2,0,-3+Q*2),nt.hipPivot.rotation.set(0,0,Math.PI/2),nt.thighGroup.rotation.set(0,0,0),nt.shinGroup.rotation.set(-.32,0,0)}),_t.position.set(1.4,.775,0),Bt[0].position.set(.38,1.095,0),Bt[1].position.set(2.42,1.095,0),Xt.position.set(-2.5,.09,-1.2),W.position.set(-2.5,.26,1.4),$.position.set(-1.1,0,0),rt.position.set(1.1,0,0),i.updateMatrixWorld(!0);for(const X of["chassis","wires","driver","camera","touch","controller","oled","ultrasonic"])$n(e[X],An);h.forEach(X=>$n(X,An)),Object.values(d).forEach(X=>$n(X.hipPivot,An));const lt=$n(_t,An);Bt.forEach(X=>{X.position.y+=lt}),$n(Xt,An),$n(W,An),$n($,An),$n(rt,An)}let Yt=-1,dt=null,Pt=null,Gt=null;if(!b&&(q||j<.999)){const Et=Ji(j);if(B===2){const U=Xn(ve(Et,0,.22));n.position.y+=(1-U)*2.8,o.forEach(bt=>{bt.position.x=bt.userData.baseX+bt.userData.side*(1-U)*1.6});const lt=ve(Et,.16,.42);r.forEach((bt,Zt)=>{const re=wn(ve(lt,Zt*.05,Zt*.05+.45));bt.position.y=bt.userData.baseY+(1-re)*2.2}),a.forEach((bt,Zt)=>{const re=Xn(ve(lt,Zt*.05+.12,Zt*.05+.55));bt.position.y=bt.userData.baseY+(1-re)*2.4,bt.rotation.y=(1-re)*Math.PI*2});const X=ve(Et,.36,.62);h.forEach((bt,Zt)=>{const re=wn(ve(X,Zt*.12,Zt*.12+.5));bt.position.x=bt.userData.baseX+bt.userData.side*(1-re)*2.4});const Q=ve(Et,.56,.82),nt=ve(Et,.72,.96);Object.values(d).forEach((bt,Zt)=>{const re=wn(ve(Q,Zt*.12,Zt*.12+.52));bt.hipPivot.position.x=bt.hipPivot.userData.baseX+bt.hipPivot.userData.side*(1-re)*2.5;const ee=wn(ve(nt,Zt*.12,Zt*.12+.52));bt.shinGroup.position.x=bt.shinGroup.userData.baseX+bt.shinGroup.userData.side*(1-ee)*2});const pt=ve(Et,.88,1);pt>0&&(Gt={flex:Math.sin(pt*Math.PI*2)*.12}),Yt=Et<.38?0:Et<.65?1:2}else if(B===3){const U=Xn(ve(Et,0,.25));p.position.y+=(1-U)*2.8,p.rotation.x=(1-U)*.18;const lt=wn(ve(Et,.18,.44));m.position.y+=(1-lt)*3;const X=Xn(ve(Et,.34,.56));_t.position.y=_t.userData.baseY+(1-X)*2.5,Bt.forEach((Zt,re)=>{const ee=wn(ve(Et,.42+re*.08,.62+re*.08));Zt.position.y=Zt.userData.baseY+(1-ee)*2.2});const Q=Xn(ve(Et,.48,.68));Xt.position.y=Xt.userData.baseY+(1-Q)*2;const nt=_c(ve(Et,.64,.78));ot.position.z=tn(-.22,.18,nt);const pt=ve(Et,.78,1),bt=["wire_power","wire_i2c_driver","wire_servos"];if(pt>0){const Zt=1/bt.length,re=Math.min(bt.length-1,Math.floor(pt/Zt));dt=bt[re],bt.forEach((ee,Xe)=>{const Ke=at[ee];if(!Ke)return;const On=Ji((pt-Xe*Zt)/Zt),Ls=_c(On);Ke.traverse(De=>{if(De.userData.isWireTube&&De.geometry){const os=Math.floor(De.userData.fullDrawCount*Ls/48)*48;De.geometry.setDrawRange(0,os)}De.userData.plugRole==="start"?De.scale.setScalar(On>.02?Math.min(1,On*6):.001):De.userData.plugRole==="end"&&De.scale.setScalar(On>.82?Math.min(1,(On-.82)*6):.001)})})}Yt=Et<.28?0:Et<.56?1:2}else if(B===4){const U=wn(ve(Et,0,.28));x.position.z+=(1-U)*2.8,y.rotation.z=-.24-Math.sin(U*Math.PI)*.2,N.rotation.z=.24+Math.sin(U*Math.PI)*.2;const lt=wn(ve(Et,.22,.44));L.position.z+=(1-lt)*2.4;const X=Xn(ve(Et,.36,.54));S.position.y+=(1-X)*2.2;const Q=wn(ve(Et,.46,.72));P.position.y+=(1-Q)*3,P.position.z+=(1-Q)*1.4;const nt=Xn(ve(Et,.68,.9));It.position.y+=(1-nt)*4.2;const pt=Xn(ve(Et,.6,.85));G.position.y+=(1-pt)*1.8,Et>.72&&(Pt=!0);const bt=ve(Et,.76,1);bt>0&&(Gt={headYaw:Math.sin(bt*Math.PI*2)*.34,tailWag:Math.sin(bt*Math.PI*5)*.45}),Yt=Et<.45?0:Et<.72?1:2}}const Wt=Y||dt,Lt=!!O,Qt=!!Wt;for(const[Et,U]of Object.entries(e)){if(Et==="wires"&&Qt)continue;const lt=Lt&&Et===O,X=Lt&&!lt||Qt,Q=U.userData.isShell&&Mt;U.traverse(nt=>{if(!nt.isMesh||!nt.userData.origMat||nt===w||nt===k||nt===C)return;const pt=nt.userData.origMat;Q?(nt.material.transparent=!0,nt.material.opacity=.24,nt.material.depthWrite=!1,nt.material.emissive&&(nt.material.emissiveIntensity=0)):X?(nt.material.transparent=!0,nt.material.opacity=.22,nt.material.depthWrite=!0,nt.material.emissive&&(nt.material.emissiveIntensity=0)):(nt.material.transparent=pt.transparent,nt.material.opacity=pt.opacity,nt.material.depthWrite=!0,nt.material.emissive&&(nt.material.emissive.copy(lt?new Kt(16633954):pt.emissive),nt.material.emissiveIntensity=lt?.35:pt.emissiveIntensity))})}if(B===3&&(q||j<.999)&&j<.4){const Et=Math.min(3,Math.floor(j/.4*4));_.forEach((U,lt)=>{U.traverse(X=>{X.isMesh&&X.material&&X.material.emissive&&(X.material.emissive.setHex(lt===Et?16633954:0),X.material.emissiveIntensity=lt===Et?.5:0)})})}const qt=new Set(["wire_i2c_oled","wire_us","wire_touch","wire_buzzer","wire_led"]);for(const[Et,U]of Object.entries(at)){if(b||Nt>.04||B<3){U.visible=!1;continue}const lt=!Qt||Et===Wt,X=B>=4||!qt.has(Et)||Wt===Et,Q=B===3?j>=.78:!qt.has(Et)||B>4||j>=.92;U.visible=X&&Q,U.visible&&U.traverse(nt=>{!nt.isMesh||!nt.userData.origMat||(nt.material.transparent=!lt,nt.material.opacity=lt?1:.14,nt.material.emissive&&(nt.material.emissive.setHex(Qt&&Et===Wt?16633954:0),nt.material.emissiveIntensity=Qt&&Et===Wt?.95:0))})}return{activeTaskIndex:Yt,activeAutoWireId:dt,stepSelfTestLed:Pt,stepSelfTestPose:Gt}}return{root:i,bodyRoot:t,partGroups:e,cameraGroup:P,fpvAnchor:V,oledFace:A,setLedState:it,setBeamVisible:ut,setFovVisible:D,setConesTemporaryHidden:ct,applyPose:At,applyBuildState:gt}}const li=55,ya=[{kind:"bottle_wine",x:-37,z:9,r:2,h:12,color:"#75401f",label:"琥珀瓶"},{kind:"chair",x:35,z:32,w:8.5,d:8.5,h:12.6,rot:-.65,color:"#c48a4e",label:"椅子"},{kind:"cup",x:-32,z:32,r:2.7,h:5.6,rot:.6,color:"#f4f1ea",label:"杯子"},{kind:"car",x:-28,z:-16,w:7.4,d:14.5,h:5.6,rot:.4,color:"#c83430",label:"汽车"},{kind:"bottle",x:-4.2,z:22,r:2.2,h:10.6,color:"#58b4d1",label:"瓶子"},{kind:"cup",x:3.85,z:19.75,r:2.8,h:5.8,rot:-1.05,color:"#f4f1ea",label:"杯子"},{kind:"bottle_wine",x:-19,z:14,r:1.9,h:11.4,color:"#2b6e44",label:"酒瓶"},{kind:"chair",x:-22,z:25.5,w:8.5,d:8.5,h:12.6,rot:.72,color:"#c48a4e",label:"椅子"},{kind:"car",x:23,z:22.5,w:7.4,d:14.5,h:5.6,rot:-1.88,color:"#c83430",label:"汽车"},{kind:"table",x:0,z:-24,w:15,d:10,h:8.4,rot:.08,color:"#b8834b",label:"餐桌"}];function nv(){const i=document.createElement("canvas");i.width=256,i.height=96;const t=i.getContext("2d");t.fillStyle="#f8f6ee",t.fillRect(0,0,256,96),t.fillStyle="#1e3a5c",t.fillRect(0,0,256,16),t.fillRect(0,80,256,16),t.fillStyle="#3b82b6",t.fillRect(16,30,120,12),t.fillStyle="#8cb4d0",t.fillRect(16,50,88,7),t.fillRect(16,62,68,7),t.fillStyle="#e6b843",t.beginPath(),t.arc(204,48,18,0,Math.PI*2),t.fill();const e=new ss(i);return e.colorSpace=Pe,e}function xc(i,t,e,n=!1){const s=new Ht,o=new ka({color:e,roughness:.14,metalness:.06,transparent:!0,opacity:n?.92:.78,clearcoat:.9,clearcoatRoughness:.12}),r=n?[new et(0,0),new et(i,0),new et(i*1.02,t*.56),new et(i*.92,t*.64),new et(i*.42,t*.74),new et(i*.34,t*.94),new et(i*.38,t*.96),new et(i*.34,t),new et(0,t)]:[new et(0,0),new et(i*.96,0),new et(i,t*.08),new et(i,t*.58),new et(i*.94,t*.66),new et(i*.55,t*.78),new et(i*.34,t*.85),new et(i*.34,t*.95),new et(0,t*.95)],a=new wt(new Fo(r,32),o);if(a.castShadow=!0,a.receiveShadow=!0,s.add(a),!n){const u=new Vt({color:3907010,roughness:.25,transparent:!0,opacity:.52}),d=new wt(new un(i*.88,i*.88,t*.52,24),u);d.position.y=t*.265,s.add(d)}const l=new Vt({map:nv(),roughness:.68,metalness:0}),c=new wt(new un(i+.05,i+.05,t*.24,28,1,!0),l);c.position.y=n?t*.3:t*.36,s.add(c);const h=new wt(new un(i*.39,i*.39,t*.095,24),new Vt({color:n?6035995:1454676,roughness:.36}));return h.position.y=n?t*.96:t*.955,h.castShadow=!0,s.add(h),s}function Mh(i,t){const e=new Ht,n=new ka({color:16250093,roughness:.18,metalness:.04,clearcoat:.8,clearcoatRoughness:.15}),s=new wt(new un(i*1.48,i*1,.42,32),n);s.position.y=.21,s.castShadow=!0,s.receiveShadow=!0,e.add(s);const o=[new et(0,.38),new et(i*.82,.38),new et(i*.96,t*.55),new et(i,t),new et(i*.88,t),new et(i*.84,t*.55),new et(i*.72,.72),new et(0,.72)],r=new wt(new Fo(o,32),n);r.castShadow=!0,r.receiveShadow=!0,e.add(r);const a=new wt(new un(i*.86,i*.86,.18,28),new Vt({color:3875090,roughness:.18}));a.position.y=t-.55,e.add(a);const l=new wt(new Co(i*.99,.09,10,32),new Vt({color:1981020,roughness:.35}));l.rotation.x=Math.PI/2,l.position.y=t-.1,e.add(l);const c=new wt(new Co(t*.3,.34,14,28,Math.PI*1.15),n);return c.rotation.z=-Math.PI*.57,c.position.set(i*.92,t*.54,0),c.castShadow=!0,e.add(c),e}function iv(){const i=new Ht,t=new Vt({color:13143376,roughness:.52}),e=new Vt({color:10184756,roughness:.58}),n=6,s=6.4,o=6;for(const[c,h]of[[-2.7,-2.5],[2.7,-2.5],[-2.7,2.5],[2.7,2.5]]){const u=new wt(new Ue(.68,n,.68,2,.1),e);u.position.set(c,n/2,h),u.castShadow=!0,u.receiveShadow=!0,i.add(u)}for(const c of[-2.5,2.5]){const h=new wt(new Ue(5.2,.38,.38,1,.06),e);h.position.set(0,1.9,c),i.add(h)}const r=new wt(new Ue(s,.58,o,2,.14),t);r.position.y=n+.25,r.castShadow=!0,r.receiveShadow=!0,i.add(r);for(const c of[-2.7,2.7]){const h=new wt(new Ue(.66,6.4,.66,2,.1),t);h.position.set(c,n+3.5,-2.6),h.castShadow=!0,i.add(h)}const a=new wt(new Ue(6.2,.9,.62,2,.14),t);a.position.set(0,n+6.4,-2.6),a.castShadow=!0,i.add(a);const l=new wt(new Ue(5.2,.5,.44,1,.08),e);l.position.set(0,n+2.1,-2.6),i.add(l);for(const c of[-1.4,0,1.4]){const h=new wt(new Ue(.45,4.1,.34,1,.06),t);h.position.set(c,n+4.2,-2.6),h.castShadow=!0,i.add(h)}return i}function sv(){const i=new Ht,t=new ka({color:13381164,roughness:.24,metalness:.42,clearcoat:.95,clearcoatRoughness:.12}),e=new Vt({color:1451062,roughness:.08,metalness:.85}),n=new Vt({color:1448223,roughness:.85}),s=new Vt({color:14278888,roughness:.22,metalness:.88}),o=new wt(new Ue(6.8,2.2,13.8,3,.55),t);o.position.y=2.05,o.castShadow=!0,o.receiveShadow=!0,i.add(o);const r=new wt(new Ue(5.8,2.1,6.8,3,.6),t);r.position.set(0,3.85,-.5),r.castShadow=!0,i.add(r);const a=new wt(new nn(5.1,1.65,.2),e);a.position.set(0,3.7,2.9),a.rotation.x=-.35;const l=new wt(new nn(5,1.55,.2),e);l.position.set(0,3.65,-3.9),l.rotation.x=.38,i.add(a,l);for(const d of[-1,1]){const p=new wt(new nn(.16,1.35,5.2),e);p.position.set(d*2.86,3.85,-.5),i.add(p)}for(const[d,p]of[[-3.35,4.1],[3.35,4.1],[-3.35,-4.1],[3.35,-4.1]]){const v=new wt(new un(1.42,1.42,.95,24),n);v.rotation.z=Math.PI/2,v.position.set(d,1.42,p),v.castShadow=!0;const _=new wt(new un(.86,.86,1,18),s);_.rotation.z=Math.PI/2,_.position.set(d,1.42,p),i.add(v,_)}const c=new Vt({color:16775388,emissive:16770206,emissiveIntensity:1.8});for(const d of[-2.2,2.2]){const p=new wt(new Ue(1.25,.6,.26,1,.1),c);p.position.set(d,2.15,6.86),i.add(p)}const h=new wt(new Ue(2.6,.72,.2,1,.08),n);h.position.set(0,1.72,6.86),i.add(h);const u=new Vt({color:16726832,emissive:16722464,emissiveIntensity:1.2});for(const d of[-2.3,2.3]){const p=new wt(new Ue(1.2,.52,.22,1,.08),u);p.position.set(d,2.25,-6.86),i.add(p)}return i}function ov(){const i=new Ht,t=new Vt({color:12749394,roughness:.56}),e=new Vt({color:9396274,roughness:.6}),n=7.4;for(const[r,a]of[[-6.2,-4],[6.2,-4],[-6.2,4],[6.2,4]]){const l=new wt(new Ue(.85,n,.85,2,.12),e);l.position.set(r,n/2,a),l.castShadow=!0,l.receiveShadow=!0,i.add(l)}const s=new wt(new Ue(14.8,.85,9.8,2,.2),t);s.position.y=n+.4,s.castShadow=!0,s.receiveShadow=!0,i.add(s);const o=Mh(1.5,3.2);return o.position.set(-2.5,n+.82,.8),o.rotation.y=.5,i.add(o),i}function rv(i){let t;if(i.kind==="bottle")t=xc(i.r,i.h,i.color,!1);else if(i.kind==="bottle_wine")t=xc(i.r,i.h,i.color,!0);else if(i.kind==="cup")t=Mh(i.r,i.h);else if(i.kind==="chair")t=iv();else if(i.kind==="car")t=sv();else if(i.kind==="table")t=ov();else{t=new Ht;const e=new wt(new Ue(i.w||6,i.h||6,i.d||6,3,.5),new Vt({color:i.color||"#d49a5a",roughness:.58}));e.position.y=(i.h||6)/2,t.add(e)}return t.rotation.y=i.rot||0,t.position.set(i.x,0,i.z),t}const xo=new Uint8ClampedArray(256);for(let i=0;i<256;i++)xo[i]=Math.min(255,Math.round(Math.pow(i/255,1/2.2)*255));function av(i,t){const e=new ah,n=new Kt(16184296),s=new Kt(329745);e.background=n.clone(),e.fog=new Na(16184296,85,190);const o=new Be(40,1,.5,400);o.position.set(16,15,22);const r=640,a=400,l=new Be(50,r/a,.35,150),c=new jn(r,a),h=new Uint8Array(r*a*4);let u=null;const d=new B0({antialias:!0,powerPreference:"high-performance"});d.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),d.shadowMap.enabled=!0,d.shadowMap.type=Rc,d.toneMapping=Lc,d.toneMappingExposure=1.05,i.appendChild(d.domElement);const p=new fa(d);e.environment=p.fromScene(new Fg,.04).texture,e.environmentIntensity=.62;const v=new Eg(o,d.domElement);v.enableDamping=!0,v.dampingFactor=.08,v.maxPolarAngle=Math.PI/2-.04,v.minDistance=8,v.maxDistance=95,v.target.set(0,3.2,0);const _={active:!1,pos:new R,target:new R};v.addEventListener("start",()=>{_.active=!1});const m=new mg(16776693,14209214,.9);e.add(m);const f=new Er(16775402,1.45);f.position.set(22,38,24),f.castShadow=!0,f.shadow.mapSize.set(2048,2048),f.shadow.camera.near=5,f.shadow.camera.far=120,f.shadow.camera.left=-45,f.shadow.camera.right=45,f.shadow.camera.top=45,f.shadow.camera.bottom=-45,f.shadow.bias=-5e-4,e.add(f);const E=new Er(15660543,.42);E.position.set(-20,18,-18),e.add(E);const x=new Er(10207487,0);x.position.set(-18,22,32),e.add(x);const y=new vg(16773590,0,58,Math.PI/3.4,.65,1.15);y.castShadow=!1;const N=new ye;e.add(y,N),y.target=N;const A=new ns(320,320),C=new Vt({color:16052452,roughness:.92,metalness:0}),L=new wt(A,C);L.rotation.x=-Math.PI/2,L.receiveShadow=!0,e.add(L);const w=new fc(240,48,14736075,15328470);w.position.y=.01,e.add(w);const S=new fc(240,48,2504788,1582394);S.position.y=.012,S.visible=!1,e.add(S);const P=new wt(new nn(46,.16,32),new Vt({map:Bg(),roughness:.78}));P.position.set(0,.08,0),P.receiveShadow=!0,e.add(P);const k=new Ht,F=[];for(const tt of ya){const gt=rv(tt);k.add(gt),gt.traverse(B=>{B.isMesh&&F.push(B)})}k.visible=!1,e.add(k);const I=ev();e.add(I.root);let V=!1,G=!1;function J(){G&&V?(e.background.copy(s),e.fog.color.copy(s),m.color.setHex(5929384),m.groundColor.setHex(593432),m.intensity=.07,f.intensity=.04,E.intensity=.02,x.intensity=.09,e.environmentIntensity=.05,C.color.setHex(791070),w.visible=!1,S.visible=!0,y.intensity=3.8,d.toneMappingExposure=1.35):(e.background.copy(n),e.fog.color.copy(n),m.color.setHex(16776693),m.groundColor.setHex(14209214),m.intensity=.9,f.intensity=1.45,E.intensity=.42,x.intensity=0,e.environmentIntensity=.62,C.color.setHex(16052452),w.visible=!0,S.visible=!1,y.intensity=0,d.toneMappingExposure=1.05)}function $(tt){V=!!tt,J()}function rt(tt){tt.updateMatrixWorld(!0);const gt=new Un,B=new Un;return tt.traverse(b=>{var M;!b.isMesh||!b.visible||(M=b.userData)!=null&&M.isCone||(b.geometry.boundingBox||b.geometry.computeBoundingBox(),B.copy(b.geometry.boundingBox).applyMatrix4(b.matrixWorld),gt.union(B))}),gt}const ht=new Map;function _t(tt,gt,B){if(!t)return;if(!gt){t.innerHTML="",ht.clear();return}const b=i.clientWidth,M=i.clientHeight;if(b===0||M===0)return;const O=new R;for(const Y of tt){const j=I.partGroups[Y.id];if(!j)continue;let q=ht.get(Y.id);q||(q=document.createElement("button"),q.type="button",q.className="mat-label",q.textContent=Y.matLabel,q.dataset.partId=Y.id,t.appendChild(q),ht.set(Y.id,q));const Mt=rt(j);Mt.isEmpty()?(j.getWorldPosition(O),O.y+=1.4):(Mt.getCenter(O),O.y=Mt.max.y+.55),O.project(o);const ft=(O.x*.5+.5)*b,vt=(-O.y*.5+.5)*M,Yt=O.z<1&&ft>28&&ft<b-28&&vt>26&&vt<M-24;q.style.display=Yt?"block":"none",q.style.left=`${ft}px`,q.style.top=`${vt}px`,q.classList.toggle("is-active",B===Y.id)}}function Bt(tt){G=!!tt,P.visible=!tt,k.visible=tt,tt||(I.root.position.set(0,0,0),I.root.rotation.set(0,0,0)),J()}const Xt={parts:{pos:[0,39,27],target:[0,.4,0]},chassis:{pos:[15.5,11.5,18],target:[0,3.6,.2]},electronics:{pos:[13,14.5,13.5],target:[0,5.2,.6]},vision:{pos:[14.5,11.8,22.5],target:[0,6.2,8.2]},deploy:{pos:[15.5,12.2,23.5],target:[0,5.8,7.2]}};function W(tt,gt=null,B=null,b=!1){let M,O;if(gt&&I.partGroups[gt]){const Y=rt(I.partGroups[gt]),j=new R;Y.isEmpty()?I.partGroups[gt].getWorldPosition(j):Y.getCenter(j),M=j,O=new R(j.x+11,j.y+8,j.z+13)}else if(tt==="mat")M=new R(0,.4,0),O=new R(0,39,27);else if(tt==="arena"){const Y=I.root.position.x,j=I.root.position.z;M=new R(Y,4.2,j+10),O=new R(Y+22,17,j-15)}else B&&Xt[B]?(M=new R(...Xt[B].target),O=new R(...Xt[B].pos)):(M=new R(0,4.2,.5),O=new R(16,14,19));b?(_.active=!1,v.target.copy(M),o.position.copy(O)):(_.target.copy(M),_.pos.copy(O),_.active=!0)}function ot(tt){if(!tt)return;const gt=I.root.position.x,B=I.root.position.z,b=I.root.rotation.y,M=gt-Math.sin(b)*22,O=B-Math.cos(b)*22;o.position.lerp(new R(M,15,O),.08),v.target.lerp(new R(gt+Math.sin(b)*8,4.5,B+Math.cos(b)*8),.14)}const yt=new R,at=new Jn,Dt=new R,It=new R;function Nt(){I.root.updateMatrixWorld(!0),I.fpvAnchor.getWorldPosition(yt),I.cameraGroup.getWorldQuaternion(at),Dt.set(0,-.14,1).applyQuaternion(at).normalize(),It.copy(yt).addScaledVector(Dt,18),y.position.copy(yt),N.position.copy(It),l.position.copy(yt),l.lookAt(It)}function Ct(tt){if(!tt)return;Nt();const gt=d.getRenderTarget(),B=d.toneMapping;I.setConesTemporaryHidden(!0),d.toneMapping=Dn,d.setRenderTarget(c),d.render(e,l),d.readRenderTargetPixels(c,0,0,r,a,h),d.setRenderTarget(gt),d.toneMapping=B,I.setConesTemporaryHidden(!1),tt.width!==r&&(tt.width=r),tt.height!==a&&(tt.height=a);const b=tt.getContext("2d");u||(u=b.createImageData(r,a));const M=u.data;for(let O=0;O<a;O++){const Y=(a-1-O)*r*4,j=O*r*4;for(let q=0;q<r*4;q+=4){const Mt=Y+q,ft=j+q;M[ft]=xo[h[Mt]],M[ft+1]=xo[h[Mt+1]],M[ft+2]=xo[h[Mt+2]],M[ft+3]=255}}b.putImageData(u,0,0)}const it=new Mg;function ut(tt=0){const gt=I.root.rotation.y+tt,B=new R(Math.sin(gt),0,Math.cos(gt)).normalize(),b=new R(I.root.position.x+B.x*7.2,4.5,I.root.position.z+B.z*7.2);it.set(b,B),it.far=140;const M=it.intersectObjects(F,!1);let O=140;if(M.length>0&&(O=Math.min(O,M[0].distance)),Math.abs(B.x)>1e-4){const Y=((B.x>0?li:-li)-b.x)/B.x;Y>0&&(O=Math.min(O,Y))}if(Math.abs(B.z)>1e-4){const Y=((B.z>0?li:-li)-b.z)/B.z;Y>0&&(O=Math.min(O,Y))}return Math.max(2,O)}function D(tt,gt){if(Math.abs(tt)>li-8||Math.abs(gt)>li-8)return!0;const B=6.8;for(const b of ya){const M=b.r?b.r:Math.max(b.w,b.d)*.46;if(Math.hypot(tt-b.x,gt-b.z)<B+M)return!0}return!1}function Rt(){const tt=i.clientWidth,gt=i.clientHeight;tt<=0||gt<=0||(o.aspect=tt/gt,o.updateProjectionMatrix(),d.setSize(tt,gt,!1))}new ResizeObserver(Rt).observe(i),Rt();function At(tt=.016){if(_.active){const gt=1-Math.exp(-6.5*Math.max(.001,tt));o.position.lerp(_.pos,gt),v.target.lerp(_.target,gt),o.position.distanceTo(_.pos)<.08&&v.target.distanceTo(_.target)<.08&&(_.active=!1)}Nt(),v.update(),d.render(e,o)}return{scene:e,camera:o,controls:v,dog:I,setMode:Bt,setNightMode:$,frameCamera:W,updateChaseCamera:ot,renderFpvToCanvas:Ct,measureDistanceCm:ut,checkCollision:D,syncMatLabels:_t,render:At}}function lv(i,{dogX:t,dogZ:e,dogYaw:n,obstacles:s,arenaHalfSize:o}){if(!i)return;const r=i.getContext("2d"),a=i.width,l=i.height;r.clearRect(0,0,a,l),r.fillStyle="#f8f5ea",r.fillRect(0,0,a,l),r.strokeStyle="#e4dfd1",r.lineWidth=1;const c=a/8;for(let p=1;p<8;p++)r.beginPath(),r.moveTo(p*c,0),r.lineTo(p*c,l),r.stroke(),r.beginPath(),r.moveTo(0,p*c),r.lineTo(a,p*c),r.stroke();const h=p=>(p+o)/(o*2)*a;for(const p of s){const v=h(p.x),_=h(p.z);if(r.fillStyle=p.color||"#d59f63",p.kind==="cylinder"){const m=p.r/(o*2)*a;r.beginPath(),r.arc(v,_,Math.max(4,m),0,Math.PI*2),r.fill()}else{const m=p.w/(o*2)*a,f=p.d/(o*2)*l;r.save(),r.translate(v,_),r.rotate(-(p.rot||0)),r.fillRect(-m/2,-f/2,m,f),r.restore()}}const u=h(t),d=h(e);r.save(),r.translate(u,d),r.rotate(-n),r.fillStyle="rgba(235, 112, 82, 0.22)",r.beginPath(),r.moveTo(0,4),r.lineTo(-10,26),r.lineTo(10,26),r.closePath(),r.fill(),r.fillStyle="#1e3a5c",r.beginPath(),r.roundRect(-6,-8,12,16,3),r.fill(),r.fillStyle="#fdd062",r.beginPath(),r.arc(0,6,4,0,Math.PI*2),r.fill(),r.restore()}let Ii=null;function cv(){if(!Ii&&typeof window<"u"){const i=window.AudioContext||window.webkitAudioContext;i&&(Ii=new i)}return Ii&&Ii.state==="suspended"&&Ii.resume().catch(()=>{}),Ii}function Po(i=880,t=.09,e="sine",n=.08){const s=cv();if(!s)return;const o=s.currentTime,r=s.createOscillator(),a=s.createGain();r.type=e,r.frequency.setValueAtTime(i,o),a.gain.setValueAtTime(n,o),a.gain.exponentialRampToValueAtTime(1e-4,o+t),r.connect(a),a.connect(s.destination),r.start(o),r.stop(o+t+.02)}function Lo(i=!0){i&&(Po(980,.07,"triangle",.07),setTimeout(()=>Po(1320,.09,"triangle",.07),75))}function Sh(i=!0){i&&Po(620,.11,"square",.05)}function bh(i=!0){if(!i)return;[659,784,987,1318].forEach((e,n)=>{setTimeout(()=>Po(e,.08,"triangle",.065),n*95)})}const Eh="hakimi_vision_state_v3";function hv(){try{return JSON.parse(localStorage.getItem(Eh)||"{}")}catch{return{}}}const Ni=hv(),g={stepIdx:0,activeView:"platform",workbenchHash:"#detection",arenaTab:"vision",lang:Ni.lang==="en"?"en":"zh",partDetailId:null,hoveredPartId:null,hoveredWireId:null,isPlaying:!1,playSpeed:1,animPhase:1,exploded:!1,shellXray:!1,showFov:Ni.showFov??!0,nightMode:Ni.nightMode??!0,settingsOpen:!1,flowModalOpen:!1,selectedFlowId:"way_clear",deploy:{status:"idle",models:Object.fromEntries(Oi.map(i=>[i.file,{state:"pending",sizeMB:null}])),logs:[]},vision:{mode:"auto",view:"raw",live:!0,running:!1,boxes:[],hasEnhanced:!1,enhancing:!1,summaryText:"",progressText:"",provider:"",lastElapsedMs:0,lastModeLabel:"",lastTargetLabel:"—",lastLuma:null,lastEnhancedLuma:null,lastEnhancedRescued:0},simConfig:{target:"sim",buzzerAudio:Ni.buzzerAudio??!0,showBeam:Ni.showBeam??!1,chaseCam:Ni.chaseCam??!1},drive:{mode:"manual",speedPct:70,pitchDeg:0,action:"stand",ledOn:!1,buzzerOn:!1,mood:"happy",gaitLabel:"STAND",frontDistCm:22,keys:{up:!1,down:!1,left:!1,right:!1},dpad:{throttle:0,turn:0},serialLines:[]}};function en(){try{localStorage.setItem(Eh,JSON.stringify({lang:g.lang,buzzerAudio:g.simConfig.buzzerAudio,showBeam:g.simConfig.showBeam,showFov:g.showFov,nightMode:g.nightMode,chaseCam:g.simConfig.chaseCam}))}catch{}}function Ze(i){return String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")}function Me(){var i;return((i=zi[g.stepIdx])==null?void 0:i.id)||"parts"}function wh(){const i=window.location.hash||"#parts",t=zi.findIndex(e=>e.hash===i);g.stepIdx=t>=0?t:0,g.partDetailId=null,g.hoveredPartId=null,g.hoveredWireId=null,g.isPlaying=!1,g.animPhase=1,g.exploded=!1}function Th(){return g.drive.serialLines.map(i=>`<div class="${i.level==="warn"?"serial-line--warn":i.level==="ok"?"serial-line--ok":""}">[${i.ts}] ${Ze(i.msg)}</div>`).join("")}function Ah(){return g.deploy.logs.length===0?`<div>${g.lang==="zh"?"等待部署指令，点击上方按钮校验本地 ONNX 权重…":"Ready. Click Deploy to verify local ONNX weights…"}</div>`:g.deploy.logs.map(i=>`<div class="${i.level==="warn"?"serial-line--warn":i.level==="ok"?"serial-line--ok":""}">[${i.ts}] ${Ze(i.msg)}</div>`).join("")}function _e(i,t=""){const n=new Date().toTimeString().slice(0,8);g.drive.serialLines.push({ts:n,msg:i,level:t}),g.drive.serialLines.length>60&&g.drive.serialLines.shift();const s=document.getElementById("serial-log");s&&(s.innerHTML=Th(),s.scrollTop=s.scrollHeight)}function Ui(i,t=""){const n=new Date().toTimeString().slice(0,8);g.deploy.logs.push({ts:n,msg:i,level:t}),g.deploy.logs.length>40&&g.deploy.logs.shift();const s=document.getElementById("deploy-log");s&&(s.innerHTML=Ah(),s.scrollTop=s.scrollHeight)}const Tr={zh:{brand:"哈基米视觉平台",subtitlePrefix:"夜间视觉系统",subtitleText:"载体仿真 · 浏览器推理 · 工作台",switchWorkbench:"哈基米工作台 →",navPlatform:"哈基米载体与仿真",navHardware:"硬件载体",navDeploy:"算法部署",navArena:"3D 仿真",timelinePrev:"上一阶段",timelineNext:"下一阶段",flowCodeCaption:"浏览器仿真逻辑 · 伪代码",navWorkbench:"哈基米工作台",arenaTabVision:"视觉检测",arenaTabControl:"机械狗操控",workbenchTitle:"3D 硬件装配台",arenaTitle:"3D 夜间仿真竞技场",arenaTitleDay:"3D 桌面仿真竞技场",deployTitle:"夜间视觉 · 算法部署台",simPill:"3D 仿真器",realPill:"硬件接口设想",playTitle:"播放 / 暂停装配动画",speedTitle:"切换播放速度",explodeTitle:"爆炸视图 (E)",xrayTitle:"外壳透视 X-Ray (X)",fovTitle:"视觉视锥体 (V)",chaseTitle:"跟随视角 (C)",nightTitle:"切换夜间 / 白天光照 (N)",flowTitle:"打开自主决策流程图",backBtn:"← 上一步",stepsHint:"方向键切换阶段",nextPrefix:"下一步：",enterWorkbench:"进入哈基米工作台 →",backToStep:"← 返回第 {n} 步 · {short}",escBadge:"Esc",specsHeading:"核心参数",fittedInStep:"集成于第 {n} 步 · {short}",modulesHeading:"包含模块",highlightsHeading:"架构说明",pinMapHeading:"ESP32 总线与引脚映射",flowMiniTitle:"决策流程图",flowAutoOff:"自动巡航未开启",flowModalTitle:"机械狗自主决策逻辑",flowModalSub:"避障与交互状态机",flowPickHint:"点击节点查看对应代码",hudDistance:"前方距离",hudGait:"当前步态",hudMode:"运行模式",hudTarget:"识别目标",driveHeading:"运动控制",speedLabel:"速度",modeLabel:"模式",modeManual:"手动",modeAuto:"自动",modeStop:"急停",nightModeBtn:"夜间",dayModeBtn:"白天",visionHeading:"夜间视觉检测联动",detectModeFast:"快速",detectModeAuto:"自动",detectModePrecision:"高精度",liveOnBtn:"实时检测: 运行中",liveOffBtn:"开启实时检测",singleDetectBtn:"单帧检测",saveFpvBtn:"保存 PNG",fpvTitle:"哈基米第一视角",fpvRaw:"原图",fpvEnhanced:"增强",fpvQuickDetect:"暂停实时",fpvQuickResume:"开启实时",petActionsHeading:"哈基米 互动动作",actStand:"站立",actSit:"坐下",actWave:"招手",actMambo:"曼波舞",actStretch:"伸懒腰",actSleep:"趴下睡觉",actPet:"摸头杀",openVisionBtn:"进入哈基米工作台（完整功能） →",actuatorsHeading:"外设与姿态",ledLabel:"项圈 LED",buzzerLabel:"蜂鸣器",pitchLabel:"俯仰角",serialHeading:"视觉与仿真日志",clearBtn:"清空",settingsTitle:"仿真与显示设置",connectLabel:"仿真目标",connectSimDesc:"纯软件模式：在 3D 桌面夜间场景中实时取景并调用本地 ONNX 模型推理，无需任何硬件。",connectRealDesc:"实物接口为概念预留。当前演示的运动、传感器与控制逻辑都在浏览器内运行。",displaySoundHeading:"显示与音效",optBuzzer:"通过浏览器扬声器播放蜂鸣器提示音",optBeam:"显示模拟超声波探测范围",optFov:"显示头部夜间视觉摄像头视锥",optNight:"3D 仿真默认启用夜间暗光环境",optChase:"3D 相机自动跟随机械狗移动",resetSimBtn:"重置仿真位置",applyBtn:"应用设置",stepLabel:"阶段 {n} / 6",partsHeading:"全车硬件模块",deployFeaturesHeading:"哈基米工作台能力",deployModelsHeading:"本地 ONNX 模型清单",deployLogHeading:"部署日志",deployBtn:"部署视觉算法到哈基米",deployingBtn:"正在校验与部署…",deployedBtn:"已部署 · 重新校验",modelPending:"待校验",modelChecking:"校验中…",modelReady:"已就绪",modelMissing:"未找到"},en:{brand:"HAKIMI VISION",subtitlePrefix:"NIGHT VISION SYSTEM",subtitleText:"Simulated carrier · Browser inference · Workbench",switchWorkbench:"Workbench →",navPlatform:"Robot & 3D Sim",navHardware:"Hardware",navDeploy:"Deploy",navArena:"3D Arena",timelinePrev:"Previous stage",timelineNext:"Next stage",flowCodeCaption:"Browser simulation · Pseudocode",navWorkbench:"Workbench",arenaTabVision:"Vision",arenaTabControl:"Controls",workbenchTitle:"3D ASSEMBLY BENCH",arenaTitle:"3D NIGHT ARENA",arenaTitleDay:"3D TEST ARENA",deployTitle:"VISION DEPLOYMENT",simPill:"3D Simulator",realPill:"Future hardware interface",playTitle:"Play / Pause assembly animation",speedTitle:"Playback speed",explodeTitle:"Exploded view (E)",xrayTitle:"Shell X-Ray (X)",fovTitle:"Camera FOV cone (V)",chaseTitle:"Chase view (C)",nightTitle:"Toggle Night / Day lighting (N)",flowTitle:"Open autonomous decision flowchart",backBtn:"← Back",stepsHint:"arrow keys",nextPrefix:"Next: ",enterWorkbench:"Open Hakimi Workbench →",backToStep:"← Back to step {n} · {short}",escBadge:"Esc",specsHeading:"SPECS",fittedInStep:"Integrated in step {n} · {short}",modulesHeading:"MODULES",highlightsHeading:"HIGHLIGHTS",pinMapHeading:"ESP32 BUS & PIN MAP",flowMiniTitle:"PROGRAM FLOW",flowAutoOff:"Auto is off",flowModalTitle:"HOW THE PET DECIDES",flowModalSub:"Obstacle avoider & pet state machine",flowPickHint:"Pick a box to see its code",hudDistance:"DISTANCE",hudGait:"GAIT",hudMode:"MODE",hudTarget:"DETECTED",driveHeading:"DRIVE",speedLabel:"Speed",modeLabel:"Mode",modeManual:"Manual",modeAuto:"Auto",modeStop:"Stop",nightModeBtn:"Night",dayModeBtn:"Day",visionHeading:"NIGHT VISION DETECTION",detectModeFast:"Fast",detectModeAuto:"Auto",detectModePrecision:"Precision",liveOnBtn:"Live: Running",liveOffBtn:"Start Live",singleDetectBtn:"Detect Once",saveFpvBtn:"Save PNG",fpvTitle:"Hakimi FPV Camera",fpvRaw:"Raw",fpvEnhanced:"Enhanced",fpvQuickDetect:"Pause Live",fpvQuickResume:"Resume Live",petActionsHeading:"HAKIMI PET ACTIONS",actStand:"Stand",actSit:"Sit",actWave:"Wave",actMambo:"Mambo",actStretch:"Stretch",actSleep:"Sleep",actPet:"Head Pat",openVisionBtn:"Open Hakimi Workbench (Full) →",actuatorsHeading:"ACTUATORS & POSTURE",ledLabel:"Collar LED",buzzerLabel:"Buzzer",pitchLabel:"Pitch",serialHeading:"VISION & SIMULATION LOG",clearBtn:"Clear",settingsTitle:"SETTINGS",connectLabel:"SIMULATION TARGET",connectSimDesc:"Software-only mode: real-time 3D night FPV capture with local ONNX inference, no hardware required.",connectRealDesc:"Hardware integration is a concept. Motion, sensors, and control currently run in the browser.",displaySoundHeading:"DISPLAY & SOUND",optBuzzer:"Play the buzzer through the speakers",optBeam:"Show the simulated ultrasonic sensing range",optFov:"Show the night vision camera FOV cone",optNight:"Use night lighting by default in 3D arena",optChase:"Camera follows the robot dog",resetSimBtn:"Reset simulation",applyBtn:"Apply",stepLabel:"STAGE {n} OF 6",partsHeading:"HARDWARE MODULES",deployFeaturesHeading:"WORKBENCH CAPABILITIES",deployModelsHeading:"LOCAL ONNX MODELS",deployLogHeading:"DEPLOY LOG",deployBtn:"Deploy Vision Models to Hakimi",deployingBtn:"Checking & deploying…",deployedBtn:"Deployed · Re-check",modelPending:"Pending",modelChecking:"Checking…",modelReady:"Ready",modelMissing:"Missing"}};function st(i,t,e={}){let s=(Tr[i]||Tr.zh)[t]??Tr.zh[t]??t;for(const[o,r]of Object.entries(e))s=s.replaceAll(`{${o}}`,String(r));return s}const dv="modulepreload",uv=function(i,t){return new URL(i,t).href},yc={},fv=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let r=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=r(e.map(h=>{if(h=uv(h,n),h in yc)return;yc[h]=!0;const u=h.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(!!n)for(let _=a.length-1;_>=0;_--){const m=a[_];if(m.href===h&&(!u||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${d}`))return;const v=document.createElement("link");if(v.rel=u?"stylesheet":dv,u||(v.as="script"),v.crossOrigin="",v.href=h,c&&v.setAttribute("nonce",c),document.head.appendChild(v),u)return new Promise((_,m)=>{v.addEventListener("load",_),v.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},Ma=["自行车","船","瓶子","公交车","汽车","猫","椅子","杯子","狗","摩托车","人","餐桌"],Le=256,Mc=.85;function yo(i){return new URL(i,window.location.href).href}const pv={B:"快速 · B_original_finetuned",auto:"自动路由",C:"高精度 · U-Net + C_mixed"},Va=document.createElement("canvas");Va.width=32;Va.height=32;const Sc=Va.getContext("2d",{willReadFrequently:!0});function Sa(i){Sc.drawImage(i,0,0,32,32);const t=Sc.getImageData(0,0,32,32).data;let e=0;for(let n=0;n<t.length;n+=4)e+=.2126*t[n]+.7152*t[n+1]+.0722*t[n+2];return e/(1024*255)}function mv(){if(typeof Worker!="function"||typeof OffscreenCanvas!="function"||typeof createImageBitmap!="function")return null;let i;try{i=new Worker(yo("./workbench/detection-live-worker.js?v=hakimi-5"),{type:"module"})}catch{return null}let t=0,e=null,n=!1,s=!1,o=null;function r(l){l&&(l.timer&&clearTimeout(l.timer),l.capTimer&&clearTimeout(l.capTimer))}function a(l,c,h=!1){if(h&&!n&&(n=!0,i.terminate()),!e)return;const u=e;e=null,r(u),l?u.reject(l):u.resolve(c)}return i.onmessage=({data:l})=>{var c,h;if((e==null?void 0:e.id)===l.id){if(l.progress){(c=e.resetTimer)==null||c.call(e),(h=e.onProgress)==null||h.call(e,l.progress);return}a(l.error?new Error(l.error):null,l.result)}},i.onerror=l=>{l.preventDefault(),o=new Error(l.message||"后台检测线程不可用"),a(o,null,!0)},i.onmessageerror=()=>{o=new Error("后台检测结果读取失败"),a(o,null,!0)},{async run(l,c="auto",h=.8,u=null){if(o)throw o;if(n||e||s)return null;s=!0;const d=performance.now();try{const p=Sa(l),v=await createImageBitmap(l);if(n||o)throw v.close(),o||new DOMException("已停止检测","AbortError");const _=++t,m=await new Promise((C,L)=>{const w={id:_,onProgress:u,resolve:C,reject:L,timer:null,capTimer:setTimeout(()=>{o=new Error("后台检测超时，请重试"),a(o,null,!0)},24e4),resetTimer(){w.timer&&clearTimeout(w.timer),w.timer=setTimeout(()=>{o=new Error("后台检测无响应，请重试"),a(o,null,!0)},45e3)}};w.resetTimer(),e=w;try{i.postMessage({id:_,bitmap:v,requested:c},[v])}catch(S){v.close(),a(S)}}),f=Math.round(performance.now()-d),x=(m.fused||m.raw||[]).filter(C=>C.score>=h),y=x.filter(C=>C.source==="enhanced").length,N=m.model||c,A=c==="auto"?N==="C"?"自动 → 高精度 (U-Net+C)":"自动 → 快速 (B)":pv[c]||N;return{boxes:x,elapsedMs:f,provider:String(m.provider||"wasm").toUpperCase(),modelUsed:N,modeLabel:A,luma:p,reason:m.reason||null,enhancedRescued:y}}finally{s=!1}},close(){n||(n=!0,i.terminate(),a(new DOMException("已停止检测","AbortError")))}}}let lo=null;async function gv(){return lo||(lo=(async()=>{const i=yo("./workbench/vendor/"),t=await import(yo("./workbench/asset-loader.js?v=hakimi-5")),e=await fv(()=>import(`${i}ort.all.min.mjs`),[],import.meta.url);await t.prepareOrtRuntime(e,i);const n=await t.loadModelBytes("nightvision_live.onnx",yo("./workbench/"),"实时增强模型"),s=["webgpu","webgl","wasm"];let o=null,r="wasm";for(const a of s){if(a==="webgpu")try{if(!navigator.gpu||!await navigator.gpu.requestAdapter())continue}catch{continue}try{o=await e.InferenceSession.create(n,{executionProviders:[a]}),r=a;break}catch{}}if(!o)throw new Error("无法初始化增强推理会话");return{ort:e,session:o,provider:r}})().catch(i=>{throw lo=null,i})),lo}const Ga=document.createElement("canvas");Ga.width=Le;Ga.height=Le;const bc=Ga.getContext("2d",{willReadFrequently:!0}),vs=new Float32Array(3*Le*Le);function Ec(i){const t=new Uint16Array(i),e=new Uint16Array(i),n=new Float32Array(i);for(let s=0;s<i;s++){const o=Math.max(0,Math.min(Le-1,(s+.5)*Le/i-.5));t[s]=Math.floor(o),e[s]=Math.min(Le-1,t[s]+1),n[s]=o-t[s]}return{start:t,end:e,frac:n}}async function vv(i,t){const{ort:e,session:n}=await gv(),s=Sa(i),o=Le*Le;bc.drawImage(i,0,0,Le,Le);const r=bc.getImageData(0,0,Le,Le).data;for(let x=0,y=0;x<o;x++,y+=4)vs[x]=r[y]/255,vs[o+x]=r[y+1]/255,vs[2*o+x]=r[y+2]/255;const a=new e.Tensor("float32",vs,[1,3,Le,Le]);let l,c;try{l=await n.run({photo:a});const x=l.enhanced||l[n.outputNames[0]];c=Float32Array.from(await x.getData())}finally{a.dispose(),l&&Object.values(l).forEach(x=>x.dispose())}const h=new Float32Array(3*o);for(let x=0;x<h.length;x++)h[x]=(c[x]-vs[x])*255;const u=i.width,d=i.height;t.width!==u&&(t.width=u),t.height!==d&&(t.height=d);const p=t.getContext("2d",{willReadFrequently:!0});p.drawImage(i,0,0);const v=p.getImageData(0,0,u,d),_=v.data,m=Ec(u),f=Ec(d);for(let x=0;x<d;x++){const y=f.start[x]*Le,N=f.end[x]*Le,A=f.frac[x];for(let C=0;C<u;C++){const L=m.start[C],w=m.end[C],S=m.frac[C],P=(x*u+C)*4;for(let k=0;k<3;k++){const F=k*o+y,I=k*o+N,V=h[F+L]*(1-S)+h[F+w]*S,G=h[I+L]*(1-S)+h[I+w]*S,J=_[P+k],$=Math.max(0,Math.min(255,J+V*(1-A)+G*A));_[P+k]=Math.round((1-Mc)*J+Mc*$)}}}p.putImageData(v,0,0);const E=Sa(t);return{rawLuma:s,enhancedLuma:E}}const wc=["#e7c85b","#65dbd4","#c7a8ff","#f6a06a","#79c5ff","#f6a6cb","#9de47c","#e5d5a0","#adbbff","#f08f81","#68dfbf","#9bd3ec"];function _v(i,t,e,n){const s=i.width,o=i.height,r=i.getContext("2d");if(r.clearRect(0,0,s,o),!t||t.length===0)return;const a=s/e,l=o/n,c=Math.max(12,Math.round(s/32));r.font=`700 ${c}px "Microsoft YaHei UI", system-ui, sans-serif`,r.lineWidth=Math.max(2,Math.round(s/240));for(const h of[...t].reverse()){const u=h.x1*a,d=h.y1*l,p=Math.max(6,(h.x2-h.x1)*a),v=Math.max(6,(h.y2-h.y1)*l),_=wc[h.cls%wc.length];r.strokeStyle=_,r.strokeRect(u,d,p,v);const m=`${Ma[h.cls]} ${Math.round(h.score*100)}%`,f=Math.min(s,r.measureText(m).width+12),E=c+8,x=Math.max(0,Math.min(u,s-f)),y=Math.max(0,d-E);r.fillStyle=_,r.fillRect(x,y,f,E),r.fillStyle="#0e1932",r.fillText(m,x+6,y+c+2,f-8)}}function xv({workbench:i}){let t=null,e=null,n="",s=!1,o=!1,r=!1,a=0,l=0,c="",h="",u="",d=null,p=0;function v(I,V){let G=I-V;for(;G>Math.PI;)G-=Math.PI*2;for(;G<-Math.PI;)G+=Math.PI*2;return G}function _(){const I=i.dog.root.position;return{step:Me(),night:g.nightMode?1:0,mode:g.vision.mode,x:I.x,z:I.z,yaw:i.dog.root.rotation.y,pitch:g.drive.pitchDeg}}function m(I,V){return!I||I.step!==V.step||I.night!==V.night||I.mode!==V.mode||Math.abs(I.pitch-V.pitch)>2||Math.hypot(V.x-I.x,V.z-I.z)>2.2||Math.abs(v(V.yaw,I.yaw))>.14}function f(){const I=i.dog.root.position,V=i.dog.root.rotation.y;return[Me(),g.nightMode?1:0,g.vision.mode,Math.round(I.x*10),Math.round(I.z*10),Math.round(V*20),Math.round(g.drive.pitchDeg)].join("|")}function E(){const I=document.getElementById("fpv-overlay");if(!I)return;const V=I.getContext("2d");V&&V.clearRect(0,0,I.width,I.height)}function x(I=!0){l++,h="",u="",d=null,I&&(g.vision.boxes=[],g.vision.hasEnhanced=!1,g.vision.lastTargetLabel="—",E(),A())}function y(){return t||(t=mv()),t}function N(){e&&(clearTimeout(e),e=null),x(!0)}function A(){const I=Me()==="arena"&&g.activeView!=="workbench",V=document.getElementById("fpv-card");if(!V||(V.style.display=I?"block":"none",!I))return;const G=document.getElementById("fpv-title-txt"),J=V.querySelector(".fpv-live-dot"),$=document.getElementById("fpv-tab-raw"),rt=document.getElementById("fpv-tab-enh"),ht=document.getElementById("fpv-canvas"),_t=document.getElementById("fpv-enhanced"),Bt=document.getElementById("fpv-status"),Xt=document.getElementById("btn-fpv-quick-detect"),W=document.getElementById("btn-detect-fpv"),ot=document.getElementById("vision-summary"),yt=document.getElementById("hud-target"),at=g.vision.view==="enhanced"&&g.vision.hasEnhanced&&u===f();G&&(G.textContent=st(g.lang,"fpvTitle")),J&&J.classList.toggle("is-paused",!g.vision.live),$&&($.textContent=st(g.lang,"fpvRaw"),$.classList.toggle("is-active",g.vision.view==="raw")),rt&&(rt.textContent=st(g.lang,"fpvEnhanced"),rt.disabled=!1,rt.classList.toggle("is-active",g.vision.view==="enhanced")),ht&&_t&&(ht.hidden=at,_t.hidden=!at),Xt&&(Xt.disabled=!1,Xt.textContent=g.vision.live?st(g.lang,"fpvQuickDetect"):st(g.lang,"fpvQuickResume")),W&&(W.textContent=s?g.lang==="zh"?"检测中…":"Detecting…":st(g.lang,"singleDetectBtn"),W.disabled=s);const Dt=g.vision.provider?`${g.vision.provider} · ${g.vision.lastElapsedMs}ms`:"",It=g.vision.lastLuma!==null?g.vision.lastEnhancedLuma!==null&&g.vision.view==="enhanced"?g.lang==="zh"?`亮度 ${g.vision.lastLuma.toFixed(2)} → ${g.vision.lastEnhancedLuma.toFixed(2)}`:`Luma ${g.vision.lastLuma.toFixed(2)} → ${g.vision.lastEnhancedLuma.toFixed(2)}`:g.lang==="zh"?`亮度 ${g.vision.lastLuma.toFixed(2)}`:`Luma ${g.vision.lastLuma.toFixed(2)}`:"";Bt&&(Bt.textContent=g.vision.running&&g.vision.progressText?g.vision.progressText:g.vision.summaryText?`${It?It+" · ":""}${Dt?Dt+" · ":""}${g.vision.summaryText}`:g.vision.running?g.lang==="zh"?"正在检测当前视野…":"Detecting current view…":g.lang==="zh"?"实时检测已暂停":"Live paused"),ot&&(g.vision.running&&g.vision.progressText&&!g.vision.summaryText?ot.innerHTML=`<div class="vision-summary__body">${Ze(g.vision.progressText)}</div>`:g.vision.running&&g.vision.progressText&&g.vision.progressText.includes("下载")?ot.innerHTML=`<div class="vision-summary__body">${Ze(g.vision.progressText)}</div>`:g.vision.summaryText?ot.innerHTML=`
          <div class="vision-summary__top">
            <span>${Ze(g.vision.lastModeLabel||"ONNX")}</span>
            ${Dt?`<span class="vision-summary__badge">${Ze(Dt)}</span>`:""}
          </div>
          <div class="vision-summary__body">${Ze(g.vision.summaryText)}${It?` · ${Ze(It)}`:""}</div>
        `:g.vision.running&&(ot.innerHTML=`<div class="vision-summary__body">${g.lang==="zh"?"正在后台 Web Worker 中初始化 WebGPU / WASM 模型（不卡顿 3D 画面）…":"Initializing WebGPU / WASM model in background Worker…"}</div>`)),yt&&(yt.textContent=g.vision.lastTargetLabel)}function C(I=!1){if(Me()!=="arena"||g.activeView==="workbench"||g.vision.view!=="enhanced")return;const V=f();if(!I&&u===V&&g.vision.hasEnhanced)return;if(o){r=!0;return}const G=document.getElementById("fpv-canvas"),J=document.getElementById("fpv-enhanced");if(!G||!J)return;const $=l,rt=V;o=!0,r=!1,i.renderFpvToCanvas(G),vv(G,J).then(ht=>{if($!==l||Me()!=="arena"||g.activeView==="workbench"){r=!0;return}u=rt,ht&&(g.vision.lastLuma=ht.rawLuma,g.vision.lastEnhancedLuma=ht.enhancedLuma),g.vision.hasEnhanced||(g.vision.hasEnhanced=!0,_e(`FPV live U-Net enhancement active (${ht?`${ht.rawLuma.toFixed(2)} -> ${ht.enhancedLuma.toFixed(2)}`:"ready"})`,"ok")),A()}).catch(ht=>{g.vision.view="raw",_e(`Enhance error: ${(ht==null?void 0:ht.message)||ht}`,"warn"),A()}).finally(()=>{o=!1,r&&Me()==="arena"&&g.activeView!=="workbench"&&g.vision.view==="enhanced"&&(r=!1,C(!0))})}function L(I=80){e&&(clearTimeout(e),e=null),!(Me()!=="arena"||g.activeView==="workbench"||!g.vision.live&&!s)&&(e=setTimeout(()=>{e=null,Me()==="arena"&&g.activeView!=="workbench"&&!g.vision.running&&(s?P(!1):g.vision.live&&(f()!==h?P(!0):L(1200)))},I))}function w(){L(30)}function S(){Me()!=="arena"||g.activeView==="workbench"||(s=!0,h="",A(),_e("Manual single-frame detect queued…"),g.vision.running||(e&&(clearTimeout(e),e=null),P(!1)))}async function P(I=!1){if(g.vision.running||Me()!=="arena"||g.activeView==="workbench")return;const V=document.getElementById("fpv-canvas"),G=document.getElementById("fpv-overlay");if(!V||!G)return;const J=y();if(!J){s=!1,g.vision.summaryText="当前浏览器不支持后台 Web Worker 检测",A();return}const $=s||!I;s=!1;const rt=l,ht=f(),_t=_();i.renderFpvToCanvas(V),g.vision.running=!0,($||!g.vision.summaryText)&&A();let Bt=!1,Xt=!1;try{const W=await J.run(V,g.vision.mode,.8,ot=>{g.vision.progressText=ot,A()});if(!W)return;if(g.vision.progressText="",rt!==l||Me()!=="arena"||g.activeView==="workbench"){Bt=!0;return}if(h=ht,d=_t,g.vision.boxes=W.boxes,g.vision.lastElapsedMs=W.elapsedMs,g.vision.provider=W.provider,g.vision.lastModeLabel=W.modeLabel,g.vision.lastLuma=W.luma,g.vision.lastEnhancedRescued=W.enhancedRescued||0,_v(G,W.boxes,V.width,V.height),W.boxes.length>0){const ot=new Map;for(const Nt of W.boxes){const Ct=Ma[Nt.cls];ot.set(Ct,(ot.get(Ct)||0)+1)}const yt=W.boxes[0],at=`${Ma[yt.cls]} ${Math.round(yt.score*100)}%`,Dt=[...ot.entries()].map(([Nt,Ct])=>`${Nt}×${Ct}`).join(" "),It=g.vision.lastEnhancedRescued>0?g.lang==="zh"?`（含增强路 ${g.vision.lastEnhancedRescued} 个）`:` (${g.vision.lastEnhancedRescued} enhanced)`:"";g.vision.summaryText=`检出 ${W.boxes.length} 个：${Dt}${It}`,g.vision.lastTargetLabel=at,($||n!==`${W.provider}:${W.modelUsed}:${at}`)&&(_e(`FPV [${W.modeLabel} · ${W.provider}] ${at} (${W.elapsedMs}ms)`,"ok"),n=`${W.provider}:${W.modelUsed}:${at}`)}else g.vision.summaryText=g.lang==="zh"?"当前视野未检出目标":"No detections",g.vision.lastTargetLabel=g.lang==="zh"?"无":"None",$&&_e(`FPV [${W.modeLabel} · ${W.provider}] no detections (${W.elapsedMs}ms)`,"warn")}catch(W){(W==null?void 0:W.name)!=="AbortError"&&(Xt=!0,g.vision.summaryText=(W==null?void 0:W.message)||"后台推理失败",g.vision.lastTargetLabel="ERR",_e(`FPV worker error: ${(W==null?void 0:W.message)||W}`,"warn"),t&&(t.close(),t=null))}finally{g.vision.progressText="",g.vision.running=!1,A(),Me()==="arena"&&g.activeView!=="workbench"&&(s||g.vision.live)&&L(Xt?4e3:s||Bt?25:1200)}}function k(){const I=g.vision.view==="enhanced"&&g.vision.hasEnhanced&&u===f(),V=document.getElementById(I?"fpv-enhanced":"fpv-canvas"),G=document.getElementById("fpv-overlay");if(!V)return;const J=document.createElement("canvas");J.width=V.width,J.height=V.height;const $=J.getContext("2d");$.drawImage(V,0,0),G&&$.drawImage(G,0,0);const rt=document.createElement("a");rt.href=J.toDataURL("image/png"),rt.download=`hakimi-fpv-${g.nightMode?"night":"day"}.png`,rt.click(),_e("Saved FPV snapshot PNG","ok")}function F(I){const V=f(),G=_();if(V!==c){c=V,m(d,G)?(l++,d=G,h="",u="",g.vision.boxes=[],g.vision.hasEnhanced=!1,E(),p=.14,A()):(u="",p=.25);const $=document.getElementById("fpv-canvas");$&&i.renderFpvToCanvas($)}else if(a+=I,a>=.055){a=0;const J=document.getElementById("fpv-canvas");J&&i.renderFpvToCanvas(J)}p>0?(p-=I,p<=0&&(p=0,g.vision.view==="enhanced"&&C(!0),g.vision.live&&!g.vision.running&&L(15))):g.vision.view==="enhanced"&&u!==V&&!o&&C(!1)}return{updateFpvCardState:A,scheduleEnhancedRefresh:C,triggerLiveLoop:w,stopLiveLoop:N,requestManualDetect:S,saveFpvSnapshot:k,invalidateScene:x,tickFpv:F,isRunning:()=>g.vision.running}}const yv=[["measure","way_clear"],["way_clear","drive_on"],["way_clear","stop_beep"],["stop_beep","stuck_check"],["stuck_check","back_off"],["stuck_check","look_around"],["look_around","room_to_turn"],["room_to_turn","back_again"],["room_to_turn","pick_clear_side"]];function Mv(i,t,e="zh",n=!1){const s=e==="zh",o=Object.fromEntries(Mo.map(l=>[l.id,l])),r=yv.map(([l,c])=>{const h=o[l],u=o[c],d=h.x+56,p=h.y+20,v=u.x+56,_=u.y+20;return`<line x1="${d}" y1="${p}" x2="${v}" y2="${_}" stroke="#b9b29f" stroke-width="2" />`}).join(""),a=Mo.map(l=>{const c=i===l.id,h=t===l.id,u=s?l.labelZh:l.labelEn;let d="#faf7ee",p="#cfc7b2",v="#1a2440";l.type==="start"?(d="#1e3a5c",p="#1e3a5c",v="#ffffff"):l.type==="decision"&&(d="#ffd977",p="#e0a928",v="#2b2611"),c&&(p="#1f9a78",l.type==="action"&&(d="#e8f7f1")),h&&(p="#0e1932");const _=l.x+56,m=l.y+20,f=l.type==="decision"?`<polygon points="${_},${m-22} ${_+58},${m} ${_},${m+22} ${_-58},${m}" fill="${d}" stroke="${p}" stroke-width="${c||h?3:1.6}" />`:`<rect x="${l.x}" y="${l.y}" width="112" height="40" rx="${l.type==="start"?20:8}" fill="${d}" stroke="${p}" stroke-width="${c||h?3:1.6}" />`;return`
      <g class="flow-node ${c?"is-active":""} ${h?"is-selected":""}" data-flow-id="${l.id}" style="cursor:${n?"default":"pointer"}">
        ${f}
        <text x="${_}" y="${m+4}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${v}" font-family="'Roboto Condensed','Noto Sans SC',sans-serif">${u}</text>
      </g>
    `}).join("");return`<svg viewBox="0 -10 980 205" class="flow-svg" xmlns="http://www.w3.org/2000/svg">${r}${a}</svg>`}async function Sv({onUpdate:i}){if(g.deploy.status==="running")return;g.deploy.status="running",g.deploy.logs=[],g.showFov=!0,en(),Ui("Starting Hakimi Night Vision model deployment…");for(const e of Oi)g.deploy.models[e.file]={state:"checking",sizeMB:null};i();let t=0;for(const e of Oi){g.deploy.models[e.file]={state:"checking",sizeMB:null},i();const n=`./workbench/model/${e.file}`;try{let s=await fetch(n,{method:"HEAD"}).catch(()=>null),o=s!=null&&s.ok?Number(s.headers.get("content-length")||0):0;if(!s||!s.ok){s=await fetch(n,{headers:{Range:"bytes=0-0"}});const r=s.headers.get("content-range")||"",a=/\/(\d+)$/.exec(r);o=Number(a?a[1]:s.headers.get("content-length")||0)}if(s.ok){const r=o>0?(o/1048576).toFixed(1):null;g.deploy.models[e.file]={state:"ready",sizeMB:r},t++,Ui(`OK  ${e.file}${r?` (${r} MB)`:""}`,"ok")}else g.deploy.models[e.file]={state:"missing",sizeMB:null},Ui(`ERR ${e.file} -> HTTP ${s.status}`,"warn")}catch(s){g.deploy.models[e.file]={state:"missing",sizeMB:null},Ui(`ERR ${e.file} -> ${(s==null?void 0:s.message)||"network error"}`,"warn")}await new Promise(s=>setTimeout(s,200)),i()}g.deploy.status="done",t===Oi.length?(Ui("All 4 ONNX models verified. Hakimi Vision ready!","ok"),Lo(g.simConfig.buzzerAudio)):Ui(`Verified ${t}/${Oi.length} models.`,"warn"),i(!0)}function bv({workbench:i,autoController:t,vision:e,goToStep:n,openPlatform:s,openWorkbench:o}){function r(){const _=document.getElementById("lesson-card");if(!_||Me()!=="arena")return;const m=g.drive,f=g.vision;_.querySelectorAll("[data-vmode]").forEach(C=>{C.classList.toggle("is-active",C.dataset.vmode===f.mode)});const E=document.getElementById("btn-toggle-live");E&&(E.textContent=f.live?st(g.lang,"liveOnBtn"):st(g.lang,"liveOffBtn")),_.querySelectorAll("[data-mode]").forEach(C=>{C.classList.toggle("is-active",C.dataset.mode===m.mode)}),_.querySelectorAll("[data-pet-act]").forEach(C=>{C.classList.toggle("is-active",C.dataset.petAct===m.action)});const x=document.getElementById("tgl-led");x&&x.classList.toggle("is-on",m.ledOn);const y=document.getElementById("tgl-buzzer");y&&y.classList.toggle("is-on",m.buzzerOn);const N=document.getElementById("hud-mode");N&&(N.textContent=m.mode.toUpperCase());const A=document.getElementById("hud-gait");A&&(A.textContent=m.gaitLabel),e.updateFpvCardState()}function a(){const _=document.getElementById("topbar"),m=g.activeView!=="workbench";_.innerHTML=`
      <div class="topbar__left">
        <a href="#parts" class="brand" id="brand-home">
          <div class="brand__logo">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fdd062" stroke-width="2.2" stroke-linecap="round">
              <path d="M5 10l-1-5 5 2h6l5-2-1 5v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-6z"/>
              <circle cx="9.5" cy="13" r="1" fill="#fdd062"/>
              <circle cx="14.5" cy="13" r="1" fill="#fdd062"/>
            </svg>
          </div>
          <div class="brand__word">${g.lang==="zh"?"哈基米<span>视觉平台</span>":"HAKIMI<span>VISION</span>"}</div>
        </a>
      </div>
      <nav class="platform-nav" aria-label="平台主导航">
        <button type="button" class="${m?"is-active":""}" id="nav-tab-platform">${st(g.lang,"navPlatform")}</button>
        <button type="button" class="${m?"":"is-active"}" id="nav-tab-workbench">${st(g.lang,"navWorkbench")}</button>
      </nav>
      <div class="topbar__right">
        <button type="button" class="icon-pill" id="btn-lang">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>
          </svg>
          <span>${g.lang==="zh"?"中文":"EN"}</span>
        </button>
        <button type="button" class="icon-pill icon-pill--sq" id="btn-settings" title="${st(g.lang,"settingsTitle")}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.2.64.78 1.08 1.45 1.09H21a2 2 0 1 1 0 4h-.09c-.67.01-1.25.45-1.51 1z"/>
          </svg>
        </button>
      </div>
    `,document.getElementById("brand-home").onclick=f=>{f.preventDefault(),s()},document.getElementById("nav-tab-platform").onclick=()=>s(),document.getElementById("nav-tab-workbench").onclick=()=>o(g.workbenchHash||"#detection"),document.getElementById("btn-lang").onclick=()=>{g.lang=g.lang==="zh"?"en":"zh",en(),v()},document.getElementById("btn-settings").onclick=()=>{g.settingsOpen=!0,p()}}function l(){const _=Me(),m=_==="arena",f=_==="deploy",E=document.getElementById("bench-card"),x=document.getElementById("bench-top-left"),y=document.getElementById("bench-tools"),N=document.getElementById("minimap-wrap");if(E&&E.classList.toggle("is-night",m&&g.nightMode),i.setNightMode(m&&g.nightMode),m)x.innerHTML=`
        <div class="bench__title-row">
          <div class="badge-circle">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <circle cx="12" cy="12" r="9"/><path d="M12 3v4M3 12h4M21 12h-4M12 21v-4"/>
            </svg>
          </div>
          <div class="bench__heading">${g.nightMode?st(g.lang,"arenaTitle"):st(g.lang,"arenaTitleDay")}</div>
          <div class="night-pill-toggle">
            <button type="button" class="night-pill-btn ${g.nightMode?"is-active":""}" id="btn-mode-night">🌙 ${st(g.lang,"nightModeBtn")}</button>
            <button type="button" class="night-pill-btn ${g.nightMode?"":"is-active"}" id="btn-mode-day">☀ ${st(g.lang,"dayModeBtn")}</button>
          </div>
        </div>
        <div class="hud-row">
          <div class="hud__item"><div class="hud__k">${st(g.lang,"hudDistance")}</div><div class="hud__v" id="hud-dist">${g.drive.frontDistCm.toFixed(1)} cm</div></div>
          <div class="hud__item"><div class="hud__k">${st(g.lang,"hudGait")}</div><div class="hud__v" id="hud-gait">${g.drive.gaitLabel}</div></div>
          <div class="hud__item"><div class="hud__k">${st(g.lang,"hudMode")}</div><div class="hud__v" id="hud-mode">${g.drive.mode.toUpperCase()}</div></div>
          <div class="hud__item"><div class="hud__k">${st(g.lang,"hudTarget")}</div><div class="hud__v" id="hud-target">${Ze(g.vision.lastTargetLabel)}</div></div>
        </div>
      `,y.innerHTML=`
        <button type="button" class="tool ${g.nightMode?"is-active":""}" id="tool-night" title="${st(g.lang,"nightTitle")}">
          ${g.nightMode?"🌙":"☀"}
        </button>
        <button type="button" class="tool ${g.showFov?"is-active":""}" id="tool-fov" title="${st(g.lang,"fovTitle")}">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/>
          </svg>
        </button>
        <button type="button" class="tool ${g.shellXray?"is-active":""}" id="tool-xray" title="${st(g.lang,"xrayTitle")}">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>
          </svg>
        </button>
        <button type="button" class="tool ${g.simConfig.chaseCam?"is-active":""}" id="tool-chase" title="${st(g.lang,"chaseTitle")}">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>
          </svg>
        </button>
        <button type="button" class="tool" id="tool-flow" title="${st(g.lang,"flowTitle")}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h6v9M6 9v6h9"/>
          </svg>
        </button>
      `,document.getElementById("btn-mode-night").onclick=()=>{g.nightMode=!0,en(),e.invalidateScene(!0),l(),g.vision.live&&e.triggerLiveLoop()},document.getElementById("btn-mode-day").onclick=()=>{g.nightMode=!1,en(),e.invalidateScene(!0),l(),g.vision.live&&e.triggerLiveLoop()},document.getElementById("tool-night").onclick=()=>{g.nightMode=!g.nightMode,en(),e.invalidateScene(!0),l(),g.vision.live&&e.triggerLiveLoop()},document.getElementById("tool-fov").onclick=()=>{g.showFov=!g.showFov,en(),l()},document.getElementById("tool-xray").onclick=()=>{g.shellXray=!g.shellXray,l()},document.getElementById("tool-chase").onclick=()=>{g.simConfig.chaseCam=!g.simConfig.chaseCam,en(),l()},document.getElementById("tool-flow").onclick=()=>{g.flowModalOpen=!0,p()},N.style.display="block";else{x.innerHTML=`
        <div class="bench__title-row">
          <div class="badge-circle">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              ${f?'<path d="M4 9V5h4M16 5h4v4M20 15v4h-4M8 19H4v-4"/><circle cx="12" cy="12" r="3"/>':'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'}
            </svg>
          </div>
          <div class="bench__heading">${f?st(g.lang,"deployTitle"):st(g.lang,"workbenchTitle")}</div>
          ${f&&g.deploy.status==="done"?`<div class="pill--status"><span class="status-dot"></span><span>${g.lang==="zh"?"视觉算法已挂载":"Models Ready"}</span></div>`:""}
        </div>
      `;const A=g.stepIdx>=1&&g.stepIdx<=3,C=g.stepIdx>=3,L=g.stepIdx>=3,w=g.stepIdx>=1;y.innerHTML=`
        ${A?`<button type="button" class="tool tool--primary" id="tool-play" title="${st(g.lang,"playTitle")}">
                ${g.isPlaying?'<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>':'<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>'}
               </button>
               <button type="button" class="tool" id="tool-speed" title="${st(g.lang,"speedTitle")}">${g.playSpeed}×</button>`:""}
        ${L?`<button type="button" class="tool ${g.showFov?"is-active":""}" id="tool-fov" title="${st(g.lang,"fovTitle")}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/>
                </svg>
               </button>`:""}
        ${C?`<button type="button" class="tool ${g.shellXray?"is-active":""}" id="tool-xray" title="${st(g.lang,"xrayTitle")}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>
                </svg>
               </button>`:""}
        ${w?`<button type="button" class="tool ${g.exploded?"is-active":""}" id="tool-explode" title="${st(g.lang,"explodeTitle")}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
               </button>`:""}
      `,L&&(document.getElementById("tool-fov").onclick=()=>{g.showFov=!g.showFov,en(),l()}),C&&(document.getElementById("tool-xray").onclick=()=>{g.shellXray=!g.shellXray,l()}),A&&(document.getElementById("tool-play").onclick=()=>{g.isPlaying=!g.isPlaying,g.isPlaying&&g.animPhase>=1&&(g.animPhase=0),l()},document.getElementById("tool-speed").onclick=()=>{g.playSpeed=g.playSpeed===1?2:g.playSpeed===2?.5:1,l()}),w&&(document.getElementById("tool-explode").onclick=()=>{g.exploded=!g.exploded,l()}),N.style.display="none"}e.updateFpvCardState()}function c(){const _=Ja(g.lang),m=document.getElementById("timeline"),f=_.map((y,N)=>{const A=N<g.stepIdx||y.id==="deploy"&&g.deploy.status==="done";return`
          <button type="button" class="stepcard ${N===g.stepIdx?"is-active":""} ${A?"is-done":""}" data-step-idx="${N}">
            <div class="stepcard__icon">${Ih(y.id)}</div>
            <div class="stepcard__meta">
              <span class="stepcard__num">${A&&N!==g.stepIdx?"✓ ":""}${y.num}</span>
              <span class="stepcard__name">${y.short}</span>
            </div>
          </button>
        `}).join(""),E='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><path d="m10 5 7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';m.innerHTML=`
      <button type="button" class="nav-arrow nav-arrow--prev" id="tl-prev" aria-label="${st(g.lang,"timelinePrev")}" title="${st(g.lang,"timelinePrev")}" ${g.stepIdx===0?"disabled":""}>${E}</button>
      <div class="timeline-track" id="tl-track">${f}</div>
      <button type="button" class="nav-arrow" id="tl-next" aria-label="${st(g.lang,"timelineNext")}" title="${st(g.lang,"timelineNext")}" ${g.stepIdx===_.length-1?"disabled":""}>${E}</button>
    `,m.querySelectorAll("[data-step-idx]").forEach(y=>{y.onclick=()=>n(Number(y.dataset.stepIdx))}),document.getElementById("tl-prev").onclick=()=>n(g.stepIdx-1),document.getElementById("tl-next").onclick=()=>n(g.stepIdx+1);const x=m.querySelector(".stepcard.is-active");x&&x.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}function h(){const _=g.drive,m=g.vision,f=`
      <div class="arena-tabs" role="tablist">
        <button type="button" class="arena-tab ${g.arenaTab==="vision"?"is-active":""}" data-arena-tab="vision" role="tab" aria-selected="${g.arenaTab==="vision"}">${st(g.lang,"arenaTabVision")}</button>
        <button type="button" class="arena-tab ${g.arenaTab==="control"?"is-active":""}" data-arena-tab="control" role="tab" aria-selected="${g.arenaTab==="control"}">${st(g.lang,"arenaTabControl")}</button>
      </div>
    `;return g.arenaTab==="control"?`
        ${f}
        <div class="section-bar" style="margin-top:10px;"><span class="section-bar__title">${st(g.lang,"driveHeading")}</span></div>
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
              <div class="slider-row__head"><span>${st(g.lang,"speedLabel")}</span><span id="val-speed">${_.speedPct}%</span></div>
              <input type="range" min="20" max="100" value="${_.speedPct}" class="slider" id="rng-speed" />
            </div>
            <div>
              <div style="font-size:12.5px;font-weight:600;margin-bottom:4px;">${st(g.lang,"modeLabel")}</div>
              <div class="seg" style="width:100%;justify-content:space-between;">
                <button type="button" class="seg__btn ${_.mode==="manual"?"is-active":""}" data-mode="manual" style="flex:1;justify-content:center;">${st(g.lang,"modeManual")}</button>
                <button type="button" class="seg__btn ${_.mode==="auto"?"is-active":""}" data-mode="auto" style="flex:1;justify-content:center;">${st(g.lang,"modeAuto")}</button>
                <button type="button" class="seg__btn ${_.mode==="stop"?"is-active":""}" data-mode="stop" style="flex:1;justify-content:center;">${st(g.lang,"modeStop")}</button>
              </div>
            </div>
          </div>
        </div>

        <div class="section-bar"><span class="section-bar__title">${st(g.lang,"petActionsHeading")}</span></div>
        <div class="pet-actions">
          ${[["stand","actStand"],["sit","actSit"],["wave","actWave"],["mambo","actMambo"],["stretch","actStretch"],["sleep","actSleep"]].map(([E,x])=>`<button type="button" class="pet-btn ${_.action===E?"is-active":""}" data-pet-act="${E}">${st(g.lang,x)}</button>`).join("")}
          <button type="button" class="pet-btn" id="btn-head-pat">🐾 ${st(g.lang,"actPet")}</button>
        </div>

        <div class="section-bar"><span class="section-bar__title">${st(g.lang,"actuatorsHeading")}</span></div>
        <div class="actuators-row">
          <div class="switch-tile">
            <span>${st(g.lang,"ledLabel")}</span>
            <button type="button" class="toggle ${_.ledOn?"is-on":""}" id="tgl-led"></button>
          </div>
          <div class="switch-tile">
            <span>${st(g.lang,"buzzerLabel")}</span>
            <button type="button" class="toggle ${_.buzzerOn?"is-on":""}" id="tgl-buzzer"></button>
          </div>
        </div>
        <div class="slider-row" style="margin-top:10px;">
          <div class="slider-row__head"><span>${st(g.lang,"pitchLabel")}</span><span id="val-pitch">${_.pitchDeg}°</span></div>
          <input type="range" min="-18" max="18" value="${_.pitchDeg}" class="slider" id="rng-pitch" />
        </div>

        <div class="kbd-strip">
          <span><span class="kbd">WASD</span> 移动</span>
          <span><span class="kbd">Space</span> 急停</span>
          <span><span class="kbd">N</span> 夜/昼</span>
          <span><span class="kbd">V</span> 视锥</span>
          <span><span class="kbd">C</span> 跟随</span>
        </div>
      `:`
      ${f}
      <div class="section-bar" style="margin-top:10px;"><span class="section-bar__title">${st(g.lang,"visionHeading")}</span></div>
      <div class="vision-panel">
        <div class="seg" style="width:100%;">
          <button type="button" class="seg__btn ${m.mode==="B"?"is-active":""}" data-vmode="B" style="flex:1;justify-content:center;">${st(g.lang,"detectModeFast")}</button>
          <button type="button" class="seg__btn ${m.mode==="auto"?"is-active":""}" data-vmode="auto" style="flex:1;justify-content:center;">${st(g.lang,"detectModeAuto")}</button>
          <button type="button" class="seg__btn ${m.mode==="C"?"is-active":""}" data-vmode="C" style="flex:1;justify-content:center;">${st(g.lang,"detectModePrecision")}</button>
        </div>
        <div class="vision-model-note">
          ${g.lang==="zh"?"快速：<code>B_original_finetuned.onnx</code> · 自动：暗光(&lt;0.20)或低置信度切高精度 · 高精度：<code>best_unet.onnx</code> + <code>C_mixed_finetuned.onnx</code> 双路融合 · 显示阈值 80%":"Fast: <code>B_original_finetuned.onnx</code> · Auto: dark(&lt;0.20) or weak det routes to Precision · Precision: <code>best_unet.onnx</code> + <code>B</code>/<code>C_mixed_finetuned.onnx</code> · Display threshold 80%"}
        </div>
        <div class="vision-btn-row">
          <button type="button" class="btn-primary" id="btn-toggle-live">
            ${m.live?st(g.lang,"liveOnBtn"):st(g.lang,"liveOffBtn")}
          </button>
          <button type="button" class="pet-btn" id="btn-detect-fpv">${st(g.lang,"singleDetectBtn")}</button>
          <button type="button" class="pet-btn" id="btn-save-fpv">${st(g.lang,"saveFpvBtn")}</button>
        </div>
        <div class="vision-summary" id="vision-summary">
          ${m.summaryText?`<strong>${Ze(m.lastModeLabel||"ONNX")}</strong>${m.provider?` · <strong>${Ze(m.provider)} · ${m.lastElapsedMs}ms</strong>`:""} · ${Ze(m.summaryText)}`:g.lang==="zh"?"进入仿真后自动在后台 Web Worker（WebGPU 优先）连续实时检测，不卡顿 3D 画面。":"Continuous off-thread Worker detection (WebGPU-first) runs automatically in #arena."}
        </div>
        <button type="button" class="btn-deploy-wb" data-open-wb="#detection" style="width:100%;">${st(g.lang,"openVisionBtn")}</button>
      </div>

      <div class="section-bar">
        <span class="section-bar__title">${st(g.lang,"serialHeading")}</span>
        <button type="button" class="term-btn" id="btn-clear-serial" style="background:#edeae0;color:var(--ink);">${st(g.lang,"clearBtn")}</button>
      </div>
      <div class="terminal">
        <div class="serial-log" id="serial-log">${Th()}</div>
      </div>
    `}function u(){var S;const _=Ac(g.lang),m=Ja(g.lang),f=m[g.stepIdx],E=document.getElementById("lesson-card"),x=g.partDetailId?`part:${g.partDetailId}`:f.id==="arena"?`step:arena:${g.arenaTab}`:`step:${f.id}`,y=E.dataset.viewKey===x&&((S=E.querySelector(".lesson__body"))==null?void 0:S.scrollTop)||0;if(g.partDetailId){const P=_.find(k=>k.id===g.partDetailId);if(P){const k=m[P.step-1]||f;E.dataset.viewKey=x,E.innerHTML=`
          <div class="lesson__body">
            <div class="partview__top">
              <button type="button" class="pill-back" id="btn-part-back">${st(g.lang,"backToStep",{n:f.num,short:f.short})}</button>
              <span class="kbd">${st(g.lang,"escBadge")}</span>
            </div>
            <div class="lesson__kicker">${P.category}</div>
            <h2 class="lesson__title">${P.name}</h2>
            <p class="lesson__intro" style="margin-top:10px;">${P.desc}</p>
            <div class="section-bar"><span class="section-bar__title">${st(g.lang,"specsHeading")}</span></div>
            <div class="tile-list">
              ${P.specs.map(F=>`<div class="spec-row"><span class="spec-row__k">${F.k}</span><span class="spec-row__v">${F.v}</span></div>`).join("")}
            </div>
            <div class="note-box">${st(g.lang,"fittedInStep",{n:k.num,short:k.short})}</div>
          </div>
        `,document.getElementById("btn-part-back").onclick=()=>{g.partDetailId=null,g.hoveredPartId=null,i.frameCamera(f.id==="parts"?"mat":"bench",null,f.id),u()};return}}let N="";if(f.id==="parts")N=`
        <p class="lesson__intro">${f.intro}</p>
        <div class="section-bar">
          <span class="section-bar__title">${st(g.lang,"partsHeading")}</span>
          <span class="section-bar__count">${_.length} 项</span>
        </div>
        <div class="tile-list">
          ${_.map(P=>`
              <button type="button" class="need-chip" data-part-open="${P.id}" data-part-hover="${P.id}">
                <span class="qty-pill">${P.qty}</span>
                <span class="bom-row__name">${P.name}</span>
              </button>`).join("")}
        </div>
        ${f.note?`<div class="note-box">${f.note}</div>`:""}
      `;else if(f.id==="arena")N=h();else if(f.id==="deploy"){const P=g.lang==="zh",k=g.deploy.status==="running",F=g.deploy.status==="done";N=`
        <p class="lesson__intro">${f.intro}</p>
        <div class="deploy-actions-bar">
          <button type="button" class="btn-primary" id="btn-run-deploy" ${k?"disabled":""}>
            ${k?st(g.lang,"deployingBtn"):F?st(g.lang,"deployedBtn"):st(g.lang,"deployBtn")}
          </button>
          <button type="button" class="btn-deploy-wb ${F?"is-ready":""}" data-open-wb="#detection">${st(g.lang,"enterWorkbench")}</button>
        </div>

        <div class="section-bar"><span class="section-bar__title">${st(g.lang,"deployFeaturesHeading")}</span></div>
        <div class="feature-grid">
          ${Nh.map((I,V)=>`
            <a href="./workbench/${I.hash}" data-open-wb="${I.hash}" class="feature-card ${V===0?"is-primary":""}">
              <div class="feature-card__body">
                <div class="feature-card__head">
                  <span class="feature-card__title">${P?I.titleZh:I.titleEn}</span>
                  <span class="feature-card__badge">${P?I.badgeZh:I.badgeEn}</span>
                </div>
                <div class="feature-card__desc">${P?I.descZh:I.descEn}</div>
              </div>
              <span class="feature-card__arrow">→</span>
            </a>`).join("")}
        </div>

        <div class="section-bar"><span class="section-bar__title">${st(g.lang,"deployModelsHeading")}</span></div>
        <div class="tile-list">
          ${Oi.map(I=>{const V=g.deploy.models[I.file]||{state:"pending",sizeMB:null},G=V.state==="checking"?"is-checking":V.state==="ready"?"is-ready":V.state==="missing"?"is-missing":"",J=V.state==="checking"?st(g.lang,"modelChecking"):V.state==="ready"?V.sizeMB?`${st(g.lang,"modelReady")} · ${V.sizeMB} MB`:st(g.lang,"modelReady"):V.state==="missing"?st(g.lang,"modelMissing"):st(g.lang,"modelPending");return`
              <div class="model-row">
                <div class="model-row__meta">
                  <div class="model-row__file">${I.file}</div>
                  <div class="model-row__desc">${P?`${I.roleZh} · ${I.descZh}`:`${I.roleEn} · ${I.descEn}`}</div>
                </div>
                <span class="model-status ${G}">${J}</span>
              </div>`}).join("")}
        </div>

        <div class="section-bar"><span class="section-bar__title">${st(g.lang,"deployLogHeading")}</span></div>
        <div class="terminal">
          <div class="serial-log" id="deploy-log">${Ah()}</div>
        </div>
      `}else{const P=(f.need||[]).map(k=>_.find(F=>F.id===k)).filter(Boolean);N=`
        <p class="lesson__intro">${f.intro}</p>
        <div class="section-bar"><span class="section-bar__title">${st(g.lang,"modulesHeading")}</span></div>
        <div class="tile-list">
          ${P.map(k=>`
              <button type="button" class="need-chip" data-part-open="${k.id}" data-part-hover="${k.id}">
                <span class="qty-pill">${k.qty}</span>
                <span class="bom-row__name">${k.name}</span>
              </button>`).join("")}
        </div>
        ${f.pins?`
          <div class="section-bar">
            <span class="section-bar__title">${st(g.lang,"pinMapHeading")}</span>
          </div>
          <div class="tile-list">
            ${f.pins.map(k=>`
                <div class="pin-row" data-wire-hover="${k.id}">
                  <span class="pin-row__label">${k.label}</span>
                  <span class="pin-badge">${k.pin}</span>
                </div>`).join("")}
          </div>`:""}
        ${f.highlights?`
          <div class="section-bar"><span class="section-bar__title">${st(g.lang,"highlightsHeading")}</span></div>
          <div class="highlight-list">
            ${f.highlights.map((k,F)=>`
                <div class="highlight-row">
                  <span class="highlight-dot">${F+1}</span>
                  <span>${k}</span>
                </div>`).join("")}
          </div>`:""}
        ${f.note?`<div class="note-box">${f.note}</div>`:""}
      `}const A=m[g.stepIdx+1];E.dataset.viewKey=x,E.innerHTML=`
      <div class="lesson__head">
        <div class="badge-circle badge-circle--lg">${f.num}</div>
        <div>
          <div class="lesson__kicker">${f.kicker}</div>
          <h1 class="lesson__title">${f.title}</h1>
        </div>
      </div>
      <div class="lesson__body">${N}</div>
      <div class="lesson__foot">
        <button type="button" class="btn-ghost" id="btn-prev-step" ${g.stepIdx===0?"disabled":""}>${st(g.lang,"backBtn")}</button>
        <span style="font-size:12px;color:var(--muted);">${st(g.lang,"stepsHint")}</span>
        ${A?`<button type="button" class="btn-primary" id="btn-next-step">${st(g.lang,"nextPrefix")}${A.short} →</button>`:`<button type="button" class="btn-primary" data-open-wb="#detection">${st(g.lang,"enterWorkbench")}</button>`}
      </div>
    `;const C=E.querySelector(".lesson__body");C&&y>0&&(C.scrollTop=y);const L=document.getElementById("serial-log");L&&(L.scrollTop=L.scrollHeight);const w=document.getElementById("deploy-log");w&&(w.scrollTop=w.scrollHeight),d(f),f.id==="arena"&&e.updateFpvCardState()}function d(_){const m=document.getElementById("lesson-card");m.querySelectorAll("[data-open-wb]").forEach(x=>{x.onclick=y=>{y.preventDefault(),o(x.dataset.openWb||"#detection")}}),m.querySelectorAll("[data-part-open]").forEach(x=>{x.onclick=()=>{g.partDetailId=x.dataset.partOpen,g.hoveredPartId=x.dataset.partOpen,i.frameCamera("bench",g.partDetailId),u()}}),m.querySelectorAll("[data-part-hover]").forEach(x=>{x.onmouseenter=()=>{g.hoveredPartId=x.dataset.partHover},x.onmouseleave=()=>{g.partDetailId||(g.hoveredPartId=null)}}),m.querySelectorAll("[data-wire-hover]").forEach(x=>{x.onmouseenter=()=>{g.hoveredWireId=x.dataset.wireHover},x.onmouseleave=()=>{g.hoveredWireId=null}});const f=document.getElementById("btn-run-deploy");if(f&&(f.onclick=()=>Sv({onUpdate:x=>{x&&(l(),c()),u()}})),_.id==="arena"){m.querySelectorAll("[data-arena-tab]").forEach(F=>{F.onclick=()=>{const I=F.dataset.arenaTab;g.arenaTab!==I&&(g.arenaTab=I,u())}}),m.querySelectorAll("[data-vmode]").forEach(F=>{F.onclick=()=>{g.vision.mode=F.dataset.vmode,e.invalidateScene(!0),g.vision.mode==="C"?(g.vision.view="enhanced",e.scheduleEnhancedRefresh(!0)):g.vision.mode==="B"&&(g.vision.view="raw"),_e(`FPV mode -> ${g.vision.mode}`),r(),g.vision.live&&e.triggerLiveLoop()}});const x=document.getElementById("btn-toggle-live");x&&(x.onclick=()=>{g.vision.live=!g.vision.live,_e(`Live FPV detection -> ${g.vision.live?"ON":"PAUSED"}`),r(),g.vision.live?e.triggerLiveLoop():e.stopLiveLoop()});const y=document.getElementById("btn-detect-fpv");y&&(y.onclick=()=>e.requestManualDetect());const N=document.getElementById("btn-save-fpv");N&&(N.onclick=()=>e.saveFpvSnapshot());const A=(F,I)=>{if(F==="stop"){g.drive.mode="stop",g.drive.dpad={throttle:0,turn:0},_e("EMERGENCY STOP"),r();return}I&&(g.drive.mode="manual"),g.drive.dpad=I?{throttle:F==="up"?1:F==="down"?-1:0,turn:F==="left"?1:F==="right"?-1:0}:{throttle:0,turn:0}};m.querySelectorAll("[data-dpad]").forEach(F=>{const I=F.dataset.dpad;F.onpointerdown=V=>{V.preventDefault(),A(I,!0)},F.onpointerup=()=>A(I,!1),F.onpointerleave=()=>A(I,!1),F.onpointercancel=()=>A(I,!1)});const C=document.getElementById("rng-speed");C&&(C.oninput=()=>{g.drive.speedPct=Number(C.value),document.getElementById("val-speed").textContent=`${g.drive.speedPct}%`});const L=document.getElementById("rng-pitch");L&&(L.oninput=()=>{g.drive.pitchDeg=Number(L.value),document.getElementById("val-pitch").textContent=`${g.drive.pitchDeg}°`}),m.querySelectorAll("[data-mode]").forEach(F=>{F.onclick=()=>{g.drive.mode=F.dataset.mode,g.drive.mode==="auto"?(t.reset(),_e("Mode -> AUTO (Obstacle avoider active)","ok")):_e(`Mode -> ${g.drive.mode.toUpperCase()}`),r()}}),m.querySelectorAll("[data-pet-act]").forEach(F=>{F.onclick=()=>{const I=F.dataset.petAct;g.drive.mode="manual",g.drive.action=I,g.drive.mood=I==="mambo"?"mambo":I==="sleep"?"sleep":"happy",I==="mambo"?bh(g.simConfig.buzzerAudio):Lo(g.simConfig.buzzerAudio),_e(`Pet Action -> ${I.toUpperCase()}`,"ok"),r()}});const w=document.getElementById("btn-head-pat");w&&(w.onclick=()=>{g.drive.mode="manual",g.drive.mood="pet",g.drive.action="wave",Lo(g.simConfig.buzzerAudio),_e("TTP223 Head Touch -> Happy chirp & wave!","ok"),setTimeout(()=>{g.drive.mood==="pet"&&(g.drive.mood="happy")},2200),r()});const S=document.getElementById("tgl-led");S&&(S.onclick=()=>{g.drive.ledOn=!g.drive.ledOn,_e(`Collar LED: ${g.drive.ledOn?"ON":"OFF"}`),r()});const P=document.getElementById("tgl-buzzer");P&&(P.onclick=()=>{g.drive.buzzerOn=!g.drive.buzzerOn,g.drive.buzzerOn&&Sh(g.simConfig.buzzerAudio),_e(`Buzzer: ${g.drive.buzzerOn?"ON":"OFF"}`),r()});const k=document.getElementById("btn-clear-serial");k&&(k.onclick=()=>{g.drive.serialLines=[];const F=document.getElementById("serial-log");F&&(F.innerHTML="")})}document.getElementById("btn-prev-step").onclick=()=>n(g.stepIdx-1);const E=document.getElementById("btn-next-step");E&&(E.onclick=()=>n(g.stepIdx+1))}function p(){const _=document.getElementById("modal-root");if(!g.settingsOpen&&!g.flowModalOpen){_.innerHTML="";return}if(g.settingsOpen)_.innerHTML=`
        <div class="modal-backdrop" id="modal-bg">
          <div class="modal-card">
            <div class="modal-head">
              <div class="modal-title">${st(g.lang,"settingsTitle")}</div>
              <button type="button" class="icon-pill icon-pill--sq" id="btn-close-modal">✕</button>
            </div>
            <div class="section-bar"><span class="section-bar__title">${st(g.lang,"connectLabel")}</span></div>
            <div class="seg" style="width:100%;">
              <button type="button" class="seg__btn ${g.simConfig.target==="sim"?"is-active":""}" data-target="sim" style="flex:1;justify-content:center;">${st(g.lang,"simPill")}</button>
              <button type="button" class="seg__btn ${g.simConfig.target==="real"?"is-active":""}" data-target="real" style="flex:1;justify-content:center;">${st(g.lang,"realPill")}</button>
            </div>
            <p style="font-size:13px;color:var(--muted);margin:8px 0 12px;">
              ${g.simConfig.target==="sim"?st(g.lang,"connectSimDesc"):st(g.lang,"connectRealDesc")}
            </p>
            <div class="section-bar"><span class="section-bar__title">${st(g.lang,"displaySoundHeading")}</span></div>
            <div class="tile-list">
              <div class="switch-tile"><span>${st(g.lang,"optNight")}</span><button type="button" class="toggle ${g.nightMode?"is-on":""}" id="set-night"></button></div>
              <div class="switch-tile"><span>${st(g.lang,"optBuzzer")}</span><button type="button" class="toggle ${g.simConfig.buzzerAudio?"is-on":""}" id="set-buzzer"></button></div>
              <div class="switch-tile"><span>${st(g.lang,"optBeam")}</span><button type="button" class="toggle ${g.simConfig.showBeam?"is-on":""}" id="set-beam"></button></div>
              <div class="switch-tile"><span>${st(g.lang,"optFov")}</span><button type="button" class="toggle ${g.showFov?"is-on":""}" id="set-fov"></button></div>
              <div class="switch-tile"><span>${st(g.lang,"optChase")}</span><button type="button" class="toggle ${g.simConfig.chaseCam?"is-on":""}" id="set-chase"></button></div>
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:16px;">
              <button type="button" class="btn-ghost" id="btn-reset-sim">${st(g.lang,"resetSimBtn")}</button>
              <button type="button" class="btn-primary" id="btn-apply-settings">${st(g.lang,"applyBtn")}</button>
            </div>
          </div>
        </div>
      `,_.querySelectorAll("[data-target]").forEach(m=>{m.onclick=()=>{g.simConfig.target=m.dataset.target,p()}}),document.getElementById("set-night").onclick=()=>{g.nightMode=!g.nightMode,p()},document.getElementById("set-buzzer").onclick=()=>{g.simConfig.buzzerAudio=!g.simConfig.buzzerAudio,p()},document.getElementById("set-beam").onclick=()=>{g.simConfig.showBeam=!g.simConfig.showBeam,p()},document.getElementById("set-fov").onclick=()=>{g.showFov=!g.showFov,p()},document.getElementById("set-chase").onclick=()=>{g.simConfig.chaseCam=!g.simConfig.chaseCam,p()},document.getElementById("btn-reset-sim").onclick=()=>{i.dog.root.position.set(0,0,0),i.dog.root.rotation.set(0,0,0),t.reset(),_e("Simulation pose reset to origin"),g.settingsOpen=!1,p()},document.getElementById("btn-close-modal").onclick=document.getElementById("btn-apply-settings").onclick=()=>{en(),g.settingsOpen=!1,p(),l()},document.getElementById("modal-bg").onclick=m=>{m.target.id==="modal-bg"&&(g.settingsOpen=!1,p())};else if(g.flowModalOpen){const m=Mo.find(x=>x.id===g.selectedFlowId)||Mo[1],f=g.drive.mode==="auto"?t.activeNode:null,E=g.lang==="zh";_.innerHTML=`
        <div class="modal-backdrop" id="modal-bg">
          <div class="modal-card modal-card--wide">
            <div class="modal-head">
              <div>
                <span class="modal-title">${st(g.lang,"flowModalTitle")}</span>
                <span style="margin-left:10px;font-size:13px;color:var(--muted);">${st(g.lang,"flowModalSub")}</span>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <span style="font-size:12.5px;color:var(--muted);">${st(g.lang,"flowPickHint")}</span>
                <button type="button" class="icon-pill icon-pill--sq" id="btn-close-modal">✕</button>
              </div>
            </div>
            <div class="flow-svg-box" id="flow-modal-svg">${Mv(f,g.selectedFlowId,g.lang,!1)}</div>
            <div class="flow-detail-grid">
              <div class="card" style="padding:12px 14px;">
                <span class="qty-pill" style="background:var(--yellow);color:var(--yellow-ink);">${m.type.toUpperCase()}</span>
                <h3 style="margin:8px 0 6px;color:var(--ink);">${E?m.labelZh:m.labelEn}</h3>
                <p style="margin:0;font-size:13.5px;color:var(--ink-soft);">${E?m.descZh:m.descEn}</p>
              </div>
              <div class="terminal">
                <div class="terminal__bar"><span>${st(g.lang,"flowCodeCaption")}</span></div>
                <pre class="terminal__pre"><code>${Ze(m.code)}</code></pre>
              </div>
            </div>
          </div>
        </div>
      `,_.querySelectorAll("[data-flow-id]").forEach(x=>{x.onclick=()=>{g.selectedFlowId=x.dataset.flowId,p()}}),document.getElementById("btn-close-modal").onclick=()=>{g.flowModalOpen=!1,p()},document.getElementById("modal-bg").onclick=x=>{x.target.id==="modal-bg"&&(g.flowModalOpen=!1,p())}}}function v(){a(),l(),c(),u(),p()}return{renderTopbar:a,renderBenchOverlays:l,renderTimeline:c,renderLessonCard:u,renderModals:p,renderAll:v,syncArenaControlsDom:r}}wh();const Ev=document.getElementById("app");Ev.innerHTML=`
  <header class="topbar" id="topbar"></header>
  <main class="workspace" id="platform-workspace">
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
  <section class="workbench-pane" id="workbench-pane" hidden>
    <iframe id="workbench-frame" title="哈基米工作台" allow="camera; microphone; clipboard-write"></iframe>
  </section>
  <div id="modal-root"></div>
`;const ne=av(document.getElementById("canvas-wrap"),document.getElementById("label-layer")),Ch=new Fh,Ee=xv({workbench:ne});let be;function wv(){g.activeView="platform";const i=document.getElementById("platform-workspace"),t=document.getElementById("workbench-pane");i&&(i.hidden=!1),t&&(t.hidden=!0),be.renderTopbar(),Ee.updateFpvCardState(),Me()==="arena"&&g.vision.live&&(Ee.invalidateScene(!0),Ee.triggerLiveLoop())}function Tv(i="#detection"){g.activeView="workbench",g.workbenchHash=i,Ee.stopLiveLoop();const t=document.getElementById("platform-workspace"),e=document.getElementById("workbench-pane"),n=document.getElementById("workbench-frame");if(t&&(t.hidden=!0),e&&(e.hidden=!1),n)if(!n.dataset.loaded)n.src=`./workbench/?embed=1${i}`,n.dataset.loaded="1";else try{n.contentWindow&&n.contentWindow.location.hash!==i&&(n.contentWindow.location.hash=i)}catch{n.src=`./workbench/?embed=1${i}`}be.renderTopbar()}function ba(i,t=!0){g.activeView==="workbench"&&(g.activeView="platform",document.getElementById("platform-workspace").hidden=!1,document.getElementById("workbench-pane").hidden=!0);const e=Math.max(0,Math.min(zi.length-1,i));g.stepIdx=e,g.partDetailId=null,g.hoveredPartId=null,g.hoveredWireId=null,g.exploded=!1;const n=zi[e].id,s=e>=1&&e<=3;t&&s?(g.isPlaying=!0,g.animPhase=0):(g.isPlaying=!1,g.animPhase=1),n!=="arena"?Ee.stopLiveLoop():Ee.invalidateScene(!0),t&&n==="arena"&&(g.drive.mode="manual",g.drive.action="stand",g.drive.mood="happy",Lo(g.simConfig.buzzerAudio));const o=zi[e].hash;window.location.hash!==o&&(window.location.hash=o);const r=n==="arena",a=n==="parts";ne.setMode(r),ne.frameCamera(a?"mat":r?"arena":"bench",null,n,!1),be.renderAll(),r&&g.vision.live&&Ee.triggerLiveLoop()}be=bv({workbench:ne,autoController:Ch,vision:Ee,goToStep:ba,openPlatform:wv,openWorkbench:Tv});_e("Hakimi Vision 3D Simulator ready","ok");_e("Simulated motion control · Inference: Browser ONNX");_e("Virtual camera and scene lighting ready","ok");document.getElementById("fpv-tab-raw").onclick=()=>{g.vision.view="raw",Ee.updateFpvCardState()};document.getElementById("fpv-tab-enh").onclick=()=>{g.vision.view="enhanced",Ee.updateFpvCardState(),Ee.scheduleEnhancedRefresh(!0)};document.getElementById("btn-fpv-quick-detect").onclick=()=>{g.vision.live=!g.vision.live,_e(`Live FPV detection -> ${g.vision.live?"ON":"PAUSED"}`),be.syncArenaControlsDom(),g.vision.live?Ee.triggerLiveLoop():Ee.stopLiveLoop()};window.addEventListener("hashchange",()=>{if(window.location.hash===zi[g.stepIdx].hash)return;const i=g.stepIdx;wh(),i!==g.stepIdx&&g.stepIdx>=1&&g.stepIdx<=3&&(g.isPlaying=!0,g.animPhase=0);const t=Me();t!=="arena"?Ee.stopLiveLoop():Ee.invalidateScene(!0);const e=t==="arena",n=t==="parts";ne.setMode(e),ne.frameCamera(n?"mat":e?"arena":"bench",null,t,!1),be.renderAll(),e&&g.vision.live&&Ee.triggerLiveLoop()});window.addEventListener("keydown",i=>{if(g.activeView==="workbench"||i.target.tagName==="INPUT"||i.target.tagName==="TEXTAREA")return;const t=i.key.toLowerCase();if(i.key==="Escape"){if(g.settingsOpen||g.flowModalOpen){g.settingsOpen=!1,g.flowModalOpen=!1,be.renderModals();return}if(g.partDetailId){g.partDetailId=null,g.hoveredPartId=null,ne.frameCamera(Me()==="parts"?"mat":"bench",null,Me()),be.renderLessonCard();return}}if(t==="v"&&g.stepIdx>=3){g.showFov=!g.showFov,en(),be.renderBenchOverlays();return}if(Me()!=="arena"){i.key==="ArrowRight"?ba(g.stepIdx+1):i.key==="ArrowLeft"?ba(g.stepIdx-1):t==="e"&&g.stepIdx>=1?(g.exploded=!g.exploded,be.renderBenchOverlays()):t==="x"&&g.stepIdx>=3&&(g.shellXray=!g.shellXray,be.renderBenchOverlays());return}t==="n"?(g.nightMode=!g.nightMode,en(),Ee.invalidateScene(!0),be.renderBenchOverlays(),g.vision.live&&Ee.triggerLiveLoop()):t==="w"||i.key==="ArrowUp"?(g.drive.mode="manual",g.drive.keys.up=!0):t==="s"||i.key==="ArrowDown"?(g.drive.mode="manual",g.drive.keys.down=!0):t==="a"||i.key==="ArrowLeft"?(g.drive.mode="manual",g.drive.keys.left=!0):t==="d"||i.key==="ArrowRight"?(g.drive.mode="manual",g.drive.keys.right=!0):i.code==="Space"?(i.preventDefault(),g.drive.mode="stop",_e("EMERGENCY STOP"),be.syncArenaControlsDom()):t==="l"?(g.drive.ledOn=!g.drive.ledOn,be.syncArenaControlsDom()):t==="m"?(g.drive.mode="manual",g.drive.action="mambo",g.drive.mood="mambo",bh(g.simConfig.buzzerAudio),_e("Pet Action -> MAMBO!","ok"),be.syncArenaControlsDom()):t==="x"?(g.shellXray=!g.shellXray,be.renderBenchOverlays()):t==="c"&&(g.simConfig.chaseCam=!g.simConfig.chaseCam,en(),be.renderBenchOverlays())});window.addEventListener("keyup",i=>{const t=i.key.toLowerCase();(t==="w"||i.key==="ArrowUp")&&(g.drive.keys.up=!1),(t==="s"||i.key==="ArrowDown")&&(g.drive.keys.down=!1),(t==="a"||i.key==="ArrowLeft")&&(g.drive.keys.left=!1),(t==="d"||i.key==="ArrowRight")&&(g.drive.keys.right=!1)});function Av(){g.drive.dpad={throttle:0,turn:0},g.drive.keys={up:!1,down:!1,left:!1,right:!1}}window.addEventListener("pointerup",()=>{g.drive.dpad={throttle:0,turn:0}});window.addEventListener("blur",Av);document.getElementById("label-layer").addEventListener("click",i=>{const t=i.target.closest("[data-part-id]");t&&(g.partDetailId=t.dataset.partId,g.hoveredPartId=t.dataset.partId,be.renderLessonCard())});const Wa=Me(),Xa=Wa==="arena",Cv=Wa==="parts";ne.setMode(Xa);ne.frameCamera(Cv?"mat":Xa?"arena":"bench",null,Wa,!0);be.renderAll();Xa&&g.vision.live&&Ee.triggerLiveLoop();let Tc=performance.now(),co=0,Ar=0;const Rv=ya.map(i=>({kind:i.r?"cylinder":"box",x:i.x,z:i.z,w:i.w||4,d:i.d||4,r:i.r||4,rot:i.rot||0,color:i.color||"#d49a5a"}));function Rh(i){requestAnimationFrame(Rh);const t=Math.min(.05,(i-Tc)/1e3);if(Tc=i,g.activeView==="workbench")return;co+=t;const e=Me(),n=e==="arena",s=e==="deploy",o=e==="parts";if(g.isPlaying){const u=e==="electronics"?3.8:2.8;g.animPhase+=t/u*g.playSpeed,g.animPhase>=1&&(g.animPhase=1,g.isPlaying=!1,be.renderBenchOverlays())}else g.animPhase=1;const r=document.getElementById("bench-progress"),a=document.getElementById("bench-progress-fill");r&&a&&(r.classList.toggle("is-visible",g.isPlaying),a.style.width=`${Math.round(g.animPhase*100)}%`);const l=Math.min(4,g.stepIdx+1),c=ne.dog.applyBuildState({stepNum:l,isMatLayout:o,explodeAmt:o||n?0:g.exploded?1:0,highlightPartId:g.hoveredPartId,highlightWireId:g.hoveredWireId,animPhase:Math.min(1,g.animPhase),isPlaying:g.isPlaying,shellXray:g.shellXray,dt:t}),h=document.getElementById("lesson-card");if(h&&h.querySelectorAll(".pin-row").forEach(d=>{d.classList.toggle("is-animating",g.isPlaying&&d.dataset.wireHover===c.activeAutoWireId)}),o)ne.dog.setBeamVisible(!1),ne.dog.setFovVisible(!1,!1),ne.dog.oledFace.draw("happy",!1);else{let u=0,d=0,p=0,v="stand",_="happy",m=!1;if(n){const x=ne.measureDistanceCm(0),y=ne.measureDistanceCm(Math.PI/4),N=ne.measureDistanceCm(-Math.PI/4);if(g.drive.frontDistCm=x,g.drive.mode==="auto"){const A=Ch.step(t,{frontDistCm:x,leftDistCm:y,rightDistCm:N});u=A.throttle,d=A.turn,p=A.headYawDeg,v=A.action,_=A.mood,m=A.ledAlert||g.drive.ledOn,A.beep&&(Sh(g.simConfig.buzzerAudio),_e(A.statusText,"warn"))}else g.drive.mode==="manual"?(u=(g.drive.keys.up?1:0)-(g.drive.keys.down?1:0)+g.drive.dpad.throttle,d=(g.drive.keys.left?1:0)-(g.drive.keys.right?1:0)+g.drive.dpad.turn,u=Math.max(-1,Math.min(1,u)),d=Math.max(-1,Math.min(1,d)),v=g.drive.action,_=g.drive.mood,m=g.drive.ledOn):(v="stand",_="alert",m=!0);if(Math.abs(d)>.02&&(ne.dog.root.rotation.y+=d*t*2.1*(.5+g.drive.speedPct/100)),Math.abs(u)>.02){const A=u*t*14*(.4+g.drive.speedPct/120),C=ne.dog.root.rotation.y,L=ne.dog.root.position.x+Math.sin(C)*A,w=ne.dog.root.position.z+Math.cos(C)*A;ne.checkCollision(L,w)||(ne.dog.root.position.x=L,ne.dog.root.position.z=w)}ne.dog.setBeamVisible(g.simConfig.showBeam,x),ne.updateChaseCamera(g.simConfig.chaseCam),lv(document.getElementById("minimap-canvas"),{dogX:ne.dog.root.position.x,dogZ:ne.dog.root.position.z,dogYaw:ne.dog.root.rotation.y,obstacles:Rv,arenaHalfSize:li})}else ne.dog.setBeamVisible(!1),s&&(p=Math.sin(co*.9)*18,g.deploy.status==="done"&&(_="mambo"));ne.dog.setFovVisible(g.stepIdx>=3&&g.showFov,g.deploy.status==="done"||n&&g.nightMode);const f=Oh({action:v,time:co,moveThrottle:u,moveTurn:d,speedPct:g.drive.speedPct,pitchDeg:n?g.drive.pitchDeg:0,headYawDeg:p});if(!n&&c.stepSelfTestPose&&(typeof c.stepSelfTestPose.headYaw=="number"&&(f.headYaw=c.stepSelfTestPose.headYaw),typeof c.stepSelfTestPose.tailWag=="number"&&(f.tailWag=c.stepSelfTestPose.tailWag),typeof c.stepSelfTestPose.flex=="number"))for(const x of["fl","fr","rl","rr"])f.joints[x].hipRad+=c.stepSelfTestPose.flex,f.joints[x].kneeRad-=c.stepSelfTestPose.flex*1.4;ne.dog.applyPose(f,t,!1),ne.dog.setLedState(!!c.stepSelfTestLed||m),g.drive.gaitLabel=f.gaitLabel,g.drive.mood=_;const E=co%4.2>4.02;if(ne.dog.oledFace.draw(_,E),n&&Ee.tickFpv(t),Ar+=t,n&&Ar>.1){Ar=0;const x=document.getElementById("hud-dist"),y=document.getElementById("hud-gait"),N=document.getElementById("hud-mode"),A=document.getElementById("hud-target");x&&(x.textContent=`${g.drive.frontDistCm.toFixed(1)} cm`,x.classList.toggle("is-alert",g.drive.frontDistCm<24)),y&&(y.textContent=g.drive.gaitLabel),N&&(N.textContent=g.drive.mode.toUpperCase()),A&&(A.textContent=g.vision.lastTargetLabel)}}ne.render(t),ne.syncMatLabels(Ac(g.lang),o&&!g.partDetailId,g.hoveredPartId)}requestAnimationFrame(Rh);
