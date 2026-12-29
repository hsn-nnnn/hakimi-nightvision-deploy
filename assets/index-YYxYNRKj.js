(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const Qo={zh:{brand:"哈基米视觉平台",subtitlePrefix:"夜间视觉系统",subtitleText:"ESP32 载体 · 算法部署 · 工作台",switchWorkbench:"哈基米工作台 →",workbenchTitle:"3D 硬件装配台",arenaTitle:"3D 夜间仿真竞技场",arenaTitleDay:"3D 桌面仿真竞技场",deployTitle:"夜间视觉 · 算法部署台",simPill:"3D 仿真器",realPill:"实车 (ESP32 Wi-Fi)",playTitle:"播放 / 暂停装配动画",speedTitle:"切换播放速度",explodeTitle:"爆炸视图 (E)",xrayTitle:"外壳透视 X-Ray (X)",fovTitle:"视觉视锥体 (V)",chaseTitle:"跟随视角 (C)",nightTitle:"切换夜间 / 白天光照 (N)",flowTitle:"打开自主决策流程图",backBtn:"← 上一步",stepsHint:"方向键切换阶段",nextPrefix:"下一步：",enterWorkbench:"进入哈基米工作台 →",backToStep:"← 返回第 {n} 步 · {short}",escBadge:"Esc",specsHeading:"核心参数",fittedInStep:"集成于第 {n} 步 · {short}",modulesHeading:"包含模块",highlightsHeading:"架构说明",pinMapHeading:"ESP32 总线与引脚映射",flowMiniTitle:"决策流程图",flowAutoOff:"自动巡航未开启",flowModalTitle:"机械狗自主决策逻辑",flowModalSub:"避障与交互状态机",flowPickHint:"点击节点查看对应代码",hudDistance:"前方距离",hudGait:"当前步态",hudMode:"运行模式",hudTarget:"识别目标",driveHeading:"运动控制",speedLabel:"速度",modeLabel:"模式",modeManual:"手动",modeAuto:"自动",modeStop:"急停",nightModeBtn:"夜间",dayModeBtn:"白天",visionHeading:"夜间视觉检测联动",detectModeFast:"快速",detectModeAuto:"自动",detectModePrecision:"高精度",liveOnBtn:"实时检测: 运行中",liveOffBtn:"开启实时检测",singleDetectBtn:"单帧检测",saveFpvBtn:"保存 PNG",fpvTitle:"哈基米第一视角",fpvRaw:"原图",fpvEnhanced:"增强",fpvQuickDetect:"暂停实时",fpvQuickResume:"开启实时",petActionsHeading:"哈基米 互动动作",actStand:"站立",actSit:"坐下",actWave:"招手",actMambo:"曼波舞",actStretch:"伸懒腰",actSleep:"趴下睡觉",actPet:"摸头杀",openVisionBtn:"进入哈基米工作台（完整功能） →",actuatorsHeading:"外设与姿态",ledLabel:"项圈 LED",buzzerLabel:"蜂鸣器",pitchLabel:"俯仰角",serialHeading:"视觉与串口日志",clearBtn:"清空",settingsTitle:"仿真与显示设置",connectLabel:"仿真目标",connectSimDesc:"纯软件模式：在 3D 桌面夜间场景中实时取景并调用本地 ONNX 模型推理，无需任何硬件。",connectRealDesc:"预留接口：后续可通过 WebSocket (ws://192.168.4.1:81) 联动真实 ESP32 载具。",displaySoundHeading:"显示与音效",optBuzzer:"通过浏览器扬声器播放蜂鸣器提示音",optBeam:"显示 HC-SR04 超声波探测光束",optFov:"显示头部夜间视觉摄像头视锥",optNight:"3D 仿真默认启用夜间暗光环境",optChase:"3D 相机自动跟随机械狗移动",resetSimBtn:"重置仿真位置",applyBtn:"应用设置",stepLabel:"阶段 {n} / 6",partsHeading:"全车硬件模块",deployFeaturesHeading:"哈基米工作台能力",deployModelsHeading:"本地 ONNX 模型清单",deployLogHeading:"部署日志",deployBtn:"部署视觉算法到哈基米",deployingBtn:"正在校验与部署…",deployedBtn:"已部署 · 重新校验",modelPending:"待校验",modelChecking:"校验中…",modelReady:"已就绪",modelMissing:"未找到"},en:{brand:"HAKIMI VISION",subtitlePrefix:"NIGHT VISION SYSTEM",subtitleText:"ESP32 Carrier · Deploy · Workbench",switchWorkbench:"Workbench →",workbenchTitle:"3D ASSEMBLY BENCH",arenaTitle:"3D NIGHT ARENA",arenaTitleDay:"3D TEST ARENA",deployTitle:"VISION DEPLOYMENT",simPill:"3D Simulator",realPill:"Real dog (ESP32 Wi-Fi)",playTitle:"Play / Pause assembly animation",speedTitle:"Playback speed",explodeTitle:"Exploded view (E)",xrayTitle:"Shell X-Ray (X)",fovTitle:"Camera FOV cone (V)",chaseTitle:"Chase view (C)",nightTitle:"Toggle Night / Day lighting (N)",flowTitle:"Open autonomous decision flowchart",backBtn:"← Back",stepsHint:"arrow keys",nextPrefix:"Next: ",enterWorkbench:"Open Hakimi Workbench →",backToStep:"← Back to step {n} · {short}",escBadge:"Esc",specsHeading:"SPECS",fittedInStep:"Integrated in step {n} · {short}",modulesHeading:"MODULES",highlightsHeading:"HIGHLIGHTS",pinMapHeading:"ESP32 BUS & PIN MAP",flowMiniTitle:"PROGRAM FLOW",flowAutoOff:"Auto is off",flowModalTitle:"HOW THE PET DECIDES",flowModalSub:"Obstacle avoider & pet state machine",flowPickHint:"Pick a box to see its code",hudDistance:"DISTANCE",hudGait:"GAIT",hudMode:"MODE",hudTarget:"DETECTED",driveHeading:"DRIVE",speedLabel:"Speed",modeLabel:"Mode",modeManual:"Manual",modeAuto:"Auto",modeStop:"Stop",nightModeBtn:"Night",dayModeBtn:"Day",visionHeading:"NIGHT VISION DETECTION",detectModeFast:"Fast",detectModeAuto:"Auto",detectModePrecision:"Precision",liveOnBtn:"Live: Running",liveOffBtn:"Start Live",singleDetectBtn:"Detect Once",saveFpvBtn:"Save PNG",fpvTitle:"Hakimi FPV Camera",fpvRaw:"Raw",fpvEnhanced:"Enhanced",fpvQuickDetect:"Pause Live",fpvQuickResume:"Resume Live",petActionsHeading:"HAKIMI PET ACTIONS",actStand:"Stand",actSit:"Sit",actWave:"Wave",actMambo:"Mambo",actStretch:"Stretch",actSleep:"Sleep",actPet:"Head Pat",openVisionBtn:"Open Hakimi Workbench (Full) →",actuatorsHeading:"ACTUATORS & POSTURE",ledLabel:"Collar LED",buzzerLabel:"Buzzer",pitchLabel:"Pitch",serialHeading:"VISION & SERIAL LOG",clearBtn:"Clear",settingsTitle:"SETTINGS",connectLabel:"SIMULATION TARGET",connectSimDesc:"Software-only mode: real-time 3D night FPV capture with local ONNX inference, no hardware required.",connectRealDesc:"Reserved WebSocket interface (ws://192.168.4.1:81) for a future ESP32 carrier.",displaySoundHeading:"DISPLAY & SOUND",optBuzzer:"Play the buzzer through the speakers",optBeam:"Show the ultrasonic beam",optFov:"Show the night vision camera FOV cone",optNight:"Use night lighting by default in 3D arena",optChase:"Camera follows the robot dog",resetSimBtn:"Reset simulation",applyBtn:"Apply",stepLabel:"STAGE {n} OF 6",partsHeading:"HARDWARE MODULES",deployFeaturesHeading:"WORKBENCH CAPABILITIES",deployModelsHeading:"LOCAL ONNX MODELS",deployLogHeading:"DEPLOY LOG",deployBtn:"Deploy Vision Models to Hakimi",deployingBtn:"Checking & deploying…",deployedBtn:"Deployed · Re-check",modelPending:"Pending",modelChecking:"Checking…",modelReady:"Ready",modelMissing:"Missing"}};function st(i,t,e={}){let s=(Qo[i]||Qo.zh)[t]??Qo.zh[t]??t;for(const[o,r]of Object.entries(e))s=s.replaceAll(`{${o}}`,String(r));return s}function Xh(i,t="stm32"){const e={parts:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="3" y="6" width="30" height="24" rx="3" fill="#317660"/><path d="M9 12h18M9 18h18M9 24h18" stroke="#9ad4bf" stroke-width="1.2"/><rect x="7" y="10" width="7" height="5" rx="1" fill="#f6c047"/><rect x="17" y="10" width="9" height="5" rx="1" fill="#1e3a5c"/><circle cx="22" cy="22" r="3" fill="#e5e7eb"/></svg>',chassis:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="7" y="11" width="22" height="10" rx="3" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.6"/><rect x="6" y="13" width="24" height="2.4" rx="1" fill="#f6c047"/><path d="M11 21l-2.5 7M15 21l1.5 7M21 21l-1.5 7M25 21l2.5 7" stroke="#1e3a5c" stroke-width="2.2" stroke-linecap="round"/></svg>',controller:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="9" width="28" height="18" rx="2.5" fill="#1d232f"/><rect x="16" y="12" width="11" height="12" rx="1.5" fill="#c8d0dc"/><path d="M7 13v10h3v-7h3v7" fill="none" stroke="#e8be54" stroke-width="1.5"/><path d="M7 10h22M7 26h22" stroke="#e8be54" stroke-width="2" stroke-dasharray="2 2"/></svg>',electronics:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="9" width="28" height="18" rx="2.5" fill="#1d232f"/><rect x="16" y="12" width="11" height="12" rx="1.5" fill="#c8d0dc"/><path d="M7 13v10h3v-7h3v7" fill="none" stroke="#e8be54" stroke-width="1.5"/><path d="M7 10h22M7 26h22" stroke="#e8be54" stroke-width="2" stroke-dasharray="2 2"/></svg>',vision:'<svg viewBox="0 0 36 36" width="28" height="28"><path d="M9 12l3-5 4 4h4l4-4 3 5v13a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3z" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.5"/><rect x="11.5" y="14" width="13" height="8" rx="1.5" fill="#09111e"/><path d="M13.5 18a2 2 0 0 1 2.8 0M19.7 18a2 2 0 0 1 2.8 0" stroke="#fdd062" stroke-width="1.6" stroke-linecap="round"/><circle cx="18" cy="10" r="3.4" fill="#1e3a5c" stroke="#fdd062" stroke-width="1.2"/><circle cx="18" cy="10" r="1.4" fill="#38bdf8"/></svg>',arena:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="8" y="13" width="20" height="10" rx="4" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.5"/><rect x="12" y="12" width="12" height="3" rx="1.5" fill="#f6c047"/><path d="M12 23l-2 6M24 23l2 6M14 13l-1-5 4 3M22 13l1-5-4 3" stroke="#1e3a5c" stroke-width="2.2" stroke-linecap="round"/><circle cx="18" cy="10" r="1.7" fill="#1f9a78"/></svg>',deploy:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="6" width="28" height="24" rx="4" fill="#13203a"/><path d="M9 13V9h4M23 9h4v4M27 23v4h-4M13 27H9v-4" fill="none" stroke="#fdd062" stroke-width="2" stroke-linecap="round"/><rect x="13" y="13" width="10" height="10" rx="2" fill="none" stroke="#6ee7b7" stroke-width="1.8"/><circle cx="18" cy="18" r="2.2" fill="#fdd062"/></svg>'};return e[i]||e.chassis}function kc(i="stm32",t="zh"){const e=t==="zh";return[{id:"camera",qty:"1×",step:4,category:e?"夜间视觉核心":"NIGHT VISION",name:e?"夜间广角视觉摄像头模组（IR 补光）":"Wide-angle night vision camera (IR ring)",matLabel:e?"夜间视觉摄像头":"Night vision cam",desc:e?"安装在哈基米额头正中的光学摄像头模组，内置 4 颗微缩红外补光灯与镀膜广角镜头，采集的暗光图像/视频流直接送入「哈基米工作台」进行低光增强与目标检测。":"Head-mounted optical camera with coated wide-angle lens and 4 IR LEDs feeding the Hakimi Workbench.",specs:[{k:e?"光学镜头":"OPTICS",v:e?"广角多层镀膜镜头":"Multi-coated wide-angle"},{k:e?"辅助照明":"ILLUMINATION",v:e?"4× 红外补光 LED":"4× micro IR LED ring"},{k:e?"推理后端":"PIPELINE",v:e?"U-Net 低光增强 + YOLO 双路检测":"U-Net enhance + Dual YOLO"}]},{id:"chassis",qty:"1×",step:2,category:e?"结构件":"STRUCTURE",name:e?"碳纤/亚克力机身底板 + 铜柱框架":"Chassis deck + M2 brass standoffs",matLabel:e?"机身底板与铜柱":"Chassis & standoffs",desc:e?"轻量化 2 mm 机身主框架与四向髋关节舵机安装槽，预留主控、PCA9685、电池仓及前脸云台孔位。":"Lightweight 2 mm main frame with 4 hip servo slots and mounting holes for electronics and head unit.",specs:[{k:e?"尺寸":"DIMENSIONS",v:"142 × 86 × 2 mm"},{k:e?"材质":"MATERIAL",v:e?"3D 打印 PLA+ / 2mm 亚克力":"3D-printed PLA+ / 2 mm acrylic"},{k:e?"铜柱规格":"STANDOFFS",v:"8× M2 × 18 mm"}]},{id:"servos_hip",qty:"4×",step:2,category:e?"执行器":"ACTUATORS",name:e?"MG90S 金属齿舵机（髋关节 ×4）":"MG90S metal-gear servos (4× hip)",matLabel:e?"4× 髋关节舵机":"4× hip MG90S",desc:e?"负责四条腿前后摆动的高扭矩金属齿舵机，对称安装于底板四角。":"Metal-gear 9g servos driving fore-aft hip swing at all four corners.",specs:[{k:e?"工作电压":"VOLTAGE",v:"4.8 – 6.0 V"},{k:e?"堵转扭矩":"TORQUE",v:"2.2 kg·cm (6V)"},{k:e?"峰值电流":"STALL CURRENT",v:"500 – 700 mA / 个"}]},{id:"legs",qty:"4套",step:2,category:e?"连杆机构":"LINKAGE",name:e?"2-DOF 四足连杆 + 4× 膝舵机 + 防滑脚垫":"4× 2-DOF leg links + knee servos + paws",matLabel:e?"4× 腿部连杆与膝舵机":"4× leg links & knees",desc:e?"2-DOF 平面连杆腿（大腿 42 mm、小腿 46 mm），采用肘式向后构型搭配硅胶脚垫。":"Planar 2-DOF legs (42 mm thigh, 46 mm shin) with silicone paw pads for stable trotting.",specs:[{k:e?"连杆长度":"LINK LENGTHS",v:"L1 = 42 mm · L2 = 46 mm"},{k:e?"最大步幅":"STRIDE",v:"±24 mm"},{k:e?"自由度":"DOF",v:"8-DOF (2 per leg)"}]},{id:"driver",qty:"1×",step:3,category:e?"核心电路":"ELECTRONICS",name:e?"PCA9685 16 路 I2C 舵机驱动板":"PCA9685 16-ch I2C PWM servo driver",matLabel:"PCA9685 驱动板",desc:e?"通过 I2C 输出 8 路独立 50 Hz PWM 信号，并经由 V+ 端子独立给舵机供电。":"Generates 16 channels of 12-bit 50 Hz PWM over I2C with a dedicated 5 V servo power bus.",specs:[{k:e?"I2C 地址":"I2C ADDRESS",v:"0x40 (default)"},{k:e?"舵机供电 (V+)":"SERVO RAIL",v:"5.0 V · up to 5 A"},{k:e?"通道分配":"CHANNELS",v:"CH0–CH7 (FL/FR/RL/RR)"}]},{id:"controller",qty:"1×",step:3,category:e?"无线主控":"WIRELESS MCU",name:e?"ESP32 DevKit V1（Wi-Fi / BLE 控制端）":"ESP32 DevKit V1 (Wi-Fi / BLE)",matLabel:"ESP32-WROOM-32",desc:e?"负责四足运动调度、外设控制以及将摄像头画面/状态无线对接至上位机；所有夜间低光增强与目标检测算法均在「哈基米工作台」浏览器端纯软件运行。":"Handles motion control, peripherals, and wireless streaming; all night vision ONNX inference runs in the browser workbench.",specs:[{k:"MCU",v:"ESP-WROOM-32 (240 MHz Dual-core)"},{k:"WIRELESS",v:"Wi-Fi 802.11 b/g/n + BLE"},{k:"I2C",v:"GPIO22 (SCL) · GPIO21 (SDA)"},{k:e?"视觉算力位置":"CV INFERENCE",v:e?"上位机 / 浏览器 ONNX":"Host / Browser ONNX"}]},{id:"power",qty:"1套",step:3,category:e?"电源管理":"POWER",name:e?"2S 18650 电池组 + 5V 3A 降压 + 开关":"2S 18650 pack + 5V 3A buck + switch",matLabel:e?"电池盒与 5V 降压":"Battery & 5V buck",desc:e?"7.4 V 锂电池经 5V 3A DC-DC 降压稳压后为 8 个舵机、主控与外设提供统一共地电源。":"Two 18650 cells (7.4 V) regulated via a 5 V 3 A buck converter for servos and controller.",specs:[{k:e?"输入":"INPUT",v:"7.4 V (2S 18650)"},{k:e?"输出":"OUTPUT",v:"5.0 V · 3 A"}]},{id:"wires",qty:"1束",step:3,category:e?"线束":"WIRING",name:e?"I2C 共享总线与传感器排线束":"Shared I2C bus & sensor harness",matLabel:e?"总线与信号排线":"Signal harness",desc:e?"OLED 与 PCA9685 并联共用 I2C 总线，传感器与电源独立分色走线。":"Color-coded harness linking the shared I2C bus, sensors, and regulated 5 V rail.",specs:[{k:e?"线规":"GAUGE",v:"26 AWG Dupont + 20 AWG power"}]},{id:"oled",qty:"1×",step:4,category:e?"交互屏幕":"DISPLAY",name:e?"0.96 寸 SSD1306 OLED 表情屏":'0.96" SSD1306 OLED faceplate',matLabel:e?'0.96" OLED 表情屏':'0.96" OLED face',desc:e?"128×64 OLED 屏幕与 PCA9685 共用 I2C 总线，实时显示眨眼、开心、警觉等表情状态。":"128×64 I2C OLED rendering live blinking, happy, alert, and sleep faces.",specs:[{k:e?"分辨率":"RESOLUTION",v:"128 × 64 px"},{k:e?"I2C 地址":"I2C ADDRESS",v:"0x3C"}]},{id:"ultrasonic",qty:"1×",step:4,category:e?"环境测距":"SENSOR",name:e?"HC-SR04 超声波测距模块":"HC-SR04 ultrasonic sensor",matLabel:e?"HC-SR04 超声波":"HC-SR04 nose",desc:e?"与头部视觉摄像头形成互补，在近距避障仿真中提供 2–400 cm 前方距离感知。":"Complements vision with 2–400 cm ultrasonic rangefinding for obstacle avoidance.",specs:[{k:e?"测距范围":"RANGE",v:"2 – 400 cm"}]},{id:"touch",qty:"1×",step:4,category:e?"人机交互":"INTERACTION",name:e?"TTP223 头顶电容触摸模块":"TTP223 capacitive touch pad",matLabel:e?"TTP223 触摸传感器":"TTP223 touch",desc:e?"隐藏于头顶壳体内侧，轻触可触发开心摇尾与互动动作。":"Hidden beneath the head shell to trigger happy interactions.",specs:[{k:e?"信号":"OUTPUT",v:"Active HIGH (3.3 V)"}]},{id:"audio_led",qty:"1组",step:4,category:e?"声光反馈":"FEEDBACK",name:e?"有源蜂鸣器 + 项圈状态 LED":"Active buzzer + collar LED",matLabel:e?"蜂鸣器与项圈 LED":"Buzzer & LED",desc:e?"用于开机提示音、避障警报与状态灯指示。":"Provides startup chimes, obstacle alerts, and visual status.",specs:[{k:e?"蜂鸣器":"BUZZER",v:"5 V / 3.3 V Active"}]}]}const Xi=[{id:"parts",num:"01",hash:"#parts"},{id:"chassis",num:"02",hash:"#chassis"},{id:"electronics",num:"03",hash:"#electronics"},{id:"vision",num:"04",hash:"#vision"},{id:"deploy",num:"05",hash:"#deploy"},{id:"arena",num:"06",hash:"#arena"}],$h=[{id:"detection",hash:"#detection",badgeZh:"默认入口",badgeEn:"Default",titleZh:"目标检测",titleEn:"Object Detection",descZh:"支持照片、视频与摄像头实时检测，内置亮度自动路由与双路融合策略。",descEn:"Photo, video, and live camera detection with adaptive routing and dual-branch fusion."},{id:"photo",hash:"#photo",badgeZh:"离线增强",badgeEn:"Offline",titleZh:"照片增强",titleEn:"Photo Enhance",descZh:"暗光照片一键提亮，支持强度调节、场景模式、局部框选增强与前后对比导出。",descEn:"Low-light enhancement with strength slider, scene modes, region selection, and before/after compare."},{id:"video",hash:"#video",badgeZh:"逐帧处理",badgeEn:"Frame-by-frame",titleZh:"视频增强",titleEn:"Video Enhance",descZh:"逐帧提亮暗光视频，处理完成后支持同步对比播放与保存导出。",descEn:"Frame-by-frame dark video enhancement with synchronized playback comparison and export."},{id:"camera",hash:"#camera",badgeZh:"实时取景",badgeEn:"Live",titleZh:"实时取景",titleEn:"Live Camera",descZh:"实时低光取景增强，支持增强画面拍照与录像保存。",descEn:"Real-time low-light viewfinder enhancement with photo capture and video recording."},{id:"scan",hash:"#scan",badgeZh:"OCR 导出",badgeEn:"OCR",titleZh:"文字扫描",titleEn:"Text Scan",descZh:"支持原图/增强图识别、框选旋转与 TXT / 可编辑 Word 文档导出。",descEn:"Text recognition with optional low-light pre-enhancement, crop/rotate, and TXT/DOCX export."}],Hi=[{file:"B_original_finetuned.onnx",roleZh:"快速目标检测模型（分支 B）",roleEn:"Fast Detector (Branch B)",descZh:"原图微调 YOLO 检测器 · 640×640",descEn:"Original-image fine-tuned YOLO · 640×640"},{file:"C_mixed_finetuned.onnx",roleZh:"融合高精度检测模型（分支 C）",roleEn:"Precision Detector (Branch C)",descZh:"增强混合微调 YOLO 检测器 · 640×640",descEn:"Mixed-enhanced fine-tuned YOLO · 640×640"},{file:"best_unet.onnx",roleZh:"静态低光增强网络",roleEn:"Photo / Detection Enhancer",descZh:"轻量化 U-Net 校正场 · 256×256",descEn:"Lightweight U-Net correction field · 256×256"},{file:"nightvision_live.onnx",roleZh:"实时取景增强网络",roleEn:"Live Stream Enhancer",descZh:"面向视频与摄像头的实时低光增强权重",descEn:"Live enhancement weights for video & camera"}];function zc(i="stm32",t="zh"){const e=t==="zh";return[{id:"parts",num:"01",hash:"#parts",short:e?"零件总览":"Parts",kicker:e?"硬件清单 · 阶段 1 / 6":"HARDWARE · STAGE 1 OF 6",title:e?"全车硬件模块总览":"HARDWARE OVERVIEW",intro:e?"绿色切割垫上平铺展示了哈基米夜间视觉载体的全部 12 个核心模块（含新增的夜间广角视觉摄像头）。悬停列表或点击 3D 标签即可定位查看参数。":"All 12 modules of the Hakimi night vision quadruped laid out on the cutting mat. Hover a row or click any 3D label to inspect specs.",note:e?"提示：无需逐项勾选或准备工具，本页用于快速了解硬件组成；点击右侧「下一步：机身四足」即可预览整机装配动画。":"No checklist required — hover or click any module to inspect specs, then proceed to assembly."},{id:"chassis",num:"02",hash:"#chassis",short:e?"机身四足":"Chassis",kicker:e?"硬件载体 · 阶段 2 / 6":"HARDWARE · STAGE 2 OF 6",title:e?"四足载体结构与舵机":"QUADRUPED CHASSIS & LEGS",intro:e?"以轻量化 8 自由度四足机器人「哈基米」作为夜间视觉算法的物理载体。悬停下方模块可在 3D 视图中定位，点击查看核心参数。":'An 8-DOF quadruped robot ("Hakimi") serves as the mobile carrier for our night vision pipeline. Hover or click a module to inspect.',need:["chassis","servos_hip","legs"],highlights:e?["每条腿由 42 mm 大腿 + 46 mm 小腿构成 2-DOF 平面逆运动学机构。","四足均采用肘式向后弯曲结构，站立与小跑时重心更稳定。","右上角可点击播放按钮预览整机机械装配动画，或开启爆炸视图。"]:["Each leg uses a 42 mm thigh and 46 mm shin 2-DOF planar IK linkage.","Backward-bent knee geometry keeps the center of mass stable during trotting.","Use Play or Exploded view on the toolbar to inspect the mechanical assembly."]},{id:"electronics",num:"03",hash:"#electronics",short:e?"电控供电":"Electronics",kicker:e?"硬件载体 · 阶段 3 / 6":"HARDWARE · STAGE 3 OF 6",title:e?"ESP32 无线主控、驱动与供电":"ESP32, DRIVER & POWER",intro:e?"统一采用 ESP32-WROOM-32 作为载具无线主控（负责舵机步态、传感器与 Wi-Fi 通信）；低光增强与目标检测等 CV 算法全部由上位机/浏览器端 ONNX 纯软件推理。":"Uses ESP32-WROOM-32 as the wireless motion/IO controller; all low-light enhancement and object detection run purely in software via ONNX in the browser.",need:["driver","controller","power","wires"],pins:[{id:"wire_i2c_driver",label:e?"PCA9685 舵机驱动 (SCL / SDA)":"PCA9685 I2C (SCL / SDA)",pin:"IO22 / IO21"},{id:"wire_i2c_oled",label:e?'0.96" OLED 表情屏 (共享 I2C)':'0.96" OLED (Shared I2C)',pin:"IO22 / IO21"},{id:"wire_us",label:e?"HC-SR04 超声波 (Trig / Echo)":"HC-SR04 (Trig / Echo)",pin:"IO18 / IO19"},{id:"wire_touch",label:e?"TTP223 头顶触摸":"TTP223 Head Touch",pin:"IO4"},{id:"wire_buzzer",label:e?"有源蜂鸣器":"Active Buzzer",pin:"IO25"},{id:"wire_led",label:e?"项圈状态 LED":"Collar LED",pin:"IO2"},{id:"wire_power",label:e?"5V 3A 降压供电":"5V 3A Buck Rail",pin:"5V / GND"}],note:e?"悬停上方任意总线行，左侧 3D 模型会单独高亮对应线束。本项目为纯软件视觉课程设计，ESP32 仅作载具控制架构展示。":"Hover any row above to spotlight its wire bundle in 3D. This is a software-focused CV project; ESP32 represents the carrier control layer."},{id:"vision",num:"04",hash:"#vision",short:e?"头部视觉":"Vision",kicker:e?"感知系统 · 阶段 4 / 6":"PERCEPTION · STAGE 4 OF 6",title:e?"夜间视觉摄像头与头部感知":"NIGHT VISION CAMERA & HEAD",intro:e?"在哈基米额头正中新增广角夜间视觉摄像头模组（含 4 颗微缩红外补光灯），配合 OLED 表情屏与超声波测距构成完整的多模态头部感知单元。":"A wide-angle night vision camera with 4 micro IR LEDs sits atop the head alongside the OLED faceplate and ultrasonic nose sensor.",need:["camera","oled","ultrasonic","touch","audio_led"],highlights:e?["摄像头捕获暗光照片、视频流或实时画面，统一送入「哈基米工作台」离线推理。","点击右上角眼睛图标可开启外壳 X-Ray 透视，点击锥体图标可开关视觉视野视锥。","超声波负责近距避障测距，视觉模组负责暗光增强与目标检测。"]:["The camera captures low-light photos, videos, and live feeds for the Hakimi Workbench.","Toggle X-Ray or camera FOV cone in the top-right toolbar to inspect sightlines.","Ultrasonic handles close-range avoidance while the camera runs night vision & detection."]},{id:"deploy",num:"05",hash:"#deploy",short:e?"算法部署":"Deploy",kicker:e?"视觉算法 · 阶段 5 / 6":"DEPLOYMENT · STAGE 5 OF 6",title:e?"部署夜间视觉算法到哈基米":"DEPLOY NIGHT VISION MODELS",intro:e?"将 4 个本地 ONNX 模型（低光增强 + 夜间目标检测）部署到哈基米视觉大脑。校验就绪后，即可前往下一步「3D 仿真」实测夜间视野，或直接进入「哈基米工作台」。":"Verify and mount the 4 local ONNX models (low-light enhancement + night object detection) onto Hakimi, then test them in Stage 6 (3D Arena) or open the Hakimi Workbench."},{id:"arena",num:"06",hash:"#arena",short:e?"3D 仿真":"3D Arena",kicker:e?"夜间仿真 · 阶段 6 / 6":"NIGHT SIM · STAGE 6 OF 6",title:e?"夜间桌面仿真与第一视角检测":"NIGHT ARENA & FPV DETECTION",intro:e?"模拟哈基米在暗光桌面漫游：开启头灯照亮前方目标，右下角实时输出狗头第一视角（FPV）画面，可直接调用已部署的本地 ONNX 夜间目标检测与低光增强算法。":"Explore a dark desk with the head lamp on, watch Hakimi’s live FPV camera, and run the deployed local ONNX night object detection & enhancement directly on the feed."}]}const Po=[{id:"measure",labelZh:"超声波测距",labelEn:"Measure distance",type:"start",x:40,y:78,descZh:"向 HC-SR04 Trig 发送 10 µs 脉冲并计算前方障碍物距离 d (cm)。",descEn:"Send a 10 µs pulse to HC-SR04 Trig and compute front distance d (cm).",lines:"lines 12–15",code:`float d = HCSR04_ReadCm();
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
Gait_Turn(dir, 650);`}],In=4.2,As=4.6,ms=1.2,tr=In+As-.15,Xe=6.2;function Yh(i,t,e=-1,n=In,s=As){let o=i,r=t,a=Math.hypot(o,r);if(a<1e-5)o=-ms,r=0,a=ms;else if(a<ms){const f=ms/a;o*=f,r*=f,a=ms}else if(a>tr){const f=tr/a;o*=f,r*=f,a=tr}const l=Math.max(-1,Math.min(1,(a*a-n*n-s*s)/(2*n*s))),c=e*Math.acos(l),h=Math.atan2(-r,-o),u=Math.atan2(s*Math.sin(c),n+s*Math.cos(c));return{hipRad:h-u,kneeRad:c}}const dl=["fl","fr","rl","rr"],Gs={fl:{y:-Xe,z:.4},fr:{y:-Xe,z:.4},rl:{y:-Xe,z:-.4},rr:{y:-Xe,z:-.4}};function ul(i,t,e){return i+(t-i)*e}function qh({action:i="stand",time:t=0,moveThrottle:e=0,moveTurn:n=0,speedPct:s=70,pitchDeg:o=0,headYawDeg:r=0}={}){const a=.45+s/100*1.15,l={fl:{...Gs.fl},fr:{...Gs.fr},rl:{...Gs.rl},rr:{...Gs.rr}};let c=Xe;const h=o*Math.PI/180;let u=h,d=0,f=0,g=0,x=Math.sin(t*4.5)*.25,m=0,p=r*Math.PI/180,T="STAND";if((Math.abs(e)>.05||Math.abs(n)>.05)&&i!=="sleep"){T=Math.abs(n)>Math.abs(e)?"TURN":"TROT";const R=t*8.5*a,N=2*e,E=1.6*n,S=1.65,I={fl:0,rr:0,fr:Math.PI,rl:Math.PI};for(const z of dl){const B=N+(z==="fl"||z==="rl"?E:-E),Q=Math.max(-2.4,Math.min(2.4,B)),X=R+I[z],nt=Math.sin(X),q=Math.max(0,Math.cos(X));l[z].z+=nt*Q,l[z].y+=q*S}c=Xe+Math.sin(R*2)*.22,d=Math.sin(R)*.045,x=Math.sin(t*12)*.55,g=Math.sin(R*2)*.1}else if(i==="sit")T="SIT",l.fl={y:-6.4,z:.7},l.fr={y:-6.4,z:.7},l.rl={y:-3.9,z:.8},l.rr={y:-3.9,z:.8},c=5.45,u-=.24,m=.16,x=Math.sin(t*6)*.45;else if(i==="wave")T="WAVE",l.fl={y:-6.2,z:.4},l.rl={y:-4.1,z:.7},l.rr={y:-4.1,z:.7},l.fr={y:-2.2+Math.sin(t*8.5)*.75,z:4.3},c=5.5,u-=.2,d=-.06,m=.14,g=Math.sin(t*8.5)*.16,x=Math.sin(t*9)*.65;else if(i==="mambo"){T="MAMBO";const R=t*9,N=Math.abs(Math.sin(R)),E=Math.sin(R*.5);l.fl={y:-Xe+Math.max(0,Math.sin(R))*1.2,z:.65*Math.cos(R)},l.fr={y:-Xe+Math.max(0,-Math.sin(R))*1.2,z:-.65*Math.cos(R)},l.rl={y:-Xe+Math.max(0,-Math.sin(R))*.95,z:-.4},l.rr={y:-Xe+Math.max(0,Math.sin(R))*.95,z:-.4},c=Xe-.35+N*.7,d=E*.12,u+=Math.sin(R)*.08,f=E*.12,g=Math.sin(R*2)*.28,x=Math.sin(R*1.5)*.85}else i==="stretch"?(T="STRETCH",l.fl={y:-3.2,z:2.9},l.fr={y:-3.2,z:2.9},l.rl={y:-6.5,z:-1.1},l.rr={y:-6.5,z:-1.1},c=5.1,u+=.26,m=-.18,x=Math.sin(t*3.5)*.35):i==="sleep"?(T="SLEEP",l.fl={y:-2.9,z:1.4},l.fr={y:-2.9,z:1.4},l.rl={y:-2.9,z:-.9},l.rr={y:-2.9,z:-.9},c=2.95+Math.sin(t*1.8)*.06,m=-.12,x=Math.sin(t*1.2)*.08):(c=Xe+Math.sin(t*2.2)*.12,g=Math.sin(t*1.7)*.05);const y=-.15,U={fl:4.8,fr:4.8,rl:-4.8,rr:-4.8},C={};for(const R of dl){let N=l[R].y,E=l[R].z;if(Math.abs(h)>1e-4){const S=U[R],I=y+N,z=S+E,k=Math.cos(h),B=Math.sin(h),Q=y*k-S*B,X=y*B+S*k,nt=I-Q,q=z-X;N=nt*k+q*B,E=-nt*B+q*k}C[R]=Yh(N,E,-1)}return{joints:C,targets:l,bodyY:c,bodyPitch:u,bodyRoll:d,bodyYaw:f,earWiggle:g,tailWag:x,headPitch:m,headYaw:p,gaitLabel:T}}class Zh{constructor(){this.reset()}reset(){this.state="MEASURE",this.timer=0,this.activeNode="measure",this.scanRightCm=120,this.scanLeftCm=120,this.turnDir=1,this.justTurned=!1,this.lastDist=100,this.stuckFrames=0,this.headYawDeg=0,this.action="stand",this.throttle=0,this.turn=0,this.ledAlert=!1,this.beep=!1,this.mood="happy",this.statusText="Measuring distance"}step(t,{frontDistCm:e,leftDistCm:n,rightDistCm:s}){this.timer+=t,this.beep=!1;const o=24,r=22;switch(this.state){case"MEASURE":{this.headYawDeg=0,this.activeNode="way_clear",e>=o&&this.stuckFrames<45?(this.state="TROT_ON",this.timer=0,this.throttle=.9,this.turn=0,this.justTurned=!1,this.ledAlert=!1,this.mood="happy",this.activeNode="drive_on",this.statusText=`Path clear (${e.toFixed(1)} cm) · Trotting`):(this.state="ALERT_STOP",this.timer=0,this.throttle=0,this.turn=0,this.ledAlert=!0,this.beep=!0,this.mood="alert",this.activeNode="stop_beep",this.statusText=`Obstacle at ${e.toFixed(1)} cm · Stop & alert`);break}case"TROT_ON":{this.headYawDeg=0,this.throttle=.9,this.turn=0,this.action="stand",this.activeNode="drive_on",this.mood="happy",Math.abs(e-this.lastDist)<.04?this.stuckFrames++:this.stuckFrames=0,this.lastDist=e,(e<o||this.stuckFrames>=45)&&(this.state="ALERT_STOP",this.timer=0,this.throttle=0,this.ledAlert=!0,this.beep=!0,this.mood="alert",this.activeNode="stop_beep",this.statusText=this.stuckFrames>=45?"Stuck detected · Backing off":`Obstacle at ${e.toFixed(1)} cm`);break}case"ALERT_STOP":{this.throttle=0,this.turn=0,this.activeNode=this.timer<.25?"stop_beep":"stuck_check",this.timer>=.45&&(this.stuckFrames>=45?(this.state="BACK_OFF",this.timer=0,this.stuckFrames=0,this.activeNode="back_off"):(this.state="LOOK_RIGHT",this.timer=0,this.activeNode="look_around"));break}case"BACK_OFF":{this.throttle=-.75,this.turn=0,this.headYawDeg=0,this.activeNode="back_off",this.statusText="Backing up safely",this.timer>=.65&&(this.throttle=0,this.state="LOOK_RIGHT",this.timer=0);break}case"LOOK_RIGHT":{this.throttle=0,this.headYawDeg=ul(0,-45,Math.min(1,this.timer/.35)),this.activeNode="look_around",this.statusText="Scanning right side...",this.timer>=.45&&(this.scanRightCm=s,this.state="LOOK_LEFT",this.timer=0);break}case"LOOK_LEFT":{this.throttle=0,this.headYawDeg=ul(-45,45,Math.min(1,this.timer/.45)),this.activeNode="look_around",this.statusText="Scanning left side...",this.timer>=.55&&(this.scanLeftCm=n,this.headYawDeg=0,this.state="DECIDE_TURN",this.timer=0,this.activeNode="room_to_turn");break}case"DECIDE_TURN":{this.activeNode="room_to_turn",Math.max(this.scanLeftCm,this.scanRightCm)<r?(this.state="BACK_OFF",this.timer=0,this.activeNode="back_again",this.statusText="Too tight · Backing up"):(this.justTurned?this.activeNode="same_way":(this.turnDir=this.scanLeftCm>=this.scanRightCm?1:-1,this.activeNode="pick_clear_side"),this.justTurned=!0,this.state="TURN",this.timer=0,this.statusText=`Left ${this.scanLeftCm.toFixed(0)} cm · Right ${this.scanRightCm.toFixed(0)} cm`);break}case"TURN":{this.throttle=0,this.turn=this.turnDir*.9,this.activeNode="do_turn",this.ledAlert=!1,this.mood="happy",this.timer>=.65&&(this.turn=0,this.state="MEASURE",this.timer=0);break}}return{action:this.action,throttle:this.throttle,turn:this.turn,headYawDeg:this.headYawDeg,ledAlert:this.ledAlert,beep:this.beep,mood:this.mood,activeNode:this.activeNode,statusText:this.statusText,scanLeftCm:this.scanLeftCm,scanRightCm:this.scanRightCm}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ba="170",$i={ROTATE:0,DOLLY:1,PAN:2},Gi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kh=0,fl=1,jh=2,Hc=1,Gc=2,Ln=3,ti=0,ze=1,cn=2,Qn=0,Yi=1,pl=2,ml=3,gl=4,Jh=5,fi=100,Qh=101,td=102,ed=103,nd=104,id=200,sd=201,od=202,rd=203,Hr=204,Gr=205,ad=206,ld=207,cd=208,hd=209,dd=210,ud=211,fd=212,pd=213,md=214,Vr=0,Wr=1,Xr=2,ji=3,$r=4,Yr=5,qr=6,Zr=7,Vc=0,gd=1,_d=2,On=0,vd=1,xd=2,yd=3,Wc=4,Md=5,Sd=6,bd=7,Xc=300,Ji=301,Qi=302,Kr=303,jr=304,Go=306,Jr=1e3,mi=1001,Qr=1002,fn=1003,Ed=1004,Vs=1005,vn=1006,er=1007,gi=1008,Bn=1009,$c=1010,Yc=1011,Ds=1012,ka=1013,vi=1014,Nn=1015,Os=1016,za=1017,Ha=1018,ts=1020,qc=35902,Zc=1021,Kc=1022,dn=1023,jc=1024,Jc=1025,qi=1026,es=1027,Qc=1028,Ga=1029,th=1030,Va=1031,Wa=1033,xo=33776,yo=33777,Mo=33778,So=33779,ta=35840,ea=35841,na=35842,ia=35843,sa=36196,oa=37492,ra=37496,aa=37808,la=37809,ca=37810,ha=37811,da=37812,ua=37813,fa=37814,pa=37815,ma=37816,ga=37817,_a=37818,va=37819,xa=37820,ya=37821,bo=36492,Ma=36494,Sa=36495,eh=36283,ba=36284,Ea=36285,wa=36286,wd=3200,Td=3201,nh=0,Ad=1,Jn="",Re="srgb",os="srgb-linear",Vo="linear",he="srgb",bi=7680,_l=519,Cd=512,Rd=513,Pd=514,ih=515,Ld=516,Dd=517,Id=518,Nd=519,vl=35044,xl="300 es",Un=2e3,Lo=2001;class Mi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eo=Math.PI/180,Do=180/Math.PI;function rs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function Ud(i,t){return(i%t+t)%t}function nr(i,t,e){return(1-e)*i+e*t}function gs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Od={DEG2RAD:Eo};class tt{constructor(t=0,e=0){tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(t,e,n,s,o,r,a,l,c){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c)}set(t,e,n,s,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],T=s[1],M=s[4],y=s[7],U=s[2],C=s[5],R=s[8];return o[0]=r*x+a*T+l*U,o[3]=r*m+a*M+l*C,o[6]=r*p+a*y+l*R,o[1]=c*x+h*T+u*U,o[4]=c*m+h*M+u*C,o[7]=c*p+h*y+u*R,o[2]=d*x+f*T+g*U,o[5]=d*m+f*M+g*C,o[8]=d*p+f*y+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,d=a*l-h*o,f=c*o-r*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*r)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*o-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ir.makeScale(t,e)),this}rotate(t){return this.premultiply(ir.makeRotation(-t)),this}translate(t,e){return this.premultiply(ir.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ir=new Jt;function sh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fd(){const i=Io("canvas");return i.style.display="block",i}const yl={};function ws(i){i in yl||(yl[i]=!0,console.warn(i))}function Bd(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function kd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ie={enabled:!0,workingColorSpace:os,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(i.r=Fn(i.r),i.g=Fn(i.g),i.b=Fn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Jn?Vo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ml=[.64,.33,.3,.6,.15,.06],Sl=[.2126,.7152,.0722],bl=[.3127,.329],El=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wl=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[os]:{primaries:Ml,whitePoint:bl,transfer:Vo,toXYZ:El,fromXYZ:wl,luminanceCoefficients:Sl,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:Ml,whitePoint:bl,transfer:he,toXYZ:El,fromXYZ:wl,luminanceCoefficients:Sl,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}});let Ei;class Hd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ei===void 0&&(Ei=Io("canvas")),Ei.width=t.width,Ei.height=t.height;const n=Ei.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ei}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Io("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Fn(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gd=0;class oh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(sr(s[r].image)):o.push(sr(s[r]))}else o=sr(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function sr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vd=0;class He extends Mi{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=mi,s=mi,o=vn,r=gi,a=dn,l=Bn,c=He.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=rs(),this.name="",this.source=new oh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jr:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case Qr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jr:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case Qr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Xc;He.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,n=0,s=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,y=(f+1)/2,U=(p+1)/2,C=(h+d)/4,R=(u+x)/4,N=(g+m)/4;return M>y&&M>U?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=C/n,o=R/n):y>U?y<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),n=C/s,o=N/s):U<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(U),n=R/o,s=N/o),this.set(n,s,o,e),this}let T=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-x)/T,this.z=(d-h)/T,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wd extends Mi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new He(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new oh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends Wd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class rh extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xd extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ni{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=o[r+0],f=o[r+1],g=o[r+2],x=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*x,T=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const U=Math.sqrt(M),C=Math.atan2(U,p*T);m=Math.sin(m*C)/U,a=Math.sin(a*C)/U}const y=a*T;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+x*y,m===1-a){const U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=o[r],d=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(o/2),d=l(n/2),f=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(r-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-s)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-s*a,this._w=r*h-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*n),h=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=s+l*u+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return or.copy(this).projectOnVector(t),this.sub(or)}reflect(t){return this.sub(or.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const or=new A,Tl=new ni;class kn{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,rn):rn.fromBufferAttribute(o,r),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ws.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ws.copy(n.boundingBox)),Ws.applyMatrix4(t.matrixWorld),this.union(Ws)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_s),Xs.subVectors(this.max,_s),wi.subVectors(t.a,_s),Ti.subVectors(t.b,_s),Ai.subVectors(t.c,_s),Vn.subVectors(Ti,wi),Wn.subVectors(Ai,Ti),oi.subVectors(wi,Ai);let e=[0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,0,-oi.z,oi.y,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,oi.z,0,-oi.x,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0,-oi.y,oi.x,0];return!rr(e,wi,Ti,Ai,Xs)||(e=[1,0,0,0,1,0,0,0,1],!rr(e,wi,Ti,Ai,Xs))?!1:($s.crossVectors(Vn,Wn),e=[$s.x,$s.y,$s.z],rr(e,wi,Ti,Ai,Xs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const wn=[new A,new A,new A,new A,new A,new A,new A,new A],rn=new A,Ws=new kn,wi=new A,Ti=new A,Ai=new A,Vn=new A,Wn=new A,oi=new A,_s=new A,Xs=new A,$s=new A,ri=new A;function rr(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){ri.fromArray(i,o);const a=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),l=t.dot(ri),c=e.dot(ri),h=n.dot(ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const $d=new kn,vs=new A,ar=new A;class Wo{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):$d.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);const e=vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ar.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(ar)),this.expandByPoint(vs.copy(t.center).sub(ar))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Tn=new A,lr=new A,Ys=new A,Xn=new A,cr=new A,qs=new A,hr=new A;class Xo{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lr.copy(t).add(e).multiplyScalar(.5),Ys.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(lr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Ys),a=Xn.dot(this.direction),l=-Xn.dot(Ys),c=Xn.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-a,d=r*a-l,g=o*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+c):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lr).addScaledVector(Ys,d),f}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);const n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,s,o){cr.subVectors(e,t),qs.subVectors(n,t),hr.crossVectors(cr,qs);let r=this.direction.dot(hr),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Xn.subVectors(this.origin,t);const l=a*this.direction.dot(qs.crossVectors(Xn,qs));if(l<0)return null;const c=a*this.direction.dot(cr.cross(Xn));if(c<0||l+c>r)return null;const h=-a*Xn.dot(hr);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,s,o,r,a,l,c,h,u,d,f,g,x,m){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c,h,u,d,f,g,x,m)}set(t,e,n,s,o,r,a,l,c,h,u,d,f,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ci.setFromMatrixColumn(t,0).length(),o=1/Ci.setFromMatrixColumn(t,1).length(),r=1/Ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=r*h,f=r*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=x-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=r*l,f=r*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yd,t,qd)}lookAt(t,e,n){const s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),$n.crossVectors(n,Ye),$n.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),$n.crossVectors(n,Ye)),$n.normalize(),Zs.crossVectors(Ye,$n),s[0]=$n.x,s[4]=Zs.x,s[8]=Ye.x,s[1]=$n.y,s[5]=Zs.y,s[9]=Ye.y,s[2]=$n.z,s[6]=Zs.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],T=n[3],M=n[7],y=n[11],U=n[15],C=s[0],R=s[4],N=s[8],E=s[12],S=s[1],I=s[5],z=s[9],k=s[13],B=s[2],Q=s[6],X=s[10],nt=s[14],q=s[3],pt=s[7],xt=s[11],Et=s[15];return o[0]=r*C+a*S+l*B+c*q,o[4]=r*R+a*I+l*Q+c*pt,o[8]=r*N+a*z+l*X+c*xt,o[12]=r*E+a*k+l*nt+c*Et,o[1]=h*C+u*S+d*B+f*q,o[5]=h*R+u*I+d*Q+f*pt,o[9]=h*N+u*z+d*X+f*xt,o[13]=h*E+u*k+d*nt+f*Et,o[2]=g*C+x*S+m*B+p*q,o[6]=g*R+x*I+m*Q+p*pt,o[10]=g*N+x*z+m*X+p*xt,o[14]=g*E+x*k+m*nt+p*Et,o[3]=T*C+M*S+y*B+U*q,o[7]=T*R+M*I+y*Q+U*pt,o[11]=T*N+M*z+y*X+U*xt,o[15]=T*E+M*k+y*nt+U*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+o*l*u-s*c*u-o*a*d+n*c*d+s*a*f-n*l*f)+x*(+e*l*f-e*c*d+o*r*d-s*r*f+s*c*h-o*l*h)+m*(+e*c*u-e*a*f-o*r*u+n*r*f+o*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*r*u-n*r*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],T=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,M=g*d*c-h*m*c-g*l*f+r*m*f+h*l*p-r*d*p,y=h*x*c-g*u*c+g*a*f-r*x*f-h*a*p+r*u*p,U=g*u*l-h*x*l-g*a*d+r*x*d+h*a*m-r*u*m,C=e*T+n*M+s*y+o*U;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/C;return t[0]=T*R,t[1]=(x*d*o-u*m*o-x*s*f+n*m*f+u*s*p-n*d*p)*R,t[2]=(a*m*o-x*l*o+x*s*c-n*m*c-a*s*p+n*l*p)*R,t[3]=(u*l*o-a*d*o-u*s*c+n*d*c+a*s*f-n*l*f)*R,t[4]=M*R,t[5]=(h*m*o-g*d*o+g*s*f-e*m*f-h*s*p+e*d*p)*R,t[6]=(g*l*o-r*m*o-g*s*c+e*m*c+r*s*p-e*l*p)*R,t[7]=(r*d*o-h*l*o+h*s*c-e*d*c-r*s*f+e*l*f)*R,t[8]=y*R,t[9]=(g*u*o-h*x*o-g*n*f+e*x*f+h*n*p-e*u*p)*R,t[10]=(r*x*o-g*a*o+g*n*c-e*x*c-r*n*p+e*a*p)*R,t[11]=(h*a*o-r*u*o-h*n*c+e*u*c+r*n*f-e*a*f)*R,t[12]=U*R,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*R,t[14]=(g*a*s-r*x*s-g*n*l+e*x*l+r*n*m-e*a*m)*R,t[15]=(r*u*s-h*a*s+h*n*l-e*u*l-r*n*d+e*a*d)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,u=a+a,d=o*c,f=o*h,g=o*u,x=r*h,m=r*u,p=a*u,T=l*c,M=l*h,y=l*u,U=n.x,C=n.y,R=n.z;return s[0]=(1-(x+p))*U,s[1]=(f+y)*U,s[2]=(g-M)*U,s[3]=0,s[4]=(f-y)*C,s[5]=(1-(d+p))*C,s[6]=(m+T)*C,s[7]=0,s[8]=(g+M)*R,s[9]=(m-T)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Ci.set(s[0],s[1],s[2]).length();const r=Ci.set(s[4],s[5],s[6]).length(),a=Ci.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],an.copy(this);const c=1/o,h=1/r,u=1/a;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,e.setFromRotationMatrix(an),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Un){const l=this.elements,c=2*o/(e-t),h=2*o/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===Un)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Lo)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Un){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(r-o),d=(e+t)*c,f=(n+s)*h;let g,x;if(a===Un)g=(r+o)*u,x=-2*u;else if(a===Lo)g=o*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ci=new A,an=new pe,Yd=new A(0,0,0),qd=new A(1,1,1),$n=new A,Zs=new A,Ye=new A,Al=new pe,Cl=new ni;class Mn{constructor(t=0,e=0,n=0,s=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(we(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-we(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Al.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Al,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class Xa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Zd=0;const Rl=new A,Ri=new ni,An=new pe,Ks=new A,xs=new A,Kd=new A,jd=new ni,Pl=new A(1,0,0),Ll=new A(0,1,0),Dl=new A(0,0,1),Il={type:"added"},Jd={type:"removed"},Pi={type:"childadded",child:null},dr={type:"childremoved",child:null};class Me extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new A,e=new Mn,n=new ni,s=new A(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Jt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ri.setFromAxisAngle(t,e),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(t,e){return Ri.setFromAxisAngle(t,e),this.quaternion.premultiply(Ri),this}rotateX(t){return this.rotateOnAxis(Pl,t)}rotateY(t){return this.rotateOnAxis(Ll,t)}rotateZ(t){return this.rotateOnAxis(Dl,t)}translateOnAxis(t,e){return Rl.copy(t).applyQuaternion(this.quaternion),this.position.add(Rl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pl,t)}translateY(t){return this.translateOnAxis(Ll,t)}translateZ(t){return this.translateOnAxis(Dl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ks.copy(t):Ks.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(xs,Ks,this.up):An.lookAt(Ks,xs,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),Ri.setFromRotationMatrix(An),this.quaternion.premultiply(Ri.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Il),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jd),dr.child=t,this.dispatchEvent(dr),dr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Il),Pi.child=t,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,t,Kd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Me.DEFAULT_UP=new A(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new A,Cn=new A,ur=new A,Rn=new A,Li=new A,Di=new A,Nl=new A,fr=new A,pr=new A,mr=new A,gr=new ue,_r=new ue,vr=new ue;class hn{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ln.subVectors(t,e),s.cross(ln);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){ln.subVectors(s,e),Cn.subVectors(n,e),ur.subVectors(t,e);const r=ln.dot(ln),a=ln.dot(Cn),l=ln.dot(ur),c=Cn.dot(Cn),h=Cn.dot(ur),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(r*h-a*l)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Rn.x),l.addScaledVector(r,Rn.y),l.addScaledVector(a,Rn.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return gr.setScalar(0),_r.setScalar(0),vr.setScalar(0),gr.fromBufferAttribute(t,e),_r.fromBufferAttribute(t,n),vr.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(gr,o.x),r.addScaledVector(_r,o.y),r.addScaledVector(vr,o.z),r}static isFrontFacing(t,e,n,s){return ln.subVectors(n,e),Cn.subVectors(t,e),ln.cross(Cn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),ln.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return hn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Li.subVectors(s,n),Di.subVectors(o,n),fr.subVectors(t,n);const l=Li.dot(fr),c=Di.dot(fr);if(l<=0&&c<=0)return e.copy(n);pr.subVectors(t,s);const h=Li.dot(pr),u=Di.dot(pr);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Li,r);mr.subVectors(t,o);const f=Li.dot(mr),g=Di.dot(mr);if(g>=0&&f<=g)return e.copy(o);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Di,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Nl.subVectors(o,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Nl,a);const p=1/(m+x+d);return r=x*p,a=d*p,e.copy(n).addScaledVector(Li,r).addScaledVector(Di,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},js={h:0,s:0,l:0};function xr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Ud(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=xr(r,o,t+1/3),this.g=xr(r,o,t),this.b=xr(r,o,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Re){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){const n=ah[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return ie.fromWorkingColorSpace(Ie.copy(this),t),Math.round(we(Ie.r*255,0,255))*65536+Math.round(we(Ie.g*255,0,255))*256+Math.round(we(Ie.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Ie.copy(this),e);const n=Ie.r,s=Ie.g,o=Ie.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-n)/u+2;break;case o:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=Re){ie.fromWorkingColorSpace(Ie.copy(this),t);const e=Ie.r,n=Ie.g,s=Ie.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(js);const n=nr(Yn.h,js.h,e),s=nr(Yn.s,js.s,e),o=nr(Yn.l,js.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new Zt;Zt.NAMES=ah;let Qd=0;class as extends Mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=rs(),this.name="",this.blending=Yi,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hr,this.blendDst=Gr,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hr&&(n.blendSrc=this.blendSrc),this.blendDst!==Gr&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_l&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ii extends as{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new A,Js=new tt;class yn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Js.fromBufferAttribute(this,e),Js.applyMatrix3(t),this.setXY(e,Js.x,Js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),o=Ve(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vl&&(t.usage=this.usage),t}}class lh extends yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ch extends yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends yn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let tu=0;const je=new pe,yr=new Me,Ii=new A,qe=new kn,ys=new kn,Ce=new A;class Fe extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sh(t)?ch:lh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Jt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return yr.lookAt(t),yr.updateMatrix(),this.applyMatrix4(yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new re(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];qe.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(qe.min,ys.min),qe.expandByPoint(Ce),Ce.addVectors(qe.max,ys.max),qe.expandByPoint(Ce)):(qe.expandByPoint(ys.min),qe.expandByPoint(ys.max))}qe.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Ce.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ce.fromBufferAttribute(a,c),l&&(Ii.fromBufferAttribute(t,c),Ce.add(Ii)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new A,l[N]=new A;const c=new A,h=new A,u=new A,d=new tt,f=new tt,g=new tt,x=new A,m=new A;function p(N,E,S){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),d.fromBufferAttribute(o,N),f.fromBufferAttribute(o,E),g.fromBufferAttribute(o,S),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[N].add(x),a[E].add(x),a[S].add(x),l[N].add(m),l[E].add(m),l[S].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let N=0,E=T.length;N<E;++N){const S=T[N],I=S.start,z=S.count;for(let k=I,B=I+z;k<B;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const M=new A,y=new A,U=new A,C=new A;function R(N){U.fromBufferAttribute(s,N),C.copy(U);const E=a[N];M.copy(E),M.sub(U.multiplyScalar(U.dot(E))).normalize(),y.crossVectors(C,E);const I=y.dot(l[N])<0?-1:1;r.setXYZW(N,M.x,M.y,M.z,I)}for(let N=0,E=T.length;N<E;++N){const S=T[N],I=S.start,z=S.count;for(let k=I,B=I+z;k<B;k+=3)R(t.getX(k+0)),R(t.getX(k+1)),R(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new A,o=new A,r=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new yn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],u=o[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ul=new pe,ai=new Xo,Qs=new Wo,Ol=new A,to=new A,eo=new A,no=new A,Mr=new A,io=new A,Fl=new A,so=new A;class St extends Me{constructor(t=new Fe,e=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){io.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],u=o[l];h!==0&&(Mr.fromBufferAttribute(u,t),r?io.addScaledVector(Mr,h):io.addScaledVector(Mr.sub(e),h))}e.add(io)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(o),ai.copy(t.ray).recast(t.near),!(Qs.containsPoint(ai.origin)===!1&&(ai.intersectSphere(Qs,Ol)===null||ai.origin.distanceToSquared(Ol)>(t.far-t.near)**2))&&(Ul.copy(o).invert(),ai.copy(t.ray).applyMatrix4(Ul),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ai)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=r[m.materialIndex],T=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=T,U=M;y<U;y+=3){const C=a.getX(y),R=a.getX(y+1),N=a.getX(y+2);s=oo(this,p,t,n,c,h,u,C,R,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const T=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=oo(this,r,t,n,c,h,u,T,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=r[m.materialIndex],T=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=T,U=M;y<U;y+=3){const C=y,R=y+1,N=y+2;s=oo(this,p,t,n,c,h,u,C,R,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const T=m,M=m+1,y=m+2;s=oo(this,r,t,n,c,h,u,T,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function eu(i,t,e,n,s,o,r,a){let l;if(t.side===ze?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===ti,a),l===null)return null;so.copy(a),so.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(so);return c<e.near||c>e.far?null:{distance:c,point:so.clone(),object:i}}function oo(i,t,e,n,s,o,r,a,l,c){i.getVertexPosition(a,to),i.getVertexPosition(l,eo),i.getVertexPosition(c,no);const h=eu(i,t,e,n,to,eo,no,Fl);if(h){const u=new A;hn.getBarycoord(Fl,to,eo,no,u),s&&(h.uv=hn.getInterpolatedAttribute(s,a,l,c,u,new tt)),o&&(h.uv1=hn.getInterpolatedAttribute(o,a,l,c,u,new tt)),r&&(h.normal=hn.getInterpolatedAttribute(r,a,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new A,materialIndex:0};hn.getNormal(to,eo,no,d.normal),h.face=d,h.barycoord=u}return h}class en extends Fe{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function g(x,m,p,T,M,y,U,C,R,N,E){const S=y/R,I=U/N,z=y/2,k=U/2,B=C/2,Q=R+1,X=N+1;let nt=0,q=0;const pt=new A;for(let xt=0;xt<X;xt++){const Et=xt*I-k;for(let Bt=0;Bt<Q;Bt++){const Kt=Bt*S-z;pt[x]=Kt*T,pt[m]=Et*M,pt[p]=B,c.push(pt.x,pt.y,pt.z),pt[x]=0,pt[m]=0,pt[p]=C>0?1:-1,h.push(pt.x,pt.y,pt.z),u.push(Bt/R),u.push(1-xt/N),nt+=1}}for(let xt=0;xt<N;xt++)for(let Et=0;Et<R;Et++){const Bt=d+Et+Q*xt,Kt=d+Et+Q*(xt+1),j=d+(Et+1)+Q*(xt+1),ct=d+(Et+1)+Q*xt;l.push(Bt,Kt,ct),l.push(Kt,j,ct),q+=6}a.addGroup(f,q,E),f+=q,d+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ns(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=ns(i[e]);for(const s in n)t[s]=n[s]}return t}function nu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const iu={clone:ns,merge:Be};var su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class si extends as{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=su,this.fragmentShader=ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=nu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class dh extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Un}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new A,Bl=new tt,kl=new tt;class ke extends dh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Do*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,Bl,kl),e.subVectors(kl,Bl)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Eo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ni=-90,Ui=1;class ru extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ke(Ni,Ui,t,e);s.layers=this.layers,this.add(s);const o=new ke(Ni,Ui,t,e);o.layers=this.layers,this.add(o);const r=new ke(Ni,Ui,t,e);r.layers=this.layers,this.add(r);const a=new ke(Ni,Ui,t,e);a.layers=this.layers,this.add(a);const l=new ke(Ni,Ui,t,e);l.layers=this.layers,this.add(l);const c=new ke(Ni,Ui,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class uh extends He{constructor(t,e,n,s,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ji,super(t,e,n,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class au extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new uh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),o=new si({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:Qn});o.uniforms.tEquirect.value=e;const r=new St(s,o),a=e.minFilter;return e.minFilter===gi&&(e.minFilter=vn),new ru(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Sr=new A,lu=new A,cu=new Jt;class jn{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Sr.subVectors(n,e).cross(lu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Sr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||cu.getNormalMatrix(t),s=this.coplanarPoint(Sr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const li=new Wo,ro=new A;class $a{constructor(t=new jn,e=new jn,n=new jn,s=new jn,o=new jn,r=new jn){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],T=s[13],M=s[14],y=s[15];if(n[0].setComponents(l-o,d-c,m-f,y-p).normalize(),n[1].setComponents(l+o,d+c,m+f,y+p).normalize(),n[2].setComponents(l+r,d+h,m+g,y+T).normalize(),n[3].setComponents(l-r,d-h,m-g,y-T).normalize(),n[4].setComponents(l-a,d-u,m-x,y-M).normalize(),e===Un)n[5].setComponents(l+a,d+u,m+x,y+M).normalize();else if(e===Lo)n[5].setComponents(a,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(t){return li.center.set(0,0,0),li.radius=.7071067811865476,li.applyMatrix4(t.matrixWorld),this.intersectsSphere(li)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ro.x=s.normal.x>0?t.max.x:t.min.x,ro.y=s.normal.y>0?t.max.y:t.min.y,ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function fh(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function hu(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class ls extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const T=p*d-r;for(let M=0;M<c;M++){const y=M*u-o;g.push(y,-T,0),x.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){const M=T+c*p,y=T+c*(p+1),U=T+1+c*(p+1),C=T+1+c*p;f.push(M,y,C),f.push(y,U,C)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ls(t.width,t.height,t.widthSegments,t.heightSegments)}}var du=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uu=`#ifdef USE_ALPHAHASH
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
#endif`,fu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_u=`#ifdef USE_AOMAP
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
#endif`,vu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xu=`#ifdef USE_BATCHING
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
#endif`,yu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Su=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Eu=`#ifdef USE_IRIDESCENCE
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
#endif`,wu=`#ifdef USE_BUMPMAP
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
#endif`,Tu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Au=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ru=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Du=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Iu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nu=`#define PI 3.141592653589793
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
} // validated`,Uu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ou=`vec3 transformedNormal = objectNormal;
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
#endif`,Fu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ku=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vu=`#ifdef USE_ENVMAP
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
#endif`,Wu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xu=`#ifdef USE_ENVMAP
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
#endif`,$u=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yu=`#ifdef USE_ENVMAP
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
#endif`,qu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ku=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ju=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ju=`#ifdef USE_GRADIENTMAP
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
}`,Qu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nf=`uniform bool receiveShadow;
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
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cf=`PhysicalMaterial material;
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
#endif`,hf=`struct PhysicalMaterial {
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
}`,df=`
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
#endif`,uf=`#if defined( RE_IndirectDiffuse )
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
#endif`,ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mf=`#if defined( USE_POINTS_UV )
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
#endif`,Sf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ef=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`#ifdef USE_MORPHTARGETS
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
#endif`,Cf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,If=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nf=`#ifdef USE_NORMALMAP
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
#endif`,Uf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Of=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$f=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kf=`float getShadowMask() {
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
}`,jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,Qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,op=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,up=`uniform sampler2D t2D;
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`#include <common>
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
}`,vp=`#if DEPTH_PACKING == 3200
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
}`,xp=`#define DISTANCE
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
}`,yp=`#define DISTANCE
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`uniform float scale;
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
}`,Ep=`uniform vec3 diffuse;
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
}`,wp=`#include <common>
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
}`,Tp=`uniform vec3 diffuse;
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
}`,Ap=`#define LAMBERT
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
}`,Cp=`#define LAMBERT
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
}`,Rp=`#define MATCAP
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
}`,Pp=`#define MATCAP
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
}`,Lp=`#define NORMAL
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
}`,Dp=`#define NORMAL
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
}`,Ip=`#define PHONG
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
}`,Np=`#define PHONG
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
}`,Up=`#define STANDARD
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
}`,Op=`#define STANDARD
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
}`,Fp=`#define TOON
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
}`,Bp=`#define TOON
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
}`,kp=`uniform float size;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Gp=`uniform vec3 color;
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
}`,Vp=`uniform float rotation;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:du,alphahash_pars_fragment:uu,alphamap_fragment:fu,alphamap_pars_fragment:pu,alphatest_fragment:mu,alphatest_pars_fragment:gu,aomap_fragment:_u,aomap_pars_fragment:vu,batching_pars_vertex:xu,batching_vertex:yu,begin_vertex:Mu,beginnormal_vertex:Su,bsdfs:bu,iridescence_fragment:Eu,bumpmap_pars_fragment:wu,clipping_planes_fragment:Tu,clipping_planes_pars_fragment:Au,clipping_planes_pars_vertex:Cu,clipping_planes_vertex:Ru,color_fragment:Pu,color_pars_fragment:Lu,color_pars_vertex:Du,color_vertex:Iu,common:Nu,cube_uv_reflection_fragment:Uu,defaultnormal_vertex:Ou,displacementmap_pars_vertex:Fu,displacementmap_vertex:Bu,emissivemap_fragment:ku,emissivemap_pars_fragment:zu,colorspace_fragment:Hu,colorspace_pars_fragment:Gu,envmap_fragment:Vu,envmap_common_pars_fragment:Wu,envmap_pars_fragment:Xu,envmap_pars_vertex:$u,envmap_physical_pars_fragment:sf,envmap_vertex:Yu,fog_vertex:qu,fog_pars_vertex:Zu,fog_fragment:Ku,fog_pars_fragment:ju,gradientmap_pars_fragment:Ju,lightmap_pars_fragment:Qu,lights_lambert_fragment:tf,lights_lambert_pars_fragment:ef,lights_pars_begin:nf,lights_toon_fragment:of,lights_toon_pars_fragment:rf,lights_phong_fragment:af,lights_phong_pars_fragment:lf,lights_physical_fragment:cf,lights_physical_pars_fragment:hf,lights_fragment_begin:df,lights_fragment_maps:uf,lights_fragment_end:ff,logdepthbuf_fragment:pf,logdepthbuf_pars_fragment:mf,logdepthbuf_pars_vertex:gf,logdepthbuf_vertex:_f,map_fragment:vf,map_pars_fragment:xf,map_particle_fragment:yf,map_particle_pars_fragment:Mf,metalnessmap_fragment:Sf,metalnessmap_pars_fragment:bf,morphinstance_vertex:Ef,morphcolor_vertex:wf,morphnormal_vertex:Tf,morphtarget_pars_vertex:Af,morphtarget_vertex:Cf,normal_fragment_begin:Rf,normal_fragment_maps:Pf,normal_pars_fragment:Lf,normal_pars_vertex:Df,normal_vertex:If,normalmap_pars_fragment:Nf,clearcoat_normal_fragment_begin:Uf,clearcoat_normal_fragment_maps:Of,clearcoat_pars_fragment:Ff,iridescence_pars_fragment:Bf,opaque_fragment:kf,packing:zf,premultiplied_alpha_fragment:Hf,project_vertex:Gf,dithering_fragment:Vf,dithering_pars_fragment:Wf,roughnessmap_fragment:Xf,roughnessmap_pars_fragment:$f,shadowmap_pars_fragment:Yf,shadowmap_pars_vertex:qf,shadowmap_vertex:Zf,shadowmask_pars_fragment:Kf,skinbase_vertex:jf,skinning_pars_vertex:Jf,skinning_vertex:Qf,skinnormal_vertex:tp,specularmap_fragment:ep,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:sp,transmission_fragment:op,transmission_pars_fragment:rp,uv_pars_fragment:ap,uv_pars_vertex:lp,uv_vertex:cp,worldpos_vertex:hp,background_vert:dp,background_frag:up,backgroundCube_vert:fp,backgroundCube_frag:pp,cube_vert:mp,cube_frag:gp,depth_vert:_p,depth_frag:vp,distanceRGBA_vert:xp,distanceRGBA_frag:yp,equirect_vert:Mp,equirect_frag:Sp,linedashed_vert:bp,linedashed_frag:Ep,meshbasic_vert:wp,meshbasic_frag:Tp,meshlambert_vert:Ap,meshlambert_frag:Cp,meshmatcap_vert:Rp,meshmatcap_frag:Pp,meshnormal_vert:Lp,meshnormal_frag:Dp,meshphong_vert:Ip,meshphong_frag:Np,meshphysical_vert:Up,meshphysical_frag:Op,meshtoon_vert:Fp,meshtoon_frag:Bp,points_vert:kp,points_frag:zp,shadow_vert:Hp,shadow_frag:Gp,sprite_vert:Vp,sprite_frag:Wp},yt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},gn={basic:{uniforms:Be([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Be([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Be([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Be([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Be([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Be([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Be([yt.points,yt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Be([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Be([yt.common,yt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Be([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Be([yt.sprite,yt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Be([yt.common,yt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Be([yt.lights,yt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};gn.physical={uniforms:Be([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const ao={r:0,b:0,g:0},ci=new Mn,Xp=new pe;function $p(i,t,e,n,s,o,r){const a=new Zt(0);let l=o===!0?0:1,c,h,u=null,d=0,f=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?e:t).get(M)),M}function x(T){let M=!1;const y=g(T);y===null?p(a,l):y&&y.isColor&&(p(y,1),M=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,r):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,M){const y=g(M);y&&(y.isCubeTexture||y.mapping===Go)?(h===void 0&&(h=new St(new en(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:ns(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ci.copy(M.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xp.makeRotationFromEuler(ci)),h.material.toneMapped=ie.getTransfer(y.colorSpace)!==he,(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new St(new ls(2,2),new si({name:"BackgroundMaterial",uniforms:ns(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ie.getTransfer(y.colorSpace)!==he,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,M){T.getRGB(ao,hh(i)),n.buffers.color.setClear(ao.r,ao.g,ao.b,M,r)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(a,l)},render:x,addToRenderList:m}}function Yp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,r=!1;function a(S,I,z,k,B){let Q=!1;const X=u(k,z,I);o!==X&&(o=X,c(o.object)),Q=f(S,k,z,B),Q&&g(S,k,z,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(Q||r)&&(r=!1,y(S,I,z,k),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,I,z){const k=z.wireframe===!0;let B=n[S.id];B===void 0&&(B={},n[S.id]=B);let Q=B[I.id];Q===void 0&&(Q={},B[I.id]=Q);let X=Q[k];return X===void 0&&(X=d(l()),Q[k]=X),X}function d(S){const I=[],z=[],k=[];for(let B=0;B<e;B++)I[B]=0,z[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:k,object:S,attributes:{},index:null}}function f(S,I,z,k){const B=o.attributes,Q=I.attributes;let X=0;const nt=z.getAttributes();for(const q in nt)if(nt[q].location>=0){const xt=B[q];let Et=Q[q];if(Et===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(Et=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(Et=S.instanceColor)),xt===void 0||xt.attribute!==Et||Et&&xt.data!==Et.data)return!0;X++}return o.attributesNum!==X||o.index!==k}function g(S,I,z,k){const B={},Q=I.attributes;let X=0;const nt=z.getAttributes();for(const q in nt)if(nt[q].location>=0){let xt=Q[q];xt===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(xt=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(xt=S.instanceColor));const Et={};Et.attribute=xt,xt&&xt.data&&(Et.data=xt.data),B[q]=Et,X++}o.attributes=B,o.attributesNum=X,o.index=k}function x(){const S=o.newAttributes;for(let I=0,z=S.length;I<z;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){const z=o.newAttributes,k=o.enabledAttributes,B=o.attributeDivisors;z[S]=1,k[S]===0&&(i.enableVertexAttribArray(S),k[S]=1),B[S]!==I&&(i.vertexAttribDivisor(S,I),B[S]=I)}function T(){const S=o.newAttributes,I=o.enabledAttributes;for(let z=0,k=I.length;z<k;z++)I[z]!==S[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function M(S,I,z,k,B,Q,X){X===!0?i.vertexAttribIPointer(S,I,z,B,Q):i.vertexAttribPointer(S,I,z,k,B,Q)}function y(S,I,z,k){x();const B=k.attributes,Q=z.getAttributes(),X=I.defaultAttributeValues;for(const nt in Q){const q=Q[nt];if(q.location>=0){let pt=B[nt];if(pt===void 0&&(nt==="instanceMatrix"&&S.instanceMatrix&&(pt=S.instanceMatrix),nt==="instanceColor"&&S.instanceColor&&(pt=S.instanceColor)),pt!==void 0){const xt=pt.normalized,Et=pt.itemSize,Bt=t.get(pt);if(Bt===void 0)continue;const Kt=Bt.buffer,j=Bt.type,ct=Bt.bytesPerElement,wt=j===i.INT||j===i.UNSIGNED_INT||pt.gpuType===ka;if(pt.isInterleavedBufferAttribute){const dt=pt.data,Pt=dt.stride,Ht=pt.offset;if(dt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<q.locationSize;Ot++)p(q.location+Ot,dt.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ot=0;Ot<q.locationSize;Ot++)m(q.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let Ot=0;Ot<q.locationSize;Ot++)M(q.location+Ot,Et/q.locationSize,j,xt,Pt*ct,(Ht+Et/q.locationSize*Ot)*ct,wt)}else{if(pt.isInstancedBufferAttribute){for(let dt=0;dt<q.locationSize;dt++)p(q.location+dt,pt.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let dt=0;dt<q.locationSize;dt++)m(q.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let dt=0;dt<q.locationSize;dt++)M(q.location+dt,Et/q.locationSize,j,xt,Et*ct,Et/q.locationSize*dt*ct,wt)}}else if(X!==void 0){const xt=X[nt];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(q.location,xt);break;case 3:i.vertexAttrib3fv(q.location,xt);break;case 4:i.vertexAttrib4fv(q.location,xt);break;default:i.vertexAttrib1fv(q.location,xt)}}}}T()}function U(){N();for(const S in n){const I=n[S];for(const z in I){const k=I[z];for(const B in k)h(k[B].object),delete k[B];delete I[z]}delete n[S]}}function C(S){if(n[S.id]===void 0)return;const I=n[S.id];for(const z in I){const k=I[z];for(const B in k)h(k[B].object),delete k[B];delete I[z]}delete n[S.id]}function R(S){for(const I in n){const z=n[I];if(z[S.id]===void 0)continue;const k=z[S.id];for(const B in k)h(k[B].object),delete k[B];delete z[S.id]}}function N(){E(),r=!0,o!==s&&(o=s,c(o.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:E,dispose:U,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function qp(i,t,e){let n;function s(c){n=c}function o(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zp(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(R){return!(R!==dn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const N=R===Os&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Bn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Nn&&!N)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:U,maxSamples:C}}function Kp(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new jn,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||o&&!m)o?h(null):c();else{const T=o?0:n,M=T*4;let y=p.clippingState||null;l.value=y,y=h(g,d,M,f);for(let U=0;U!==M;++U)y[U]=e[U];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=f;M!==x;++M,y+=4)r.copy(u[M]).applyMatrix4(T,a),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function jp(i){let t=new WeakMap;function e(r,a){return a===Kr?r.mapping=Ji:a===jr&&(r.mapping=Qi),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Kr||a===jr)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new au(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class ph extends dh{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Vi=4,zl=[.125,.215,.35,.446,.526,.582],pi=20,br=new ph,Hl=new Zt;let Er=null,wr=0,Tr=0,Ar=!1;const di=(1+Math.sqrt(5))/2,Oi=1/di,Gl=[new A(-di,Oi,0),new A(di,Oi,0),new A(-Oi,0,di),new A(Oi,0,di),new A(0,di,-Oi),new A(0,di,Oi),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class Ta{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Er=this._renderer.getRenderTarget(),wr=this._renderer.getActiveCubeFace(),Tr=this._renderer.getActiveMipmapLevel(),Ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Er,wr,Tr),this._renderer.xr.enabled=Ar,t.scissorTest=!1,lo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ji||t.mapping===Qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Er=this._renderer.getRenderTarget(),wr=this._renderer.getActiveCubeFace(),Tr=this._renderer.getActiveMipmapLevel(),Ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Os,format:dn,colorSpace:os,depthBuffer:!1},s=Vl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vl(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jp(o)),this._blurMaterial=Qp(o,t,e)}return s}_compileMaterial(t){const e=new St(this._lodPlanes[0],t);this._renderer.compile(e,br)}_sceneToCubeUV(t,e,n,s){const a=new ke(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Hl),h.toneMapping=On,h.autoClear=!1;const f=new ii({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),g=new St(new en,f);let x=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Hl),x=!0);for(let p=0;p<6;p++){const T=p%3;T===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):T===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const M=this._cubeSize;lo(s,T*M,p>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ji||t.mapping===Qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wl());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new St(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;lo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,br)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Gl[(s-o-1)%Gl.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new St(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*pi-1),x=o/g,m=isFinite(o)?1+Math.floor(h*x):pi;m>pi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pi}`);const p=[];let T=0;for(let R=0;R<pi;++R){const N=R/x,E=Math.exp(-N*N/2);p.push(E),R===0?T+=E:R<m&&(T+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const y=this._sizeLods[s],U=3*y*(s>M-Vi?s-M+Vi:0),C=4*(this._cubeSize-y);lo(e,U,C,3*y,2*y),l.setRenderTarget(e),l.render(u,br)}}function Jp(i){const t=[],e=[],n=[];let s=i;const o=i-Vi+1+zl.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>i-Vi?l=zl[r-i+Vi-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,T=new Float32Array(x*g*f),M=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let C=0;C<f;C++){const R=C%3*2/3-1,N=C>2?0:-1,E=[R,N,0,R+2/3,N,0,R+2/3,N+1,0,R,N,0,R+2/3,N+1,0,R,N+1,0];T.set(E,x*g*C),M.set(d,m*g*C);const S=[C,C,C,C,C,C];y.set(S,p*g*C)}const U=new Fe;U.setAttribute("position",new yn(T,x)),U.setAttribute("uv",new yn(M,m)),U.setAttribute("faceIndex",new yn(y,p)),t.push(U),s>Vi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vl(i,t,e){const n=new ei(i,t,e);return n.texture.mapping=Go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Qp(i,t,e){const n=new Float32Array(pi),s=new A(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Wl(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ya(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Xl(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Ya(){return`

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
	`}function tm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Kr||l===jr,h=l===Ji||l===Qi;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ta(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ta(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function em(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ws("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function nm(i,t,e,n){const s={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const T=f.array;x=f.version;for(let M=0,y=T.length;M<y;M+=3){const U=T[M+0],C=T[M+1],R=T[M+2];d.push(U,C,C,R,R,U)}}else if(g!==void 0){const T=g.array;x=g.version;for(let M=0,y=T.length/3-1;M<y;M+=3){const U=M+0,C=M+1,R=M+2;d.push(U,C,C,R,R,U)}}else return;const m=new(sh(d)?ch:lh)(d,1);m.version=x;const p=o.get(u);p&&t.remove(p),o.set(u,m)}function h(u){const d=o.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function im(i,t,e){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,f){i.drawElements(n,f,o,d*r),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,d*r,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,x,0,g);let p=0;for(let T=0;T<g;T++)p+=f[T]*x[T];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function sm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function om(i,t,e){const n=new WeakMap,s=new ue;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let E=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,U=1;y>t.maxTextureSize&&(U=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const C=new Float32Array(y*U*4*u),R=new rh(C,y,U,u);R.type=Nn,R.needsUpdate=!0;const N=M*4;for(let S=0;S<u;S++){const I=m[S],z=p[S],k=T[S],B=y*U*4*S;for(let Q=0;Q<I.count;Q++){const X=Q*N;f===!0&&(s.fromBufferAttribute(I,Q),C[B+X+0]=s.x,C[B+X+1]=s.y,C[B+X+2]=s.z,C[B+X+3]=0),g===!0&&(s.fromBufferAttribute(z,Q),C[B+X+4]=s.x,C[B+X+5]=s.y,C[B+X+6]=s.z,C[B+X+7]=0),x===!0&&(s.fromBufferAttribute(k,Q),C[B+X+8]=s.x,C[B+X+9]=s.y,C[B+X+10]=s.z,C[B+X+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new tt(y,U)},n.set(a,d),a.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function rm(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}class mh extends He{constructor(t,e,n,s,o,r,a,l,c,h=qi){if(h!==qi&&h!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===qi&&(n=vi),n===void 0&&h===es&&(n=ts),super(null,s,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:fn,this.minFilter=l!==void 0?l:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const gh=new He,$l=new mh(1,1),_h=new rh,vh=new Xd,xh=new uh,Yl=[],ql=[],Zl=new Float32Array(16),Kl=new Float32Array(9),jl=new Float32Array(4);function cs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Yl[s];if(o===void 0&&(o=new Float32Array(s),Yl[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $o(i,t){let e=ql[t];e===void 0&&(e=new Int32Array(t),ql[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function am(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function dm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;jl.set(n),i.uniformMatrix2fv(this.addr,!1,jl),Ae(e,n)}}function um(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Kl.set(n),i.uniformMatrix3fv(this.addr,!1,Kl),Ae(e,n)}}function fm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Zl.set(n),i.uniformMatrix4fv(this.addr,!1,Zl),Ae(e,n)}}function pm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function _m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function vm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function Mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function Sm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?($l.compareFunction=ih,o=$l):o=gh,e.setTexture2D(t||o,s)}function bm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vh,s)}function Em(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||xh,s)}function wm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_h,s)}function Tm(i){switch(i){case 5126:return am;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return dm;case 35675:return um;case 35676:return fm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return _m;case 5125:return vm;case 36294:return xm;case 36295:return ym;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return wm}}function Am(i,t){i.uniform1fv(this.addr,t)}function Cm(i,t){const e=cs(t,this.size,2);i.uniform2fv(this.addr,e)}function Rm(i,t){const e=cs(t,this.size,3);i.uniform3fv(this.addr,e)}function Pm(i,t){const e=cs(t,this.size,4);i.uniform4fv(this.addr,e)}function Lm(i,t){const e=cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dm(i,t){const e=cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Im(i,t){const e=cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Nm(i,t){i.uniform1iv(this.addr,t)}function Um(i,t){i.uniform2iv(this.addr,t)}function Om(i,t){i.uniform3iv(this.addr,t)}function Fm(i,t){i.uniform4iv(this.addr,t)}function Bm(i,t){i.uniform1uiv(this.addr,t)}function km(i,t){i.uniform2uiv(this.addr,t)}function zm(i,t){i.uniform3uiv(this.addr,t)}function Hm(i,t){i.uniform4uiv(this.addr,t)}function Gm(i,t,e){const n=this.cache,s=t.length,o=$o(e,s);Te(n,o)||(i.uniform1iv(this.addr,o),Ae(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||gh,o[r])}function Vm(i,t,e){const n=this.cache,s=t.length,o=$o(e,s);Te(n,o)||(i.uniform1iv(this.addr,o),Ae(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||vh,o[r])}function Wm(i,t,e){const n=this.cache,s=t.length,o=$o(e,s);Te(n,o)||(i.uniform1iv(this.addr,o),Ae(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||xh,o[r])}function Xm(i,t,e){const n=this.cache,s=t.length,o=$o(e,s);Te(n,o)||(i.uniform1iv(this.addr,o),Ae(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||_h,o[r])}function $m(i){switch(i){case 5126:return Am;case 35664:return Cm;case 35665:return Rm;case 35666:return Pm;case 35674:return Lm;case 35675:return Dm;case 35676:return Im;case 5124:case 35670:return Nm;case 35667:case 35671:return Um;case 35668:case 35672:return Om;case 35669:case 35673:return Fm;case 5125:return Bm;case 36294:return km;case 36295:return zm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return Xm}}class Ym{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tm(e.type)}}class qm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$m(e.type)}}class Zm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Cr=/(\w+)(\])?(\[|\.)?/g;function Jl(i,t){i.seq.push(t),i.map[t.id]=t}function Km(i,t,e){const n=i.name,s=n.length;for(Cr.lastIndex=0;;){const o=Cr.exec(n),r=Cr.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Jl(e,c===void 0?new Ym(a,i,t):new qm(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Zm(a),Jl(e,u)),e=u}}}class wo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Km(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Ql(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const jm=37297;let Jm=0;function Qm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const tc=new Jt;function t0(i){ie._getMatrix(tc,ie.workingColorSpace,i);const t=`mat3( ${tc.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Vo:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ec(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Qm(i.getShaderSource(t),r)}else return s}function e0(i,t){const e=t0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function n0(i,t){let e;switch(t){case vd:e="Linear";break;case xd:e="Reinhard";break;case yd:e="Cineon";break;case Wc:e="ACESFilmic";break;case Sd:e="AgX";break;case bd:e="Neutral";break;case Md:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const co=new A;function i0(){ie.getLuminanceCoefficients(co);const i=co.x.toFixed(4),t=co.y.toFixed(4),e=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function o0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Ts(i){return i!==""}function nc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ic(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const a0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Aa(i){return i.replace(a0,c0)}const l0=new Map;function c0(i,t){let e=Qt[t];if(e===void 0){const n=l0.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Aa(e)}const h0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sc(i){return i.replace(h0,d0)}function d0(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function oc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function u0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ln&&(t="SHADOWMAP_TYPE_VSM"),t}function f0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ji:case Qi:t="ENVMAP_TYPE_CUBE";break;case Go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function p0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Qi:t="ENVMAP_MODE_REFRACTION";break}return t}function m0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vc:t="ENVMAP_BLENDING_MULTIPLY";break;case gd:t="ENVMAP_BLENDING_MIX";break;case _d:t="ENVMAP_BLENDING_ADD";break}return t}function g0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function _0(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=u0(e),c=f0(e),h=p0(e),u=m0(e),d=g0(e),f=s0(e),g=o0(o),x=s.createProgram();let m,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ts).join(`
`),p.length>0&&(p+=`
`)):(m=[oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),p=[oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?Qt.tonemapping_pars_fragment:"",e.toneMapping!==On?n0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,e0("linearToOutputTexel",e.outputColorSpace),i0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ts).join(`
`)),r=Aa(r),r=nc(r,e),r=ic(r,e),a=Aa(a),a=nc(a,e),a=ic(a,e),r=sc(r),a=sc(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=T+m+r,y=T+p+a,U=Ql(s,s.VERTEX_SHADER,M),C=Ql(s,s.FRAGMENT_SHADER,y);s.attachShader(x,U),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(I){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(x).trim(),k=s.getShaderInfoLog(U).trim(),B=s.getShaderInfoLog(C).trim();let Q=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,U,C);else{const nt=ec(s,U,"vertex"),q=ec(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+nt+`
`+q)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||B==="")&&(X=!1);X&&(I.diagnostics={runnable:Q,programLog:z,vertexShader:{log:k,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(U),s.deleteShader(C),N=new wo(s,x),E=r0(s,x)}let N;this.getUniforms=function(){return N===void 0&&R(this),N};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,jm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=C,this}let v0=0;class x0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new y0(t),e.set(t,n)),n}}class y0{constructor(t){this.id=v0++,this.code=t,this.usedTimes=0}}function M0(i,t,e,n,s,o,r){const a=new Xa,l=new x0,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,S,I,z,k){const B=z.fog,Q=k.geometry,X=E.isMeshStandardMaterial?z.environment:null,nt=(E.isMeshStandardMaterial?e:t).get(E.envMap||X),q=nt&&nt.mapping===Go?nt.image.height:null,pt=g[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const xt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Et=xt!==void 0?xt.length:0;let Bt=0;Q.morphAttributes.position!==void 0&&(Bt=1),Q.morphAttributes.normal!==void 0&&(Bt=2),Q.morphAttributes.color!==void 0&&(Bt=3);let Kt,j,ct,wt;if(pt){const Yt=gn[pt];Kt=Yt.vertexShader,j=Yt.fragmentShader}else Kt=E.vertexShader,j=E.fragmentShader,l.update(E),ct=l.getVertexShaderID(E),wt=l.getFragmentShaderID(E);const dt=i.getRenderTarget(),Pt=i.state.buffers.depth.getReversed(),Ht=k.isInstancedMesh===!0,Ot=k.isBatchedMesh===!0,te=!!E.map,K=!!E.matcap,ht=!!nt,P=!!E.aoMap,Rt=!!E.lightMap,lt=!!E.bumpMap,Mt=!!E.normalMap,J=!!E.displacementMap,_t=!!E.emissiveMap,ot=!!E.metalnessMap,w=!!E.roughnessMap,v=E.anisotropy>0,L=E.clearcoat>0,H=E.dispersion>0,Z=E.iridescence>0,V=E.sheen>0,ut=E.transmission>0,rt=v&&!!E.anisotropyMap,vt=L&&!!E.clearcoatMap,Wt=L&&!!E.clearcoatNormalMap,it=L&&!!E.clearcoatRoughnessMap,Tt=Z&&!!E.iridescenceMap,zt=Z&&!!E.iridescenceThicknessMap,Vt=V&&!!E.sheenColorMap,At=V&&!!E.sheenRoughnessMap,ee=!!E.specularMap,$t=!!E.specularColorMap,se=!!E.specularIntensityMap,D=ut&&!!E.transmissionMap,at=ut&&!!E.thicknessMap,G=!!E.gradientMap,W=!!E.alphaMap,gt=E.alphaTest>0,et=!!E.alphaHash,Nt=!!E.extensions;let Ft=On;E.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Ft=i.toneMapping);const ne={shaderID:pt,shaderType:E.type,shaderName:E.name,vertexShader:Kt,fragmentShader:j,defines:E.defines,customVertexShaderID:ct,customFragmentShaderID:wt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Ot,batchingColor:Ot&&k._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&k.instanceColor!==null,instancingMorph:Ht&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:os,alphaToCoverage:!!E.alphaToCoverage,map:te,matcap:K,envMap:ht,envMapMode:ht&&nt.mapping,envMapCubeUVHeight:q,aoMap:P,lightMap:Rt,bumpMap:lt,normalMap:Mt,displacementMap:d&&J,emissiveMap:_t,normalMapObjectSpace:Mt&&E.normalMapType===Ad,normalMapTangentSpace:Mt&&E.normalMapType===nh,metalnessMap:ot,roughnessMap:w,anisotropy:v,anisotropyMap:rt,clearcoat:L,clearcoatMap:vt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:it,dispersion:H,iridescence:Z,iridescenceMap:Tt,iridescenceThicknessMap:zt,sheen:V,sheenColorMap:Vt,sheenRoughnessMap:At,specularMap:ee,specularColorMap:$t,specularIntensityMap:se,transmission:ut,transmissionMap:D,thicknessMap:at,gradientMap:G,opaque:E.transparent===!1&&E.blending===Yi&&E.alphaToCoverage===!1,alphaMap:W,alphaTest:gt,alphaHash:et,combine:E.combine,mapUv:te&&x(E.map.channel),aoMapUv:P&&x(E.aoMap.channel),lightMapUv:Rt&&x(E.lightMap.channel),bumpMapUv:lt&&x(E.bumpMap.channel),normalMapUv:Mt&&x(E.normalMap.channel),displacementMapUv:J&&x(E.displacementMap.channel),emissiveMapUv:_t&&x(E.emissiveMap.channel),metalnessMapUv:ot&&x(E.metalnessMap.channel),roughnessMapUv:w&&x(E.roughnessMap.channel),anisotropyMapUv:rt&&x(E.anisotropyMap.channel),clearcoatMapUv:vt&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(E.sheenRoughnessMap.channel),specularMapUv:ee&&x(E.specularMap.channel),specularColorMapUv:$t&&x(E.specularColorMap.channel),specularIntensityMapUv:se&&x(E.specularIntensityMap.channel),transmissionMapUv:D&&x(E.transmissionMap.channel),thicknessMapUv:at&&x(E.thicknessMap.channel),alphaMapUv:W&&x(E.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Mt||v),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Q.attributes.uv&&(te||W),fog:!!B,useFog:E.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pt,skinning:k.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Bt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,decodeVideoTexture:te&&E.map.isVideoTexture===!0&&ie.getTransfer(E.map.colorSpace)===he,decodeVideoTextureEmissive:_t&&E.emissiveMap.isVideoTexture===!0&&ie.getTransfer(E.emissiveMap.colorSpace)===he,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===cn,flipSided:E.side===ze,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Nt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&E.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function p(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const I in E.defines)S.push(I),S.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(T(S,E),M(S,E),S.push(i.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function T(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function M(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){const S=g[E.type];let I;if(S){const z=gn[S];I=iu.clone(z.uniforms)}else I=E.uniforms;return I}function U(E,S){let I;for(let z=0,k=h.length;z<k;z++){const B=h[z];if(B.cacheKey===S){I=B,++I.usedTimes;break}}return I===void 0&&(I=new _0(i,S,E,o),h.push(I)),I}function C(E){if(--E.usedTimes===0){const S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function R(E){l.remove(E)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:U,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:N}}function S0(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function b0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function rc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ac(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){const p=r(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){const p=r(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||b0),n.length>1&&n.sort(d||rc),s.length>1&&s.sort(d||rc)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function E0(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new ac,i.set(n,[r])):s>=o.length?(r=new ac,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function w0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new Zt};break;case"SpotLight":e={position:new A,direction:new A,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function T0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let A0=0;function C0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function R0(i){const t=new w0,e=T0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);const s=new A,o=new pe,r=new pe;function a(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,T=0,M=0,y=0,U=0,C=0,R=0;c.sort(C0);for(let E=0,S=c.length;E<S;E++){const I=c[E],z=I.color,k=I.intensity,B=I.distance,Q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=z.r*k,u+=z.g*k,d+=z.b*k;else if(I.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(I.sh.coefficients[X],k);R++}else if(I.isDirectionalLight){const X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const nt=I.shadow,q=e.get(I);q.shadowIntensity=nt.intensity,q.shadowBias=nt.bias,q.shadowNormalBias=nt.normalBias,q.shadowRadius=nt.radius,q.shadowMapSize=nt.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=Q,n.directionalShadowMatrix[f]=I.shadow.matrix,T++}n.directional[f]=X,f++}else if(I.isSpotLight){const X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(z).multiplyScalar(k),X.distance=B,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[x]=X;const nt=I.shadow;if(I.map&&(n.spotLightMap[U]=I.map,U++,nt.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[x]=nt.matrix,I.castShadow){const q=e.get(I);q.shadowIntensity=nt.intensity,q.shadowBias=nt.bias,q.shadowNormalBias=nt.normalBias,q.shadowRadius=nt.radius,q.shadowMapSize=nt.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=Q,y++}x++}else if(I.isRectAreaLight){const X=t.get(I);X.color.copy(z).multiplyScalar(k),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=X,m++}else if(I.isPointLight){const X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){const nt=I.shadow,q=e.get(I);q.shadowIntensity=nt.intensity,q.shadowBias=nt.bias,q.shadowNormalBias=nt.normalBias,q.shadowRadius=nt.radius,q.shadowMapSize=nt.mapSize,q.shadowCameraNear=nt.camera.near,q.shadowCameraFar=nt.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=I.shadow.matrix,M++}n.point[g]=X,g++}else if(I.isHemisphereLight){const X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(k),X.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const N=n.hash;(N.directionalLength!==f||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==T||N.numPointShadows!==M||N.numSpotShadows!==y||N.numSpotMaps!==U||N.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+U-C,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,N.directionalLength=f,N.pointLength=g,N.spotLength=x,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=T,N.numPointShadows=M,N.numSpotShadows=y,N.numSpotMaps=U,N.numLightProbes=R,n.version=A0++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){const M=c[p];if(M.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(M.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function lc(i){const t=new R0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function P0(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new lc(i),t.set(s,[a])):o>=r.length?(a=new lc(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class L0 extends as{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class D0 extends as{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const I0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N0=`uniform sampler2D shadow_pass;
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
}`;function U0(i,t,e){let n=new $a;const s=new tt,o=new tt,r=new ue,a=new L0({depthPacking:Td}),l=new D0,c={},h=e.maxTextureSize,u={[ti]:ze,[ze]:ti,[cn]:cn},d=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:I0,fragmentShader:N0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Fe;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new St(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let p=this.type;this.render=function(C,R,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const E=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Qn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const k=p!==Ln&&this.type===Ln,B=p===Ln&&this.type!==Ln;for(let Q=0,X=C.length;Q<X;Q++){const nt=C[Q],q=nt.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const pt=q.getFrameExtents();if(s.multiply(pt),o.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/pt.x),s.x=o.x*pt.x,q.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/pt.y),s.y=o.y*pt.y,q.mapSize.y=o.y)),q.map===null||k===!0||B===!0){const Et=this.type!==Ln?{minFilter:fn,magFilter:fn}:{};q.map!==null&&q.map.dispose(),q.map=new ei(s.x,s.y,Et),q.map.texture.name=nt.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const xt=q.getViewportCount();for(let Et=0;Et<xt;Et++){const Bt=q.getViewport(Et);r.set(o.x*Bt.x,o.y*Bt.y,o.x*Bt.z,o.y*Bt.w),z.viewport(r),q.updateMatrices(nt,Et),n=q.getFrustum(),y(R,N,q.camera,nt,this.type)}q.isPointLightShadow!==!0&&this.type===Ln&&T(q,N),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,S,I)};function T(C,R){const N=t.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ei(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,N,d,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,N,f,x,null)}function M(C,R,N,E){let S=null;const I=N.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)S=I;else if(S=N.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const z=S.uuid,k=R.uuid;let B=c[z];B===void 0&&(B={},c[z]=B);let Q=B[k];Q===void 0&&(Q=S.clone(),B[k]=Q,R.addEventListener("dispose",U)),S=Q}if(S.visible=R.visible,S.wireframe=R.wireframe,E===Ln?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,N.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const z=i.properties.get(S);z.light=N}return S}function y(C,R,N,E,S){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===Ln)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,C.matrixWorld);const k=t.update(C),B=C.material;if(Array.isArray(B)){const Q=k.groups;for(let X=0,nt=Q.length;X<nt;X++){const q=Q[X],pt=B[q.materialIndex];if(pt&&pt.visible){const xt=M(C,pt,E,S);C.onBeforeShadow(i,C,R,N,k,xt,q),i.renderBufferDirect(N,null,k,xt,C,q),C.onAfterShadow(i,C,R,N,k,xt,q)}}}else if(B.visible){const Q=M(C,B,E,S);C.onBeforeShadow(i,C,R,N,k,Q,null),i.renderBufferDirect(N,null,k,Q,C,null),C.onAfterShadow(i,C,R,N,k,Q,null)}}const z=C.children;for(let k=0,B=z.length;k<B;k++)y(z[k],R,N,E,S)}function U(C){C.target.removeEventListener("dispose",U);for(const N in c){const E=c[N],S=C.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const O0={[Vr]:Wr,[Xr]:qr,[$r]:Zr,[ji]:Yr,[Wr]:Vr,[qr]:Xr,[Zr]:$r,[Yr]:ji};function F0(i,t){function e(){let D=!1;const at=new ue;let G=null;const W=new ue(0,0,0,0);return{setMask:function(gt){G!==gt&&!D&&(i.colorMask(gt,gt,gt,gt),G=gt)},setLocked:function(gt){D=gt},setClear:function(gt,et,Nt,Ft,ne){ne===!0&&(gt*=Ft,et*=Ft,Nt*=Ft),at.set(gt,et,Nt,Ft),W.equals(at)===!1&&(i.clearColor(gt,et,Nt,Ft),W.copy(at))},reset:function(){D=!1,G=null,W.set(-1,0,0,0)}}}function n(){let D=!1,at=!1,G=null,W=null,gt=null;return{setReversed:function(et){if(at!==et){const Nt=t.get("EXT_clip_control");at?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);const Ft=gt;gt=null,this.setClear(Ft)}at=et},getReversed:function(){return at},setTest:function(et){et?dt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(et){G!==et&&!D&&(i.depthMask(et),G=et)},setFunc:function(et){if(at&&(et=O0[et]),W!==et){switch(et){case Vr:i.depthFunc(i.NEVER);break;case Wr:i.depthFunc(i.ALWAYS);break;case Xr:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case $r:i.depthFunc(i.EQUAL);break;case Yr:i.depthFunc(i.GEQUAL);break;case qr:i.depthFunc(i.GREATER);break;case Zr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}W=et}},setLocked:function(et){D=et},setClear:function(et){gt!==et&&(at&&(et=1-et),i.clearDepth(et),gt=et)},reset:function(){D=!1,G=null,W=null,gt=null,at=!1}}}function s(){let D=!1,at=null,G=null,W=null,gt=null,et=null,Nt=null,Ft=null,ne=null;return{setTest:function(Yt){D||(Yt?dt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(Yt){at!==Yt&&!D&&(i.stencilMask(Yt),at=Yt)},setFunc:function(Yt,Pe,sn){(G!==Yt||W!==Pe||gt!==sn)&&(i.stencilFunc(Yt,Pe,sn),G=Yt,W=Pe,gt=sn)},setOp:function(Yt,Pe,sn){(et!==Yt||Nt!==Pe||Ft!==sn)&&(i.stencilOp(Yt,Pe,sn),et=Yt,Nt=Pe,Ft=sn)},setLocked:function(Yt){D=Yt},setClear:function(Yt){ne!==Yt&&(i.clearStencil(Yt),ne=Yt)},reset:function(){D=!1,at=null,G=null,W=null,gt=null,et=null,Nt=null,Ft=null,ne=null}}}const o=new e,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,T=null,M=null,y=null,U=null,C=null,R=new Zt(0,0,0),N=0,E=!1,S=null,I=null,z=null,k=null,B=null;const Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,nt=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=nt>=1):q.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=nt>=2);let pt=null,xt={};const Et=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),Kt=new ue().fromArray(Et),j=new ue().fromArray(Bt);function ct(D,at,G,W){const gt=new Uint8Array(4),et=i.createTexture();i.bindTexture(D,et),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<G;Nt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,W,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(at+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return et}const wt={};wt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),r.setFunc(ji),lt(!1),Mt(fl),dt(i.CULL_FACE),P(Qn);function dt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Pt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ht(D,at){return u[D]!==at?(i.bindFramebuffer(D,at),u[D]=at,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=at),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=at),!0):!1}function Ot(D,at){let G=f,W=!1;if(D){G=d.get(at),G===void 0&&(G=[],d.set(at,G));const gt=D.textures;if(G.length!==gt.length||G[0]!==i.COLOR_ATTACHMENT0){for(let et=0,Nt=gt.length;et<Nt;et++)G[et]=i.COLOR_ATTACHMENT0+et;G.length=gt.length,W=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,W=!0);W&&i.drawBuffers(G)}function te(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const K={[fi]:i.FUNC_ADD,[Qh]:i.FUNC_SUBTRACT,[td]:i.FUNC_REVERSE_SUBTRACT};K[ed]=i.MIN,K[nd]=i.MAX;const ht={[id]:i.ZERO,[sd]:i.ONE,[od]:i.SRC_COLOR,[Hr]:i.SRC_ALPHA,[dd]:i.SRC_ALPHA_SATURATE,[cd]:i.DST_COLOR,[ad]:i.DST_ALPHA,[rd]:i.ONE_MINUS_SRC_COLOR,[Gr]:i.ONE_MINUS_SRC_ALPHA,[hd]:i.ONE_MINUS_DST_COLOR,[ld]:i.ONE_MINUS_DST_ALPHA,[ud]:i.CONSTANT_COLOR,[fd]:i.ONE_MINUS_CONSTANT_COLOR,[pd]:i.CONSTANT_ALPHA,[md]:i.ONE_MINUS_CONSTANT_ALPHA};function P(D,at,G,W,gt,et,Nt,Ft,ne,Yt){if(D===Qn){x===!0&&(Pt(i.BLEND),x=!1);return}if(x===!1&&(dt(i.BLEND),x=!0),D!==Jh){if(D!==m||Yt!==E){if((p!==fi||y!==fi)&&(i.blendEquation(i.FUNC_ADD),p=fi,y=fi),Yt)switch(D){case Yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFunc(i.ONE,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}T=null,M=null,U=null,C=null,R.set(0,0,0),N=0,m=D,E=Yt}return}gt=gt||at,et=et||G,Nt=Nt||W,(at!==p||gt!==y)&&(i.blendEquationSeparate(K[at],K[gt]),p=at,y=gt),(G!==T||W!==M||et!==U||Nt!==C)&&(i.blendFuncSeparate(ht[G],ht[W],ht[et],ht[Nt]),T=G,M=W,U=et,C=Nt),(Ft.equals(R)===!1||ne!==N)&&(i.blendColor(Ft.r,Ft.g,Ft.b,ne),R.copy(Ft),N=ne),m=D,E=!1}function Rt(D,at){D.side===cn?Pt(i.CULL_FACE):dt(i.CULL_FACE);let G=D.side===ze;at&&(G=!G),lt(G),D.blending===Yi&&D.transparent===!1?P(Qn):P(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),o.setMask(D.colorWrite);const W=D.stencilWrite;a.setTest(W),W&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),_t(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(D){S!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),S=D)}function Mt(D){D!==Kh?(dt(i.CULL_FACE),D!==I&&(D===fl?i.cullFace(i.BACK):D===jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),I=D}function J(D){D!==z&&(X&&i.lineWidth(D),z=D)}function _t(D,at,G){D?(dt(i.POLYGON_OFFSET_FILL),(k!==at||B!==G)&&(i.polygonOffset(at,G),k=at,B=G)):Pt(i.POLYGON_OFFSET_FILL)}function ot(D){D?dt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function w(D){D===void 0&&(D=i.TEXTURE0+Q-1),pt!==D&&(i.activeTexture(D),pt=D)}function v(D,at,G){G===void 0&&(pt===null?G=i.TEXTURE0+Q-1:G=pt);let W=xt[G];W===void 0&&(W={type:void 0,texture:void 0},xt[G]=W),(W.type!==D||W.texture!==at)&&(pt!==G&&(i.activeTexture(G),pt=G),i.bindTexture(D,at||wt[D]),W.type=D,W.texture=at)}function L(){const D=xt[pt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function H(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Wt(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Vt(D){Kt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Kt.copy(D))}function At(D){j.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),j.copy(D))}function ee(D,at){let G=c.get(at);G===void 0&&(G=new WeakMap,c.set(at,G));let W=G.get(D);W===void 0&&(W=i.getUniformBlockIndex(at,D.name),G.set(D,W))}function $t(D,at){const W=c.get(at).get(D);l.get(at)!==W&&(i.uniformBlockBinding(at,W,D.__bindingPointIndex),l.set(at,W))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},pt=null,xt={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,T=null,M=null,y=null,U=null,C=null,R=new Zt(0,0,0),N=0,E=!1,S=null,I=null,z=null,k=null,B=null,Kt.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:dt,disable:Pt,bindFramebuffer:Ht,drawBuffers:Ot,useProgram:te,setBlending:P,setMaterial:Rt,setFlipSided:lt,setCullFace:Mt,setLineWidth:J,setPolygonOffset:_t,setScissorTest:ot,activeTexture:w,bindTexture:v,unbindTexture:L,compressedTexImage2D:H,compressedTexImage3D:Z,texImage2D:Tt,texImage3D:zt,updateUBOMapping:ee,uniformBlockBinding:$t,texStorage2D:Wt,texStorage3D:it,texSubImage2D:V,texSubImage3D:ut,compressedTexSubImage2D:rt,compressedTexSubImage3D:vt,scissor:Vt,viewport:At,reset:se}}function cc(i,t,e,n){const s=B0(n);switch(e){case Zc:return i*t;case jc:return i*t;case Jc:return i*t*2;case Qc:return i*t/s.components*s.byteLength;case Ga:return i*t/s.components*s.byteLength;case th:return i*t*2/s.components*s.byteLength;case Va:return i*t*2/s.components*s.byteLength;case Kc:return i*t*3/s.components*s.byteLength;case dn:return i*t*4/s.components*s.byteLength;case Wa:return i*t*4/s.components*s.byteLength;case xo:case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ea:case ia:return Math.max(i,16)*Math.max(t,8)/4;case ta:case na:return Math.max(i,8)*Math.max(t,8)/2;case sa:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case la:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ca:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case da:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case pa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ma:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ga:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _a:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case va:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bo:case Ma:case Sa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case eh:case ba:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ea:case wa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function B0(i){switch(i){case Bn:case $c:return{byteLength:1,components:1};case Ds:case Yc:case Os:return{byteLength:2,components:1};case za:case Ha:return{byteLength:2,components:4};case vi:case ka:case Nn:return{byteLength:4,components:1};case qc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function k0(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return f?new OffscreenCanvas(w,v):Io("canvas")}function x(w,v,L){let H=1;const Z=ot(w);if((Z.width>L||Z.height>L)&&(H=L/Math.max(Z.width,Z.height)),H<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const V=Math.floor(H*Z.width),ut=Math.floor(H*Z.height);u===void 0&&(u=g(V,ut));const rt=v?g(V,ut):u;return rt.width=V,rt.height=ut,rt.getContext("2d").drawImage(w,0,0,V,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+V+"x"+ut+")."),rt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(w,v,L,H,Z=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let V=v;if(v===i.RED&&(L===i.FLOAT&&(V=i.R32F),L===i.HALF_FLOAT&&(V=i.R16F),L===i.UNSIGNED_BYTE&&(V=i.R8)),v===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(V=i.R8UI),L===i.UNSIGNED_SHORT&&(V=i.R16UI),L===i.UNSIGNED_INT&&(V=i.R32UI),L===i.BYTE&&(V=i.R8I),L===i.SHORT&&(V=i.R16I),L===i.INT&&(V=i.R32I)),v===i.RG&&(L===i.FLOAT&&(V=i.RG32F),L===i.HALF_FLOAT&&(V=i.RG16F),L===i.UNSIGNED_BYTE&&(V=i.RG8)),v===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(V=i.RG8UI),L===i.UNSIGNED_SHORT&&(V=i.RG16UI),L===i.UNSIGNED_INT&&(V=i.RG32UI),L===i.BYTE&&(V=i.RG8I),L===i.SHORT&&(V=i.RG16I),L===i.INT&&(V=i.RG32I)),v===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(V=i.RGB8UI),L===i.UNSIGNED_SHORT&&(V=i.RGB16UI),L===i.UNSIGNED_INT&&(V=i.RGB32UI),L===i.BYTE&&(V=i.RGB8I),L===i.SHORT&&(V=i.RGB16I),L===i.INT&&(V=i.RGB32I)),v===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),L===i.UNSIGNED_INT&&(V=i.RGBA32UI),L===i.BYTE&&(V=i.RGBA8I),L===i.SHORT&&(V=i.RGBA16I),L===i.INT&&(V=i.RGBA32I)),v===i.RGB&&L===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),v===i.RGBA){const ut=Z?Vo:ie.getTransfer(H);L===i.FLOAT&&(V=i.RGBA32F),L===i.HALF_FLOAT&&(V=i.RGBA16F),L===i.UNSIGNED_BYTE&&(V=ut===he?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function y(w,v){let L;return w?v===null||v===vi||v===ts?L=i.DEPTH24_STENCIL8:v===Nn?L=i.DEPTH32F_STENCIL8:v===Ds&&(L=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===vi||v===ts?L=i.DEPTH_COMPONENT24:v===Nn?L=i.DEPTH_COMPONENT32F:v===Ds&&(L=i.DEPTH_COMPONENT16),L}function U(w,v){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==fn&&w.minFilter!==vn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function C(w){const v=w.target;v.removeEventListener("dispose",C),N(v),v.isVideoTexture&&h.delete(v)}function R(w){const v=w.target;v.removeEventListener("dispose",R),S(v)}function N(w){const v=n.get(w);if(v.__webglInit===void 0)return;const L=w.source,H=d.get(L);if(H){const Z=H[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&E(w),Object.keys(H).length===0&&d.delete(L)}n.remove(w)}function E(w){const v=n.get(w);i.deleteTexture(v.__webglTexture);const L=w.source,H=d.get(L);delete H[v.__cacheKey],r.memory.textures--}function S(w){const v=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(v.__webglFramebuffer[H]))for(let Z=0;Z<v.__webglFramebuffer[H].length;Z++)i.deleteFramebuffer(v.__webglFramebuffer[H][Z]);else i.deleteFramebuffer(v.__webglFramebuffer[H]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[H])}else{if(Array.isArray(v.__webglFramebuffer))for(let H=0;H<v.__webglFramebuffer.length;H++)i.deleteFramebuffer(v.__webglFramebuffer[H]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let H=0;H<v.__webglColorRenderbuffer.length;H++)v.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[H]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const L=w.textures;for(let H=0,Z=L.length;H<Z;H++){const V=n.get(L[H]);V.__webglTexture&&(i.deleteTexture(V.__webglTexture),r.memory.textures--),n.remove(L[H])}n.remove(w)}let I=0;function z(){I=0}function k(){const w=I;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),I+=1,w}function B(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function Q(w,v){const L=n.get(w);if(w.isVideoTexture&&J(w),w.isRenderTargetTexture===!1&&w.version>0&&L.__version!==w.version){const H=w.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(L,w,v);return}}e.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+v)}function X(w,v){const L=n.get(w);if(w.version>0&&L.__version!==w.version){j(L,w,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+v)}function nt(w,v){const L=n.get(w);if(w.version>0&&L.__version!==w.version){j(L,w,v);return}e.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+v)}function q(w,v){const L=n.get(w);if(w.version>0&&L.__version!==w.version){ct(L,w,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+v)}const pt={[Jr]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[Qr]:i.MIRRORED_REPEAT},xt={[fn]:i.NEAREST,[Ed]:i.NEAREST_MIPMAP_NEAREST,[Vs]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[er]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Et={[Cd]:i.NEVER,[Nd]:i.ALWAYS,[Rd]:i.LESS,[ih]:i.LEQUAL,[Pd]:i.EQUAL,[Id]:i.GEQUAL,[Ld]:i.GREATER,[Dd]:i.NOTEQUAL};function Bt(w,v){if(v.type===Nn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===vn||v.magFilter===er||v.magFilter===Vs||v.magFilter===gi||v.minFilter===vn||v.minFilter===er||v.minFilter===Vs||v.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,pt[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,pt[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,pt[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,xt[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,xt[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Et[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===fn||v.minFilter!==Vs&&v.minFilter!==gi||v.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const L=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Kt(w,v){let L=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",C));const H=v.source;let Z=d.get(H);Z===void 0&&(Z={},d.set(H,Z));const V=B(v);if(V!==w.__cacheKey){Z[V]===void 0&&(Z[V]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,L=!0),Z[V].usedTimes++;const ut=Z[w.__cacheKey];ut!==void 0&&(Z[w.__cacheKey].usedTimes--,ut.usedTimes===0&&E(v)),w.__cacheKey=V,w.__webglTexture=Z[V].texture}return L}function j(w,v,L){let H=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(H=i.TEXTURE_3D);const Z=Kt(w,v),V=v.source;e.bindTexture(H,w.__webglTexture,i.TEXTURE0+L);const ut=n.get(V);if(V.version!==ut.__version||Z===!0){e.activeTexture(i.TEXTURE0+L);const rt=ie.getPrimaries(ie.workingColorSpace),vt=v.colorSpace===Jn?null:ie.getPrimaries(v.colorSpace),Wt=v.colorSpace===Jn||rt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let it=x(v.image,!1,s.maxTextureSize);it=_t(v,it);const Tt=o.convert(v.format,v.colorSpace),zt=o.convert(v.type);let Vt=M(v.internalFormat,Tt,zt,v.colorSpace,v.isVideoTexture);Bt(H,v);let At;const ee=v.mipmaps,$t=v.isVideoTexture!==!0,se=ut.__version===void 0||Z===!0,D=V.dataReady,at=U(v,it);if(v.isDepthTexture)Vt=y(v.format===es,v.type),se&&($t?e.texStorage2D(i.TEXTURE_2D,1,Vt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Vt,it.width,it.height,0,Tt,zt,null));else if(v.isDataTexture)if(ee.length>0){$t&&se&&e.texStorage2D(i.TEXTURE_2D,at,Vt,ee[0].width,ee[0].height);for(let G=0,W=ee.length;G<W;G++)At=ee[G],$t?D&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,At.width,At.height,Tt,zt,At.data):e.texImage2D(i.TEXTURE_2D,G,Vt,At.width,At.height,0,Tt,zt,At.data);v.generateMipmaps=!1}else $t?(se&&e.texStorage2D(i.TEXTURE_2D,at,Vt,it.width,it.height),D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,Tt,zt,it.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,it.width,it.height,0,Tt,zt,it.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){$t&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,Vt,ee[0].width,ee[0].height,it.depth);for(let G=0,W=ee.length;G<W;G++)if(At=ee[G],v.format!==dn)if(Tt!==null)if($t){if(D)if(v.layerUpdates.size>0){const gt=cc(At.width,At.height,v.format,v.type);for(const et of v.layerUpdates){const Nt=At.data.subarray(et*gt/At.data.BYTES_PER_ELEMENT,(et+1)*gt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,et,At.width,At.height,1,Tt,Nt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,At.width,At.height,it.depth,Tt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,Vt,At.width,At.height,it.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,At.width,At.height,it.depth,Tt,zt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,G,Vt,At.width,At.height,it.depth,0,Tt,zt,At.data)}else{$t&&se&&e.texStorage2D(i.TEXTURE_2D,at,Vt,ee[0].width,ee[0].height);for(let G=0,W=ee.length;G<W;G++)At=ee[G],v.format!==dn?Tt!==null?$t?D&&e.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,G,Vt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?D&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,At.width,At.height,Tt,zt,At.data):e.texImage2D(i.TEXTURE_2D,G,Vt,At.width,At.height,0,Tt,zt,At.data)}else if(v.isDataArrayTexture)if($t){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,at,Vt,it.width,it.height,it.depth),D)if(v.layerUpdates.size>0){const G=cc(it.width,it.height,v.format,v.type);for(const W of v.layerUpdates){const gt=it.data.subarray(W*G/it.data.BYTES_PER_ELEMENT,(W+1)*G/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,W,it.width,it.height,1,Tt,zt,gt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Tt,zt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,it.width,it.height,it.depth,0,Tt,zt,it.data);else if(v.isData3DTexture)$t?(se&&e.texStorage3D(i.TEXTURE_3D,at,Vt,it.width,it.height,it.depth),D&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Tt,zt,it.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,it.width,it.height,it.depth,0,Tt,zt,it.data);else if(v.isFramebufferTexture){if(se)if($t)e.texStorage2D(i.TEXTURE_2D,at,Vt,it.width,it.height);else{let G=it.width,W=it.height;for(let gt=0;gt<at;gt++)e.texImage2D(i.TEXTURE_2D,gt,Vt,G,W,0,Tt,zt,null),G>>=1,W>>=1}}else if(ee.length>0){if($t&&se){const G=ot(ee[0]);e.texStorage2D(i.TEXTURE_2D,at,Vt,G.width,G.height)}for(let G=0,W=ee.length;G<W;G++)At=ee[G],$t?D&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,Tt,zt,At):e.texImage2D(i.TEXTURE_2D,G,Vt,Tt,zt,At);v.generateMipmaps=!1}else if($t){if(se){const G=ot(it);e.texStorage2D(i.TEXTURE_2D,at,Vt,G.width,G.height)}D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,zt,it)}else e.texImage2D(i.TEXTURE_2D,0,Vt,Tt,zt,it);m(v)&&p(H),ut.__version=V.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ct(w,v,L){if(v.image.length!==6)return;const H=Kt(w,v),Z=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+L);const V=n.get(Z);if(Z.version!==V.__version||H===!0){e.activeTexture(i.TEXTURE0+L);const ut=ie.getPrimaries(ie.workingColorSpace),rt=v.colorSpace===Jn?null:ie.getPrimaries(v.colorSpace),vt=v.colorSpace===Jn||ut===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const Wt=v.isCompressedTexture||v.image[0].isCompressedTexture,it=v.image[0]&&v.image[0].isDataTexture,Tt=[];for(let W=0;W<6;W++)!Wt&&!it?Tt[W]=x(v.image[W],!0,s.maxCubemapSize):Tt[W]=it?v.image[W].image:v.image[W],Tt[W]=_t(v,Tt[W]);const zt=Tt[0],Vt=o.convert(v.format,v.colorSpace),At=o.convert(v.type),ee=M(v.internalFormat,Vt,At,v.colorSpace),$t=v.isVideoTexture!==!0,se=V.__version===void 0||H===!0,D=Z.dataReady;let at=U(v,zt);Bt(i.TEXTURE_CUBE_MAP,v);let G;if(Wt){$t&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,at,ee,zt.width,zt.height);for(let W=0;W<6;W++){G=Tt[W].mipmaps;for(let gt=0;gt<G.length;gt++){const et=G[gt];v.format!==dn?Vt!==null?$t?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,gt,0,0,et.width,et.height,Vt,et.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,gt,ee,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,gt,0,0,et.width,et.height,Vt,At,et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,gt,ee,et.width,et.height,0,Vt,At,et.data)}}}else{if(G=v.mipmaps,$t&&se){G.length>0&&at++;const W=ot(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,at,ee,W.width,W.height)}for(let W=0;W<6;W++)if(it){$t?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Tt[W].width,Tt[W].height,Vt,At,Tt[W].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,ee,Tt[W].width,Tt[W].height,0,Vt,At,Tt[W].data);for(let gt=0;gt<G.length;gt++){const Nt=G[gt].image[W].image;$t?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,gt+1,0,0,Nt.width,Nt.height,Vt,At,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,gt+1,ee,Nt.width,Nt.height,0,Vt,At,Nt.data)}}else{$t?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Vt,At,Tt[W]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,ee,Vt,At,Tt[W]);for(let gt=0;gt<G.length;gt++){const et=G[gt];$t?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,gt+1,0,0,Vt,At,et.image[W]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,gt+1,ee,Vt,At,et.image[W])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),V.__version=Z.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function wt(w,v,L,H,Z,V){const ut=o.convert(L.format,L.colorSpace),rt=o.convert(L.type),vt=M(L.internalFormat,ut,rt,L.colorSpace),Wt=n.get(v),it=n.get(L);if(it.__renderTarget=v,!Wt.__hasExternalTextures){const Tt=Math.max(1,v.width>>V),zt=Math.max(1,v.height>>V);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,V,vt,Tt,zt,v.depth,0,ut,rt,null):e.texImage2D(Z,V,vt,Tt,zt,0,ut,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),Mt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,Z,it.__webglTexture,0,lt(v)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,Z,it.__webglTexture,V),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(w,v,L){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){const H=v.depthTexture,Z=H&&H.isDepthTexture?H.type:null,V=y(v.stencilBuffer,Z),ut=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=lt(v);Mt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,V,v.width,v.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,V,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,V,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,w)}else{const H=v.textures;for(let Z=0;Z<H.length;Z++){const V=H[Z],ut=o.convert(V.format,V.colorSpace),rt=o.convert(V.type),vt=M(V.internalFormat,ut,rt,V.colorSpace),Wt=lt(v);L&&Mt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,vt,v.width,v.height):Mt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt,vt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,vt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const H=n.get(v.depthTexture);H.__renderTarget=v,(!H.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Q(v.depthTexture,0);const Z=H.__webglTexture,V=lt(v);if(v.depthTexture.format===qi)Mt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(v.depthTexture.format===es)Mt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ht(w){const v=n.get(w),L=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){const H=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),H){const Z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,H.removeEventListener("dispose",Z)};H.addEventListener("dispose",Z),v.__depthDisposeCallback=Z}v.__boundDepthTexture=H}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");Pt(v.__webglFramebuffer,w)}else if(L){v.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[H]),v.__webglDepthbuffer[H]===void 0)v.__webglDepthbuffer[H]=i.createRenderbuffer(),dt(v.__webglDepthbuffer[H],w,!1);else{const Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=v.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,V)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),dt(v.__webglDepthbuffer,w,!1);else{const H=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,Z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(w,v,L){const H=n.get(w);v!==void 0&&wt(H.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&Ht(w)}function te(w){const v=w.texture,L=n.get(w),H=n.get(v);w.addEventListener("dispose",R);const Z=w.textures,V=w.isWebGLCubeRenderTarget===!0,ut=Z.length>1;if(ut||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=v.version,r.memory.textures++),V){L.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer[rt]=[];for(let vt=0;vt<v.mipmaps.length;vt++)L.__webglFramebuffer[rt][vt]=i.createFramebuffer()}else L.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){L.__webglFramebuffer=[];for(let rt=0;rt<v.mipmaps.length;rt++)L.__webglFramebuffer[rt]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(ut)for(let rt=0,vt=Z.length;rt<vt;rt++){const Wt=n.get(Z[rt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),r.memory.textures++)}if(w.samples>0&&Mt(w)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let rt=0;rt<Z.length;rt++){const vt=Z[rt];L.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[rt]);const Wt=o.convert(vt.format,vt.colorSpace),it=o.convert(vt.type),Tt=M(vt.internalFormat,Wt,it,vt.colorSpace,w.isXRRenderTarget===!0),zt=lt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Tt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,L.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(L.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(V){e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,v);for(let rt=0;rt<6;rt++)if(v.mipmaps&&v.mipmaps.length>0)for(let vt=0;vt<v.mipmaps.length;vt++)wt(L.__webglFramebuffer[rt][vt],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,vt);else wt(L.__webglFramebuffer[rt],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){for(let rt=0,vt=Z.length;rt<vt;rt++){const Wt=Z[rt],it=n.get(Wt);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),Bt(i.TEXTURE_2D,Wt),wt(L.__webglFramebuffer,w,Wt,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,0),m(Wt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(rt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,H.__webglTexture),Bt(rt,v),v.mipmaps&&v.mipmaps.length>0)for(let vt=0;vt<v.mipmaps.length;vt++)wt(L.__webglFramebuffer[vt],w,v,i.COLOR_ATTACHMENT0,rt,vt);else wt(L.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,rt,0);m(v)&&p(rt),e.unbindTexture()}w.depthBuffer&&Ht(w)}function K(w){const v=w.textures;for(let L=0,H=v.length;L<H;L++){const Z=v[L];if(m(Z)){const V=T(w),ut=n.get(Z).__webglTexture;e.bindTexture(V,ut),p(V),e.unbindTexture()}}}const ht=[],P=[];function Rt(w){if(w.samples>0){if(Mt(w)===!1){const v=w.textures,L=w.width,H=w.height;let Z=i.COLOR_BUFFER_BIT;const V=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(w),rt=v.length>1;if(rt)for(let vt=0;vt<v.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let vt=0;vt<v.length;vt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[vt]);const Wt=n.get(v[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,L,H,0,0,L,H,Z,i.NEAREST),l===!0&&(ht.length=0,P.length=0,ht.push(i.COLOR_ATTACHMENT0+vt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ht.push(V),P.push(V),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let vt=0;vt<v.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[vt]);const Wt=n.get(v[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function lt(w){return Math.min(s.maxSamples,w.samples)}function Mt(w){const v=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function J(w){const v=r.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function _t(w,v){const L=w.colorSpace,H=w.format,Z=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||L!==os&&L!==Jn&&(ie.getTransfer(L)===he?(H!==dn||Z!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),v}function ot(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=z,this.setTexture2D=Q,this.setTexture2DArray=X,this.setTexture3D=nt,this.setTextureCube=q,this.rebindTextures=Ot,this.setupRenderTarget=te,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Mt}function z0(i,t){function e(n,s=Jn){let o;const r=ie.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$c)return i.BYTE;if(n===Yc)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===ka)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Os)return i.HALF_FLOAT;if(n===Zc)return i.ALPHA;if(n===Kc)return i.RGB;if(n===dn)return i.RGBA;if(n===jc)return i.LUMINANCE;if(n===Jc)return i.LUMINANCE_ALPHA;if(n===qi)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===Qc)return i.RED;if(n===Ga)return i.RED_INTEGER;if(n===th)return i.RG;if(n===Va)return i.RG_INTEGER;if(n===Wa)return i.RGBA_INTEGER;if(n===xo||n===yo||n===Mo||n===So)if(r===he)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===xo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===xo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ta||n===ea||n===na||n===ia)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===ta)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ea)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===na)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ia)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sa||n===oa||n===ra)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===sa||n===oa)return r===he?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===ra)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===aa||n===la||n===ca||n===ha||n===da||n===ua||n===fa||n===pa||n===ma||n===ga||n===_a||n===va||n===xa||n===ya)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===aa)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===la)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ca)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ha)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===da)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ua)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fa)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pa)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ma)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ga)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_a)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===va)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xa)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ya)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bo||n===Ma||n===Sa)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===bo)return r===he?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ma)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sa)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eh||n===ba||n===Ea||n===wa)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===bo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===ba)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wa)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class H0 extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Gt extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const G0={type:"move"};class Rr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const V0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W0=`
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

}`;class X0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new He,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new si({vertexShader:V0,fragmentShader:W0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $0 extends Mi{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const x=new X0,m=e.getContextAttributes();let p=null,T=null;const M=[],y=[],U=new tt;let C=null;const R=new ke;R.viewport=new ue;const N=new ke;N.viewport=new ue;const E=[R,N],S=new H0;let I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ct=M[j];return ct===void 0&&(ct=new Rr,M[j]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(j){let ct=M[j];return ct===void 0&&(ct=new Rr,M[j]=ct),ct.getGripSpace()},this.getHand=function(j){let ct=M[j];return ct===void 0&&(ct=new Rr,M[j]=ct),ct.getHandSpace()};function k(j){const ct=y.indexOf(j.inputSource);if(ct===-1)return;const wt=M[ct];wt!==void 0&&(wt.update(j.inputSource,j.frame,c||r),wt.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Q);for(let j=0;j<M.length;j++){const ct=y[j];ct!==null&&(y[j]=null,M[j].disconnect(ct))}I=null,z=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,T=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){const ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new ei(f.framebufferWidth,f.framebufferHeight,{format:dn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ct=null,wt=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=m.stencil?es:qi,wt=m.stencil?ts:vi);const Pt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:o};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new ei(d.textureWidth,d.textureHeight,{format:dn,type:Bn,depthTexture:new mh(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(j){for(let ct=0;ct<j.removed.length;ct++){const wt=j.removed[ct],dt=y.indexOf(wt);dt>=0&&(y[dt]=null,M[dt].disconnect(wt))}for(let ct=0;ct<j.added.length;ct++){const wt=j.added[ct];let dt=y.indexOf(wt);if(dt===-1){for(let Ht=0;Ht<M.length;Ht++)if(Ht>=y.length){y.push(wt),dt=Ht;break}else if(y[Ht]===null){y[Ht]=wt,dt=Ht;break}if(dt===-1)break}const Pt=M[dt];Pt&&Pt.connect(wt)}}const X=new A,nt=new A;function q(j,ct,wt){X.setFromMatrixPosition(ct.matrixWorld),nt.setFromMatrixPosition(wt.matrixWorld);const dt=X.distanceTo(nt),Pt=ct.projectionMatrix.elements,Ht=wt.projectionMatrix.elements,Ot=Pt[14]/(Pt[10]-1),te=Pt[14]/(Pt[10]+1),K=(Pt[9]+1)/Pt[5],ht=(Pt[9]-1)/Pt[5],P=(Pt[8]-1)/Pt[0],Rt=(Ht[8]+1)/Ht[0],lt=Ot*P,Mt=Ot*Rt,J=dt/(-P+Rt),_t=J*-P;if(ct.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(_t),j.translateZ(J),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Pt[10]===-1)j.projectionMatrix.copy(ct.projectionMatrix),j.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const ot=Ot+J,w=te+J,v=lt-_t,L=Mt+(dt-_t),H=K*te/w*ot,Z=ht*te/w*ot;j.projectionMatrix.makePerspective(v,L,H,Z,ot,w),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function pt(j,ct){ct===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ct.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ct=j.near,wt=j.far;x.texture!==null&&(x.depthNear>0&&(ct=x.depthNear),x.depthFar>0&&(wt=x.depthFar)),S.near=N.near=R.near=ct,S.far=N.far=R.far=wt,(I!==S.near||z!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,z=S.far),R.layers.mask=j.layers.mask|2,N.layers.mask=j.layers.mask|4,S.layers.mask=R.layers.mask|N.layers.mask;const dt=j.parent,Pt=S.cameras;pt(S,dt);for(let Ht=0;Ht<Pt.length;Ht++)pt(Pt[Ht],dt);Pt.length===2?q(S,R,N):S.projectionMatrix.copy(R.projectionMatrix),xt(j,S,dt)};function xt(j,ct,wt){wt===null?j.matrix.copy(ct.matrixWorld):(j.matrix.copy(wt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ct.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ct.projectionMatrix),j.projectionMatrixInverse.copy(ct.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Do*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let Et=null;function Bt(j,ct){if(h=ct.getViewerPose(c||r),g=ct,h!==null){const wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let dt=!1;wt.length!==S.cameras.length&&(S.cameras.length=0,dt=!0);for(let Ht=0;Ht<wt.length;Ht++){const Ot=wt[Ht];let te=null;if(f!==null)te=f.getViewport(Ot);else{const ht=u.getViewSubImage(d,Ot);te=ht.viewport,Ht===0&&(t.setRenderTargetTextures(T,ht.colorTexture,d.ignoreDepthValues?void 0:ht.depthStencilTexture),t.setRenderTarget(T))}let K=E[Ht];K===void 0&&(K=new ke,K.layers.enable(Ht),K.viewport=new ue,E[Ht]=K),K.matrix.fromArray(Ot.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ot.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(te.x,te.y,te.width,te.height),Ht===0&&(S.matrix.copy(K.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),dt===!0&&S.cameras.push(K)}const Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){const Ht=u.getDepthInformation(wt[0]);Ht&&Ht.isValid&&Ht.texture&&x.init(t,Ht,s.renderState)}}for(let wt=0;wt<M.length;wt++){const dt=y[wt],Pt=M[wt];dt!==null&&Pt!==void 0&&Pt.update(dt,ct,c||r)}Et&&Et(j,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),g=null}const Kt=new fh;Kt.setAnimationLoop(Bt),this.setAnimationLoop=function(j){Et=j},this.dispose=function(){}}}const hi=new Mn,Y0=new pe;function q0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,hh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),u(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),x(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,T,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const T=t.get(p),M=T.envMap,y=T.envMapRotation;M&&(m.envMap.value=M,hi.copy(y),hi.x*=-1,hi.y*=-1,hi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),m.envMapRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(hi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const T=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z0(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,M){const y=M.program;n.uniformBlockBinding(T,y)}function c(T,M){let y=s[T.id];y===void 0&&(g(T),y=h(T),s[T.id]=y,T.addEventListener("dispose",m));const U=M.program;n.updateUBOMapping(T,U);const C=t.render.frame;o[T.id]!==C&&(d(T),o[T.id]=C)}function h(T){const M=u();T.__bindingPointIndex=M;const y=i.createBuffer(),U=T.__size,C=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,U,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function u(){for(let T=0;T<a;T++)if(r.indexOf(T)===-1)return r.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){const M=s[T.id],y=T.uniforms,U=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let C=0,R=y.length;C<R;C++){const N=Array.isArray(y[C])?y[C]:[y[C]];for(let E=0,S=N.length;E<S;E++){const I=N[E];if(f(I,C,E,U)===!0){const z=I.__offset,k=Array.isArray(I.value)?I.value:[I.value];let B=0;for(let Q=0;Q<k.length;Q++){const X=k[Q],nt=x(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,z+B,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,B),B+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,M,y,U){const C=T.value,R=M+"_"+y;if(U[R]===void 0)return typeof C=="number"||typeof C=="boolean"?U[R]=C:U[R]=C.clone(),!0;{const N=U[R];if(typeof C=="number"||typeof C=="boolean"){if(N!==C)return U[R]=C,!0}else if(N.equals(C)===!1)return N.copy(C),!0}return!1}function g(T){const M=T.uniforms;let y=0;const U=16;for(let R=0,N=M.length;R<N;R++){const E=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,I=E.length;S<I;S++){const z=E[S],k=Array.isArray(z.value)?z.value:[z.value];for(let B=0,Q=k.length;B<Q;B++){const X=k[B],nt=x(X),q=y%U,pt=q%nt.boundary,xt=q+pt;y+=pt,xt!==0&&U-xt<nt.storage&&(y+=U-xt),z.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=nt.storage}}}const C=y%U;return C>0&&(y+=U-C),T.__size=y,T.__cache={},this}function x(T){const M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function m(T){const M=T.target;M.removeEventListener("dispose",m);const y=r.indexOf(M.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function p(){for(const T in s)i.deleteBuffer(s[T]);r=[],s={},o={}}return{bind:l,update:c,dispose:p}}class K0{constructor(t={}){const{canvas:e=Fd(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const T=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Re,this.toneMapping=On,this.toneMappingExposure=1;const y=this;let U=!1,C=0,R=0,N=null,E=-1,S=null;const I=new ue,z=new ue;let k=null;const B=new Zt(0);let Q=0,X=e.width,nt=e.height,q=1,pt=null,xt=null;const Et=new ue(0,0,X,nt),Bt=new ue(0,0,X,nt);let Kt=!1;const j=new $a;let ct=!1,wt=!1;const dt=new pe,Pt=new pe,Ht=new A,Ot=new ue,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function ht(){return N===null?q:1}let P=n;function Rt(b,O){return e.getContext(b,O)}try{const b={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ba}`),e.addEventListener("webglcontextlost",W,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",et,!1),P===null){const O="webgl2";if(P=Rt(O,b),P===null)throw Rt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let lt,Mt,J,_t,ot,w,v,L,H,Z,V,ut,rt,vt,Wt,it,Tt,zt,Vt,At,ee,$t,se,D;function at(){lt=new em(P),lt.init(),$t=new z0(P,lt),Mt=new Zp(P,lt,t,$t),J=new F0(P,lt),Mt.reverseDepthBuffer&&d&&J.buffers.depth.setReversed(!0),_t=new sm(P),ot=new S0,w=new k0(P,lt,J,ot,Mt,$t,_t),v=new jp(y),L=new tm(y),H=new hu(P),se=new Yp(P,H),Z=new nm(P,H,_t,se),V=new rm(P,Z,H,_t),Vt=new om(P,Mt,w),it=new Kp(ot),ut=new M0(y,v,L,lt,Mt,se,it),rt=new q0(y,ot),vt=new E0,Wt=new P0(lt),zt=new $p(y,v,L,J,V,f,l),Tt=new U0(y,V,Mt),D=new Z0(P,_t,Mt,J),At=new qp(P,lt,_t),ee=new im(P,lt,_t),_t.programs=ut.programs,y.capabilities=Mt,y.extensions=lt,y.properties=ot,y.renderLists=vt,y.shadowMap=Tt,y.state=J,y.info=_t}at();const G=new $0(y,P);this.xr=G,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const b=lt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=lt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(b){b!==void 0&&(q=b,this.setSize(X,nt,!1))},this.getSize=function(b){return b.set(X,nt)},this.setSize=function(b,O,$=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,nt=O,e.width=Math.floor(b*q),e.height=Math.floor(O*q),$===!0&&(e.style.width=b+"px",e.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(X*q,nt*q).floor()},this.setDrawingBufferSize=function(b,O,$){X=b,nt=O,q=$,e.width=Math.floor(b*$),e.height=Math.floor(O*$),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(Et)},this.setViewport=function(b,O,$,Y){b.isVector4?Et.set(b.x,b.y,b.z,b.w):Et.set(b,O,$,Y),J.viewport(I.copy(Et).multiplyScalar(q).round())},this.getScissor=function(b){return b.copy(Bt)},this.setScissor=function(b,O,$,Y){b.isVector4?Bt.set(b.x,b.y,b.z,b.w):Bt.set(b,O,$,Y),J.scissor(z.copy(Bt).multiplyScalar(q).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(b){J.setScissorTest(Kt=b)},this.setOpaqueSort=function(b){pt=b},this.setTransparentSort=function(b){xt=b},this.getClearColor=function(b){return b.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(b=!0,O=!0,$=!0){let Y=0;if(b){let F=!1;if(N!==null){const ft=N.texture.format;F=ft===Wa||ft===Va||ft===Ga}if(F){const ft=N.texture.type,bt=ft===Bn||ft===vi||ft===Ds||ft===ts||ft===za||ft===Ha,Lt=zt.getClearColor(),Dt=zt.getClearAlpha(),Xt=Lt.r,jt=Lt.g,It=Lt.b;bt?(g[0]=Xt,g[1]=jt,g[2]=It,g[3]=Dt,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Xt,x[1]=jt,x[2]=It,x[3]=Dt,P.clearBufferiv(P.COLOR,0,x))}else Y|=P.COLOR_BUFFER_BIT}O&&(Y|=P.DEPTH_BUFFER_BIT),$&&(Y|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",W,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),vt.dispose(),Wt.dispose(),ot.dispose(),v.dispose(),L.dispose(),V.dispose(),se.dispose(),D.dispose(),ut.dispose(),G.dispose(),G.removeEventListener("sessionstart",us),G.removeEventListener("sessionend",zn),bn.stop()};function W(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const b=_t.autoReset,O=Tt.enabled,$=Tt.autoUpdate,Y=Tt.needsUpdate,F=Tt.type;at(),_t.autoReset=b,Tt.enabled=O,Tt.autoUpdate=$,Tt.needsUpdate=Y,Tt.type=F}function et(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Nt(b){const O=b.target;O.removeEventListener("dispose",Nt),Ft(O)}function Ft(b){ne(b),ot.remove(b)}function ne(b){const O=ot.get(b).programs;O!==void 0&&(O.forEach(function($){ut.releaseProgram($)}),b.isShaderMaterial&&ut.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,$,Y,F,ft){O===null&&(O=te);const bt=F.isMesh&&F.matrixWorld.determinant()<0,Lt=Gh(b,O,$,Y,F);J.setMaterial(Y,bt);let Dt=$.index,Xt=1;if(Y.wireframe===!0){if(Dt=Z.getWireframeAttribute($),Dt===void 0)return;Xt=2}const jt=$.drawRange,It=$.attributes.position;let oe=jt.start*Xt,fe=(jt.start+jt.count)*Xt;ft!==null&&(oe=Math.max(oe,ft.start*Xt),fe=Math.min(fe,(ft.start+ft.count)*Xt)),Dt!==null?(oe=Math.max(oe,0),fe=Math.min(fe,Dt.count)):It!=null&&(oe=Math.max(oe,0),fe=Math.min(fe,It.count));const me=fe-oe;if(me<0||me===1/0)return;se.setup(F,Y,Lt,$,Dt);let Ge,ae=At;if(Dt!==null&&(Ge=H.get(Dt),ae=ee,ae.setIndex(Ge)),F.isMesh)Y.wireframe===!0?(J.setLineWidth(Y.wireframeLinewidth*ht()),ae.setMode(P.LINES)):ae.setMode(P.TRIANGLES);else if(F.isLine){let Ut=Y.linewidth;Ut===void 0&&(Ut=1),J.setLineWidth(Ut*ht()),F.isLineSegments?ae.setMode(P.LINES):F.isLineLoop?ae.setMode(P.LINE_LOOP):ae.setMode(P.LINE_STRIP)}else F.isPoints?ae.setMode(P.POINTS):F.isSprite&&ae.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ae.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))ae.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ut=F._multiDrawStarts,En=F._multiDrawCounts,le=F._multiDrawCount,on=Dt?H.get(Dt).bytesPerElement:1,Si=ot.get(Y).currentProgram.getUniforms();for(let $e=0;$e<le;$e++)Si.setValue(P,"_gl_DrawID",$e),ae.render(Ut[$e]/on,En[$e])}else if(F.isInstancedMesh)ae.renderInstances(oe,me,F.count);else if($.isInstancedBufferGeometry){const Ut=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,En=Math.min($.instanceCount,Ut);ae.renderInstances(oe,me,En)}else ae.render(oe,me)};function Yt(b,O,$){b.transparent===!0&&b.side===cn&&b.forceSinglePass===!1?(b.side=ze,b.needsUpdate=!0,Hs(b,O,$),b.side=ti,b.needsUpdate=!0,Hs(b,O,$),b.side=cn):Hs(b,O,$)}this.compile=function(b,O,$=null){$===null&&($=b),p=Wt.get($),p.init(O),M.push(p),$.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),b!==$&&b.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const Y=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ft=F.material;if(ft)if(Array.isArray(ft))for(let bt=0;bt<ft.length;bt++){const Lt=ft[bt];Yt(Lt,$,F),Y.add(Lt)}else Yt(ft,$,F),Y.add(ft)}),M.pop(),p=null,Y},this.compileAsync=function(b,O,$=null){const Y=this.compile(b,O,$);return new Promise(F=>{function ft(){if(Y.forEach(function(bt){ot.get(bt).currentProgram.isReady()&&Y.delete(bt)}),Y.size===0){F(b);return}setTimeout(ft,10)}lt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Pe=null;function sn(b){Pe&&Pe(b)}function us(){bn.stop()}function zn(){bn.start()}const bn=new fh;bn.setAnimationLoop(sn),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(b){Pe=b,G.setAnimationLoop(b),b===null?bn.stop():bn.start()},G.addEventListener("sessionstart",us),G.addEventListener("sessionend",zn),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(O),O=G.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,O,N),p=Wt.get(b,M.length),p.init(O),M.push(p),Pt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),j.setFromProjectionMatrix(Pt),wt=this.localClippingEnabled,ct=it.init(this.clippingPlanes,wt),m=vt.get(b,T.length),m.init(),T.push(m),G.enabled===!0&&G.isPresenting===!0){const ft=y.xr.getDepthSensingMesh();ft!==null&&Ze(ft,O,-1/0,y.sortObjects)}Ze(b,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(pt,xt),K=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,K&&zt.addToRenderList(m,b),this.info.render.frame++,ct===!0&&it.beginShadows();const $=p.state.shadowsArray;Tt.render($,b,O),ct===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,F=m.transmissive;if(p.setupLights(),O.isArrayCamera){const ft=O.cameras;if(F.length>0)for(let bt=0,Lt=ft.length;bt<Lt;bt++){const Dt=ft[bt];rl(Y,F,b,Dt)}K&&zt.render(b);for(let bt=0,Lt=ft.length;bt<Lt;bt++){const Dt=ft[bt];ks(m,b,Dt,Dt.viewport)}}else F.length>0&&rl(Y,F,b,O),K&&zt.render(b),ks(m,b,O);N!==null&&(w.updateMultisampleRenderTarget(N),w.updateRenderTargetMipmap(N)),b.isScene===!0&&b.onAfterRender(y,b,O),se.resetDefaultState(),E=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],ct===!0&&it.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Ze(b,O,$,Y){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||j.intersectsSprite(b)){Y&&Ot.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Pt);const bt=V.update(b),Lt=b.material;Lt.visible&&m.push(b,bt,Lt,$,Ot.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||j.intersectsObject(b))){const bt=V.update(b),Lt=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ot.copy(b.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ot.copy(bt.boundingSphere.center)),Ot.applyMatrix4(b.matrixWorld).applyMatrix4(Pt)),Array.isArray(Lt)){const Dt=bt.groups;for(let Xt=0,jt=Dt.length;Xt<jt;Xt++){const It=Dt[Xt],oe=Lt[It.materialIndex];oe&&oe.visible&&m.push(b,bt,oe,$,Ot.z,It)}}else Lt.visible&&m.push(b,bt,Lt,$,Ot.z,null)}}const ft=b.children;for(let bt=0,Lt=ft.length;bt<Lt;bt++)Ze(ft[bt],O,$,Y)}function ks(b,O,$,Y){const F=b.opaque,ft=b.transmissive,bt=b.transparent;p.setupLightsView($),ct===!0&&it.setGlobalState(y.clippingPlanes,$),Y&&J.viewport(I.copy(Y)),F.length>0&&zs(F,O,$),ft.length>0&&zs(ft,O,$),bt.length>0&&zs(bt,O,$),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function rl(b,O,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new ei(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Os:Bn,minFilter:gi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const ft=p.state.transmissionRenderTarget[Y.id],bt=Y.viewport||I;ft.setSize(bt.z,bt.w);const Lt=y.getRenderTarget();y.setRenderTarget(ft),y.getClearColor(B),Q=y.getClearAlpha(),Q<1&&y.setClearColor(16777215,.5),y.clear(),K&&zt.render($);const Dt=y.toneMapping;y.toneMapping=On;const Xt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),ct===!0&&it.setGlobalState(y.clippingPlanes,Y),zs(b,$,Y),w.updateMultisampleRenderTarget(ft),w.updateRenderTargetMipmap(ft),lt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let It=0,oe=O.length;It<oe;It++){const fe=O[It],me=fe.object,Ge=fe.geometry,ae=fe.material,Ut=fe.group;if(ae.side===cn&&me.layers.test(Y.layers)){const En=ae.side;ae.side=ze,ae.needsUpdate=!0,al(me,$,Y,Ge,ae,Ut),ae.side=En,ae.needsUpdate=!0,jt=!0}}jt===!0&&(w.updateMultisampleRenderTarget(ft),w.updateRenderTargetMipmap(ft))}y.setRenderTarget(Lt),y.setClearColor(B,Q),Xt!==void 0&&(Y.viewport=Xt),y.toneMapping=Dt}function zs(b,O,$){const Y=O.isScene===!0?O.overrideMaterial:null;for(let F=0,ft=b.length;F<ft;F++){const bt=b[F],Lt=bt.object,Dt=bt.geometry,Xt=Y===null?bt.material:Y,jt=bt.group;Lt.layers.test($.layers)&&al(Lt,O,$,Dt,Xt,jt)}}function al(b,O,$,Y,F,ft){b.onBeforeRender(y,O,$,Y,F,ft),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(y,O,$,Y,b,ft),F.transparent===!0&&F.side===cn&&F.forceSinglePass===!1?(F.side=ze,F.needsUpdate=!0,y.renderBufferDirect($,O,Y,F,b,ft),F.side=ti,F.needsUpdate=!0,y.renderBufferDirect($,O,Y,F,b,ft),F.side=cn):y.renderBufferDirect($,O,Y,F,b,ft),b.onAfterRender(y,O,$,Y,F,ft)}function Hs(b,O,$){O.isScene!==!0&&(O=te);const Y=ot.get(b),F=p.state.lights,ft=p.state.shadowsArray,bt=F.state.version,Lt=ut.getParameters(b,F.state,ft,O,$),Dt=ut.getProgramCacheKey(Lt);let Xt=Y.programs;Y.environment=b.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(b.isMeshStandardMaterial?L:v).get(b.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Xt===void 0&&(b.addEventListener("dispose",Nt),Xt=new Map,Y.programs=Xt);let jt=Xt.get(Dt);if(jt!==void 0){if(Y.currentProgram===jt&&Y.lightsStateVersion===bt)return cl(b,Lt),jt}else Lt.uniforms=ut.getUniforms(b),b.onBeforeCompile(Lt,y),jt=ut.acquireProgram(Lt,Dt),Xt.set(Dt,jt),Y.uniforms=Lt.uniforms;const It=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(It.clippingPlanes=it.uniform),cl(b,Lt),Y.needsLights=Wh(b),Y.lightsStateVersion=bt,Y.needsLights&&(It.ambientLightColor.value=F.state.ambient,It.lightProbe.value=F.state.probe,It.directionalLights.value=F.state.directional,It.directionalLightShadows.value=F.state.directionalShadow,It.spotLights.value=F.state.spot,It.spotLightShadows.value=F.state.spotShadow,It.rectAreaLights.value=F.state.rectArea,It.ltc_1.value=F.state.rectAreaLTC1,It.ltc_2.value=F.state.rectAreaLTC2,It.pointLights.value=F.state.point,It.pointLightShadows.value=F.state.pointShadow,It.hemisphereLights.value=F.state.hemi,It.directionalShadowMap.value=F.state.directionalShadowMap,It.directionalShadowMatrix.value=F.state.directionalShadowMatrix,It.spotShadowMap.value=F.state.spotShadowMap,It.spotLightMatrix.value=F.state.spotLightMatrix,It.spotLightMap.value=F.state.spotLightMap,It.pointShadowMap.value=F.state.pointShadowMap,It.pointShadowMatrix.value=F.state.pointShadowMatrix),Y.currentProgram=jt,Y.uniformsList=null,jt}function ll(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=wo.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function cl(b,O){const $=ot.get(b);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function Gh(b,O,$,Y,F){O.isScene!==!0&&(O=te),w.resetTextureUnits();const ft=O.fog,bt=Y.isMeshStandardMaterial?O.environment:null,Lt=N===null?y.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:os,Dt=(Y.isMeshStandardMaterial?L:v).get(Y.envMap||bt),Xt=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,jt=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),It=!!$.morphAttributes.position,oe=!!$.morphAttributes.normal,fe=!!$.morphAttributes.color;let me=On;Y.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(me=y.toneMapping);const Ge=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ae=Ge!==void 0?Ge.length:0,Ut=ot.get(Y),En=p.state.lights;if(ct===!0&&(wt===!0||b!==S)){const Ke=b===S&&Y.id===E;it.setState(Y,b,Ke)}let le=!1;Y.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==En.state.version||Ut.outputColorSpace!==Lt||F.isBatchedMesh&&Ut.batching===!1||!F.isBatchedMesh&&Ut.batching===!0||F.isBatchedMesh&&Ut.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ut.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ut.instancing===!1||!F.isInstancedMesh&&Ut.instancing===!0||F.isSkinnedMesh&&Ut.skinning===!1||!F.isSkinnedMesh&&Ut.skinning===!0||F.isInstancedMesh&&Ut.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ut.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ut.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ut.instancingMorph===!1&&F.morphTexture!==null||Ut.envMap!==Dt||Y.fog===!0&&Ut.fog!==ft||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==it.numPlanes||Ut.numIntersection!==it.numIntersection)||Ut.vertexAlphas!==Xt||Ut.vertexTangents!==jt||Ut.morphTargets!==It||Ut.morphNormals!==oe||Ut.morphColors!==fe||Ut.toneMapping!==me||Ut.morphTargetsCount!==ae)&&(le=!0):(le=!0,Ut.__version=Y.version);let on=Ut.currentProgram;le===!0&&(on=Hs(Y,O,F));let Si=!1,$e=!1,fs=!1;const ge=on.getUniforms(),mn=Ut.uniforms;if(J.useProgram(on.program)&&(Si=!0,$e=!0,fs=!0),Y.id!==E&&(E=Y.id,$e=!0),Si||S!==b){J.buffers.depth.getReversed()?(dt.copy(b.projectionMatrix),kd(dt),zd(dt),ge.setValue(P,"projectionMatrix",dt)):ge.setValue(P,"projectionMatrix",b.projectionMatrix),ge.setValue(P,"viewMatrix",b.matrixWorldInverse);const Hn=ge.map.cameraPosition;Hn!==void 0&&Hn.setValue(P,Ht.setFromMatrixPosition(b.matrixWorld)),Mt.logarithmicDepthBuffer&&ge.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ge.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,$e=!0,fs=!0)}if(F.isSkinnedMesh){ge.setOptional(P,F,"bindMatrix"),ge.setOptional(P,F,"bindMatrixInverse");const Ke=F.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),ge.setValue(P,"boneTexture",Ke.boneTexture,w))}F.isBatchedMesh&&(ge.setOptional(P,F,"batchingTexture"),ge.setValue(P,"batchingTexture",F._matricesTexture,w),ge.setOptional(P,F,"batchingIdTexture"),ge.setValue(P,"batchingIdTexture",F._indirectTexture,w),ge.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&ge.setValue(P,"batchingColorTexture",F._colorsTexture,w));const ps=$.morphAttributes;if((ps.position!==void 0||ps.normal!==void 0||ps.color!==void 0)&&Vt.update(F,$,on),($e||Ut.receiveShadow!==F.receiveShadow)&&(Ut.receiveShadow=F.receiveShadow,ge.setValue(P,"receiveShadow",F.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(mn.envMap.value=Dt,mn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(mn.envMapIntensity.value=O.environmentIntensity),$e&&(ge.setValue(P,"toneMappingExposure",y.toneMappingExposure),Ut.needsLights&&Vh(mn,fs),ft&&Y.fog===!0&&rt.refreshFogUniforms(mn,ft),rt.refreshMaterialUniforms(mn,Y,q,nt,p.state.transmissionRenderTarget[b.id]),wo.upload(P,ll(Ut),mn,w)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(wo.upload(P,ll(Ut),mn,w),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ge.setValue(P,"center",F.center),ge.setValue(P,"modelViewMatrix",F.modelViewMatrix),ge.setValue(P,"normalMatrix",F.normalMatrix),ge.setValue(P,"modelMatrix",F.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Ke=Y.uniformsGroups;for(let Hn=0,Gn=Ke.length;Hn<Gn;Hn++){const hl=Ke[Hn];D.update(hl,on),D.bind(hl,on)}}return on}function Vh(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function Wh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(b,O,$){ot.get(b.texture).__webglTexture=O,ot.get(b.depthTexture).__webglTexture=$;const Y=ot.get(b);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=$===void 0,Y.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,O){const $=ot.get(b);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,$=0){N=b,C=O,R=$;let Y=!0,F=null,ft=!1,bt=!1;if(b){const Dt=ot.get(b);if(Dt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(P.FRAMEBUFFER,null),Y=!1;else if(Dt.__webglFramebuffer===void 0)w.setupRenderTarget(b);else if(Dt.__hasExternalTextures)w.rebindTextures(b,ot.get(b.texture).__webglTexture,ot.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const It=b.depthTexture;if(Dt.__boundDepthTexture!==It){if(It!==null&&ot.has(It)&&(b.width!==It.image.width||b.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(b)}}const Xt=b.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(bt=!0);const jt=ot.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(jt[O])?F=jt[O][$]:F=jt[O],ft=!0):b.samples>0&&w.useMultisampledRTT(b)===!1?F=ot.get(b).__webglMultisampledFramebuffer:Array.isArray(jt)?F=jt[$]:F=jt,I.copy(b.viewport),z.copy(b.scissor),k=b.scissorTest}else I.copy(Et).multiplyScalar(q).floor(),z.copy(Bt).multiplyScalar(q).floor(),k=Kt;if(J.bindFramebuffer(P.FRAMEBUFFER,F)&&Y&&J.drawBuffers(b,F),J.viewport(I),J.scissor(z),J.setScissorTest(k),ft){const Dt=ot.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,Dt.__webglTexture,$)}else if(bt){const Dt=ot.get(b.texture),Xt=O||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Dt.__webglTexture,$||0,Xt)}E=-1},this.readRenderTargetPixels=function(b,O,$,Y,F,ft,bt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&bt!==void 0&&(Lt=Lt[bt]),Lt){J.bindFramebuffer(P.FRAMEBUFFER,Lt);try{const Dt=b.texture,Xt=Dt.format,jt=Dt.type;if(!Mt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-Y&&$>=0&&$<=b.height-F&&P.readPixels(O,$,Y,F,$t.convert(Xt),$t.convert(jt),ft)}finally{const Dt=N!==null?ot.get(N).__webglFramebuffer:null;J.bindFramebuffer(P.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(b,O,$,Y,F,ft,bt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&bt!==void 0&&(Lt=Lt[bt]),Lt){const Dt=b.texture,Xt=Dt.format,jt=Dt.type;if(!Mt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=b.width-Y&&$>=0&&$<=b.height-F){J.bindFramebuffer(P.FRAMEBUFFER,Lt);const It=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,It),P.bufferData(P.PIXEL_PACK_BUFFER,ft.byteLength,P.STREAM_READ),P.readPixels(O,$,Y,F,$t.convert(Xt),$t.convert(jt),0);const oe=N!==null?ot.get(N).__webglFramebuffer:null;J.bindFramebuffer(P.FRAMEBUFFER,oe);const fe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Bd(P,fe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,It),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ft),P.deleteBuffer(It),P.deleteSync(fe),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,O=null,$=0){b.isTexture!==!0&&(ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,b=arguments[1]);const Y=Math.pow(2,-$),F=Math.floor(b.image.width*Y),ft=Math.floor(b.image.height*Y),bt=O!==null?O.x:0,Lt=O!==null?O.y:0;w.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,$,0,0,bt,Lt,F,ft),J.unbindTexture()},this.copyTextureToTexture=function(b,O,$=null,Y=null,F=0){b.isTexture!==!0&&(ws("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,b=arguments[1],O=arguments[2],F=arguments[3]||0,$=null);let ft,bt,Lt,Dt,Xt,jt,It,oe,fe;const me=b.isCompressedTexture?b.mipmaps[F]:b.image;$!==null?(ft=$.max.x-$.min.x,bt=$.max.y-$.min.y,Lt=$.isBox3?$.max.z-$.min.z:1,Dt=$.min.x,Xt=$.min.y,jt=$.isBox3?$.min.z:0):(ft=me.width,bt=me.height,Lt=me.depth||1,Dt=0,Xt=0,jt=0),Y!==null?(It=Y.x,oe=Y.y,fe=Y.z):(It=0,oe=0,fe=0);const Ge=$t.convert(O.format),ae=$t.convert(O.type);let Ut;O.isData3DTexture?(w.setTexture3D(O,0),Ut=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(w.setTexture2DArray(O,0),Ut=P.TEXTURE_2D_ARRAY):(w.setTexture2D(O,0),Ut=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);const En=P.getParameter(P.UNPACK_ROW_LENGTH),le=P.getParameter(P.UNPACK_IMAGE_HEIGHT),on=P.getParameter(P.UNPACK_SKIP_PIXELS),Si=P.getParameter(P.UNPACK_SKIP_ROWS),$e=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,me.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,me.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Dt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Xt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,jt);const fs=b.isDataArrayTexture||b.isData3DTexture,ge=O.isDataArrayTexture||O.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const mn=ot.get(b),ps=ot.get(O),Ke=ot.get(mn.__renderTarget),Hn=ot.get(ps.__renderTarget);J.bindFramebuffer(P.READ_FRAMEBUFFER,Ke.__webglFramebuffer),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let Gn=0;Gn<Lt;Gn++)fs&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ot.get(b).__webglTexture,F,jt+Gn),b.isDepthTexture?(ge&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ot.get(O).__webglTexture,F,fe+Gn),P.blitFramebuffer(Dt,Xt,ft,bt,It,oe,ft,bt,P.DEPTH_BUFFER_BIT,P.NEAREST)):ge?P.copyTexSubImage3D(Ut,F,It,oe,fe+Gn,Dt,Xt,ft,bt):P.copyTexSubImage2D(Ut,F,It,oe,fe+Gn,Dt,Xt,ft,bt);J.bindFramebuffer(P.READ_FRAMEBUFFER,null),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ge?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(Ut,F,It,oe,fe,ft,bt,Lt,Ge,ae,me.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(Ut,F,It,oe,fe,ft,bt,Lt,Ge,me.data):P.texSubImage3D(Ut,F,It,oe,fe,ft,bt,Lt,Ge,ae,me):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,F,It,oe,ft,bt,Ge,ae,me.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,F,It,oe,me.width,me.height,Ge,me.data):P.texSubImage2D(P.TEXTURE_2D,F,It,oe,ft,bt,Ge,ae,me);P.pixelStorei(P.UNPACK_ROW_LENGTH,En),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,le),P.pixelStorei(P.UNPACK_SKIP_PIXELS,on),P.pixelStorei(P.UNPACK_SKIP_ROWS,Si),P.pixelStorei(P.UNPACK_SKIP_IMAGES,$e),F===0&&O.generateMipmaps&&P.generateMipmap(Ut),J.unbindTexture()},this.copyTextureToTexture3D=function(b,O,$=null,Y=null,F=0){return b.isTexture!==!0&&(ws("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Y=arguments[1]||null,b=arguments[2],O=arguments[3],F=arguments[4]||0),ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,O,$,Y,F)},this.initRenderTarget=function(b){ot.get(b).__webglFramebuffer===void 0&&w.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),J.unbindTexture()},this.resetState=function(){C=0,R=0,N=null,J.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}class qa{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=n}clone(){return new qa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class yh extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Mh extends as{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const No=new A,Uo=new A,hc=new pe,Ms=new Xo,ho=new Wo,Pr=new A,dc=new A;class j0 extends Me{constructor(t=new Fe,e=new Mh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)No.fromBufferAttribute(e,s-1),Uo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=No.distanceTo(Uo);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(s),ho.radius+=o,t.ray.intersectsSphere(ho)===!1)return;hc.copy(s).invert(),Ms.copy(t.ray).applyMatrix4(hc);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=c){const p=h.getX(x),T=h.getX(x+1),M=uo(this,t,Ms,l,p,T);M&&e.push(M)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(f),p=uo(this,t,Ms,l,x,m);p&&e.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let x=f,m=g-1;x<m;x+=c){const p=uo(this,t,Ms,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){const x=uo(this,t,Ms,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function uo(i,t,e,n,s,o){const r=i.geometry.attributes.position;if(No.fromBufferAttribute(r,s),Uo.fromBufferAttribute(r,o),e.distanceSqToSegment(No,Uo,Pr,dc)>n)return;Pr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Pr);if(!(l<t.near||l>t.far))return{distance:l,point:dc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const uc=new A,fc=new A;class J0 extends j0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)uc.fromBufferAttribute(e,s),fc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uc.distanceTo(fc);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class hs extends He{constructor(t,e,n,s,o,r,a,l,c){super(t,e,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const h=n[s],d=n[s+1]-h,f=(r-h)/d;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new tt:new A);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new A,s=[],o=[],r=[],a=new A,l=new pe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new A)}o[0]=new A,r[0]=new A;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(we(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(we(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Za extends Sn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new tt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Q0 extends Za{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Ka(){let i=0,t=0,e=0,n=0;function s(o,r,a,l){i=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let d=(r-o)/c-(a-o)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,s(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const fo=new A,Lr=new Ka,Dr=new Ka,Ir=new Ka;class Ca extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(fo.subVectors(s[0],s[1]).add(s[0]),c=fo);const u=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(fo.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=fo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Lr.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Dr.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Ir.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Lr.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Dr.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ir.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Lr.calc(l),Dr.calc(l),Ir.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function pc(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*i+e}function tg(i,t){const e=1-i;return e*e*t}function eg(i,t){return 2*(1-i)*i*t}function ng(i,t){return i*i*t}function Cs(i,t,e,n){return tg(i,t)+eg(i,e)+ng(i,n)}function ig(i,t){const e=1-i;return e*e*e*t}function sg(i,t){const e=1-i;return 3*e*e*i*t}function og(i,t){return 3*(1-i)*i*i*t}function rg(i,t){return i*i*i*t}function Rs(i,t,e,n,s){return ig(i,t)+sg(i,e)+og(i,n)+rg(i,s)}class Sh extends Sn{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Rs(t,s.x,o.x,r.x,a.x),Rs(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ag extends Sn{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Rs(t,s.x,o.x,r.x,a.x),Rs(t,s.y,o.y,r.y,a.y),Rs(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bh extends Sn{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lg extends Sn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eh extends Sn{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Cs(t,s.x,o.x,r.x),Cs(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wh extends Sn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Cs(t,s.x,o.x,r.x),Cs(t,s.y,o.y,r.y),Cs(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Th extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(pc(a,l.x,c.x,h.x,u.x),pc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new tt().fromArray(s))}return this}}var Oo=Object.freeze({__proto__:null,ArcCurve:Q0,CatmullRomCurve3:Ca,CubicBezierCurve:Sh,CubicBezierCurve3:ag,EllipseCurve:Za,LineCurve:bh,LineCurve3:lg,QuadraticBezierCurve:Eh,QuadraticBezierCurve3:wh,SplineCurve:Th});class cg extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Oo[s.type]().fromJSON(s))}return this}}class mc extends cg{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new bh(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Eh(this.currentPoint.clone(),new tt(t,e),new tt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Sh(this.currentPoint.clone(),new tt(t,e),new tt(n,s),new tt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Th(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,o,r,a,l),this}absellipse(t,e,n,s,o,r,a,l){const c=new Za(t,e,n,s,o,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Yo extends Fe{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=we(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/e,u=new A,d=new tt,f=new A,g=new A,x=new A;let m=0,p=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let T=0;T<=e;T++){const M=n+T*h*s,y=Math.sin(M),U=Math.cos(M);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*y,u.y=t[C].y,u.z=t[C].x*U,r.push(u.x,u.y,u.z),d.x=T/e,d.y=C/(t.length-1),a.push(d.x,d.y);const R=l[3*C+0]*y,N=l[3*C+1],E=l[3*C+0]*U;c.push(R,N,E)}}for(let T=0;T<e;T++)for(let M=0;M<t.length-1;M++){const y=M+T*t.length,U=y,C=y+t.length,R=y+t.length+1,N=y+1;o.push(U,C,N),o.push(R,N,C)}this.setIndex(o),this.setAttribute("position",new re(r,3)),this.setAttribute("uv",new re(a,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yo(t.points,t.segments,t.phiStart,t.phiLength)}}class qo extends Fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new A,h=new tt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class pn extends Fe{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],u=[],d=[],f=[];let g=0;const x=[],m=n/2;let p=0;T(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function T(){const y=new A,U=new A;let C=0;const R=(e-t)/n;for(let N=0;N<=o;N++){const E=[],S=N/o,I=S*(e-t)+t;for(let z=0;z<=s;z++){const k=z/s,B=k*l+a,Q=Math.sin(B),X=Math.cos(B);U.x=I*Q,U.y=-S*n+m,U.z=I*X,u.push(U.x,U.y,U.z),y.set(Q,R,X).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-S),E.push(g++)}x.push(E)}for(let N=0;N<s;N++)for(let E=0;E<o;E++){const S=x[E][N],I=x[E+1][N],z=x[E+1][N+1],k=x[E][N+1];(t>0||E!==0)&&(h.push(S,I,k),C+=3),(e>0||E!==o-1)&&(h.push(I,z,k),C+=3)}c.addGroup(p,C,0),p+=C}function M(y){const U=g,C=new tt,R=new A;let N=0;const E=y===!0?t:e,S=y===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const I=g;for(let z=0;z<=s;z++){const B=z/s*l+a,Q=Math.cos(B),X=Math.sin(B);R.x=E*X,R.y=m*S,R.z=E*Q,u.push(R.x,R.y,R.z),d.push(0,S,0),C.x=Q*.5+.5,C.y=X*.5*S+.5,f.push(C.x,C.y),g++}for(let z=0;z<s;z++){const k=U+z,B=I+z;y===!0?h.push(B,B+1,k):h.push(B+1,B,k),N+=3}c.addGroup(p,N,y===!0?1:2),p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zo extends pn{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Zo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ja extends mc{constructor(t){super(t),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new mc().fromJSON(s))}return this}}const hg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=Ah(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,u,d,f;if(n&&(o=mg(i,t,o,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Is(o,r,e,a,l,f,0),r}};function Ah(i,t,e,n,s){let o,r;if(s===Tg(i,t,e,n)>0)for(o=t;o<e;o+=n)r=gc(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=gc(o,i[o],i[o+1],r);return r&&Ko(r,r.next)&&(Us(r),r=r.next),r}function xi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ko(e,e.next)||xe(e.prev,e,e.next)===0)){if(Us(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Is(i,t,e,n,s,o,r){if(!i)return;!r&&o&&yg(i,n,s,o);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,o?ug(i,n,s,o):dg(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Us(i),i=c.next,a=c.next;continue}if(i=c,i===a){r?r===1?(i=fg(xi(i),t,e),Is(i,t,e,n,s,o,2)):r===2&&pg(i,t,e,n,s,o):Is(xi(i),t,e,n,s,o,1);break}}}function dg(i){const t=i.prev,e=i,n=i.next;if(xe(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,l=e.y,c=n.y,h=s<o?s<r?s:r:o<r?o:r,u=a<l?a<c?a:c:l<c?l:c,d=s>o?s>r?s:r:o>r?o:r,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Wi(s,a,o,l,r,c,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ug(i,t,e,n){const s=i.prev,o=i,r=i.next;if(xe(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,h=s.y,u=o.y,d=r.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Ra(f,g,t,e,n),T=Ra(x,m,t,e,n);let M=i.prevZ,y=i.nextZ;for(;M&&M.z>=p&&y&&y.z<=T;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&Wi(a,h,l,u,c,d,M.x,M.y)&&xe(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&Wi(a,h,l,u,c,d,y.x,y.y)&&xe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&Wi(a,h,l,u,c,d,M.x,M.y)&&xe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=T;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==r&&Wi(a,h,l,u,c,d,y.x,y.y)&&xe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function fg(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Ko(s,o)&&Ch(s,n,n.next,o)&&Ns(s,o)&&Ns(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),Us(n),Us(n.next),n=i=o),n=n.next}while(n!==i);return xi(n)}function pg(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&bg(r,a)){let l=Rh(r,a);r=xi(r,r.next),l=xi(l,l.next),Is(r,t,e,n,s,o,0),Is(l,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function mg(i,t,e,n){const s=[];let o,r,a,l,c;for(o=0,r=t.length;o<r;o++)a=t[o]*n,l=o<r-1?t[o+1]*n:i.length,c=Ah(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Sg(c));for(s.sort(gg),o=0;o<s.length;o++)e=_g(s[o],e);return e}function gg(i,t){return i.x-t.x}function _g(i,t){const e=vg(i,t);if(!e)return t;const n=Rh(e,i);return xi(n,n.next),xi(e,e.next)}function vg(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=o&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&Wi(r<c?o:n,r,l,c,r<c?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),Ns(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&xg(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function xg(i,t){return xe(i.prev,i,t.prev)<0&&xe(t.next,i,i.next)<0}function yg(i,t,e,n){let s=i;do s.z===0&&(s.z=Ra(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mg(s)}function Mg(i){let t,e,n,s,o,r,a,l,c=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,c*=2}while(r>1);return i}function Ra(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Sg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Wi(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function bg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Eg(i,t)&&(Ns(i,t)&&Ns(t,i)&&wg(i,t)&&(xe(i.prev,i,t.prev)||xe(i,t.prev,t))||Ko(i,t)&&xe(i.prev,i,i.next)>0&&xe(t.prev,t,t.next)>0)}function xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ko(i,t){return i.x===t.x&&i.y===t.y}function Ch(i,t,e,n){const s=mo(xe(i,t,e)),o=mo(xe(i,t,n)),r=mo(xe(e,n,i)),a=mo(xe(e,n,t));return!!(s!==o&&r!==a||s===0&&po(i,e,t)||o===0&&po(i,n,t)||r===0&&po(e,i,n)||a===0&&po(e,t,n))}function po(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function mo(i){return i>0?1:i<0?-1:0}function Eg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ch(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ns(i,t){return xe(i.prev,i,i.next)<0?xe(i,t,i.next)>=0&&xe(i,i.prev,t)>=0:xe(i,t,i.prev)<0||xe(i,i.next,t)<0}function wg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Rh(i,t){const e=new Pa(i.i,i.x,i.y),n=new Pa(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function gc(i,t,e,n){const s=new Pa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Us(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pa(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Tg(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class Ps{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return Ps.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];_c(t),vc(n,t);let r=t.length;e.forEach(_c);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,vc(n,e[l]);const a=hg.triangulate(n,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function _c(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Fs extends Fe{constructor(t=new ja([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:Ag;let M,y=!1,U,C,R,N;p&&(M=p.getSpacedPoints(h),y=!0,d=!1,U=p.computeFrenetFrames(h,!1),C=new A,R=new A,N=new A),d||(m=0,f=0,g=0,x=0);const E=a.extractPoints(c);let S=E.shape;const I=E.holes;if(!Ps.isClockWise(S)){S=S.reverse();for(let K=0,ht=I.length;K<ht;K++){const P=I[K];Ps.isClockWise(P)&&(I[K]=P.reverse())}}const k=Ps.triangulateShape(S,I),B=S;for(let K=0,ht=I.length;K<ht;K++){const P=I[K];S=S.concat(P)}function Q(K,ht,P){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ht,P)}const X=S.length,nt=k.length;function q(K,ht,P){let Rt,lt,Mt;const J=K.x-ht.x,_t=K.y-ht.y,ot=P.x-K.x,w=P.y-K.y,v=J*J+_t*_t,L=J*w-_t*ot;if(Math.abs(L)>Number.EPSILON){const H=Math.sqrt(v),Z=Math.sqrt(ot*ot+w*w),V=ht.x-_t/H,ut=ht.y+J/H,rt=P.x-w/Z,vt=P.y+ot/Z,Wt=((rt-V)*w-(vt-ut)*ot)/(J*w-_t*ot);Rt=V+J*Wt-K.x,lt=ut+_t*Wt-K.y;const it=Rt*Rt+lt*lt;if(it<=2)return new tt(Rt,lt);Mt=Math.sqrt(it/2)}else{let H=!1;J>Number.EPSILON?ot>Number.EPSILON&&(H=!0):J<-Number.EPSILON?ot<-Number.EPSILON&&(H=!0):Math.sign(_t)===Math.sign(w)&&(H=!0),H?(Rt=-_t,lt=J,Mt=Math.sqrt(v)):(Rt=J,lt=_t,Mt=Math.sqrt(v/2))}return new tt(Rt/Mt,lt/Mt)}const pt=[];for(let K=0,ht=B.length,P=ht-1,Rt=K+1;K<ht;K++,P++,Rt++)P===ht&&(P=0),Rt===ht&&(Rt=0),pt[K]=q(B[K],B[P],B[Rt]);const xt=[];let Et,Bt=pt.concat();for(let K=0,ht=I.length;K<ht;K++){const P=I[K];Et=[];for(let Rt=0,lt=P.length,Mt=lt-1,J=Rt+1;Rt<lt;Rt++,Mt++,J++)Mt===lt&&(Mt=0),J===lt&&(J=0),Et[Rt]=q(P[Rt],P[Mt],P[J]);xt.push(Et),Bt=Bt.concat(Et)}for(let K=0;K<m;K++){const ht=K/m,P=f*Math.cos(ht*Math.PI/2),Rt=g*Math.sin(ht*Math.PI/2)+x;for(let lt=0,Mt=B.length;lt<Mt;lt++){const J=Q(B[lt],pt[lt],Rt);dt(J.x,J.y,-P)}for(let lt=0,Mt=I.length;lt<Mt;lt++){const J=I[lt];Et=xt[lt];for(let _t=0,ot=J.length;_t<ot;_t++){const w=Q(J[_t],Et[_t],Rt);dt(w.x,w.y,-P)}}}const Kt=g+x;for(let K=0;K<X;K++){const ht=d?Q(S[K],Bt[K],Kt):S[K];y?(R.copy(U.normals[0]).multiplyScalar(ht.x),C.copy(U.binormals[0]).multiplyScalar(ht.y),N.copy(M[0]).add(R).add(C),dt(N.x,N.y,N.z)):dt(ht.x,ht.y,0)}for(let K=1;K<=h;K++)for(let ht=0;ht<X;ht++){const P=d?Q(S[ht],Bt[ht],Kt):S[ht];y?(R.copy(U.normals[K]).multiplyScalar(P.x),C.copy(U.binormals[K]).multiplyScalar(P.y),N.copy(M[K]).add(R).add(C),dt(N.x,N.y,N.z)):dt(P.x,P.y,u/h*K)}for(let K=m-1;K>=0;K--){const ht=K/m,P=f*Math.cos(ht*Math.PI/2),Rt=g*Math.sin(ht*Math.PI/2)+x;for(let lt=0,Mt=B.length;lt<Mt;lt++){const J=Q(B[lt],pt[lt],Rt);dt(J.x,J.y,u+P)}for(let lt=0,Mt=I.length;lt<Mt;lt++){const J=I[lt];Et=xt[lt];for(let _t=0,ot=J.length;_t<ot;_t++){const w=Q(J[_t],Et[_t],Rt);y?dt(w.x,w.y+M[h-1].y,M[h-1].x+P):dt(w.x,w.y,u+P)}}}j(),ct();function j(){const K=s.length/3;if(d){let ht=0,P=X*ht;for(let Rt=0;Rt<nt;Rt++){const lt=k[Rt];Pt(lt[2]+P,lt[1]+P,lt[0]+P)}ht=h+m*2,P=X*ht;for(let Rt=0;Rt<nt;Rt++){const lt=k[Rt];Pt(lt[0]+P,lt[1]+P,lt[2]+P)}}else{for(let ht=0;ht<nt;ht++){const P=k[ht];Pt(P[2],P[1],P[0])}for(let ht=0;ht<nt;ht++){const P=k[ht];Pt(P[0]+X*h,P[1]+X*h,P[2]+X*h)}}n.addGroup(K,s.length/3-K,0)}function ct(){const K=s.length/3;let ht=0;wt(B,ht),ht+=B.length;for(let P=0,Rt=I.length;P<Rt;P++){const lt=I[P];wt(lt,ht),ht+=lt.length}n.addGroup(K,s.length/3-K,1)}function wt(K,ht){let P=K.length;for(;--P>=0;){const Rt=P;let lt=P-1;lt<0&&(lt=K.length-1);for(let Mt=0,J=h+m*2;Mt<J;Mt++){const _t=X*Mt,ot=X*(Mt+1),w=ht+Rt+_t,v=ht+lt+_t,L=ht+lt+ot,H=ht+Rt+ot;Ht(w,v,L,H)}}}function dt(K,ht,P){l.push(K),l.push(ht),l.push(P)}function Pt(K,ht,P){Ot(K),Ot(ht),Ot(P);const Rt=s.length/3,lt=T.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);te(lt[0]),te(lt[1]),te(lt[2])}function Ht(K,ht,P,Rt){Ot(K),Ot(ht),Ot(Rt),Ot(ht),Ot(P),Ot(Rt);const lt=s.length/3,Mt=T.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);te(Mt[0]),te(Mt[1]),te(Mt[3]),te(Mt[1]),te(Mt[2]),te(Mt[3])}function Ot(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function te(K){o.push(K.x),o.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Cg(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oo[s.type]().fromJSON(s)),new Fs(n,t.options)}}const Ag={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new tt(o,r),new tt(a,l),new tt(c,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new tt(r,1-l),new tt(c,1-u),new tt(d,1-g),new tt(x,1-p)]:[new tt(a,1-l),new tt(h,1-u),new tt(f,1-g),new tt(m,1-p)]}};function Cg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ki extends Fe{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new A,d=new A,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const T=[],M=p/n;let y=0;p===0&&r===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let U=0;U<=e;U++){const C=U/e;u.x=-t*Math.cos(s+C*o)*Math.sin(r+M*a),u.y=t*Math.cos(r+M*a),u.z=t*Math.sin(s+C*o)*Math.sin(r+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(C+y,1-M),T.push(c++)}h.push(T)}for(let p=0;p<n;p++)for(let T=0;T<e;T++){const M=h[p][T+1],y=h[p][T],U=h[p+1][T],C=h[p+1][T+1];(p!==0||r>0)&&f.push(M,y,C),(p!==n-1||l<Math.PI)&&f.push(y,U,C)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ki(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Fo extends Fe{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],l=[],c=[],h=new A,u=new A,d=new A;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const x=g/s*o,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,T=(s+1)*f+g;r.push(x,m,T),r.push(m,p,T)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Bo extends Fe{constructor(t=new wh(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new A,l=new A,c=new tt;let h=new A;const u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function x(){for(let M=0;M<e;M++)m(M);m(o===!1?e:0),T(),p()}function m(M){h=t.getPointAt(M/e,h);const y=r.normals[M],U=r.binormals[M];for(let C=0;C<=s;C++){const R=C/s*Math.PI*2,N=Math.sin(R),E=-Math.cos(R);l.x=E*y.x+N*U.x,l.y=E*y.y+N*U.y,l.z=E*y.z+N*U.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){const U=(s+1)*(M-1)+(y-1),C=(s+1)*M+(y-1),R=(s+1)*M+y,N=(s+1)*(M-1)+y;g.push(U,C,N),g.push(C,R,N)}}function T(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)c.x=M/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Bo(new Oo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class kt extends as{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ja extends kt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return we(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class jo extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Rg extends jo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Nr=new pe,xc=new A,yc=new A;class Qa{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $a,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;xc.setFromMatrixPosition(t.matrixWorld),e.position.copy(xc),yc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yc),e.updateMatrixWorld(),Nr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Pg extends Qa{constructor(){super(new ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Do*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Lg extends jo{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Pg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Mc=new pe,Ss=new A,Ur=new A;class Dg extends Qa{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Ss.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ss),Ur.copy(n.position),Ur.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ur),n.updateMatrixWorld(),s.makeTranslation(-Ss.x,-Ss.y,-Ss.z),Mc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mc)}}class Ig extends jo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ng extends Qa{constructor(){super(new ph(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Or extends jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new Ng}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Sc=new pe;class Ug{constructor(t,e,n=0,s=1/0){this.ray=new Xo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Xa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sc),this}intersectObject(t,e=!0,n=[]){return La(t,this,n,e),n.sort(bc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)La(t[s],this,n,e);return n.sort(bc),n}}function bc(i,t){return i.distance-t.distance}function La(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)La(o[r],t,e,!0)}}class Ec{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(we(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class wc extends J0{constructor(t=10,e=10,n=4473924,s=8947848){n=new Zt(n),s=new Zt(s);const o=e/2,r=t/e,a=t/2,l=[],c=[];for(let d=0,f=0,g=-a;d<=e;d++,g+=r){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);const x=d===o?n:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}const h=new Fe;h.setAttribute("position",new re(l,3)),h.setAttribute("color",new re(c,3));const u=new Mh({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Og extends Mi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ba}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ba);const Tc={type:"change"},tl={type:"start"},Ph={type:"end"},go=new Xo,Ac=new jn,Fg=Math.cos(70*Od.DEG2RAD),be=new A,We=2*Math.PI,de={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fr=1e-6;class Bg extends Og{constructor(t,e=null){super(t,e),this.state=de.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$i.ROTATE,MIDDLE:$i.DOLLY,RIGHT:$i.PAN},this.touches={ONE:Gi.ROTATE,TWO:Gi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new ni,this._lastTargetPosition=new A,this._quat=new ni().setFromUnitVectors(t.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ec,this._sphericalDelta=new Ec,this._scale=1,this._panOffset=new A,this._rotateStart=new tt,this._rotateEnd=new tt,this._rotateDelta=new tt,this._panStart=new tt,this._panEnd=new tt,this._panDelta=new tt,this._dollyStart=new tt,this._dollyEnd=new tt,this._dollyDelta=new tt,this._dollyDirection=new A,this._mouse=new tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zg.bind(this),this._onPointerDown=kg.bind(this),this._onPointerUp=Hg.bind(this),this._onContextMenu=qg.bind(this),this._onMouseWheel=Wg.bind(this),this._onKeyDown=Xg.bind(this),this._onTouchStart=$g.bind(this),this._onTouchMove=Yg.bind(this),this._onMouseDown=Gg.bind(this),this._onMouseMove=Vg.bind(this),this._interceptControlDown=Zg.bind(this),this._interceptControlUp=Kg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Tc),this.update(),this.state=de.NONE}update(t=null){const e=this.object.position;be.copy(e).sub(this.target),be.applyQuaternion(this._quat),this._spherical.setFromVector3(be),this.autoRotate&&this.state===de.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=We:n>Math.PI&&(n-=We),s<-Math.PI?s+=We:s>Math.PI&&(s-=We),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(be.setFromSpherical(this._spherical),be.applyQuaternion(this._quatInverse),e.copy(this.target).add(be),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=be.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=be.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(go.origin.copy(this.object.position),go.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(go.direction))<Fg?this.object.lookAt(this.target):(Ac.setFromNormalAndCoplanarPoint(this.object.up,this.target),go.intersectPlane(Ac,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Fr||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fr||this._lastTargetPosition.distanceToSquared(this.target)>Fr?(this.dispatchEvent(Tc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?We/60*this.autoRotateSpeed*t:We/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){be.setFromMatrixColumn(e,0),be.multiplyScalar(-t),this._panOffset.add(be)}_panUp(t,e){this.screenSpacePanning===!0?be.setFromMatrixColumn(e,1):(be.setFromMatrixColumn(e,0),be.crossVectors(this.object.up,be)),be.multiplyScalar(t),this._panOffset.add(be)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;be.copy(s).sub(this.target);let o=be.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(We*this._rotateDelta.x/e.clientHeight),this._rotateUp(We*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(We*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-We*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(We*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-We*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(We*this._rotateDelta.x/e.clientHeight),this._rotateUp(We*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new tt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function kg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function zg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Hg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ph),this.state=de.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Gg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=de.DOLLY;break;case $i.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=de.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=de.ROTATE}break;case $i.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=de.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=de.PAN}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(tl)}function Vg(i){switch(this.state){case de.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case de.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case de.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Wg(i){this.enabled===!1||this.enableZoom===!1||this.state!==de.NONE||(i.preventDefault(),this.dispatchEvent(tl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Ph))}function Xg(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function $g(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Gi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=de.TOUCH_ROTATE;break;case Gi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=de.TOUCH_PAN;break;default:this.state=de.NONE}break;case 2:switch(this.touches.TWO){case Gi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=de.TOUCH_DOLLY_PAN;break;case Gi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=de.TOUCH_DOLLY_ROTATE;break;default:this.state=de.NONE}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(tl)}function Yg(i){switch(this._trackPointer(i),this.state){case de.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case de.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case de.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case de.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=de.NONE}}function qg(i){this.enabled!==!1&&i.preventDefault()}function Zg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Kg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class jg extends yh{constructor(){super();const t=new en;t.deleteAttribute("uv");const e=new kt({side:ze}),n=new kt,s=new Ig(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const o=new St(t,e);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);const r=new St(t,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);const a=new St(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new St(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new St(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new St(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new St(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new St(t,Fi(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new St(t,Fi(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new St(t,Fi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const x=new St(t,Fi(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);const m=new St(t,Fi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new St(t,Fi(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Fi(i){const t=new ii;return t.color.setScalar(i),t}const bs=new A;function Je(i,t,e,n,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;bs.copy(t),bs[n]=0,bs.normalize();const c=.5*r/(r+a),h=1-bs.angleTo(i)/l;return Math.sign(bs[e])===1?h*c:a/(r+a)+c+c*(1-h)}class Ue extends en{constructor(t=1,e=1,n=1,s=2,o=.1){if(s=s*2+1,o=Math.min(t/2,e/2,n/2,o),super(1,1,1,s,s,s),s===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const a=new A,l=new A,c=new A(t,e,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new A,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*o,h[m+1]=c.y*Math.sign(a.y)+l.y*o,h[m+2]=c.z*Math.sign(a.z)+l.z*o,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=Je(g,l,"z","y",o,n),d[p+1]=1-Je(g,l,"y","z",o,e);break;case 1:g.set(-1,0,0),d[p+0]=1-Je(g,l,"z","y",o,n),d[p+1]=1-Je(g,l,"y","z",o,e);break;case 2:g.set(0,1,0),d[p+0]=1-Je(g,l,"x","z",o,t),d[p+1]=Je(g,l,"z","x",o,n);break;case 3:g.set(0,-1,0),d[p+0]=1-Je(g,l,"x","z",o,t),d[p+1]=1-Je(g,l,"z","x",o,n);break;case 4:g.set(0,0,1),d[p+0]=1-Je(g,l,"x","y",o,t),d[p+1]=1-Je(g,l,"y","x",o,e);break;case 5:g.set(0,0,-1),d[p+0]=Je(g,l,"x","y",o,t),d[p+1]=1-Je(g,l,"y","x",o,e);break}}}function Jg(){const i=document.createElement("canvas");i.width=1472,i.height=1024;const t=i.getContext("2d");t.fillStyle="#317660",t.fillRect(0,0,i.width,i.height);const e=36,n=46,s=32,o=(i.width-e*2)/n,r=(i.height-e*2)/s;t.strokeStyle="rgba(235, 245, 240, 0.22)",t.lineWidth=1;for(let l=0;l<=n;l++){const c=e+l*o;t.beginPath(),t.moveTo(c,e),t.lineTo(c,i.height-e),t.stroke()}for(let l=0;l<=s;l++){const c=e+l*r;t.beginPath(),t.moveTo(e,c),t.lineTo(i.width-e,c),t.stroke()}t.strokeStyle="rgba(245, 250, 248, 0.45)",t.lineWidth=2;for(let l=0;l<=n;l+=5){const c=e+l*o;t.beginPath(),t.moveTo(c,e),t.lineTo(c,i.height-e),t.stroke()}for(let l=0;l<=s;l+=5){const c=e+l*r;t.beginPath(),t.moveTo(e,c),t.lineTo(i.width-e,c),t.stroke()}t.strokeStyle="rgba(255, 255, 255, 0.65)",t.lineWidth=3,t.strokeRect(e,e,i.width-e*2,i.height-e*2),t.fillStyle="rgba(245, 252, 248, 0.85)",t.font='bold 20px "Oswald", sans-serif',t.textAlign="center",t.textBaseline="middle";for(let l=5;l<=40;l+=5)t.fillText(String(l),e+l*o,i.height-e/2);t.font='bold 16px "JetBrains Mono", monospace',t.textAlign="left",t.fillText("HAKIMI · NIGHT VISION MAT · CM",e+8,e-16);const a=new hs(i);return a.colorSpace=Re,a.anisotropy=8,a}function Qg(){const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d"),e=new hs(i);e.colorSpace=Re;let n="";function s(o="happy",r=!1){const a=`${o}:${r?1:0}`;if(a===n)return;n=a;const l=t.createRadialGradient(128,64,16,128,64,140);l.addColorStop(0,"#0c182c"),l.addColorStop(1,"#060c17"),t.fillStyle=l,t.fillRect(0,0,256,128),t.fillStyle="rgba(120, 235, 255, 0.04)";for(let h=0;h<128;h+=3)t.fillRect(0,h,256,1);t.strokeStyle="#7ef9ff",t.fillStyle="#7ef9ff",t.lineCap="round",t.lineJoin="round",t.shadowColor="#3de8ff",t.shadowBlur=10;const c=r&&o!=="sleep"&&o!=="alert"?"blink":o;if(c==="blink")t.lineWidth=8,t.beginPath(),t.moveTo(46,58),t.lineTo(96,58),t.moveTo(160,58),t.lineTo(210,58),t.stroke(),t.lineWidth=5,t.beginPath(),t.arc(128,86,14,.15*Math.PI,.85*Math.PI),t.stroke();else if(c==="mambo"){const h=(u,d,f)=>{t.beginPath(),t.moveTo(u,d+f*.35),t.bezierCurveTo(u-f,d-f*.3,u-f*.5,d-f,u,d-f*.35),t.bezierCurveTo(u+f*.5,d-f,u+f,d-f*.3,u,d+f*.35),t.fill()};t.fillStyle="#ff7eb6",t.shadowColor="#ff5ea3",h(72,54,24),h(184,54,24),t.fillStyle="rgba(255, 126, 182, 0.45)",t.shadowBlur=0,t.beginPath(),t.ellipse(42,82,13,6,0,0,Math.PI*2),t.ellipse(214,82,13,6,0,0,Math.PI*2),t.fill(),t.strokeStyle="#7ef9ff",t.shadowColor="#3de8ff",t.shadowBlur=8,t.lineWidth=5,t.beginPath(),t.arc(120,88,9,0,Math.PI),t.arc(138,88,9,0,Math.PI),t.stroke()}else c==="pet"?(t.lineWidth=8,t.beginPath(),t.moveTo(52,40),t.lineTo(86,56),t.lineTo(52,72),t.moveTo(204,40),t.lineTo(170,56),t.lineTo(204,72),t.stroke(),t.fillStyle="rgba(255, 126, 182, 0.72)",t.shadowBlur=0,t.beginPath(),t.ellipse(44,84,14,7,0,0,Math.PI*2),t.ellipse(212,84,14,7,0,0,Math.PI*2),t.fill(),t.lineWidth=5,t.shadowBlur=8,t.beginPath(),t.arc(128,84,16,.1*Math.PI,.9*Math.PI),t.stroke()):c==="alert"?(t.lineWidth=7,t.strokeStyle="#ffd166",t.shadowColor="#ffb703",t.beginPath(),t.arc(72,54,22,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(184,54,22,0,Math.PI*2),t.stroke(),t.fillStyle="#ffd166",t.beginPath(),t.arc(72,54,8,0,Math.PI*2),t.arc(184,54,8,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.shadowBlur=0,t.beginPath(),t.arc(68,49,3,0,Math.PI*2),t.arc(180,49,3,0,Math.PI*2),t.fill(),t.strokeStyle="#ffd166",t.beginPath(),t.arc(128,94,8,0,Math.PI*2),t.stroke()):c==="sleep"?(t.lineWidth=6,t.beginPath(),t.arc(72,56,18,.1*Math.PI,.9*Math.PI),t.stroke(),t.beginPath(),t.arc(184,56,18,.1*Math.PI,.9*Math.PI),t.stroke(),t.shadowBlur=0,t.font='bold 24px "JetBrains Mono", monospace',t.fillText("Zzz",194,30)):(t.lineWidth=8,t.beginPath(),t.arc(72,62,22,1.12*Math.PI,1.88*Math.PI),t.stroke(),t.beginPath(),t.arc(184,62,22,1.12*Math.PI,1.88*Math.PI),t.stroke(),t.fillStyle="rgba(255, 130, 175, 0.42)",t.shadowBlur=0,t.beginPath(),t.ellipse(44,82,13,6,0,0,Math.PI*2),t.ellipse(212,82,13,6,0,0,Math.PI*2),t.fill(),t.strokeStyle="#7ef9ff",t.shadowColor="#3de8ff",t.shadowBlur=8,t.lineWidth=5,t.beginPath(),t.arc(120,86,8,.05*Math.PI,.95*Math.PI),t.arc(136,86,8,.05*Math.PI,.95*Math.PI),t.stroke());t.shadowBlur=0,e.needsUpdate=!0}return s("happy",!1),{canvas:i,texture:e,draw:s}}function ds(i="stm32"){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),n=(o,r,a=5)=>{e.fillStyle="#e6bd53",e.beginPath(),e.arc(o,r,a,0,Math.PI*2),e.fill(),e.fillStyle="#1b2028",e.beginPath(),e.arc(o,r,a*.42,0,Math.PI*2),e.fill()};if(i==="stm32"){e.fillStyle="#14509e",e.fillRect(0,0,512,256),e.strokeStyle="rgba(72, 145, 224, 0.45)",e.lineWidth=2;for(let o=0;o<20;o++){const r=42+o*21.5;n(r,18,5.5),n(r,238,5.5),e.beginPath(),e.moveTo(r,24),e.lineTo(256+(o-9.5)*4,128),e.stroke()}e.fillStyle="rgba(255,255,255,0.88)",e.font='bold 16px "JetBrains Mono", monospace',e.fillText("STM32F103C8T6",36,56),e.font='12px "JetBrains Mono", monospace',e.fillText("PB6 PB7 PA8 PA9 3V3 GND",36,212),e.fillText("BOOT0  BOOT1",350,56)}else if(i==="esp32"){e.fillStyle="#1d232f",e.fillRect(0,0,512,256),e.strokeStyle="rgba(95, 112, 138, 0.35)",e.lineWidth=2;for(let o=0;o<15;o++){const r=46+o*28;n(r,18,6),n(r,238,6)}e.strokeStyle="#e5b84b",e.lineWidth=4,e.beginPath(),e.moveTo(46,60),e.lineTo(46,196),e.lineTo(66,196),e.lineTo(66,80),e.lineTo(86,80),e.lineTo(86,196),e.stroke(),e.fillStyle="#dbe4f0",e.font='bold 16px "JetBrains Mono", monospace',e.fillText("ESP32-DEVKIT V1",110,56),e.font='12px "JetBrains Mono", monospace',e.fillText("IO21 IO22 IO18 IO19 VIN",110,212)}else if(i==="pca9685"){e.fillStyle="#143c70",e.fillRect(0,0,512,256);for(const[o,r]of[[20,20],[492,20],[20,236],[492,236]])n(o,r,10);e.strokeStyle="rgba(255,255,255,0.22)",e.lineWidth=2,e.strokeRect(10,10,492,236),e.fillStyle="#ffffff",e.font='bold 18px "JetBrains Mono", monospace',e.fillText("PCA9685 16-CH 12-BIT PWM",110,224),e.font='13px "JetBrains Mono", monospace',e.fillText("V+  GND",22,165),e.fillText("PWM  V+  GND",380,145)}else if(i==="hcsr04"){e.fillStyle="#165a9c",e.fillRect(0,0,512,256);for(const[o,r]of[[22,22],[490,22],[22,234],[490,234]])n(o,r,9);e.fillStyle="#ffffff",e.font='bold 20px "JetBrains Mono", monospace',e.fillText("HC-SR04",214,34),e.font='14px "JetBrains Mono", monospace',e.fillText("VCC  TRIG  ECHO  GND",168,236)}else i==="buck"?(e.fillStyle="#1a5a92",e.fillRect(0,0,512,256),n(24,24,9),n(488,232,9),e.fillStyle="#ffffff",e.font='bold 18px "JetBrains Mono", monospace',e.fillText("LM2596 / 5V 3A BUCK",142,34),e.font='14px "JetBrains Mono", monospace',e.fillText("IN+  IN-",24,230),e.fillText("OUT+ OUT-",390,230)):(e.fillStyle="#b93232",e.fillRect(0,0,512,256),e.strokeStyle="#e5b84b",e.lineWidth=6,e.beginPath(),e.arc(256,128,72,0,Math.PI*2),e.stroke(),e.fillStyle="#ffffff",e.font='bold 18px "JetBrains Mono", monospace',e.fillText("TTP223 TOUCH",188,236));const s=new hs(t);return s.colorSpace=Re,s.anisotropy=4,s}function t_(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#2563d4",t.fillRect(0,0,256,256);const e=t.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,255,255,0.05)"),e.addColorStop(.35,"rgba(255,255,255,0.22)"),e.addColorStop(.7,"rgba(0,0,0,0.12)"),e.addColorStop(1,"rgba(0,0,0,0.04)"),t.fillStyle=e,t.fillRect(0,0,256,256),t.fillStyle="#13203a",t.fillRect(0,28,256,36),t.fillStyle="#ffffff",t.font='bold 18px "JetBrains Mono", monospace',t.fillText("18650 3.7V 2600mAh",24,52),t.font='bold 15px "Roboto Condensed", sans-serif',t.fillText("LI-ION · PROTECTED",58,138);const n=new hs(i);return n.colorSpace=Re,n}function e_(){const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d");t.fillStyle="#1f2633",t.fillRect(0,0,128,128),t.fillStyle="#8b95a5";for(let n=12;n<120;n+=12)for(let s=12;s<120;s+=12)Math.hypot(s-64,n-64)<52&&(t.beginPath(),t.arc(s,n,2.5,0,Math.PI*2),t.fill());t.strokeStyle="#c8d0dc",t.lineWidth=6,t.beginPath(),t.arc(64,64,58,0,Math.PI*2),t.stroke();const e=new hs(i);return e.colorSpace=Re,e}const mt={cream:new kt({color:16052192,roughness:.36,metalness:.04}),creamWarm:new kt({color:15459537,roughness:.42,metalness:.04}),amber:new kt({color:16171079,roughness:.32,metalness:.06}),amberDeep:new kt({color:14918955,roughness:.35,metalness:.08}),navy:new kt({color:1981020,roughness:.4,metalness:.12}),servoBlue:new kt({color:1590136,roughness:.32,metalness:.08}),brass:new kt({color:13936196,roughness:.25,metalness:.85}),gold:new kt({color:15253076,roughness:.22,metalness:.9}),silver:new kt({color:14015459,roughness:.22,metalness:.88}),darkSteel:new kt({color:3883597,roughness:.35,metalness:.72}),darkPlastic:new kt({color:2106671,roughness:.55,metalness:.1}),rubber:new kt({color:1777188,roughness:.82,metalness:.02}),greenTerm:new kt({color:2071160,roughness:.38,metalness:.05}),whiteHorn:new kt({color:16250350,roughness:.3,metalness:.02})};function Ct(i,t,e,n,s,o=3){const r=new St(new Ue(i,t,e,o,n),s.clone());return r.castShadow=!0,r.receiveShadow=!0,r}function ce(i,t,e,n,s){const o=new St(new pn(i,t,e,n),s.clone());return o.castShadow=!0,o.receiveShadow=!0,o}function yi(i=.16){const t=new Gt,e=ce(i,i,i*.65,12,mt.silver);t.add(e);const n=Ct(i*1.15,i*.22,i*.22,.02,mt.darkSteel,1);n.position.y=i*.3;const s=Ct(i*.22,i*.22,i*1.15,.02,mt.darkSteel,1);return s.position.y=i*.3,t.add(n,s),t}function xn(i,t=.22,e=2106671,n=.42){const s=new Gt,o=Ct(i*t,.2,t,.03,new kt({color:e,roughness:.5}),1);o.position.y=.1,s.add(o);const r=new en(.055,n,.055);for(let a=0;a<i;a++){const l=new St(r,mt.gold.clone());l.position.set((a-(i-1)/2)*t,.1+n/2,0),l.castShadow=!0,s.add(l)}return s}function Da(i=.34,t=.78){const e=new Gt,n=ce(i,i,t,18,mt.darkPlastic);n.position.y=t/2;const s=ce(i*.88,i*.88,.04,18,mt.silver);s.position.y=t+.01;const o=Ct(i*.3,t*.92,.06,.01,mt.whiteHorn,1);return o.position.set(0,t/2,i*.96),e.add(n,s,o),e}function Lh(i,t){const e=t/2,n=new ja;return n.absarc(0,0,e,0,Math.PI,!1),n.lineTo(-e,-i),n.absarc(0,-i,e,Math.PI,Math.PI*2,!1),n.lineTo(e,0),n}function n_(){const i=new Gt,t=Ct(8.2,.34,13.8,.14,mt.cream,3);i.add(t);const e=Ct(4.8,.06,8.6,.06,mt.creamWarm,2);e.position.y=.16,i.add(e);const n=[];for(const h of[-1,1]){const u=Ct(.42,.48,12.6,.14,mt.amber,2);u.position.set(h*4.05,.1,0),u.userData.baseX=h*4.05,u.userData.side=h,i.add(u),n.push(u)}const s=[[-3.4,5.6],[3.4,5.6],[-3.4,1.5],[3.4,1.5],[-3.4,-2.5],[3.4,-2.5],[-3.4,-5.8],[3.4,-5.8]],o=[],r=[];for(const[h,u]of s){const d=ce(.22,.22,1.8,6,mt.brass);d.position.set(h,1.05,u),d.userData.baseY=1.05;const f=yi(.16);f.position.set(h,1.98,u),f.userData.baseY=1.98,i.add(d,f),o.push(d),r.push(f)}const a=new Gt;a.position.set(0,.55,-6.75);const l=Ct(.62,1.3,.62,.22,mt.cream,2);l.position.set(0,.55,-.25),l.rotation.x=-.38;const c=Ct(.72,1.15,.72,.28,mt.amber,2);return c.position.set(0,1.48,-.72),c.rotation.x=-.62,a.add(l,c),i.add(a),{group:i,tailPivot:a,rails:n,standoffs:o,screws:r}}function i_(){const i=new Gt,t=Ct(7.8,2.35,11.4,.95,mt.cream,4);t.position.set(0,2.55,-.45),i.add(t);const e=Ct(2.2,.22,9.4,.1,mt.amber,2);e.position.set(0,3.68,-.5),i.add(e);for(const o of[-1,1]){const r=Ct(.55,1.35,8.8,.25,mt.creamWarm,3);r.position.set(o*3.85,2.05,-.4),i.add(r);for(let a=0;a<3;a++){const l=Ct(.14,.55,.34,.05,mt.navy,1);l.position.set(o*4.12,2.1,1.6-a*.9),l.rotation.x=.25,i.add(l)}}const n=ce(.42,.42,.08,16,mt.amberDeep);n.position.set(0,3.79,-3.2),i.add(n);for(const[o,r]of[[-.45,-3.72],[-.16,-3.88],[.16,-3.88],[.45,-3.72]]){const a=ce(.14,.14,.08,12,mt.amberDeep);a.position.set(o,3.79,r),i.add(a)}const s=Ct(5.6,.7,1.2,.3,mt.navy,3);return s.position.set(0,2.05,5.25),i.add(s),i}function Cc(){const i=new Gt,t=Ct(1.22,2.22,2.26,.12,mt.servoBlue,2);i.add(t);const e=Ct(1.26,.24,3.24,.06,mt.servoBlue,2);e.position.y=.56,i.add(e);for(const c of[-1.42,1.42]){const h=yi(.12);h.position.set(0,.7,c),i.add(h)}const n=ce(.56,.58,.48,20,mt.servoBlue);n.position.set(0,1.28,.45);const s=ce(.28,.28,.48,14,mt.servoBlue);s.position.set(0,1.28,-.15),i.add(n,s);const o=ce(.22,.22,.28,16,mt.brass);o.position.set(0,1.62,.45);const r=Ct(.45,.16,1.4,.07,mt.whiteHorn,2);r.position.set(0,1.72,.15);const a=yi(.11);return a.position.set(0,1.82,.45),i.add(o,r,a),[4861467,14034984,16219904].forEach((c,h)=>{const u=ce(.055,.055,.55,8,new kt({color:c,roughness:.5}));u.rotation.x=Math.PI/2,u.position.set((h-1)*.12,-.75,-1.35),i.add(u)}),i}function s_(i){const t=new Gt,e=Lh(In,1.38),n=new Fs(e,{depth:.44,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2,curveSegments:14});n.rotateY(Math.PI/2),n.translate(-.22,0,0);const s=new St(n,mt.cream.clone());s.castShadow=!0,s.receiveShadow=!0,t.add(s);const o=Ct(.08,In*.56,.44,.04,mt.amber,2);o.position.set(i*.25,-In*.5,0),t.add(o);const r=ce(.24,.24,.86,12,mt.brass);r.rotation.z=Math.PI/2,r.position.set(0,0,0),t.add(r);const a=ce(.24,.24,1.48,12,mt.brass);return a.rotation.z=Math.PI/2,a.position.set(i*.08,-In,0),t.add(a),t}function o_(i){const t=new Gt,e=As-.96,n=Lh(e,.86),s=new Fs(n,{depth:.38,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2,curveSegments:14});s.rotateY(Math.PI/2),s.translate(-.19,0,0);const o=new St(s,mt.navy.clone());o.castShadow=!0,o.receiveShadow=!0,t.add(o);const r=Ct(.94,.74,1.38,.26,mt.rubber,3);r.position.set(0,-As+.37,.14),t.add(r);const a=Ct(.58,.22,.3,.08,mt.amber,2);a.position.set(0,-As+.25,.74),t.add(a);const l=yi(.15);return l.rotation.z=i>0?-Math.PI/2:Math.PI/2,l.position.set(i*.28,0,0),t.add(l),t}function r_(){const i=new Gt,t=Ct(4.8,.2,2.6,.06,new kt({map:ds("pca9685"),roughness:.42}),2);i.add(t);const e=[];for(const[l,c]of[[-2.15,-1.05],[2.15,-1.05],[-2.15,1.05],[2.15,1.05]]){const h=yi(.13);h.position.set(l,.14,c),h.userData.baseY=.14,i.add(h),e.push(h)}const n=Ct(.82,.68,1.16,.08,mt.greenTerm,2);n.position.set(-1.85,.44,0),i.add(n);for(const l of[-.28,.28]){const c=yi(.14);c.position.set(-1.85,.79,l),i.add(c)}const s=Da(.32,.75);s.position.set(-1.1,.1,-.55),i.add(s);const o=Ct(.75,.14,.55,.02,mt.darkPlastic,1);o.position.set(.25,.16,-.35),i.add(o);const r=[];for(let l=0;l<4;l++){const c=new Gt,h=-.3+l*.88,u=xn(4,.18,16171079,.36);u.position.set(h,.1,.45);const d=xn(4,.18,13187899,.36);d.position.set(h,.1,.68);const f=xn(4,.18,2106671,.36);f.position.set(h,.1,.91),c.add(u,d,f),i.add(c),r.push(c)}const a=xn(6,.18,2106671,.38);return a.rotation.y=Math.PI/2,a.position.set(2.25,.1,0),i.add(a),{group:i,screws:e,headerBanks:r}}function a_(){const i=new Gt,t=Ct(5.2,.2,2.3,.06,new kt({map:ds("stm32"),roughness:.4}),2);i.add(t);const e=Ct(.88,.16,.88,.03,mt.darkPlastic,1);e.position.set(0,.16,0),e.rotation.y=Math.PI/4;const n=Ct(1.04,.06,1.04,.02,mt.silver,1);n.position.set(0,.12,0),n.rotation.y=Math.PI/4,i.add(n,e);const s=Ct(.45,.16,.24,.08,mt.silver,2);s.position.set(-.95,.18,.35);const o=ce(.08,.08,.36,10,mt.silver);o.rotation.z=Math.PI/2,o.position.set(-.95,.18,-.35),i.add(s,o);for(const d of[-.25,.25]){const f=Ct(.42,.28,.22,.04,mt.amber,1);f.position.set(1.35,.24,d),i.add(f)}const r=Ct(.38,.12,.38,.03,mt.silver,1);r.position.set(.85,.16,0);const a=ce(.1,.1,.14,12,mt.whiteHorn);a.position.set(.85,.24,0),i.add(r,a);const l=Ct(.65,.32,.78,.06,mt.silver,2);l.position.set(-2.45,.24,0);const c=xn(18,.22,2106671,.38);c.position.set(0,.1,-.95);const h=xn(18,.22,2106671,.38);h.position.set(0,.1,.95);const u=xn(4,.2,2106671,.38);return u.rotation.y=Math.PI/2,u.position.set(2.4,.1,0),i.add(l,c,h,u),i}function l_(){const i=new Gt,t=Ct(5.4,.22,2.8,.07,new kt({map:ds("esp32"),roughness:.42}),2);i.add(t);const e=Ct(1.75,.34,1.75,.06,mt.silver,2);e.position.set(.9,.28,0),i.add(e);const n=Ct(.5,.12,.5,.02,mt.darkPlastic,1);n.position.set(-1.35,.16,.2);const s=Ct(.55,.16,.42,.02,mt.darkPlastic,1);s.position.set(-.6,.18,-.55),i.add(n,s);for(const l of[-.75,.75]){const c=Ct(.36,.16,.28,.03,mt.silver,1);c.position.set(-2.15,.18,l),i.add(c)}const o=Ct(.7,.34,.84,.07,mt.silver,2);o.position.set(-2.5,.26,0);const r=xn(15,.26,2106671,.4);r.position.set(0,.11,-1.18);const a=xn(15,.26,2106671,.4);return a.position.set(0,.11,1.18),i.add(o,r,a),i}function c_(){const i=new Gt,t=Ct(6.4,3.8,1.8,.55,mt.cream,4);i.add(t);const e=Ct(5.2,1.55,.75,.35,mt.creamWarm,3);e.position.set(0,-1.05,.65),i.add(e);const n=new ja;n.moveTo(-.55,0),n.quadraticCurveTo(-.7,1.35,0,1.95),n.quadraticCurveTo(.7,1.35,.55,0),n.closePath();const s=new Fs(n,{depth:.5,bevelEnabled:!0,bevelThickness:.14,bevelSize:.14,bevelSegments:3}),o=new Gt,r=new St(s,mt.cream.clone());r.castShadow=!0;const a=Ct(.55,1.15,.16,.15,mt.amber,2);a.position.set(0,.9,.54),o.add(r,a),o.position.set(2.55,1.6,-.25),o.rotation.z=-.24;const l=new Gt,c=new St(s,mt.cream.clone());c.castShadow=!0;const h=Ct(.55,1.15,.16,.15,mt.amber,2);h.position.set(0,.9,.54),l.add(c,h),l.position.set(-2.55,1.6,-.25),l.rotation.z=.24,i.add(o,l);const u=Qg(),d=Ct(4.5,2.35,.3,.14,mt.darkPlastic,2);d.position.set(0,.45,.85);const f=new St(new ls(3.95,1.98),new ii({map:u.texture}));f.position.set(0,.45,1.01);const g=Ct(4.3,2.25,.15,.04,mt.servoBlue,1);g.position.set(0,.45,-.82),i.add(d,f,g);for(const[x,m]of[[-1.9,1.35],[1.9,1.35],[-1.9,-.45],[1.9,-.45]]){const p=yi(.11);p.rotation.x=Math.PI/2,p.position.set(x,m,1),i.add(p)}return{group:i,earL:o,earR:l,oledFace:u,oledScreen:f}}function h_(){const i=new Gt,t=Ct(4.4,1.5,.22,.05,new kt({map:ds("hcsr04"),roughness:.42}),2);i.add(t);const e=e_();for(const l of[-1,1]){const c=ce(.58,.58,.95,24,mt.silver);c.rotation.x=Math.PI/2,c.position.set(l*1.25,0,.48);const h=new St(new qo(.49,20),new ii({map:e}));h.position.set(l*1.25,0,.96),i.add(c,h)}const n=Ct(.75,.28,.22,.1,mt.silver,2);n.position.set(0,.48,.18),i.add(n);const s=xn(4,.22,2106671,.36);s.rotation.x=-Math.PI/2,s.position.set(0,-.62,-.15),i.add(s);const o=new Zo(4.2,22,24,1,!0);o.translate(0,-11,0),o.rotateX(-Math.PI/2);const r=new ii({color:15297357,transparent:!0,opacity:.22,side:cn,depthWrite:!1}),a=new St(o,r);return a.position.set(0,0,.95),a.userData.isCone=!0,a.visible=!1,i.add(a),{group:i,beamCone:a}}function d_(){const i=new Gt,t=Ct(1.6,.2,1.6,.06,new kt({map:ds("ttp223"),roughness:.4}),2),e=ce(.55,.55,.06,20,mt.gold);e.position.y=.11;const n=Ct(.28,.1,.2,.02,mt.darkPlastic,1);return n.position.set(0,.12,.55),i.add(t,e,n),i}function u_(){const i=new Gt,t=new Gt;t.position.set(-3.2,0,1.8),t.userData.basePos=t.position.clone();const e=ce(.66,.66,.92,24,mt.darkPlastic);e.position.set(0,.68,0);const n=ce(.52,.52,.04,20,mt.darkSteel);n.position.set(0,1.15,0);const s=ce(.13,.13,.06,12,mt.rubber);s.position.set(0,1.16,0),t.add(e,n,s);const o=new Gt;o.position.set(3.2,0,4.1),o.userData.basePos=o.position.clone();const r=new kt({color:14690344,emissive:0,emissiveIntensity:0,roughness:.18,metalness:.05}),a=new St(new Ki(.42,18,18),r);a.position.set(0,.8,0);const l=ce(.46,.46,.26,18,r);l.position.set(0,.54,0);const c=ce(.48,.52,.25,16,mt.darkPlastic);c.position.set(0,.35,0);const h=Ct(.22,.22,.65,.08,new kt({color:14600348,roughness:.5}),2);h.position.set(-.55,.35,-.5);const u=Ct(.24,.24,.07,.02,new kt({color:13183530}),1);u.position.set(-.55,.35,-.65);const d=Ct(.24,.24,.07,.02,new kt({color:13183530}),1);d.position.set(-.55,.35,-.52);const f=Ct(.24,.24,.07,.02,new kt({color:7028251}),1);return f.position.set(-.55,.35,-.39),o.add(a,l,c,h,u,d,f),i.add(t,o),{group:i,ledMat:r,buzzerSub:t,ledSub:o}}function f_(){const i=new Gt,t=Ct(4.35,1.55,7.25,.18,mt.darkPlastic,3);t.position.set(0,2.52,-3.6),t.userData.baseY=2.52,i.add(t);const e=new kt({map:t_(),roughness:.28,metalness:.12}),n=[];for(const g of[-1.02,1.02]){const x=new Gt,m=ce(.9,.9,6.5,22,e);m.rotation.x=Math.PI/2;const p=ce(.45,.45,.14,16,mt.silver);p.rotation.x=Math.PI/2,p.position.set(0,0,3.28);const T=ce(.84,.84,.08,18,mt.whiteHorn);T.rotation.x=Math.PI/2,T.position.set(0,0,3.24),x.add(m,p,T),x.position.set(g,2.84,-3.6),x.userData.baseY=2.84,i.add(x),n.push(x)}const s=new Gt,o=Ct(2.5,.18,1.8,.05,new kt({map:ds("buck"),roughness:.42}),2),r=Ct(.82,.56,.82,.08,mt.darkSteel,2);r.position.set(.1,.36,.15);const a=Ct(.48,.48,.36,.04,mt.servoBlue,1);a.position.set(-.68,.32,-.45);const l=ce(.11,.11,.1,12,mt.brass);l.position.set(-.68,.58,-.45);const c=Da(.24,.55);c.position.set(.82,.09,-.48);const h=Da(.24,.55);h.position.set(.82,.09,.48),s.add(o,r,a,l,c,h),s.position.set(-2.45,.36,-4.15),s.userData.baseY=.36,i.add(s);const u=new Gt;u.position.set(-3.75,.44,-1.8),u.userData.baseY=.44;const d=Ct(.82,.52,1.42,.08,mt.darkPlastic,2),f=Ct(.42,.35,.45,.06,mt.silver,1);return f.position.set(0,.34,.18),u.add(d,f),i.add(u),{group:i,holder:t,cells:n,buckGroup:s,swGroup:u,swKnob:f}}function p_(){const i=new Gt,t={},e=[{id:"wire_i2c_driver",strands:[{color:16032353,offset:[.09,0,0]},{color:2792847,offset:[-.09,0,0]}],pts:[[.5,2.05,.4],[.85,1.4,1.8],[.4,.72,3]]},{id:"wire_i2c_oled",strands:[{color:16032353,offset:[.09,0,0]},{color:2792847,offset:[-.09,0,0]}],pts:[[-.5,2.05,.4],[-.4,2.15,3.5],[0,1.65,5.95]]},{id:"wire_us",strands:[{color:14034984,offset:[-.15,0,0]},{color:3835647,offset:[-.05,0,0]},{color:16171079,offset:[.05,0,0]},{color:2106671,offset:[.15,0,0]}],pts:[[.9,2.05,.8],[1.65,1.5,3.8],[.8,.32,6.7]]},{id:"wire_touch",strands:[{color:15087942,offset:[-.06,0,0]},{color:2106671,offset:[.06,0,0]}],pts:[[-.9,2.05,.8],[-1.2,2.85,3.6],[0,3.25,6.1]]},{id:"wire_buzzer",strands:[{color:10182117,offset:[0,0,-.06]},{color:2106671,offset:[0,0,.06]}],pts:[[-1,2.05,-.2],[-2.5,1.5,.8],[-3.2,.9,1.8]]},{id:"wire_led",strands:[{color:16760331,offset:[0,0,-.06]},{color:2106671,offset:[0,0,.06]}],pts:[[1,2.05,.2],[2.4,1.4,2.2],[3.2,.7,4.1]]},{id:"wire_power",strands:[{color:14034984,offset:[-.09,0,0]},{color:2106671,offset:[.09,0,0]}],pts:[[-2.5,.72,-4],[-2.6,.95,-.5],[-1.9,.8,3.2]]}];for(const l of e){const c=new Gt;for(const d of l.strands){const f=l.pts.map(p=>new A(p[0]+d.offset[0],p[1]+d.offset[1],p[2]+d.offset[2])),g=new Ca(f),x=new Bo(g,22,.055,8,!1),m=new St(x,new kt({color:d.color,roughness:.45}));m.castShadow=!0,m.userData.isWireTube=!0,m.userData.fullDrawCount=x.index?x.index.count:x.attributes.position.count,c.add(m)}const h=l.strands.length*.14+.08,u=[{pt:l.pts[0],role:"start"},{pt:l.pts[l.pts.length-1],role:"end"}];for(const{pt:d,role:f}of u){const g=Ct(h,.28,.28,.04,mt.darkPlastic,1);g.position.set(...d),g.userData.plugRole=f,c.add(g)}c.userData={wireId:l.id},i.add(c),t[l.id]=c}const n=new Gt,s=[16032353,2792847,14034984,3835647,16171079,10182117,15087942,2106671],o=.36,r=6.6;s.forEach((l,c)=>{const h=(c-(s.length-1)/2)*o,u=Math.sin(c*.85)*.14,d=new Ca([new A(-r/2,.08,h),new A(-r*.18,.08,h+u),new A(r*.18,.08,h-u),new A(r/2,.08,h)]),f=new St(new Bo(d,20,.065,8,!1),new kt({color:l,roughness:.45}));f.castShadow=!0,n.add(f)});const a=s.length*o+.12;for(const l of[-r/2,r/2]){const c=Ct(.54,.28,a,.05,mt.darkPlastic,1);c.position.set(l,.14,0),n.add(c);for(let h=0;h<s.length;h++){const u=(h-(s.length-1)/2)*o,d=Ct(.24,.05,.05,.01,mt.gold,1);d.position.set(l+(l<0?-.34:.34),.14,u),n.add(d)}}return n.visible=!1,i.add(n),{wiresGroup:i,wireGroups:t,matHarness:n}}function m_(){const i=new Gt,t=Ct(1.65,.32,.92,.08,mt.navy,2);t.position.set(0,-.46,0);const e=Ct(1.88,1.05,.88,.18,mt.darkSteel,3);e.position.set(0,.08,0);const n=Ct(1.72,.14,.72,.05,mt.amber,2);n.position.set(0,.62,0);const s=Ct(1.7,.88,.12,.03,mt.servoBlue,1);s.position.set(0,.06,-.48);const o=Ct(.95,.18,.18,.02,mt.darkPlastic,1);o.position.set(0,-.22,-.52);const r=ce(.47,.51,.42,28,mt.darkPlastic);r.rotation.x=Math.PI/2,r.position.set(0,.08,.54);const a=ce(.43,.43,.07,28,mt.gold);a.rotation.x=Math.PI/2,a.position.set(0,.08,.74);const l=ce(.36,.39,.18,28,mt.darkSteel);l.rotation.x=Math.PI/2,l.position.set(0,.08,.78);const c=new kt({color:730432,emissive:671074,emissiveIntensity:.45,roughness:.08,metalness:.92}),h=new St(new Ki(.31,24,16,0,Math.PI*2,0,Math.PI*.42),c);h.rotation.x=Math.PI/2,h.position.set(0,.08,.74);const u=new St(new qo(.08,16),new ii({color:9684477,transparent:!0,opacity:.65}));u.position.set(.11,.19,.98);const d=new kt({color:4132888,emissive:16723532,emissiveIntensity:.55,roughness:.2,metalness:.1}),f=[[-.64,.28],[.64,.28],[-.64,-.14],[.64,-.14]];for(const[M,y]of f){const U=ce(.11,.12,.08,14,mt.darkPlastic);U.rotation.x=Math.PI/2,U.position.set(M,y,.45);const C=new St(new Ki(.08,12,12),d);C.position.set(M,y,.48),i.add(U,C)}const g=new kt({color:16171079,emissive:16171079,emissiveIntensity:.8,roughness:.18,metalness:.1}),x=new St(new Ki(.095,12,12),g);x.position.set(.62,.69,.16);const m=new Zo(5.6,18,32,1,!0);m.translate(0,-9,0),m.rotateX(-Math.PI/2);const p=new ii({color:16633954,transparent:!0,opacity:.16,side:cn,depthWrite:!1}),T=new St(m,p);return T.position.set(0,.08,.96),T.userData.isCone=!0,T.visible=!1,i.add(t,e,n,s,o,r,a,l,h,u,x,T),{group:i,fovCone:T,statusLedMat:g,irMat:d}}const is=i=>Math.max(0,Math.min(1,i)),Zn=i=>1-Math.pow(1-is(i),3),Rc=i=>{const t=is(i);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},Pn=i=>{const t=is(i),e=1.70158;return 1+(e+1)*Math.pow(t-1,3)+e*Math.pow(t-1,2)},_e=(i,t,e)=>is((i-t)/Math.max(1e-4,e-t));function Qe(i,t,e){return i+(t-i)*e}const Dn=.16;function Kn(i,t=Dn){i.updateMatrixWorld(!0);const e=new kn,n=new kn;if(i.traverse(s=>{var o;!s.isMesh||!s.visible||(o=s.userData)!=null&&o.isCone||(s.geometry.boundingBox||s.geometry.computeBoundingBox(),n.copy(s.geometry.boundingBox).applyMatrix4(s.matrixWorld),e.union(n))}),!e.isEmpty()){const s=t-e.min.y;return i.position.y+=s,i.updateMatrixWorld(!0),s}return 0}function g_(){const i=new Gt,t=new Gt;t.position.set(0,Xe,0),i.add(t);const e={},{group:n,tailPivot:s,rails:o,standoffs:r,screws:a}=n_();n.userData={partId:"chassis",step:2,assembledPos:new A(0,0,0),matPos:new A(-14.8,0,-3.5),explodeOffset:new A(0,-.7,0)},t.add(n),e.chassis=n;const l=new Gt,c=[{key:"fl",x:4.35,z:4.8,side:1},{key:"fr",x:-4.35,z:4.8,side:-1},{key:"rl",x:4.35,z:-4.8,side:1},{key:"rr",x:-4.35,z:-4.8,side:-1}],h=[];for(const v of c){const L=Cc();L.rotation.z=v.side>0?-Math.PI/2:Math.PI/2;const H=v.x-v.side*.65;L.position.set(H,-.15,v.z),L.userData.baseX=H,L.userData.basePos=L.position.clone(),L.userData.baseRot=L.rotation.clone(),L.userData.side=v.side,l.add(L),h.push(L)}l.userData={partId:"servos_hip",step:2,assembledPos:new A(0,0,0),matPos:new A(-3.2,0,.4),explodeOffset:new A(0,.35,0)},t.add(l),e.servos_hip=l;const u=new Gt,d={};for(const v of c){const L=new Gt,H=v.x+v.side*.45;L.position.set(H,-.15,v.z),L.userData.baseX=H,L.userData.basePos=L.position.clone(),L.userData.baseRot=L.rotation.clone(),L.userData.side=v.side;const Z=new Gt,V=s_(v.side);Z.add(V);const ut=Cc();ut.scale.setScalar(.76),ut.rotation.z=v.side>0?-Math.PI/2:Math.PI/2,ut.position.set(-v.side*.88,-In,0),Z.add(ut);const rt=new Gt,vt=v.side*.62;rt.position.set(vt,-In,0),rt.userData.baseX=vt,rt.userData.side=v.side;const Wt=o_(v.side);rt.add(Wt),Z.add(rt),L.add(Z),u.add(L),d[v.key]={hipPivot:L,thighGroup:Z,shinGroup:rt}}u.userData={partId:"legs",step:2,assembledPos:new A(0,0,0),matPos:new A(-3.2,0,9.5),explodeOffset:new A(0,-1.2,0)},t.add(u),e.legs=u;const{group:f,screws:g,headerBanks:x}=r_();f.position.set(0,.48,3.2),f.userData={partId:"driver",step:3,assembledPos:new A(0,.48,3.2),matPos:new A(6.5,0,-9.8),explodeOffset:new A(0,1.8,0)},t.add(f),e.driver=f;const m=new Gt,p=a_(),T=l_();T.visible=!1,m.add(p,T),m.rotation.y=Math.PI/2,m.position.set(0,1.95,-.2),m.userData={partId:"controller",step:3,assembledPos:new A(0,1.95,-.2),matPos:new A(15.5,0,-9.5),explodeOffset:new A(0,2.8,0)},t.add(m),e.controller=m;const M=new Gt;M.position.set(0,1.45,6.4);const{group:y,earL:U,earR:C,oledFace:R,oledScreen:N}=c_();y.userData={partId:"oled",step:4,assembledPos:new A(0,0,0),matPos:new A(15.5,0,-.5),explodeOffset:new A(0,1.5,2)},M.add(y),e.oled=y;const{group:E,beamCone:S}=h_();E.position.set(0,-1.05,.95),E.userData={partId:"ultrasonic",step:4,assembledPos:new A(0,-1.05,.95),matPos:new A(15.5,0,8.8),explodeOffset:new A(0,.2,2.8)},M.add(E),e.ultrasonic=E;const I=d_();I.position.set(0,1.96,-.38),I.userData={partId:"touch",step:4,assembledPos:new A(0,1.96,-.38),matPos:new A(6.5,0,9.8),explodeOffset:new A(0,2.9,1.2)},M.add(I),e.touch=I;const{group:z,fovCone:k,statusLedMat:B,irMat:Q}=m_();z.position.set(0,2.38,.38),z.userData={partId:"camera",step:4,assembledPos:new A(0,2.38,.38),matPos:new A(6.5,0,-2.5),explodeOffset:new A(0,3.2,2.4)};const X=new Me;X.position.set(0,.08,1.05),z.add(X),M.add(z),e.camera=z,t.add(M);const{group:nt,ledMat:q,buzzerSub:pt,ledSub:xt}=u_();nt.userData={partId:"audio_led",step:4,assembledPos:new A(0,0,0),matPos:new A(6.5,0,3.8),explodeOffset:new A(0,1.9,0)},t.add(nt),e.audio_led=nt;const{group:Et,holder:Bt,cells:Kt,buckGroup:j,swGroup:ct,swKnob:wt}=f_();Bt.userData.basePos=Bt.position.clone(),Kt.forEach(v=>v.userData.basePos=v.position.clone()),j.userData.basePos=j.position.clone(),ct.userData.basePos=ct.position.clone(),Et.userData={partId:"power",step:3,assembledPos:new A(0,0,0),matPos:new A(-3.2,0,-8.2),explodeOffset:new A(0,3.4,-.8)},t.add(Et),e.power=Et;const{wiresGroup:dt,wireGroups:Pt,matHarness:Ht}=p_();dt.userData={partId:"wires",step:3,assembledPos:new A(0,0,0),matPos:new A(-14.8,0,9.5),explodeOffset:new A(0,2.2,0)},t.add(dt),e.wires=dt;const Ot=i_();Ot.userData={partId:"shell",step:4,isShell:!0,assembledPos:new A(0,0,0),matPos:new A(0,0,0),explodeOffset:new A(0,4.2,0)},t.add(Ot),e.shell=Ot,i.traverse(v=>{v.isMesh&&v.material&&(v.userData.origMat={opacity:v.material.opacity??1,transparent:!!v.material.transparent,emissive:v.material.emissive?v.material.emissive.clone():null,emissiveIntensity:v.material.emissiveIntensity??0})});let te=0;const K={bodyY:Xe,bodyPitch:0,bodyRoll:0,bodyYaw:0,tailWag:0,headPitch:0,headYaw:0,earWiggle:0,joints:{fl:{hipRad:0,kneeRad:0},fr:{hipRad:0,kneeRad:0},rl:{hipRad:0,kneeRad:0},rr:{hipRad:0,kneeRad:0}}};function ht(v){p.visible=v==="stm32",T.visible=v==="esp32"}function P(v){q.emissive.setHex(v?16722474:0),q.emissiveIntensity=v?2:0}function Rt(v,L=120){if(S.visible=v,v){const H=Math.max(4,Math.min(28,L*.42));S.scale.set(H/22,H/22,H/22)}}function lt(v,L=!1){k.visible=v,k.material.color.setHex(L?3126159:16633954),k.material.opacity=L?.2:.14,B.color.setHex(L?3126159:16171079),B.emissive.setHex(L?3126159:16171079),B.emissiveIntensity=L?1.8:.85,Q.emissiveIntensity=v||L?1.35:.45}let Mt=null;function J(v){v?(Mt={fov:k.visible,beam:S.visible},k.visible=!1,S.visible=!1):Mt&&(k.visible=Mt.fov,S.visible=Mt.beam,Mt=null)}function _t(v,L=.016,H=!1){const Z=H?1:1-Math.exp(-12*Math.max(.001,L));K.bodyY=Qe(K.bodyY,v.bodyY,Z),K.bodyPitch=Qe(K.bodyPitch,v.bodyPitch,Z),K.bodyRoll=Qe(K.bodyRoll,v.bodyRoll,Z),K.bodyYaw=Qe(K.bodyYaw,v.bodyYaw,Z),K.tailWag=Qe(K.tailWag,v.tailWag,Z),K.headPitch=Qe(K.headPitch,v.headPitch,Z),K.headYaw=Qe(K.headYaw,v.headYaw,Z),K.earWiggle=Qe(K.earWiggle,v.earWiggle,Z),t.position.y=K.bodyY,t.rotation.set(K.bodyPitch,K.bodyYaw,K.bodyRoll),s.rotation.z=K.tailWag,M.rotation.set(K.headPitch,K.headYaw,0),U.rotation.z=-.24-K.earWiggle,C.rotation.z=.24+K.earWiggle;for(const[rt,vt]of Object.entries(v.joints)){const Wt=d[rt],it=K.joints[rt];!Wt||!it||(it.hipRad=Qe(it.hipRad,vt.hipRad,Z),it.kneeRad=Qe(it.kneeRad,vt.kneeRad,Z),Wt.thighGroup.rotation.x=it.hipRad,Wt.shinGroup.rotation.x=it.kneeRad)}i.updateMatrixWorld(!0);const V=new A;let ut=1/0;for(const rt of Object.values(d))V.set(0,-4.6,.14),rt.shinGroup.localToWorld(V),V.y<ut&&(ut=V.y),V.set(0,-In-.55,0),rt.thighGroup.localToWorld(V),V.y<ut&&(ut=V.y);V.set(0,-.95,0),t.localToWorld(V),V.y<ut&&(ut=V.y),Number.isFinite(ut)&&ut<.02&&(t.position.y+=.02-ut)}function ot(){n.rotation.set(0,0,0),o.forEach(v=>v.position.x=v.userData.baseX),r.forEach(v=>v.position.y=v.userData.baseY),a.forEach(v=>{v.position.y=v.userData.baseY,v.rotation.y=0}),h.forEach(v=>{v.position.copy(v.userData.basePos),v.rotation.copy(v.userData.baseRot)});for(const v of Object.values(d))v.hipPivot.position.copy(v.hipPivot.userData.basePos),v.hipPivot.rotation.copy(v.hipPivot.userData.baseRot),v.shinGroup.position.x=v.shinGroup.userData.baseX;f.rotation.set(0,0,0),g.forEach(v=>{v.position.y=v.userData.baseY,v.rotation.y=0}),m.rotation.set(0,Math.PI/2,0),Bt.position.copy(Bt.userData.basePos),Kt.forEach(v=>v.position.copy(v.userData.basePos)),j.position.copy(j.userData.basePos),ct.position.copy(ct.userData.basePos),wt.position.z=.18,pt.position.copy(pt.userData.basePos),xt.position.copy(xt.userData.basePos);for(const v of Object.values(Pt))v.visible=!0,v.traverse(L=>{L.userData.isWireTube&&L.geometry&&L.geometry.setDrawRange(0,1/0),L.userData.plugRole&&L.scale.setScalar(1)});Ht.visible=!1}function w({stepNum:v,isMatLayout:L,explodeAmt:H,highlightPartId:Z,highlightWireId:V,animPhase:ut,isPlaying:rt=!1,shellXray:vt=!1,dt:Wt=.016}){const it=1-Math.exp(-8.5*Math.max(.001,Wt));if(te=Qe(te,H,it),ot(),L){t.position.set(0,0,0),t.rotation.set(0,0,0),M.position.set(0,0,0),M.rotation.set(0,0,0),s.rotation.set(0,0,0);for(const D of Object.values(d))D.thighGroup.rotation.set(0,0,0),D.shinGroup.rotation.set(0,0,0)}else M.position.set(0,1.45,6.4);for(const[D,at]of Object.entries(e)){const G=at.userData;if(L)at.visible=!G.isShell,at.position.copy(G.matPos);else{at.visible=G.step<=v;const W=G.assembledPos.clone().addScaledVector(G.explodeOffset,te);at.position.copy(W)}}if(L){m.rotation.set(0,0,0);for(const W of Object.values(Pt))W.visible=!1;Ht.visible=!0;const D=[[-2.2,0,-1.9],[1.8,0,-1.9],[-2.2,0,1.9],[1.8,0,1.9]];h.forEach((W,gt)=>{const[et,Nt,Ft]=D[gt];W.position.set(et,Nt,Ft),W.rotation.set(0,0,-Math.PI/2)}),["fl","fr","rl","rr"].forEach((W,gt)=>{const et=d[W];et.hipPivot.position.set(-4.2,0,-3+gt*2),et.hipPivot.rotation.set(0,0,Math.PI/2),et.thighGroup.rotation.set(0,0,0),et.shinGroup.rotation.set(-.32,0,0)}),Bt.position.set(1.4,.775,0),Kt[0].position.set(.38,1.095,0),Kt[1].position.set(2.42,1.095,0),j.position.set(-2.5,.09,-1.2),ct.position.set(-2.5,.26,1.4),pt.position.set(-1.1,0,0),xt.position.set(1.1,0,0),i.updateMatrixWorld(!0);for(const W of["chassis","wires","driver","camera","touch","controller","oled","ultrasonic"])Kn(e[W],Dn);h.forEach(W=>Kn(W,Dn)),Object.values(d).forEach(W=>Kn(W.hipPivot,Dn));const G=Kn(Bt,Dn);Kt.forEach(W=>{W.position.y+=G}),Kn(j,Dn),Kn(ct,Dn),Kn(pt,Dn),Kn(xt,Dn)}let Tt=-1,zt=null,Vt=null,At=null;if(!L&&(rt||ut<.999)){const D=is(ut);if(v===2){const at=Zn(_e(D,0,.22));n.position.y+=(1-at)*2.8,o.forEach(Ft=>{Ft.position.x=Ft.userData.baseX+Ft.userData.side*(1-at)*1.6});const G=_e(D,.16,.42);r.forEach((Ft,ne)=>{const Yt=Pn(_e(G,ne*.05,ne*.05+.45));Ft.position.y=Ft.userData.baseY+(1-Yt)*2.2}),a.forEach((Ft,ne)=>{const Yt=Zn(_e(G,ne*.05+.12,ne*.05+.55));Ft.position.y=Ft.userData.baseY+(1-Yt)*2.4,Ft.rotation.y=(1-Yt)*Math.PI*2});const W=_e(D,.36,.62);h.forEach((Ft,ne)=>{const Yt=Pn(_e(W,ne*.12,ne*.12+.5));Ft.position.x=Ft.userData.baseX+Ft.userData.side*(1-Yt)*2.4});const gt=_e(D,.56,.82),et=_e(D,.72,.96);Object.values(d).forEach((Ft,ne)=>{const Yt=Pn(_e(gt,ne*.12,ne*.12+.52));Ft.hipPivot.position.x=Ft.hipPivot.userData.baseX+Ft.hipPivot.userData.side*(1-Yt)*2.5;const Pe=Pn(_e(et,ne*.12,ne*.12+.52));Ft.shinGroup.position.x=Ft.shinGroup.userData.baseX+Ft.shinGroup.userData.side*(1-Pe)*2});const Nt=_e(D,.88,1);Nt>0&&(At={flex:Math.sin(Nt*Math.PI*2)*.12}),Tt=D<.38?0:D<.65?1:2}else if(v===3){const at=Zn(_e(D,0,.25));f.position.y+=(1-at)*2.8,f.rotation.x=(1-at)*.18;const G=Pn(_e(D,.18,.44));m.position.y+=(1-G)*3;const W=Zn(_e(D,.34,.56));Bt.position.y=Bt.userData.baseY+(1-W)*2.5,Kt.forEach((ne,Yt)=>{const Pe=Pn(_e(D,.42+Yt*.08,.62+Yt*.08));ne.position.y=ne.userData.baseY+(1-Pe)*2.2});const gt=Zn(_e(D,.48,.68));j.position.y=j.userData.baseY+(1-gt)*2;const et=Rc(_e(D,.64,.78));wt.position.z=Qe(-.22,.18,et);const Nt=_e(D,.62,1),Ft=["wire_i2c_driver","wire_i2c_oled","wire_us","wire_touch","wire_buzzer","wire_led","wire_power"];if(Nt>0){const ne=1/Ft.length,Yt=Math.min(Ft.length-1,Math.floor(Nt/ne));zt=Ft[Yt],Ft.forEach((Pe,sn)=>{const us=Pt[Pe];if(!us)return;const zn=is((Nt-sn*ne)/ne),bn=Rc(zn);us.traverse(Ze=>{if(Ze.userData.isWireTube&&Ze.geometry){const ks=Math.floor(Ze.userData.fullDrawCount*bn);Ze.geometry.setDrawRange(0,ks)}Ze.userData.plugRole==="start"?Ze.scale.setScalar(zn>.02?Math.min(1,zn*6):.001):Ze.userData.plugRole==="end"&&Ze.scale.setScalar(zn>.82?Math.min(1,(zn-.82)*6):.001)})})}Tt=D<.28?0:D<.56?1:2}else if(v===4){const at=Pn(_e(D,0,.28));y.position.z+=(1-at)*2.8,U.rotation.z=-.24-Math.sin(at*Math.PI)*.2,C.rotation.z=.24+Math.sin(at*Math.PI)*.2;const G=Pn(_e(D,.22,.44));E.position.z+=(1-G)*2.4;const W=Zn(_e(D,.36,.54));I.position.y+=(1-W)*2.2;const gt=Pn(_e(D,.46,.72));z.position.y+=(1-gt)*3,z.position.z+=(1-gt)*1.4;const et=Zn(_e(D,.68,.9));Ot.position.y+=(1-et)*4.2;const Nt=Zn(_e(D,.6,.85));nt.position.y+=(1-Nt)*1.8,D>.72&&(Vt=!0);const Ft=_e(D,.76,1);Ft>0&&(At={headYaw:Math.sin(Ft*Math.PI*2)*.34,tailWag:Math.sin(Ft*Math.PI*5)*.45}),Tt=D<.45?0:D<.72?1:2}}const ee=V||zt,$t=!!Z,se=!!ee;for(const[D,at]of Object.entries(e)){if(D==="wires"&&se)continue;const G=$t&&D===Z,W=$t&&!G||se,gt=at.userData.isShell&&vt;at.traverse(et=>{if(!et.isMesh||!et.userData.origMat||et===S||et===k||et===N)return;const Nt=et.userData.origMat;gt?(et.material.transparent=!0,et.material.opacity=.24,et.material.depthWrite=!1,et.material.emissive&&(et.material.emissiveIntensity=0)):W?(et.material.transparent=!0,et.material.opacity=.22,et.material.depthWrite=!0,et.material.emissive&&(et.material.emissiveIntensity=0)):(et.material.transparent=Nt.transparent,et.material.opacity=Nt.opacity,et.material.depthWrite=!0,et.material.emissive&&(et.material.emissive.copy(G?new Zt(16633954):Nt.emissive),et.material.emissiveIntensity=G?.35:Nt.emissiveIntensity))})}if(v===3&&(rt||ut<.999)&&ut<.4){const D=Math.min(3,Math.floor(ut/.4*4));x.forEach((at,G)=>{at.traverse(W=>{W.isMesh&&W.material&&W.material.emissive&&(W.material.emissive.setHex(G===D?16633954:0),W.material.emissiveIntensity=G===D?.5:0)})})}for(const[D,at]of Object.entries(Pt)){const G=!se||D===ee;at.traverse(W=>{!W.isMesh||!W.userData.origMat||(W.material.transparent=!G,W.material.opacity=G?1:.14,W.material.emissive&&(W.material.emissive.setHex(se&&D===ee?16633954:0),W.material.emissiveIntensity=se&&D===ee?.55:0))})}return{activeTaskIndex:Tt,activeAutoWireId:zt,stepSelfTestLed:Vt,stepSelfTestPose:At}}return{root:i,bodyRoot:t,partGroups:e,cameraGroup:z,fpvAnchor:X,oledFace:R,setBoard:ht,setLedState:P,setBeamVisible:Rt,setFovVisible:lt,setConesTemporaryHidden:J,applyPose:_t,applyBuildState:w}}const ui=55,Ia=[{kind:"bottle",x:-4.2,z:22,r:2.2,h:10.6,color:"#58b4d1",label:"瓶子"},{kind:"cup",x:4.5,z:21,r:2.8,h:5.8,rot:-.55,color:"#f4f1ea",label:"杯子"},{kind:"bottle_wine",x:-19,z:14,r:1.9,h:11.4,color:"#2b6e44",label:"酒瓶"},{kind:"chair",x:-22,z:25.5,w:8.5,d:8.5,h:12.6,rot:.72,color:"#c48a4e",label:"椅子"},{kind:"car",x:23,z:22.5,w:7.4,d:14.5,h:5.6,rot:-1.88,color:"#c83430",label:"汽车"},{kind:"table",x:0,z:-24,w:15,d:10,h:8.4,rot:.08,color:"#b8834b",label:"餐桌"}];function __(){const i=document.createElement("canvas");i.width=256,i.height=96;const t=i.getContext("2d");t.fillStyle="#f8f6ee",t.fillRect(0,0,256,96),t.fillStyle="#1e3a5c",t.fillRect(0,0,256,16),t.fillRect(0,80,256,16),t.fillStyle="#3b82b6",t.fillRect(16,30,120,12),t.fillStyle="#8cb4d0",t.fillRect(16,50,88,7),t.fillRect(16,62,68,7),t.fillStyle="#e6b843",t.beginPath(),t.arc(204,48,18,0,Math.PI*2),t.fill();const e=new hs(i);return e.colorSpace=Re,e}function Pc(i,t,e,n=!1){const s=new Gt,o=new Ja({color:e,roughness:.14,metalness:.06,transparent:!0,opacity:n?.92:.78,clearcoat:.9,clearcoatRoughness:.12}),r=n?[new tt(0,0),new tt(i,0),new tt(i*1.02,t*.56),new tt(i*.92,t*.64),new tt(i*.42,t*.74),new tt(i*.34,t*.94),new tt(i*.38,t*.96),new tt(i*.34,t),new tt(0,t)]:[new tt(0,0),new tt(i*.96,0),new tt(i,t*.08),new tt(i,t*.58),new tt(i*.94,t*.66),new tt(i*.55,t*.78),new tt(i*.34,t*.85),new tt(i*.34,t*.95),new tt(0,t*.95)],a=new St(new Yo(r,32),o);if(a.castShadow=!0,a.receiveShadow=!0,s.add(a),!n){const u=new kt({color:3907010,roughness:.25,transparent:!0,opacity:.52}),d=new St(new pn(i*.88,i*.88,t*.52,24),u);d.position.y=t*.265,s.add(d)}const l=new kt({map:__(),roughness:.68,metalness:0}),c=new St(new pn(i+.05,i+.05,t*.24,28,1,!0),l);c.position.y=n?t*.3:t*.36,s.add(c);const h=new St(new pn(i*.39,i*.39,t*.095,24),new kt({color:n?6035995:1454676,roughness:.36}));return h.position.y=n?t*.96:t*.955,h.castShadow=!0,s.add(h),s}function Dh(i,t){const e=new Gt,n=new Ja({color:16250093,roughness:.18,metalness:.04,clearcoat:.8,clearcoatRoughness:.15}),s=new St(new pn(i*1.48,i*1,.42,32),n);s.position.y=.21,s.castShadow=!0,s.receiveShadow=!0,e.add(s);const o=[new tt(0,.38),new tt(i*.82,.38),new tt(i*.96,t*.55),new tt(i,t),new tt(i*.88,t),new tt(i*.84,t*.55),new tt(i*.72,.72),new tt(0,.72)],r=new St(new Yo(o,32),n);r.castShadow=!0,r.receiveShadow=!0,e.add(r);const a=new St(new pn(i*.86,i*.86,.18,28),new kt({color:3875090,roughness:.18}));a.position.y=t-.55,e.add(a);const l=new St(new Fo(i*.99,.09,10,32),new kt({color:1981020,roughness:.35}));l.rotation.x=Math.PI/2,l.position.y=t-.1,e.add(l);const c=new St(new Fo(t*.3,.34,14,28,Math.PI*1.15),n);return c.rotation.z=-Math.PI*.57,c.position.set(i*.92,t*.54,0),c.castShadow=!0,e.add(c),e}function v_(){const i=new Gt,t=new kt({color:13143376,roughness:.52}),e=new kt({color:10184756,roughness:.58}),n=6,s=6.4,o=6;for(const[c,h]of[[-2.7,-2.5],[2.7,-2.5],[-2.7,2.5],[2.7,2.5]]){const u=new St(new Ue(.68,n,.68,2,.1),e);u.position.set(c,n/2,h),u.castShadow=!0,u.receiveShadow=!0,i.add(u)}for(const c of[-2.5,2.5]){const h=new St(new Ue(5.2,.38,.38,1,.06),e);h.position.set(0,1.9,c),i.add(h)}const r=new St(new Ue(s,.58,o,2,.14),t);r.position.y=n+.25,r.castShadow=!0,r.receiveShadow=!0,i.add(r);for(const c of[-2.7,2.7]){const h=new St(new Ue(.66,6.4,.66,2,.1),t);h.position.set(c,n+3.5,-2.6),h.castShadow=!0,i.add(h)}const a=new St(new Ue(6.2,.9,.62,2,.14),t);a.position.set(0,n+6.4,-2.6),a.castShadow=!0,i.add(a);const l=new St(new Ue(5.2,.5,.44,1,.08),e);l.position.set(0,n+2.1,-2.6),i.add(l);for(const c of[-1.4,0,1.4]){const h=new St(new Ue(.45,4.1,.34,1,.06),t);h.position.set(c,n+4.2,-2.6),h.castShadow=!0,i.add(h)}return i}function x_(){const i=new Gt,t=new Ja({color:13381164,roughness:.24,metalness:.42,clearcoat:.95,clearcoatRoughness:.12}),e=new kt({color:1451062,roughness:.08,metalness:.85}),n=new kt({color:1448223,roughness:.85}),s=new kt({color:14278888,roughness:.22,metalness:.88}),o=new St(new Ue(6.8,2.2,13.8,3,.55),t);o.position.y=2.05,o.castShadow=!0,o.receiveShadow=!0,i.add(o);const r=new St(new Ue(5.8,2.1,6.8,3,.6),t);r.position.set(0,3.85,-.5),r.castShadow=!0,i.add(r);const a=new St(new en(5.1,1.65,.2),e);a.position.set(0,3.7,2.9),a.rotation.x=-.35;const l=new St(new en(5,1.55,.2),e);l.position.set(0,3.65,-3.9),l.rotation.x=.38,i.add(a,l);for(const d of[-1,1]){const f=new St(new en(.16,1.35,5.2),e);f.position.set(d*2.86,3.85,-.5),i.add(f)}for(const[d,f]of[[-3.35,4.1],[3.35,4.1],[-3.35,-4.1],[3.35,-4.1]]){const g=new St(new pn(1.42,1.42,.95,24),n);g.rotation.z=Math.PI/2,g.position.set(d,1.42,f),g.castShadow=!0;const x=new St(new pn(.86,.86,1,18),s);x.rotation.z=Math.PI/2,x.position.set(d,1.42,f),i.add(g,x)}const c=new kt({color:16775388,emissive:16770206,emissiveIntensity:1.8});for(const d of[-2.2,2.2]){const f=new St(new Ue(1.25,.6,.26,1,.1),c);f.position.set(d,2.15,6.86),i.add(f)}const h=new St(new Ue(2.6,.72,.2,1,.08),n);h.position.set(0,1.72,6.86),i.add(h);const u=new kt({color:16726832,emissive:16722464,emissiveIntensity:1.2});for(const d of[-2.3,2.3]){const f=new St(new Ue(1.2,.52,.22,1,.08),u);f.position.set(d,2.25,-6.86),i.add(f)}return i}function y_(){const i=new Gt,t=new kt({color:12749394,roughness:.56}),e=new kt({color:9396274,roughness:.6}),n=7.4;for(const[r,a]of[[-6.2,-4],[6.2,-4],[-6.2,4],[6.2,4]]){const l=new St(new Ue(.85,n,.85,2,.12),e);l.position.set(r,n/2,a),l.castShadow=!0,l.receiveShadow=!0,i.add(l)}const s=new St(new Ue(14.8,.85,9.8,2,.2),t);s.position.y=n+.4,s.castShadow=!0,s.receiveShadow=!0,i.add(s);const o=Dh(1.5,3.2);return o.position.set(-2.5,n+.82,.8),o.rotation.y=.5,i.add(o),i}function M_(i){let t;if(i.kind==="bottle")t=Pc(i.r,i.h,i.color,!1);else if(i.kind==="bottle_wine")t=Pc(i.r,i.h,i.color,!0);else if(i.kind==="cup")t=Dh(i.r,i.h);else if(i.kind==="chair")t=v_();else if(i.kind==="car")t=x_();else if(i.kind==="table")t=y_();else{t=new Gt;const e=new St(new Ue(i.w||6,i.h||6,i.d||6,3,.5),new kt({color:i.color||"#d49a5a",roughness:.58}));e.position.y=(i.h||6)/2,t.add(e)}return t.rotation.y=i.rot||0,t.position.set(i.x,0,i.z),t}const To=new Uint8ClampedArray(256);for(let i=0;i<256;i++)To[i]=Math.min(255,Math.round(Math.pow(i/255,1/2.2)*255));function S_(i,t){const e=new yh,n=new Zt(16184296),s=new Zt(329745);e.background=n.clone(),e.fog=new qa(16184296,85,190);const o=new ke(40,1,.5,400);o.position.set(16,15,22);const r=640,a=400,l=new ke(50,r/a,.35,150),c=new ei(r,a),h=new Uint8Array(r*a*4);let u=null;const d=new K0({antialias:!0,powerPreference:"high-performance"});d.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),d.shadowMap.enabled=!0,d.shadowMap.type=Gc,d.toneMapping=Wc,d.toneMappingExposure=1.05,i.appendChild(d.domElement);const f=new Ta(d);e.environment=f.fromScene(new jg,.04).texture,e.environmentIntensity=.62;const g=new Bg(o,d.domElement);g.enableDamping=!0,g.dampingFactor=.08,g.maxPolarAngle=Math.PI/2-.04,g.minDistance=8,g.maxDistance=95,g.target.set(0,3.2,0);const x={active:!1,pos:new A,target:new A};g.addEventListener("start",()=>{x.active=!1});const m=new Rg(16776693,14209214,.9);e.add(m);const p=new Or(16775402,1.45);p.position.set(22,38,24),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),p.shadow.camera.near=5,p.shadow.camera.far=120,p.shadow.camera.left=-45,p.shadow.camera.right=45,p.shadow.camera.top=45,p.shadow.camera.bottom=-45,p.shadow.bias=-5e-4,e.add(p);const T=new Or(15660543,.42);T.position.set(-20,18,-18),e.add(T);const M=new Or(10207487,0);M.position.set(-18,22,32),e.add(M);const y=new Lg(16773590,0,58,Math.PI/3.4,.65,1.15);y.castShadow=!1;const U=new Me;e.add(y,U),y.target=U;const C=new ls(320,320),R=new kt({color:16052452,roughness:.92,metalness:0}),N=new St(C,R);N.rotation.x=-Math.PI/2,N.receiveShadow=!0,e.add(N);const E=new wc(240,48,14736075,15328470);E.position.y=.01,e.add(E);const S=new wc(240,48,2504788,1582394);S.position.y=.012,S.visible=!1,e.add(S);const I=new St(new en(46,.16,32),new kt({map:Jg(),roughness:.78}));I.position.set(0,.08,0),I.receiveShadow=!0,e.add(I);const z=new Gt,k=[];for(const J of Ia){const _t=M_(J);z.add(_t),_t.traverse(ot=>{ot.isMesh&&k.push(ot)})}z.visible=!1,e.add(z);const B=g_();e.add(B.root);let Q=!1,X=!1;function nt(){X&&Q?(e.background.copy(s),e.fog.color.copy(s),m.color.setHex(5929384),m.groundColor.setHex(593432),m.intensity=.07,p.intensity=.04,T.intensity=.02,M.intensity=.09,e.environmentIntensity=.05,R.color.setHex(791070),E.visible=!1,S.visible=!0,y.intensity=3.8,d.toneMappingExposure=1.35):(e.background.copy(n),e.fog.color.copy(n),m.color.setHex(16776693),m.groundColor.setHex(14209214),m.intensity=.9,p.intensity=1.45,T.intensity=.42,M.intensity=0,e.environmentIntensity=.62,R.color.setHex(16052452),E.visible=!0,S.visible=!1,y.intensity=0,d.toneMappingExposure=1.05)}function q(J){Q=!!J,nt()}function pt(J){J.updateMatrixWorld(!0);const _t=new kn,ot=new kn;return J.traverse(w=>{var v;!w.isMesh||!w.visible||(v=w.userData)!=null&&v.isCone||(w.geometry.boundingBox||w.geometry.computeBoundingBox(),ot.copy(w.geometry.boundingBox).applyMatrix4(w.matrixWorld),_t.union(ot))}),_t}const xt=new Map;function Et(J,_t,ot){if(!t)return;if(!_t){t.innerHTML="",xt.clear();return}const w=i.clientWidth,v=i.clientHeight;if(w===0||v===0)return;const L=new A;for(const H of J){const Z=B.partGroups[H.id];if(!Z)continue;let V=xt.get(H.id);V||(V=document.createElement("button"),V.type="button",V.className="mat-label",V.textContent=H.matLabel,V.dataset.partId=H.id,t.appendChild(V),xt.set(H.id,V));const ut=pt(Z);ut.isEmpty()?(Z.getWorldPosition(L),L.y+=1.4):(ut.getCenter(L),L.y=ut.max.y+.55),L.project(o);const rt=(L.x*.5+.5)*w,vt=(-L.y*.5+.5)*v,Wt=L.z<1&&rt>28&&rt<w-28&&vt>26&&vt<v-24;V.style.display=Wt?"block":"none",V.style.left=`${rt}px`,V.style.top=`${vt}px`,V.classList.toggle("is-active",ot===H.id)}}function Bt(J){X=!!J,I.visible=!J,z.visible=J,J||(B.root.position.set(0,0,0),B.root.rotation.set(0,0,0)),nt()}const Kt={parts:{pos:[0,39,27],target:[0,.4,0]},chassis:{pos:[15.5,11.5,18],target:[0,3.6,.2]},electronics:{pos:[13,14.5,13.5],target:[0,5.2,.6]},vision:{pos:[14.5,11.8,22.5],target:[0,6.2,8.2]},deploy:{pos:[15.5,12.2,23.5],target:[0,5.8,7.2]}};function j(J,_t=null,ot=null,w=!1){let v,L;if(_t&&B.partGroups[_t]){const H=pt(B.partGroups[_t]),Z=new A;H.isEmpty()?B.partGroups[_t].getWorldPosition(Z):H.getCenter(Z),v=Z,L=new A(Z.x+11,Z.y+8,Z.z+13)}else if(J==="mat")v=new A(0,.4,0),L=new A(0,39,27);else if(J==="arena"){const H=B.root.position.x,Z=B.root.position.z;v=new A(H,4.2,Z+10),L=new A(H+22,17,Z-15)}else ot&&Kt[ot]?(v=new A(...Kt[ot].target),L=new A(...Kt[ot].pos)):(v=new A(0,4.2,.5),L=new A(16,14,19));w?(x.active=!1,g.target.copy(v),o.position.copy(L)):(x.target.copy(v),x.pos.copy(L),x.active=!0)}function ct(J){if(!J)return;const _t=B.root.position.x,ot=B.root.position.z,w=B.root.rotation.y,v=_t-Math.sin(w)*22,L=ot-Math.cos(w)*22;o.position.lerp(new A(v,15,L),.08),g.target.lerp(new A(_t+Math.sin(w)*8,4.5,ot+Math.cos(w)*8),.14)}const wt=new A,dt=new ni,Pt=new A,Ht=new A;function Ot(){B.root.updateMatrixWorld(!0),B.fpvAnchor.getWorldPosition(wt),B.cameraGroup.getWorldQuaternion(dt),Pt.set(0,-.14,1).applyQuaternion(dt).normalize(),Ht.copy(wt).addScaledVector(Pt,18),y.position.copy(wt),U.position.copy(Ht),l.position.copy(wt),l.lookAt(Ht)}function te(J){if(!J)return;Ot();const _t=d.getRenderTarget(),ot=d.toneMapping;B.setConesTemporaryHidden(!0),d.toneMapping=On,d.setRenderTarget(c),d.render(e,l),d.readRenderTargetPixels(c,0,0,r,a,h),d.setRenderTarget(_t),d.toneMapping=ot,B.setConesTemporaryHidden(!1),J.width!==r&&(J.width=r),J.height!==a&&(J.height=a);const w=J.getContext("2d");u||(u=w.createImageData(r,a));const v=u.data;for(let L=0;L<a;L++){const H=(a-1-L)*r*4,Z=L*r*4;for(let V=0;V<r*4;V+=4){const ut=H+V,rt=Z+V;v[rt]=To[h[ut]],v[rt+1]=To[h[ut+1]],v[rt+2]=To[h[ut+2]],v[rt+3]=255}}w.putImageData(u,0,0)}const K=new Ug;function ht(J=0){const _t=B.root.rotation.y+J,ot=new A(Math.sin(_t),0,Math.cos(_t)).normalize(),w=new A(B.root.position.x+ot.x*7.2,4.5,B.root.position.z+ot.z*7.2);K.set(w,ot),K.far=140;const v=K.intersectObjects(k,!1);let L=140;if(v.length>0&&(L=Math.min(L,v[0].distance)),Math.abs(ot.x)>1e-4){const H=((ot.x>0?ui:-ui)-w.x)/ot.x;H>0&&(L=Math.min(L,H))}if(Math.abs(ot.z)>1e-4){const H=((ot.z>0?ui:-ui)-w.z)/ot.z;H>0&&(L=Math.min(L,H))}return Math.max(2,L)}function P(J,_t){if(Math.abs(J)>ui-8||Math.abs(_t)>ui-8)return!0;const ot=6.8;for(const w of Ia){const v=w.r?w.r:Math.max(w.w,w.d)*.46;if(Math.hypot(J-w.x,_t-w.z)<ot+v)return!0}return!1}function Rt(){const J=i.clientWidth,_t=i.clientHeight;J<=0||_t<=0||(o.aspect=J/_t,o.updateProjectionMatrix(),d.setSize(J,_t,!1))}new ResizeObserver(Rt).observe(i),Rt();function Mt(J=.016){if(x.active){const _t=1-Math.exp(-6.5*Math.max(.001,J));o.position.lerp(x.pos,_t),g.target.lerp(x.target,_t),o.position.distanceTo(x.pos)<.08&&g.target.distanceTo(x.target)<.08&&(x.active=!1)}Ot(),g.update(),d.render(e,o)}return{scene:e,camera:o,controls:g,dog:B,setMode:Bt,setNightMode:q,frameCamera:j,updateChaseCamera:ct,renderFpvToCanvas:te,measureDistanceCm:ht,checkCollision:P,syncMatLabels:Et,render:Mt}}function b_(i,{dogX:t,dogZ:e,dogYaw:n,obstacles:s,arenaHalfSize:o}){if(!i)return;const r=i.getContext("2d"),a=i.width,l=i.height;r.clearRect(0,0,a,l),r.fillStyle="#f8f5ea",r.fillRect(0,0,a,l),r.strokeStyle="#e4dfd1",r.lineWidth=1;const c=a/8;for(let f=1;f<8;f++)r.beginPath(),r.moveTo(f*c,0),r.lineTo(f*c,l),r.stroke(),r.beginPath(),r.moveTo(0,f*c),r.lineTo(a,f*c),r.stroke();const h=f=>(f+o)/(o*2)*a;for(const f of s){const g=h(f.x),x=h(f.z);if(r.fillStyle=f.color||"#d59f63",f.kind==="cylinder"){const m=f.r/(o*2)*a;r.beginPath(),r.arc(g,x,Math.max(4,m),0,Math.PI*2),r.fill()}else{const m=f.w/(o*2)*a,p=f.d/(o*2)*l;r.save(),r.translate(g,x),r.rotate(-(f.rot||0)),r.fillRect(-m/2,-p/2,m,p),r.restore()}}const u=h(t),d=h(e);r.save(),r.translate(u,d),r.rotate(-n),r.fillStyle="rgba(235, 112, 82, 0.22)",r.beginPath(),r.moveTo(0,4),r.lineTo(-10,26),r.lineTo(10,26),r.closePath(),r.fill(),r.fillStyle="#1e3a5c",r.beginPath(),r.roundRect(-6,-8,12,16,3),r.fill(),r.fillStyle="#fdd062",r.beginPath(),r.arc(0,6,4,0,Math.PI*2),r.fill(),r.restore()}let Bi=null;function E_(){if(!Bi&&typeof window<"u"){const i=window.AudioContext||window.webkitAudioContext;i&&(Bi=new i)}return Bi&&Bi.state==="suspended"&&Bi.resume().catch(()=>{}),Bi}function ko(i=880,t=.09,e="sine",n=.08){const s=E_();if(!s)return;const o=s.currentTime,r=s.createOscillator(),a=s.createGain();r.type=e,r.frequency.setValueAtTime(i,o),a.gain.setValueAtTime(n,o),a.gain.exponentialRampToValueAtTime(1e-4,o+t),r.connect(a),a.connect(s.destination),r.start(o),r.stop(o+t+.02)}function zo(i=!0){i&&(ko(980,.07,"triangle",.07),setTimeout(()=>ko(1320,.09,"triangle",.07),75))}function Ih(i=!0){i&&ko(620,.11,"square",.05)}function Nh(i=!0){if(!i)return;[659,784,987,1318].forEach((e,n)=>{setTimeout(()=>ko(e,.08,"triangle",.065),n*95)})}const w_=[["measure","way_clear"],["way_clear","drive_on"],["way_clear","stop_beep"],["stop_beep","stuck_check"],["stuck_check","back_off"],["stuck_check","look_around"],["look_around","room_to_turn"],["room_to_turn","back_again"],["room_to_turn","pick_clear_side"]];function T_(i,t,e="zh",n=!1){const s=e==="zh",o=Object.fromEntries(Po.map(l=>[l.id,l])),r=w_.map(([l,c])=>{const h=o[l],u=o[c],d=h.x+56,f=h.y+20,g=u.x+56,x=u.y+20;return`<line x1="${d}" y1="${f}" x2="${g}" y2="${x}" stroke="#b9b29f" stroke-width="2" />`}).join(""),a=Po.map(l=>{const c=i===l.id,h=t===l.id,u=s?l.labelZh:l.labelEn;let d="#faf7ee",f="#cfc7b2",g="#1a2440";l.type==="start"?(d="#1e3a5c",f="#1e3a5c",g="#ffffff"):l.type==="decision"&&(d="#ffd977",f="#e0a928",g="#2b2611"),c&&(f="#1f9a78",l.type==="action"&&(d="#e8f7f1")),h&&(f="#0e1932");const x=l.x+56,m=l.y+20,p=l.type==="decision"?`<polygon points="${x},${m-22} ${x+58},${m} ${x},${m+22} ${x-58},${m}" fill="${d}" stroke="${f}" stroke-width="${c||h?3:1.6}" />`:`<rect x="${l.x}" y="${l.y}" width="112" height="40" rx="${l.type==="start"?20:8}" fill="${d}" stroke="${f}" stroke-width="${c||h?3:1.6}" />`;return`
      <g class="flow-node ${c?"is-active":""} ${h?"is-selected":""}" data-flow-id="${l.id}" style="cursor:${n?"default":"pointer"}">
        ${p}
        <text x="${x}" y="${m+4}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${g}" font-family="'Roboto Condensed','Noto Sans SC',sans-serif">${u}</text>
      </g>
    `}).join("");return`<svg viewBox="0 -10 980 205" class="flow-svg" xmlns="http://www.w3.org/2000/svg">${r}${a}</svg>`}const A_="modulepreload",C_=function(i,t){return new URL(i,t).href},Lc={},R_=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let r=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=r(e.map(h=>{if(h=C_(h,n),h in Lc)return;Lc[h]=!0;const u=h.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(!!n)for(let x=a.length-1;x>=0;x--){const m=a[x];if(m.href===h&&(!u||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${d}`))return;const g=document.createElement("link");if(g.rel=u?"stylesheet":A_,u||(g.as="script"),g.crossOrigin="",g.href=h,c&&g.setAttribute("nonce",c),document.head.appendChild(g),u)return new Promise((x,m)=>{g.addEventListener("load",x),g.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},Na=["自行车","船","瓶子","公交车","汽车","猫","椅子","杯子","狗","摩托车","人","餐桌"],Le=256,Dc=.85;function Ua(i){return new URL(i,window.location.href).href}const P_={B:"快速 · B_original_finetuned",auto:"自动路由",C:"高精度 · U-Net + C_mixed"},el=document.createElement("canvas");el.width=32;el.height=32;const Ic=el.getContext("2d",{willReadFrequently:!0});function Oa(i){Ic.drawImage(i,0,0,32,32);const t=Ic.getImageData(0,0,32,32).data;let e=0;for(let n=0;n<t.length;n+=4)e+=.2126*t[n]+.7152*t[n+1]+.0722*t[n+2];return e/(1024*255)}function L_(){if(typeof Worker!="function"||typeof OffscreenCanvas!="function"||typeof createImageBitmap!="function")return null;let i;try{i=new Worker(Ua("./workbench/detection-live-worker.js?v=detection-8"),{type:"module"})}catch{return null}let t=0,e=null,n=!1,s=!1,o=null;function r(a,l){if(!e)return;const{resolve:c,reject:h,timer:u}=e;e=null,clearTimeout(u),a?h(a):c(l)}return i.onmessage=({data:a})=>{(e==null?void 0:e.id)===a.id&&r(a.error?new Error(a.error):null,a.result)},i.onerror=a=>{a.preventDefault(),o=new Error(a.message||"后台检测线程不可用"),r(o)},i.onmessageerror=()=>{o=new Error("后台检测结果读取失败"),r(o)},{async run(a,l="B",c=.25){if(o)throw o;if(n||e||s)return null;s=!0;const h=performance.now();try{const u=Oa(a),d=await createImageBitmap(a);if(n||o)throw d.close(),o||new DOMException("已停止检测","AbortError");const f=++t,g=await new Promise((U,C)=>{e={id:f,resolve:U,reject:C,timer:setTimeout(()=>r(new Error("后台检测超时")),45e3)};try{i.postMessage({id:f,bitmap:d,requested:l},[d])}catch(R){d.close(),r(R)}}),x=Math.round(performance.now()-h),p=(g.fused||g.raw||[]).filter(U=>U.score>=c),T=p.filter(U=>U.source==="enhanced").length,M=g.model||l,y=l==="auto"?M==="C"?"自动 → 高精度 (U-Net+C)":"自动 → 快速 (B)":P_[l]||M;return{boxes:p,elapsedMs:x,provider:String(g.provider||"wasm").toUpperCase(),modelUsed:M,modeLabel:y,luma:u,reason:g.reason||null,enhancedRescued:T}}finally{s=!1}},close(){n||(n=!0,i.terminate(),r(new DOMException("已停止检测","AbortError")))}}}let _o=null;async function D_(){return _o||(_o=(async()=>{const i=Ua("./workbench/vendor/"),t=await R_(()=>import(`${i}ort.all.min.mjs`),[],import.meta.url);t.env.wasm.wasmPaths=i,t.env.wasm.numThreads=crossOriginIsolated?Math.min(4,navigator.hardwareConcurrency||1):1,t.env.logLevel="error";const e=await fetch(Ua("./workbench/model/nightvision_live.onnx"));if(!e.ok)throw new Error("增强模型加载失败");const n=await e.arrayBuffer(),s=["webgpu","webgl","wasm"];let o=null,r="wasm";for(const a of s){if(a==="webgpu")try{if(!navigator.gpu||!await navigator.gpu.requestAdapter())continue}catch{continue}try{o=await t.InferenceSession.create(n,{executionProviders:[a]}),r=a;break}catch{}}if(!o)throw new Error("无法初始化增强推理会话");return{ort:t,session:o,provider:r}})().catch(i=>{throw _o=null,i})),_o}const nl=document.createElement("canvas");nl.width=Le;nl.height=Le;const Nc=nl.getContext("2d",{willReadFrequently:!0}),Es=new Float32Array(3*Le*Le);function Uc(i){const t=new Uint16Array(i),e=new Uint16Array(i),n=new Float32Array(i);for(let s=0;s<i;s++){const o=Math.max(0,Math.min(Le-1,(s+.5)*Le/i-.5));t[s]=Math.floor(o),e[s]=Math.min(Le-1,t[s]+1),n[s]=o-t[s]}return{start:t,end:e,frac:n}}async function I_(i,t){const{ort:e,session:n}=await D_(),s=Oa(i),o=Le*Le;Nc.drawImage(i,0,0,Le,Le);const r=Nc.getImageData(0,0,Le,Le).data;for(let M=0,y=0;M<o;M++,y+=4)Es[M]=r[y]/255,Es[o+M]=r[y+1]/255,Es[2*o+M]=r[y+2]/255;const a=new e.Tensor("float32",Es,[1,3,Le,Le]);let l,c;try{l=await n.run({photo:a});const M=l.enhanced||l[n.outputNames[0]];c=Float32Array.from(await M.getData())}finally{a.dispose(),l&&Object.values(l).forEach(M=>M.dispose())}const h=new Float32Array(3*o);for(let M=0;M<h.length;M++)h[M]=(c[M]-Es[M])*255;const u=i.width,d=i.height;t.width!==u&&(t.width=u),t.height!==d&&(t.height=d);const f=t.getContext("2d",{willReadFrequently:!0});f.drawImage(i,0,0);const g=f.getImageData(0,0,u,d),x=g.data,m=Uc(u),p=Uc(d);for(let M=0;M<d;M++){const y=p.start[M]*Le,U=p.end[M]*Le,C=p.frac[M];for(let R=0;R<u;R++){const N=m.start[R],E=m.end[R],S=m.frac[R],I=(M*u+R)*4;for(let z=0;z<3;z++){const k=z*o+y,B=z*o+U,Q=h[k+N]*(1-S)+h[k+E]*S,X=h[B+N]*(1-S)+h[B+E]*S,nt=x[I+z],q=Math.max(0,Math.min(255,nt+Q*(1-C)+X*C));x[I+z]=Math.round((1-Dc)*nt+Dc*q)}}}f.putImageData(g,0,0);const T=Oa(t);return{rawLuma:s,enhancedLuma:T}}const Oc=["#e7c85b","#65dbd4","#c7a8ff","#f6a06a","#79c5ff","#f6a6cb","#9de47c","#e5d5a0","#adbbff","#f08f81","#68dfbf","#9bd3ec"];function N_(i,t,e,n){const s=i.width,o=i.height,r=i.getContext("2d");if(r.clearRect(0,0,s,o),!t||t.length===0)return;const a=s/e,l=o/n,c=Math.max(12,Math.round(s/32));r.font=`700 ${c}px "Microsoft YaHei UI", system-ui, sans-serif`,r.lineWidth=Math.max(2,Math.round(s/240));for(const h of[...t].reverse()){const u=h.x1*a,d=h.y1*l,f=Math.max(6,(h.x2-h.x1)*a),g=Math.max(6,(h.y2-h.y1)*l),x=Oc[h.cls%Oc.length];r.strokeStyle=x,r.strokeRect(u,d,f,g);const m=`${Na[h.cls]} ${Math.round(h.score*100)}%`,p=Math.min(s,r.measureText(m).width+12),T=c+8,M=Math.max(0,Math.min(u,s-p)),y=Math.max(0,d-T);r.fillStyle=x,r.fillRect(M,y,p,T),r.fillStyle="#0e1932",r.fillText(m,M+6,y+c+2,p-8)}}const Uh="hakimi_vision_state_v3",Ao="./workbench/#detection";function U_(){try{return JSON.parse(localStorage.getItem(Uh)||"{}")}catch{return{}}}const ki=U_(),_={stepIdx:0,board:"esp32",lang:ki.lang==="en"?"en":"zh",partDetailId:null,hoveredPartId:null,hoveredWireId:null,isPlaying:!1,playSpeed:1,animPhase:1,exploded:!1,shellXray:!1,showFov:ki.showFov??!0,nightMode:ki.nightMode??!0,settingsOpen:!1,flowModalOpen:!1,selectedFlowId:"way_clear",deploy:{status:"idle",models:Object.fromEntries(Hi.map(i=>[i.file,{state:"pending",sizeMB:null}])),logs:[]},vision:{mode:"auto",view:"raw",live:!0,running:!1,boxes:[],hasEnhanced:!1,enhancing:!1,summaryText:"",provider:"",lastElapsedMs:0,lastModeLabel:"",lastTargetLabel:"—",lastLuma:null,lastEnhancedLuma:null,lastEnhancedRescued:0},simConfig:{target:"sim",buzzerAudio:ki.buzzerAudio??!0,showBeam:ki.showBeam??!1,chaseCam:ki.chaseCam??!1},drive:{mode:"manual",speedPct:70,pitchDeg:0,action:"stand",ledOn:!1,buzzerOn:!1,mood:"happy",gaitLabel:"STAND",frontDistCm:22,keys:{up:!1,down:!1,left:!1,right:!1},dpad:{throttle:0,turn:0},serialLines:[]}};function tn(){try{localStorage.setItem(Uh,JSON.stringify({lang:_.lang,buzzerAudio:_.simConfig.buzzerAudio,showBeam:_.simConfig.showBeam,showFov:_.showFov,nightMode:_.nightMode,chaseCam:_.simConfig.chaseCam}))}catch{}}function un(i){return String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")}function ve(i,t=""){const n=new Date().toTimeString().slice(0,8);_.drive.serialLines.push({ts:n,msg:i,level:t}),_.drive.serialLines.length>60&&_.drive.serialLines.shift();const s=document.getElementById("serial-log");s&&(s.innerHTML=Oh(),s.scrollTop=s.scrollHeight)}function zi(i,t=""){const n=new Date().toTimeString().slice(0,8);_.deploy.logs.push({ts:n,msg:i,level:t}),_.deploy.logs.length>40&&_.deploy.logs.shift();const s=document.getElementById("deploy-log");s&&(s.innerHTML=Fh(),s.scrollTop=s.scrollHeight)}function Oh(){return _.drive.serialLines.map(i=>`<div class="${i.level==="warn"?"serial-line--warn":i.level==="ok"?"serial-line--ok":""}">[${i.ts}] ${un(i.msg)}</div>`).join("")}function Fh(){return _.deploy.logs.length===0?`<div>${_.lang==="zh"?"等待部署指令，点击上方按钮校验本地 ONNX 权重…":"Ready. Click Deploy to verify local ONNX weights…"}</div>`:_.deploy.logs.map(i=>`<div class="${i.level==="warn"?"serial-line--warn":i.level==="ok"?"serial-line--ok":""}">[${i.ts}] ${un(i.msg)}</div>`).join("")}function Oe(){var i;return((i=Xi[_.stepIdx])==null?void 0:i.id)||"parts"}function Bh(){const i=window.location.hash||"#parts",t=Xi.findIndex(e=>e.hash===i);_.stepIdx=t>=0?t:0,_.partDetailId=null,_.hoveredPartId=null,_.hoveredWireId=null,_.isPlaying=!1,_.animPhase=1,_.exploded=!1}Bh();const O_=document.getElementById("app");O_.innerHTML=`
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
`;const qt=S_(document.getElementById("canvas-wrap"),document.getElementById("label-layer")),Ho=new Zh;ve("Hakimi Vision 3D Simulator ready","ok");ve("Controller: ESP32-WROOM-32 · Inference: Browser ONNX");ve("Night Vision Camera + Head SpotLight mounted","ok");function nn(){const i=Oe()==="arena",t=document.getElementById("fpv-card");if(!t||(t.style.display=i?"block":"none",!i))return;const e=document.getElementById("fpv-title-txt"),n=t.querySelector(".fpv-live-dot"),s=document.getElementById("fpv-tab-raw"),o=document.getElementById("fpv-tab-enh"),r=document.getElementById("fpv-canvas"),a=document.getElementById("fpv-enhanced"),l=document.getElementById("fpv-status"),c=document.getElementById("btn-fpv-quick-detect"),h=document.getElementById("btn-detect-fpv"),u=document.getElementById("vision-summary"),d=document.getElementById("hud-target");e&&(e.textContent=st(_.lang,"fpvTitle")),n&&n.classList.toggle("is-paused",!_.vision.live),s&&(s.textContent=st(_.lang,"fpvRaw"),s.classList.toggle("is-active",_.vision.view==="raw")),o&&(o.textContent=st(_.lang,"fpvEnhanced"),o.disabled=!1,o.classList.toggle("is-active",_.vision.view==="enhanced")),r&&a&&(r.hidden=_.vision.view==="enhanced"&&_.vision.hasEnhanced,a.hidden=!(_.vision.view==="enhanced"&&_.vision.hasEnhanced)),c&&(c.disabled=!1,c.textContent=_.vision.live?st(_.lang,"fpvQuickDetect"):st(_.lang,"fpvQuickResume")),h&&(h.textContent=_n?_.lang==="zh"?"检测中…":"Detecting…":st(_.lang,"singleDetectBtn"),h.disabled=_n);const f=_.vision.provider?`${_.vision.provider} · ${_.vision.lastElapsedMs}ms`:"",g=_.vision.lastLuma!==null?_.vision.lastEnhancedLuma!==null&&_.vision.view==="enhanced"?_.lang==="zh"?`亮度 ${_.vision.lastLuma.toFixed(2)} → ${_.vision.lastEnhancedLuma.toFixed(2)}`:`Luma ${_.vision.lastLuma.toFixed(2)} → ${_.vision.lastEnhancedLuma.toFixed(2)}`:_.lang==="zh"?`亮度 ${_.vision.lastLuma.toFixed(2)}`:`Luma ${_.vision.lastLuma.toFixed(2)}`:"";l&&(l.textContent=_.vision.summaryText?`${g?g+" · ":""}${f?f+" · ":""}${_.vision.summaryText}`:_.vision.running?_.lang==="zh"?"后台加载模型中…":"Loading Worker model…":_.lang==="zh"?"实时检测已暂停":"Live paused"),u&&(_.vision.summaryText?u.innerHTML=`
        <div class="vision-summary__top">
          <span>${un(_.vision.lastModeLabel||"ONNX")}</span>
          ${f?`<span class="vision-summary__badge">${un(f)}</span>`:""}
        </div>
        <div class="vision-summary__body">${un(_.vision.summaryText)}${g?` · ${un(g)}`:""}</div>
      `:_.vision.running&&(u.innerHTML=`<div class="vision-summary__body">${_.lang==="zh"?"正在后台 Web Worker 中初始化 WebGPU / WASM 模型（不卡顿 3D 画面）…":"Initializing WebGPU / WASM model in background Worker…"}</div>`)),d&&(d.textContent=_.vision.lastTargetLabel)}document.getElementById("fpv-tab-raw").onclick=()=>{_.vision.view="raw",nn()};document.getElementById("fpv-tab-enh").onclick=()=>{_.vision.view="enhanced",nn(),il(!0)};document.getElementById("btn-fpv-quick-detect").onclick=()=>{_.vision.live=!_.vision.live,ve(`Live FPV detection -> ${_.vision.live?"ON":"PAUSED"}`),nn();const i=document.getElementById("btn-toggle-live");i&&(i.textContent=_.vision.live?st(_.lang,"liveOnBtn"):st(_.lang,"liveOffBtn")),_.vision.live&&ss()};function F_(){const i=document.getElementById("topbar");i.innerHTML=`
    <div class="topbar__left">
      <a href="#parts" class="brand">
        <div class="brand__logo">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fdd062" stroke-width="2.2" stroke-linecap="round">
            <path d="M5 10l-1-5 5 2h6l5-2-1 5v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-6z"/>
            <circle cx="9.5" cy="13" r="1" fill="#fdd062"/>
            <circle cx="14.5" cy="13" r="1" fill="#fdd062"/>
          </svg>
        </div>
        <div class="brand__word">${_.lang==="zh"?"哈基米<span>视觉平台</span>":"HAKIMI<span>VISION</span>"}</div>
      </a>
      <div class="topbar__div"></div>
      <div class="topbar__credit">
        <div class="credit__badge">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
            <circle cx="12" cy="12" r="3.5"/>
            <path d="M4 9V5h4M16 5h4v4M20 15v4h-4M8 19H4v-4"/>
          </svg>
        </div>
        <div class="credit__text">
          <span class="credit__kicker">${st(_.lang,"subtitlePrefix")}</span>
          <span class="credit__sub">${st(_.lang,"subtitleText")}</span>
        </div>
      </div>
    </div>
    <div class="topbar__right">
      <button type="button" class="icon-pill" id="btn-lang">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>
        </svg>
        <span>${_.lang==="zh"?"中文":"EN"}</span>
      </button>
      <button type="button" class="icon-pill icon-pill--sq" id="btn-settings" title="${st(_.lang,"settingsTitle")}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.2.64.78 1.08 1.45 1.09H21a2 2 0 1 1 0 4h-.09c-.67.01-1.25.45-1.51 1z"/>
        </svg>
      </button>
      <a href="${Ao}" class="workbench-link">${st(_.lang,"switchWorkbench")}</a>
    </div>
  `,document.getElementById("btn-lang").onclick=()=>{_.lang=_.lang==="zh"?"en":"zh",tn(),Jo()},document.getElementById("btn-settings").onclick=()=>{_.settingsOpen=!0,Ne()}}function ye(){const i=Oe(),t=i==="arena",e=i==="deploy",n=document.getElementById("bench-card"),s=document.getElementById("bench-top-left"),o=document.getElementById("bench-tools"),r=document.getElementById("minimap-wrap");if(n&&n.classList.toggle("is-night",t&&_.nightMode),qt.setNightMode(t&&_.nightMode),t)s.innerHTML=`
      <div class="bench__title-row">
        <div class="badge-circle">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <circle cx="12" cy="12" r="9"/><path d="M12 3v4M3 12h4M21 12h-4M12 21v-4"/>
          </svg>
        </div>
        <div class="bench__heading">${_.nightMode?st(_.lang,"arenaTitle"):st(_.lang,"arenaTitleDay")}</div>
        <div class="night-pill-toggle">
          <button type="button" class="night-pill-btn ${_.nightMode?"is-active":""}" id="btn-mode-night">🌙 ${st(_.lang,"nightModeBtn")}</button>
          <button type="button" class="night-pill-btn ${_.nightMode?"":"is-active"}" id="btn-mode-day">☀ ${st(_.lang,"dayModeBtn")}</button>
        </div>
      </div>
      <div class="hud-row">
        <div class="hud__item"><div class="hud__k">${st(_.lang,"hudDistance")}</div><div class="hud__v" id="hud-dist">${_.drive.frontDistCm.toFixed(1)} cm</div></div>
        <div class="hud__item"><div class="hud__k">${st(_.lang,"hudGait")}</div><div class="hud__v" id="hud-gait">${_.drive.gaitLabel}</div></div>
        <div class="hud__item"><div class="hud__k">${st(_.lang,"hudMode")}</div><div class="hud__v" id="hud-mode">${_.drive.mode.toUpperCase()}</div></div>
        <div class="hud__item"><div class="hud__k">${st(_.lang,"hudTarget")}</div><div class="hud__v" id="hud-target">${un(_.vision.lastTargetLabel)}</div></div>
      </div>
    `,o.innerHTML=`
      <button type="button" class="tool ${_.nightMode?"is-active":""}" id="tool-night" title="${st(_.lang,"nightTitle")}">
        ${_.nightMode?"🌙":"☀"}
      </button>
      <button type="button" class="tool ${_.showFov?"is-active":""}" id="tool-fov" title="${st(_.lang,"fovTitle")}">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/>
        </svg>
      </button>
      <button type="button" class="tool ${_.shellXray?"is-active":""}" id="tool-xray" title="${st(_.lang,"xrayTitle")}">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>
        </svg>
      </button>
      <button type="button" class="tool ${_.simConfig.chaseCam?"is-active":""}" id="tool-chase" title="${st(_.lang,"chaseTitle")}">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>
        </svg>
      </button>
      <button type="button" class="tool" id="tool-flow" title="${st(_.lang,"flowTitle")}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h6v9M6 9v6h9"/>
        </svg>
      </button>
    `,document.getElementById("btn-mode-night").onclick=()=>{_.nightMode=!0,tn(),ye()},document.getElementById("btn-mode-day").onclick=()=>{_.nightMode=!1,tn(),ye()},document.getElementById("tool-night").onclick=()=>{_.nightMode=!_.nightMode,tn(),ye()},document.getElementById("tool-fov").onclick=()=>{_.showFov=!_.showFov,tn(),ye()},document.getElementById("tool-xray").onclick=()=>{_.shellXray=!_.shellXray,ye()},document.getElementById("tool-chase").onclick=()=>{_.simConfig.chaseCam=!_.simConfig.chaseCam,tn(),ye()},document.getElementById("tool-flow").onclick=()=>{_.flowModalOpen=!0,Ne()},r.style.display="block";else{s.innerHTML=`
      <div class="bench__title-row">
        <div class="badge-circle">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
            ${e?'<path d="M4 9V5h4M16 5h4v4M20 15v4h-4M8 19H4v-4"/><circle cx="12" cy="12" r="3"/>':'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'}
          </svg>
        </div>
        <div class="bench__heading">${e?st(_.lang,"deployTitle"):st(_.lang,"workbenchTitle")}</div>
        ${e&&_.deploy.status==="done"?`<div class="pill--status"><span class="status-dot"></span><span>${_.lang==="zh"?"视觉算法已挂载":"Models Ready"}</span></div>`:""}
      </div>
    `;const a=_.stepIdx>=1&&_.stepIdx<=3,l=_.stepIdx>=3,c=_.stepIdx>=3,h=_.stepIdx>=1;o.innerHTML=`
      ${a?`<button type="button" class="tool tool--primary" id="tool-play" title="${st(_.lang,"playTitle")}">
              ${_.isPlaying?'<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>':'<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>'}
             </button>
             <button type="button" class="tool" id="tool-speed" title="${st(_.lang,"speedTitle")}">${_.playSpeed}×</button>`:""}
      ${c?`<button type="button" class="tool ${_.showFov?"is-active":""}" id="tool-fov" title="${st(_.lang,"fovTitle")}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/>
              </svg>
             </button>`:""}
      ${l?`<button type="button" class="tool ${_.shellXray?"is-active":""}" id="tool-xray" title="${st(_.lang,"xrayTitle")}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>
              </svg>
             </button>`:""}
      ${h?`<button type="button" class="tool ${_.exploded?"is-active":""}" id="tool-explode" title="${st(_.lang,"explodeTitle")}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
             </button>`:""}
    `,c&&(document.getElementById("tool-fov").onclick=()=>{_.showFov=!_.showFov,tn(),ye()}),l&&(document.getElementById("tool-xray").onclick=()=>{_.shellXray=!_.shellXray,ye()}),a&&(document.getElementById("tool-play").onclick=()=>{_.isPlaying=!_.isPlaying,_.isPlaying&&_.animPhase>=1&&(_.animPhase=0),ye()},document.getElementById("tool-speed").onclick=()=>{_.playSpeed=_.playSpeed===1?2:_.playSpeed===2?.5:1,ye()}),h&&(document.getElementById("tool-explode").onclick=()=>{_.exploded=!_.exploded,ye()}),r.style.display="none"}nn()}function kh(){const i=zc("esp32",_.lang),t=document.getElementById("timeline"),e=i.map((s,o)=>{const r=o<_.stepIdx||s.id==="deploy"&&_.deploy.status==="done";return`
        <button type="button" class="stepcard ${o===_.stepIdx?"is-active":""} ${r?"is-done":""}" data-step-idx="${o}">
          <div class="stepcard__icon">${Xh(s.id,"esp32")}</div>
          <div class="stepcard__meta">
            <span class="stepcard__num">${r&&o!==_.stepIdx?"✓ ":""}${s.num}</span>
            <span class="stepcard__name">${s.short}</span>
          </div>
        </button>
      `}).join("");t.innerHTML=`
    <button type="button" class="nav-arrow" id="tl-prev" ${_.stepIdx===0?"disabled":""}>‹</button>
    <div class="timeline-track" id="tl-track">${e}</div>
    <button type="button" class="nav-arrow" id="tl-next" ${_.stepIdx===i.length-1?"disabled":""}>›</button>
  `,t.querySelectorAll("[data-step-idx]").forEach(s=>{s.onclick=()=>_i(Number(s.dataset.stepIdx))}),document.getElementById("tl-prev").onclick=()=>_i(_.stepIdx-1),document.getElementById("tl-next").onclick=()=>_i(_.stepIdx+1);const n=t.querySelector(".stepcard.is-active");n&&n.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}function Ee(){var u;const i=kc("esp32",_.lang),t=zc("esp32",_.lang),e=t[_.stepIdx],n=document.getElementById("lesson-card"),s=_.partDetailId?`part:${_.partDetailId}`:`step:${e.id}`,o=n.dataset.viewKey===s&&((u=n.querySelector(".lesson__body"))==null?void 0:u.scrollTop)||0;if(_.partDetailId){const d=i.find(f=>f.id===_.partDetailId);if(d){const f=t[d.step-1]||e;n.dataset.viewKey=s,n.innerHTML=`
        <div class="lesson__body">
          <div class="partview__top">
            <button type="button" class="pill-back" id="btn-part-back">${st(_.lang,"backToStep",{n:e.num,short:e.short})}</button>
            <span class="kbd">${st(_.lang,"escBadge")}</span>
          </div>
          <div class="lesson__kicker">${d.category}</div>
          <h2 class="lesson__title">${d.name}</h2>
          <p class="lesson__intro" style="margin-top:10px;">${d.desc}</p>
          <div class="section-bar"><span class="section-bar__title">${st(_.lang,"specsHeading")}</span></div>
          <div class="tile-list">
            ${d.specs.map(g=>`<div class="spec-row"><span class="spec-row__k">${g.k}</span><span class="spec-row__v">${g.v}</span></div>`).join("")}
          </div>
          <div class="note-box">${st(_.lang,"fittedInStep",{n:f.num,short:f.short})}</div>
        </div>
      `,document.getElementById("btn-part-back").onclick=()=>{_.partDetailId=null,_.hoveredPartId=null,qt.frameCamera(e.id==="parts"?"mat":"bench",null,e.id),Ee()};return}}let r="";if(e.id==="parts")r=`
      <p class="lesson__intro">${e.intro}</p>
      <div class="section-bar">
        <span class="section-bar__title">${st(_.lang,"partsHeading")}</span>
        <span class="section-bar__count">${i.length} 项</span>
      </div>
      <div class="tile-list">
        ${i.map(d=>`
            <button type="button" class="need-chip" data-part-open="${d.id}" data-part-hover="${d.id}">
              <span class="qty-pill">${d.qty}</span>
              <span class="bom-row__name">${d.name}</span>
            </button>`).join("")}
      </div>
      ${e.note?`<div class="note-box">${e.note}</div>`:""}
    `;else if(e.id==="arena"){const d=_.drive,f=_.vision;r=`
      <div class="section-bar" style="margin-top:0;"><span class="section-bar__title">${st(_.lang,"visionHeading")}</span></div>
      <div class="vision-panel">
        <div class="seg" style="width:100%;">
          <button type="button" class="seg__btn ${f.mode==="B"?"is-active":""}" data-vmode="B" style="flex:1;justify-content:center;">${st(_.lang,"detectModeFast")}</button>
          <button type="button" class="seg__btn ${f.mode==="auto"?"is-active":""}" data-vmode="auto" style="flex:1;justify-content:center;">${st(_.lang,"detectModeAuto")}</button>
          <button type="button" class="seg__btn ${f.mode==="C"?"is-active":""}" data-vmode="C" style="flex:1;justify-content:center;">${st(_.lang,"detectModePrecision")}</button>
        </div>
        <div class="vision-model-note">
          ${_.lang==="zh"?"快速：<code>B_original_finetuned.onnx</code> · 自动：暗光(&lt;0.20)或低置信度切高精度 · 高精度：<code>best_unet.onnx</code> + <code>B</code>/<code>C_mixed_finetuned.onnx</code> 融合 · FPV 增强页：<code>nightvision_live.onnx</code>":"Fast: <code>B_original_finetuned.onnx</code> · Auto: dark(&lt;0.20) or weak det routes to Precision · Precision: <code>best_unet.onnx</code> + <code>B</code>/<code>C_mixed_finetuned.onnx</code> · Enhanced tab: <code>nightvision_live.onnx</code>"}
        </div>
        <div class="vision-btn-row">
          <button type="button" class="btn-primary" id="btn-toggle-live">
            ${f.live?st(_.lang,"liveOnBtn"):st(_.lang,"liveOffBtn")}
          </button>
          <button type="button" class="pet-btn" id="btn-detect-fpv">${st(_.lang,"singleDetectBtn")}</button>
          <button type="button" class="pet-btn" id="btn-save-fpv">${st(_.lang,"saveFpvBtn")}</button>
        </div>
        <div class="vision-summary" id="vision-summary">
          ${f.summaryText?`<strong>${un(f.lastModeLabel||"ONNX")}</strong>${f.provider?` · <strong>${un(f.provider)} · ${f.lastElapsedMs}ms</strong>`:""} · ${un(f.summaryText)}`:_.lang==="zh"?"进入仿真后自动在后台 Web Worker（WebGPU 优先）连续实时检测，不卡顿 3D 画面。":"Continuous off-thread Worker detection (WebGPU-first) runs automatically in #arena."}
        </div>
        <a href="${Ao}" class="btn-deploy-wb" style="width:100%;">${st(_.lang,"openVisionBtn")}</a>
      </div>

      <div class="section-bar"><span class="section-bar__title">${st(_.lang,"driveHeading")}</span></div>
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
            <div class="slider-row__head"><span>${st(_.lang,"speedLabel")}</span><span id="val-speed">${d.speedPct}%</span></div>
            <input type="range" min="20" max="100" value="${d.speedPct}" class="slider" id="rng-speed" />
          </div>
          <div>
            <div style="font-size:12.5px;font-weight:600;margin-bottom:4px;">${st(_.lang,"modeLabel")}</div>
            <div class="seg" style="width:100%;justify-content:space-between;">
              <button type="button" class="seg__btn ${d.mode==="manual"?"is-active":""}" data-mode="manual" style="flex:1;justify-content:center;">${st(_.lang,"modeManual")}</button>
              <button type="button" class="seg__btn ${d.mode==="auto"?"is-active":""}" data-mode="auto" style="flex:1;justify-content:center;">${st(_.lang,"modeAuto")}</button>
              <button type="button" class="seg__btn ${d.mode==="stop"?"is-active":""}" data-mode="stop" style="flex:1;justify-content:center;">${st(_.lang,"modeStop")}</button>
            </div>
          </div>
        </div>
      </div>

      <div class="section-bar"><span class="section-bar__title">${st(_.lang,"petActionsHeading")}</span></div>
      <div class="pet-actions">
        ${[["stand","actStand"],["sit","actSit"],["wave","actWave"],["mambo","actMambo"],["stretch","actStretch"],["sleep","actSleep"]].map(([g,x])=>`<button type="button" class="pet-btn ${d.action===g?"is-active":""}" data-pet-act="${g}">${st(_.lang,x)}</button>`).join("")}
        <button type="button" class="pet-btn" id="btn-head-pat">🐾 ${st(_.lang,"actPet")}</button>
      </div>

      <div class="section-bar"><span class="section-bar__title">${st(_.lang,"actuatorsHeading")}</span></div>
      <div class="actuators-row">
        <div class="switch-tile">
          <span>${st(_.lang,"ledLabel")}</span>
          <button type="button" class="toggle ${d.ledOn?"is-on":""}" id="tgl-led"></button>
        </div>
        <div class="switch-tile">
          <span>${st(_.lang,"buzzerLabel")}</span>
          <button type="button" class="toggle ${d.buzzerOn?"is-on":""}" id="tgl-buzzer"></button>
        </div>
      </div>
      <div class="slider-row" style="margin-top:10px;">
        <div class="slider-row__head"><span>${st(_.lang,"pitchLabel")}</span><span id="val-pitch">${d.pitchDeg}°</span></div>
        <input type="range" min="-18" max="18" value="${d.pitchDeg}" class="slider" id="rng-pitch" />
      </div>

      <div class="kbd-strip">
        <span><span class="kbd">WASD</span> 移动</span>
        <span><span class="kbd">Space</span> 急停</span>
        <span><span class="kbd">N</span> 夜/昼</span>
        <span><span class="kbd">V</span> 视锥</span>
        <span><span class="kbd">C</span> 跟随</span>
      </div>

      <div class="section-bar">
        <span class="section-bar__title">${st(_.lang,"serialHeading")}</span>
        <button type="button" class="term-btn" id="btn-clear-serial" style="background:#edeae0;color:var(--ink);">${st(_.lang,"clearBtn")}</button>
      </div>
      <div class="terminal">
        <div class="serial-log" id="serial-log">${Oh()}</div>
      </div>
    `}else if(e.id==="deploy"){const d=_.lang==="zh",f=_.deploy.status==="running",g=_.deploy.status==="done";r=`
      <p class="lesson__intro">${e.intro}</p>
      <div class="deploy-actions-bar">
        <button type="button" class="btn-primary" id="btn-run-deploy" ${f?"disabled":""}>
          ${f?st(_.lang,"deployingBtn"):g?st(_.lang,"deployedBtn"):st(_.lang,"deployBtn")}
        </button>
        <a href="${Ao}" class="btn-deploy-wb ${g?"is-ready":""}">${st(_.lang,"enterWorkbench")}</a>
      </div>

      <div class="section-bar"><span class="section-bar__title">${st(_.lang,"deployFeaturesHeading")}</span></div>
      <div class="feature-grid">
        ${$h.map((x,m)=>`
          <a href="./workbench/${x.hash}" class="feature-card ${m===0?"is-primary":""}">
            <div class="feature-card__body">
              <div class="feature-card__head">
                <span class="feature-card__title">${d?x.titleZh:x.titleEn}</span>
                <span class="feature-card__badge">${d?x.badgeZh:x.badgeEn}</span>
              </div>
              <div class="feature-card__desc">${d?x.descZh:x.descEn}</div>
            </div>
            <span class="feature-card__arrow">→</span>
          </a>`).join("")}
      </div>

      <div class="section-bar"><span class="section-bar__title">${st(_.lang,"deployModelsHeading")}</span></div>
      <div class="tile-list">
        ${Hi.map(x=>{const m=_.deploy.models[x.file]||{state:"pending",sizeMB:null},p=m.state==="checking"?"is-checking":m.state==="ready"?"is-ready":m.state==="missing"?"is-missing":"",T=m.state==="checking"?st(_.lang,"modelChecking"):m.state==="ready"?m.sizeMB?`${st(_.lang,"modelReady")} · ${m.sizeMB} MB`:st(_.lang,"modelReady"):m.state==="missing"?st(_.lang,"modelMissing"):st(_.lang,"modelPending");return`
            <div class="model-row">
              <div class="model-row__meta">
                <div class="model-row__file">${x.file}</div>
                <div class="model-row__desc">${d?`${x.roleZh} · ${x.descZh}`:`${x.roleEn} · ${x.descEn}`}</div>
              </div>
              <span class="model-status ${p}">${T}</span>
            </div>`}).join("")}
      </div>

      <div class="section-bar"><span class="section-bar__title">${st(_.lang,"deployLogHeading")}</span></div>
      <div class="terminal">
        <div class="serial-log" id="deploy-log">${Fh()}</div>
      </div>
    `}else{const d=(e.need||[]).map(f=>i.find(g=>g.id===f)).filter(Boolean);r=`
      <p class="lesson__intro">${e.intro}</p>
      <div class="section-bar"><span class="section-bar__title">${st(_.lang,"modulesHeading")}</span></div>
      <div class="tile-list">
        ${d.map(f=>`
            <button type="button" class="need-chip" data-part-open="${f.id}" data-part-hover="${f.id}">
              <span class="qty-pill">${f.qty}</span>
              <span class="bom-row__name">${f.name}</span>
            </button>`).join("")}
      </div>
      ${e.pins?`
        <div class="section-bar">
          <span class="section-bar__title">${st(_.lang,"pinMapHeading")}</span>
        </div>
        <div class="tile-list">
          ${e.pins.map(f=>`
              <div class="pin-row" data-wire-hover="${f.id}">
                <span class="pin-row__label">${f.label}</span>
                <span class="pin-badge">${f.pin}</span>
              </div>`).join("")}
        </div>`:""}
      ${e.highlights?`
        <div class="section-bar"><span class="section-bar__title">${st(_.lang,"highlightsHeading")}</span></div>
        <div class="highlight-list">
          ${e.highlights.map((f,g)=>`
              <div class="highlight-row">
                <span class="highlight-dot">${g+1}</span>
                <span>${f}</span>
              </div>`).join("")}
        </div>`:""}
      ${e.note?`<div class="note-box">${e.note}</div>`:""}
    `}const a=t[_.stepIdx+1];n.dataset.viewKey=s,n.innerHTML=`
    <div class="lesson__head">
      <div class="badge-circle badge-circle--lg">${e.num}</div>
      <div>
        <div class="lesson__kicker">${e.kicker}</div>
        <h1 class="lesson__title">${e.title}</h1>
      </div>
    </div>
    <div class="lesson__body">${r}</div>
    <div class="lesson__foot">
      <button type="button" class="btn-ghost" id="btn-prev-step" ${_.stepIdx===0?"disabled":""}>${st(_.lang,"backBtn")}</button>
      <span style="font-size:12px;color:var(--muted);">${st(_.lang,"stepsHint")}</span>
      ${a?`<button type="button" class="btn-primary" id="btn-next-step">${st(_.lang,"nextPrefix")}${a.short} →</button>`:`<a href="${Ao}" class="btn-primary" style="text-decoration:none;display:inline-flex;align-items:center;">${st(_.lang,"enterWorkbench")}</a>`}
    </div>
  `;const l=n.querySelector(".lesson__body");l&&o>0&&(l.scrollTop=o);const c=document.getElementById("serial-log");c&&(c.scrollTop=c.scrollHeight);const h=document.getElementById("deploy-log");h&&(h.scrollTop=h.scrollHeight),H_(e)}let Br=null,Ls=null,Fc="",_n=!1,Co=!1,Ro=0;function B_(){return Br||(Br=L_()),Br}function Bs(){Ls&&(clearTimeout(Ls),Ls=null)}function il(i=!1){if(Oe()!=="arena"||_.vision.view!=="enhanced"||Co)return;const t=document.getElementById("fpv-canvas"),e=document.getElementById("fpv-enhanced");!t||!e||(Co=!0,qt.renderFpvToCanvas(t),I_(t,e).then(n=>{n&&(_.vision.lastLuma=n.rawLuma,_.vision.lastEnhancedLuma=n.enhancedLuma),_.vision.hasEnhanced||(_.vision.hasEnhanced=!0,ve(`FPV live U-Net enhancement active (${n?`${n.rawLuma.toFixed(2)} -> ${n.enhancedLuma.toFixed(2)}`:"ready"})`,"ok")),Oe()==="arena"&&_.vision.view==="enhanced"&&nn()}).catch(n=>{_.vision.view="raw",ve(`Enhance error: ${(n==null?void 0:n.message)||n}`,"warn"),nn()}).finally(()=>{Co=!1,i&&(Ro=0)}))}function zh(i=70){Bs(),!(Oe()!=="arena"||!_.vision.live&&!_n)&&(Ls=setTimeout(()=>{Ls=null,Oe()==="arena"&&!_.vision.running&&(_n?Fa(!1):_.vision.live&&Fa(!0))},i))}function ss(){zh(30)}function k_(){Oe()==="arena"&&(_n=!0,nn(),ve("Manual single-frame detect queued…"),_.vision.running||(Bs(),Fa(!1)))}async function Fa(i=!1){if(_.vision.running||Oe()!=="arena")return;const t=document.getElementById("fpv-canvas"),e=document.getElementById("fpv-overlay");if(!t||!e)return;const n=B_();if(!n){_n=!1,_.vision.summaryText="当前浏览器不支持后台 Web Worker 检测",nn();return}const s=_n||!i;_n=!1,qt.renderFpvToCanvas(t),_.vision.running=!0,(s||!_.vision.summaryText)&&nn();try{const o=await n.run(t,_.vision.mode,.25);if(!o||Oe()!=="arena")return;if(_.vision.boxes=o.boxes,_.vision.lastElapsedMs=o.elapsedMs,_.vision.provider=o.provider,_.vision.lastModeLabel=o.modeLabel,_.vision.lastLuma=o.luma,_.vision.lastEnhancedRescued=o.enhancedRescued||0,N_(e,o.boxes,t.width,t.height),o.boxes.length>0){const r=new Map;for(const u of o.boxes){const d=Na[u.cls];r.set(d,(r.get(d)||0)+1)}const a=o.boxes[0],l=`${Na[a.cls]} ${Math.round(a.score*100)}%`,c=[...r.entries()].map(([u,d])=>`${u}×${d}`).join(" "),h=_.vision.lastEnhancedRescued>0?_.lang==="zh"?`（含增强路 ${_.vision.lastEnhancedRescued} 个）`:` (${_.vision.lastEnhancedRescued} enhanced)`:"";_.vision.summaryText=`检出 ${o.boxes.length} 个：${c}${h}`,_.vision.lastTargetLabel=l,(s||Fc!==`${o.provider}:${o.modelUsed}`)&&(ve(`FPV [${o.modeLabel} · ${o.provider}] ${l} (${o.elapsedMs}ms)`,"ok"),Fc=`${o.provider}:${o.modelUsed}`)}else _.vision.summaryText=_.lang==="zh"?"当前视野未检出目标":"No detections",_.vision.lastTargetLabel=_.lang==="zh"?"无":"None",s&&ve(`FPV [${o.modeLabel} · ${o.provider}] no detections (${o.elapsedMs}ms)`,"warn")}catch(o){(o==null?void 0:o.name)!=="AbortError"&&(_.vision.summaryText=(o==null?void 0:o.message)||"后台推理失败",_.vision.lastTargetLabel="ERR",ve(`FPV worker error: ${(o==null?void 0:o.message)||o}`,"warn"))}finally{_.vision.running=!1,nn(),Oe()==="arena"&&(_n||_.vision.live)&&zh(_n?15:70)}}async function z_(){if(_.deploy.status==="running")return;_.deploy.status="running",_.deploy.logs=[],_.showFov=!0,tn(),zi("Starting Hakimi Night Vision model deployment…");for(const t of Hi)_.deploy.models[t.file]={state:"checking",sizeMB:null};Ee();let i=0;for(const t of Hi){_.deploy.models[t.file]={state:"checking",sizeMB:null},Ee();const e=`./workbench/model/${t.file}`;try{const n=await fetch(e,{method:"HEAD"});if(n.ok){const s=Number(n.headers.get("content-length")||0),o=s>0?(s/(1024*1024)).toFixed(1):null;_.deploy.models[t.file]={state:"ready",sizeMB:o},i++,zi(`OK  ${t.file}${o?` (${o} MB)`:""}`,"ok")}else _.deploy.models[t.file]={state:"missing",sizeMB:null},zi(`ERR ${t.file} -> HTTP ${n.status}`,"warn")}catch(n){_.deploy.models[t.file]={state:"missing",sizeMB:null},zi(`ERR ${t.file} -> ${(n==null?void 0:n.message)||"network error"}`,"warn")}await new Promise(n=>setTimeout(n,200)),Ee()}_.deploy.status="done",i===Hi.length?(zi("All 4 ONNX models verified. Hakimi Vision ready!","ok"),zo(_.simConfig.buzzerAudio)):zi(`Verified ${i}/${Hi.length} models.`,"warn"),ye(),kh(),Ee()}function H_(i){const t=document.getElementById("lesson-card");t.querySelectorAll("[data-part-open]").forEach(s=>{s.onclick=()=>{_.partDetailId=s.dataset.partOpen,_.hoveredPartId=s.dataset.partOpen,qt.frameCamera("bench",_.partDetailId),Ee()}}),t.querySelectorAll("[data-part-hover]").forEach(s=>{s.onmouseenter=()=>{_.hoveredPartId=s.dataset.partHover},s.onmouseleave=()=>{_.partDetailId||(_.hoveredPartId=null)}}),t.querySelectorAll("[data-wire-hover]").forEach(s=>{s.onmouseenter=()=>{_.hoveredWireId=s.dataset.wireHover},s.onmouseleave=()=>{_.hoveredWireId=null}});const e=document.getElementById("btn-run-deploy");if(e&&(e.onclick=()=>z_()),i.id==="arena"){t.querySelectorAll("[data-vmode]").forEach(h=>{h.onclick=()=>{_.vision.mode=h.dataset.vmode,_.vision.mode==="C"?(_.vision.view="enhanced",il(!0)):_.vision.mode==="B"&&(_.vision.view="raw"),ve(`FPV mode -> ${_.vision.mode}`),Ee(),nn(),_.vision.live&&!_.vision.running&&ss()}});const s=document.getElementById("btn-toggle-live");s&&(s.onclick=()=>{_.vision.live=!_.vision.live,ve(`Live FPV detection -> ${_.vision.live?"ON":"PAUSED"}`),s.textContent=_.vision.live?st(_.lang,"liveOnBtn"):st(_.lang,"liveOffBtn"),nn(),_.vision.live?ss():Bs()});const o=document.getElementById("btn-detect-fpv");o&&(o.onclick=()=>k_());const r=document.getElementById("btn-save-fpv");r&&(r.onclick=()=>{const h=_.vision.view==="enhanced"&&_.vision.hasEnhanced,u=document.getElementById(h?"fpv-enhanced":"fpv-canvas"),d=document.getElementById("fpv-overlay");if(!u)return;const f=document.createElement("canvas");f.width=u.width,f.height=u.height;const g=f.getContext("2d");g.drawImage(u,0,0),d&&g.drawImage(d,0,0);const x=document.createElement("a");x.href=f.toDataURL("image/png"),x.download=`hakimi-fpv-${_.nightMode?"night":"day"}.png`,x.click(),ve("Saved FPV snapshot PNG","ok")});const a=(h,u)=>{if(h==="stop"){_.drive.mode="stop",_.drive.dpad={throttle:0,turn:0},ve("EMERGENCY STOP"),Ee();return}u&&(_.drive.mode="manual"),_.drive.dpad=u?{throttle:h==="up"?1:h==="down"?-1:0,turn:h==="left"?1:h==="right"?-1:0}:{throttle:0,turn:0}};t.querySelectorAll("[data-dpad]").forEach(h=>{const u=h.dataset.dpad;h.onpointerdown=()=>a(u,!0),h.onpointerup=()=>a(u,!1),h.onpointerleave=()=>a(u,!1)});const l=document.getElementById("rng-speed");l.oninput=()=>{_.drive.speedPct=Number(l.value),document.getElementById("val-speed").textContent=`${_.drive.speedPct}%`};const c=document.getElementById("rng-pitch");c.oninput=()=>{_.drive.pitchDeg=Number(c.value),document.getElementById("val-pitch").textContent=`${_.drive.pitchDeg}°`},t.querySelectorAll("[data-mode]").forEach(h=>{h.onclick=()=>{_.drive.mode=h.dataset.mode,_.drive.mode==="auto"?(Ho.reset(),ve("Mode -> AUTO (Obstacle avoider active)","ok")):ve(`Mode -> ${_.drive.mode.toUpperCase()}`),ye(),Ee()}}),t.querySelectorAll("[data-pet-act]").forEach(h=>{h.onclick=()=>{const u=h.dataset.petAct;_.drive.mode="manual",_.drive.action=u,_.drive.mood=u==="mambo"?"mambo":u==="sleep"?"sleep":"happy",u==="mambo"?Nh(_.simConfig.buzzerAudio):zo(_.simConfig.buzzerAudio),ve(`Pet Action -> ${u.toUpperCase()}`,"ok"),Ee()}}),document.getElementById("btn-head-pat").onclick=()=>{_.drive.mode="manual",_.drive.mood="pet",_.drive.action="wave",zo(_.simConfig.buzzerAudio),ve("TTP223 Head Touch -> Happy chirp & wave!","ok"),setTimeout(()=>{_.drive.mood==="pet"&&(_.drive.mood="happy")},2200),Ee()},document.getElementById("tgl-led").onclick=()=>{_.drive.ledOn=!_.drive.ledOn,ve(`Collar LED: ${_.drive.ledOn?"ON":"OFF"}`),Ee()},document.getElementById("tgl-buzzer").onclick=()=>{_.drive.buzzerOn=!_.drive.buzzerOn,_.drive.buzzerOn&&Ih(_.simConfig.buzzerAudio),ve(`Buzzer: ${_.drive.buzzerOn?"ON":"OFF"}`),Ee()},document.getElementById("btn-clear-serial").onclick=()=>{_.drive.serialLines=[],document.getElementById("serial-log").innerHTML=""}}document.getElementById("btn-prev-step").onclick=()=>_i(_.stepIdx-1);const n=document.getElementById("btn-next-step");n&&(n.onclick=()=>_i(_.stepIdx+1))}function Ne(){const i=document.getElementById("modal-root");if(!_.settingsOpen&&!_.flowModalOpen){i.innerHTML="";return}if(_.settingsOpen)i.innerHTML=`
      <div class="modal-backdrop" id="modal-bg">
        <div class="modal-card">
          <div class="modal-head">
            <div class="modal-title">${st(_.lang,"settingsTitle")}</div>
            <button type="button" class="icon-pill icon-pill--sq" id="btn-close-modal">✕</button>
          </div>
          <div class="section-bar"><span class="section-bar__title">${st(_.lang,"connectLabel")}</span></div>
          <div class="seg" style="width:100%;">
            <button type="button" class="seg__btn ${_.simConfig.target==="sim"?"is-active":""}" data-target="sim" style="flex:1;justify-content:center;">${st(_.lang,"simPill")}</button>
            <button type="button" class="seg__btn ${_.simConfig.target==="real"?"is-active":""}" data-target="real" style="flex:1;justify-content:center;">${st(_.lang,"realPill")}</button>
          </div>
          <p style="font-size:13px;color:var(--muted);margin:8px 0 12px;">
            ${_.simConfig.target==="sim"?st(_.lang,"connectSimDesc"):st(_.lang,"connectRealDesc")}
          </p>
          <div class="section-bar"><span class="section-bar__title">${st(_.lang,"displaySoundHeading")}</span></div>
          <div class="tile-list">
            <div class="switch-tile"><span>${st(_.lang,"optNight")}</span><button type="button" class="toggle ${_.nightMode?"is-on":""}" id="set-night"></button></div>
            <div class="switch-tile"><span>${st(_.lang,"optBuzzer")}</span><button type="button" class="toggle ${_.simConfig.buzzerAudio?"is-on":""}" id="set-buzzer"></button></div>
            <div class="switch-tile"><span>${st(_.lang,"optBeam")}</span><button type="button" class="toggle ${_.simConfig.showBeam?"is-on":""}" id="set-beam"></button></div>
            <div class="switch-tile"><span>${st(_.lang,"optFov")}</span><button type="button" class="toggle ${_.showFov?"is-on":""}" id="set-fov"></button></div>
            <div class="switch-tile"><span>${st(_.lang,"optChase")}</span><button type="button" class="toggle ${_.simConfig.chaseCam?"is-on":""}" id="set-chase"></button></div>
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:16px;">
            <button type="button" class="btn-ghost" id="btn-reset-sim">${st(_.lang,"resetSimBtn")}</button>
            <button type="button" class="btn-primary" id="btn-apply-settings">${st(_.lang,"applyBtn")}</button>
          </div>
        </div>
      </div>
    `,i.querySelectorAll("[data-target]").forEach(t=>{t.onclick=()=>{_.simConfig.target=t.dataset.target,Ne()}}),document.getElementById("set-night").onclick=()=>{_.nightMode=!_.nightMode,Ne()},document.getElementById("set-buzzer").onclick=()=>{_.simConfig.buzzerAudio=!_.simConfig.buzzerAudio,Ne()},document.getElementById("set-beam").onclick=()=>{_.simConfig.showBeam=!_.simConfig.showBeam,Ne()},document.getElementById("set-fov").onclick=()=>{_.showFov=!_.showFov,Ne()},document.getElementById("set-chase").onclick=()=>{_.simConfig.chaseCam=!_.simConfig.chaseCam,Ne()},document.getElementById("btn-reset-sim").onclick=()=>{qt.dog.root.position.set(0,0,0),qt.dog.root.rotation.set(0,0,0),Ho.reset(),ve("Simulation pose reset to origin"),_.settingsOpen=!1,Ne()},document.getElementById("btn-close-modal").onclick=document.getElementById("btn-apply-settings").onclick=()=>{tn(),_.settingsOpen=!1,Ne(),ye()},document.getElementById("modal-bg").onclick=t=>{t.target.id==="modal-bg"&&(_.settingsOpen=!1,Ne())};else if(_.flowModalOpen){const t=Po.find(s=>s.id===_.selectedFlowId)||Po[1],e=_.drive.mode==="auto"?Ho.activeNode:null,n=_.lang==="zh";i.innerHTML=`
      <div class="modal-backdrop" id="modal-bg">
        <div class="modal-card modal-card--wide">
          <div class="modal-head">
            <div>
              <span class="modal-title">${st(_.lang,"flowModalTitle")}</span>
              <span style="margin-left:10px;font-size:13px;color:var(--muted);">${st(_.lang,"flowModalSub")}</span>
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="font-size:12.5px;color:var(--muted);">${st(_.lang,"flowPickHint")}</span>
              <button type="button" class="icon-pill icon-pill--sq" id="btn-close-modal">✕</button>
            </div>
          </div>
          <div class="flow-svg-box" id="flow-modal-svg">${T_(e,_.selectedFlowId,_.lang,!1)}</div>
          <div class="flow-detail-grid">
            <div class="card" style="padding:12px 14px;">
              <span class="qty-pill" style="background:var(--yellow);color:var(--yellow-ink);">${t.type.toUpperCase()}</span>
              <h3 style="margin:8px 0 6px;color:var(--ink);">${n?t.labelZh:t.labelEn}</h3>
              <p style="margin:0;font-size:13.5px;color:var(--ink-soft);">${n?t.descZh:t.descEn}</p>
            </div>
            <div class="terminal">
              <div class="terminal__bar"><span>hakimi_esp32_vision.ino · ${t.lines}</span></div>
              <pre class="terminal__pre"><code>${un(t.code)}</code></pre>
            </div>
          </div>
        </div>
      </div>
    `,i.querySelectorAll("[data-flow-id]").forEach(s=>{s.onclick=()=>{_.selectedFlowId=s.dataset.flowId,Ne()}}),document.getElementById("btn-close-modal").onclick=()=>{_.flowModalOpen=!1,Ne()},document.getElementById("modal-bg").onclick=s=>{s.target.id==="modal-bg"&&(_.flowModalOpen=!1,Ne())}}}function _i(i,t=!0){const e=Math.max(0,Math.min(Xi.length-1,i));_.stepIdx=e,_.partDetailId=null,_.hoveredPartId=null,_.hoveredWireId=null,_.exploded=!1;const n=Xi[e].id,s=e>=1&&e<=3;t&&s?(_.isPlaying=!0,_.animPhase=0):(_.isPlaying=!1,_.animPhase=1),n!=="arena"&&Bs(),t&&n==="arena"&&(_.drive.mode="manual",_.drive.action="stand",_.drive.mood="happy",zo(_.simConfig.buzzerAudio));const o=Xi[e].hash;window.location.hash!==o&&(window.location.hash=o);const r=n==="arena",a=n==="parts";qt.setMode(r),qt.frameCamera(a?"mat":r?"arena":"bench",null,n,!1),Jo(),r&&_.vision.live&&ss()}function Jo(){F_(),ye(),kh(),Ee(),Ne()}window.addEventListener("hashchange",()=>{if(window.location.hash===Xi[_.stepIdx].hash)return;const i=_.stepIdx;Bh(),i!==_.stepIdx&&_.stepIdx>=1&&_.stepIdx<=3&&(_.isPlaying=!0,_.animPhase=0);const t=Oe();t!=="arena"&&Bs();const e=t==="arena",n=t==="parts";qt.setMode(e),qt.frameCamera(n?"mat":e?"arena":"bench",null,t,!1),Jo(),e&&_.vision.live&&ss()});window.addEventListener("keydown",i=>{if(i.target.tagName==="INPUT"||i.target.tagName==="TEXTAREA")return;const t=i.key.toLowerCase();if(i.key==="Escape"){if(_.settingsOpen||_.flowModalOpen){_.settingsOpen=!1,_.flowModalOpen=!1,Ne();return}if(_.partDetailId){_.partDetailId=null,_.hoveredPartId=null,qt.frameCamera(Oe()==="parts"?"mat":"bench",null,Oe()),Ee();return}}if(t==="v"&&_.stepIdx>=3){_.showFov=!_.showFov,tn(),ye();return}if(Oe()!=="arena"){i.key==="ArrowRight"?_i(_.stepIdx+1):i.key==="ArrowLeft"?_i(_.stepIdx-1):t==="e"&&_.stepIdx>=1?(_.exploded=!_.exploded,ye()):t==="x"&&_.stepIdx>=3&&(_.shellXray=!_.shellXray,ye());return}t==="n"?(_.nightMode=!_.nightMode,tn(),ye()):t==="w"||i.key==="ArrowUp"?(_.drive.mode="manual",_.drive.keys.up=!0):t==="s"||i.key==="ArrowDown"?(_.drive.mode="manual",_.drive.keys.down=!0):t==="a"||i.key==="ArrowLeft"?(_.drive.mode="manual",_.drive.keys.left=!0):t==="d"||i.key==="ArrowRight"?(_.drive.mode="manual",_.drive.keys.right=!0):i.code==="Space"?(i.preventDefault(),_.drive.mode="stop",ve("EMERGENCY STOP"),Ee()):t==="l"?(_.drive.ledOn=!_.drive.ledOn,Ee()):t==="m"?(_.drive.mode="manual",_.drive.action="mambo",_.drive.mood="mambo",Nh(_.simConfig.buzzerAudio),ve("Pet Action -> MAMBO!","ok"),Ee()):t==="x"?(_.shellXray=!_.shellXray,ye()):t==="c"&&(_.simConfig.chaseCam=!_.simConfig.chaseCam,tn(),ye())});window.addEventListener("keyup",i=>{const t=i.key.toLowerCase();(t==="w"||i.key==="ArrowUp")&&(_.drive.keys.up=!1),(t==="s"||i.key==="ArrowDown")&&(_.drive.keys.down=!1),(t==="a"||i.key==="ArrowLeft")&&(_.drive.keys.left=!1),(t==="d"||i.key==="ArrowRight")&&(_.drive.keys.right=!1)});document.getElementById("label-layer").addEventListener("click",i=>{const t=i.target.closest("[data-part-id]");t&&(_.partDetailId=t.dataset.partId,_.hoveredPartId=t.dataset.partId,Ee())});const sl=Oe(),ol=sl==="arena",G_=sl==="parts";qt.dog.setBoard("esp32");qt.setMode(ol);qt.frameCamera(G_?"mat":ol?"arena":"bench",null,sl,!0);Jo();ol&&_.vision.live&&ss();let Bc=performance.now(),vo=0,kr=0,zr=0;const V_=Ia.map(i=>({kind:i.r?"cylinder":"box",x:i.x,z:i.z,w:i.w||4,d:i.d||4,r:i.r||4,rot:i.rot||0,color:i.color||"#d49a5a"}));function Hh(i){requestAnimationFrame(Hh);const t=Math.min(.05,(i-Bc)/1e3);Bc=i,vo+=t;const e=Oe(),n=e==="arena",s=e==="deploy",o=e==="parts";if(_.isPlaying){const u=e==="electronics"?3.8:2.8;_.animPhase+=t/u*_.playSpeed,_.animPhase>=1&&(_.animPhase=1,_.isPlaying=!1,ye())}else _.animPhase=1;const r=document.getElementById("bench-progress"),a=document.getElementById("bench-progress-fill");r&&a&&(r.classList.toggle("is-visible",_.isPlaying),a.style.width=`${Math.round(_.animPhase*100)}%`);const l=Math.min(4,_.stepIdx+1),c=qt.dog.applyBuildState({stepNum:l,isMatLayout:o,explodeAmt:o||n?0:_.exploded?1:0,highlightPartId:_.hoveredPartId,highlightWireId:_.hoveredWireId,animPhase:Math.min(1,_.animPhase),isPlaying:_.isPlaying,shellXray:_.shellXray,dt:t}),h=document.getElementById("lesson-card");if(h&&h.querySelectorAll(".pin-row").forEach(d=>{d.classList.toggle("is-animating",_.isPlaying&&d.dataset.wireHover===c.activeAutoWireId)}),o)qt.dog.setBeamVisible(!1),qt.dog.setFovVisible(!1,!1),qt.dog.oledFace.draw("happy",!1);else{let u=0,d=0,f=0,g="stand",x="happy",m=!1;if(n){const M=qt.measureDistanceCm(0),y=qt.measureDistanceCm(Math.PI/4),U=qt.measureDistanceCm(-Math.PI/4);if(_.drive.frontDistCm=M,_.drive.mode==="auto"){const C=Ho.step(t,{frontDistCm:M,leftDistCm:y,rightDistCm:U});u=C.throttle,d=C.turn,f=C.headYawDeg,g=C.action,x=C.mood,m=C.ledAlert||_.drive.ledOn,C.beep&&(Ih(_.simConfig.buzzerAudio),ve(C.statusText,"warn"))}else _.drive.mode==="manual"?(u=(_.drive.keys.up?1:0)-(_.drive.keys.down?1:0)+_.drive.dpad.throttle,d=(_.drive.keys.left?1:0)-(_.drive.keys.right?1:0)+_.drive.dpad.turn,u=Math.max(-1,Math.min(1,u)),d=Math.max(-1,Math.min(1,d)),g=_.drive.action,x=_.drive.mood,m=_.drive.ledOn):(g="stand",x="alert",m=!0);if(Math.abs(d)>.02&&(qt.dog.root.rotation.y+=d*t*2.1*(.5+_.drive.speedPct/100)),Math.abs(u)>.02){const C=u*t*14*(.4+_.drive.speedPct/120),R=qt.dog.root.rotation.y,N=qt.dog.root.position.x+Math.sin(R)*C,E=qt.dog.root.position.z+Math.cos(R)*C;qt.checkCollision(N,E)||(qt.dog.root.position.x=N,qt.dog.root.position.z=E)}qt.dog.setBeamVisible(_.simConfig.showBeam,M),qt.updateChaseCamera(_.simConfig.chaseCam),b_(document.getElementById("minimap-canvas"),{dogX:qt.dog.root.position.x,dogZ:qt.dog.root.position.z,dogYaw:qt.dog.root.rotation.y,obstacles:V_,arenaHalfSize:ui})}else qt.dog.setBeamVisible(!1),s&&(f=Math.sin(vo*.9)*18,_.deploy.status==="done"&&(x="mambo"));qt.dog.setFovVisible(_.stepIdx>=3&&_.showFov,_.deploy.status==="done"||n&&_.nightMode);const p=qh({action:g,time:vo,moveThrottle:u,moveTurn:d,speedPct:_.drive.speedPct,pitchDeg:n?_.drive.pitchDeg:0,headYawDeg:f});if(!n&&c.stepSelfTestPose&&(typeof c.stepSelfTestPose.headYaw=="number"&&(p.headYaw=c.stepSelfTestPose.headYaw),typeof c.stepSelfTestPose.tailWag=="number"&&(p.tailWag=c.stepSelfTestPose.tailWag),typeof c.stepSelfTestPose.flex=="number"))for(const M of["fl","fr","rl","rr"])p.joints[M].hipRad+=c.stepSelfTestPose.flex,p.joints[M].kneeRad-=c.stepSelfTestPose.flex*1.4;qt.dog.applyPose(p,t,!1),qt.dog.setLedState(!!c.stepSelfTestLed||m),_.drive.gaitLabel=p.gaitLabel,_.drive.mood=x;const T=vo%4.2>4.02;if(qt.dog.oledFace.draw(x,T),n){if(zr+=t,zr>=.055){zr=0;const M=document.getElementById("fpv-canvas");M&&qt.renderFpvToCanvas(M)}_.vision.view==="enhanced"&&(Ro+=t,Ro>=.14&&!Co&&(Ro=0,il(!1)))}if(kr+=t,n&&kr>.1){kr=0;const M=document.getElementById("hud-dist"),y=document.getElementById("hud-gait"),U=document.getElementById("hud-mode"),C=document.getElementById("hud-target");M&&(M.textContent=`${_.drive.frontDistCm.toFixed(1)} cm`,M.classList.toggle("is-alert",_.drive.frontDistCm<24)),y&&(y.textContent=_.drive.gaitLabel),U&&(U.textContent=_.drive.mode.toUpperCase()),C&&(C.textContent=_.vision.lastTargetLabel)}}qt.render(t),qt.syncMatLabels(kc("esp32",_.lang),o&&!_.partDetailId,_.hoveredPartId)}requestAnimationFrame(Hh);
