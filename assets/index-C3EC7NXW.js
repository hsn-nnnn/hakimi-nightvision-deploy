(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const qr={zh:{brand:"哈基米视觉平台",subtitlePrefix:"夜间视觉系统",subtitleText:"ESP32 载体 · 算法部署 · 工作台",switchWorkbench:"哈基米工作台 →",workbenchTitle:"3D 硬件装配台",arenaTitle:"3D 夜间仿真竞技场",arenaTitleDay:"3D 桌面仿真竞技场",deployTitle:"夜间视觉 · 算法部署台",simPill:"3D 仿真器",realPill:"实车 (ESP32 Wi-Fi)",playTitle:"播放 / 暂停装配动画",speedTitle:"切换播放速度",explodeTitle:"爆炸视图 (E)",xrayTitle:"外壳透视 X-Ray (X)",fovTitle:"视觉视锥体 (V)",chaseTitle:"跟随视角 (C)",nightTitle:"切换夜间 / 白天光照 (N)",flowTitle:"打开自主决策流程图",backBtn:"← 上一步",stepsHint:"方向键切换阶段",nextPrefix:"下一步：",enterWorkbench:"进入哈基米工作台 →",backToStep:"← 返回第 {n} 步 · {short}",escBadge:"Esc",specsHeading:"核心参数",fittedInStep:"集成于第 {n} 步 · {short}",modulesHeading:"包含模块",highlightsHeading:"架构说明",pinMapHeading:"ESP32 总线与引脚映射",flowMiniTitle:"决策流程图",flowAutoOff:"自动巡航未开启",flowModalTitle:"机械狗自主决策逻辑",flowModalSub:"避障与交互状态机",flowPickHint:"点击节点查看对应代码",hudDistance:"前方距离",hudGait:"当前步态",hudMode:"运行模式",hudTarget:"识别目标",driveHeading:"运动控制",speedLabel:"速度",modeLabel:"模式",modeManual:"手动",modeAuto:"自动",modeStop:"急停",nightModeBtn:"夜间",dayModeBtn:"白天",visionHeading:"夜间视觉检测联动",detectModeFast:"快速",detectModeAuto:"自动",detectModePrecision:"高精度",liveOnBtn:"实时检测: 运行中",liveOffBtn:"开启实时检测",singleDetectBtn:"单帧检测",saveFpvBtn:"保存 PNG",fpvTitle:"哈基米第一视角",fpvRaw:"原图",fpvEnhanced:"增强",fpvQuickDetect:"暂停实时",fpvQuickResume:"开启实时",petActionsHeading:"哈基米 互动动作",actStand:"站立",actSit:"坐下",actWave:"招手",actMambo:"曼波舞",actStretch:"伸懒腰",actSleep:"趴下睡觉",actPet:"摸头杀",openVisionBtn:"进入哈基米工作台（完整功能） →",actuatorsHeading:"外设与姿态",ledLabel:"项圈 LED",buzzerLabel:"蜂鸣器",pitchLabel:"俯仰角",serialHeading:"视觉与串口日志",clearBtn:"清空",settingsTitle:"仿真与显示设置",connectLabel:"仿真目标",connectSimDesc:"纯软件模式：在 3D 桌面夜间场景中实时取景并调用本地 ONNX 模型推理，无需任何硬件。",connectRealDesc:"预留接口：后续可通过 WebSocket (ws://192.168.4.1:81) 联动真实 ESP32 载具。",displaySoundHeading:"显示与音效",optBuzzer:"通过浏览器扬声器播放蜂鸣器提示音",optBeam:"显示 HC-SR04 超声波探测光束",optFov:"显示头部夜间视觉摄像头视锥",optNight:"3D 仿真默认启用夜间暗光环境",optChase:"3D 相机自动跟随机械狗移动",resetSimBtn:"重置仿真位置",applyBtn:"应用设置",stepLabel:"阶段 {n} / 6",partsHeading:"全车硬件模块",deployFeaturesHeading:"哈基米工作台能力",deployModelsHeading:"本地 ONNX 模型清单",deployLogHeading:"部署日志",deployBtn:"部署视觉算法到哈基米",deployingBtn:"正在校验与部署…",deployedBtn:"已部署 · 重新校验",modelPending:"待校验",modelChecking:"校验中…",modelReady:"已就绪",modelMissing:"未找到"},en:{brand:"HAKIMI VISION",subtitlePrefix:"NIGHT VISION SYSTEM",subtitleText:"ESP32 Carrier · Deploy · Workbench",switchWorkbench:"Workbench →",workbenchTitle:"3D ASSEMBLY BENCH",arenaTitle:"3D NIGHT ARENA",arenaTitleDay:"3D TEST ARENA",deployTitle:"VISION DEPLOYMENT",simPill:"3D Simulator",realPill:"Real dog (ESP32 Wi-Fi)",playTitle:"Play / Pause assembly animation",speedTitle:"Playback speed",explodeTitle:"Exploded view (E)",xrayTitle:"Shell X-Ray (X)",fovTitle:"Camera FOV cone (V)",chaseTitle:"Chase view (C)",nightTitle:"Toggle Night / Day lighting (N)",flowTitle:"Open autonomous decision flowchart",backBtn:"← Back",stepsHint:"arrow keys",nextPrefix:"Next: ",enterWorkbench:"Open Hakimi Workbench →",backToStep:"← Back to step {n} · {short}",escBadge:"Esc",specsHeading:"SPECS",fittedInStep:"Integrated in step {n} · {short}",modulesHeading:"MODULES",highlightsHeading:"HIGHLIGHTS",pinMapHeading:"ESP32 BUS & PIN MAP",flowMiniTitle:"PROGRAM FLOW",flowAutoOff:"Auto is off",flowModalTitle:"HOW THE PET DECIDES",flowModalSub:"Obstacle avoider & pet state machine",flowPickHint:"Pick a box to see its code",hudDistance:"DISTANCE",hudGait:"GAIT",hudMode:"MODE",hudTarget:"DETECTED",driveHeading:"DRIVE",speedLabel:"Speed",modeLabel:"Mode",modeManual:"Manual",modeAuto:"Auto",modeStop:"Stop",nightModeBtn:"Night",dayModeBtn:"Day",visionHeading:"NIGHT VISION DETECTION",detectModeFast:"Fast",detectModeAuto:"Auto",detectModePrecision:"Precision",liveOnBtn:"Live: Running",liveOffBtn:"Start Live",singleDetectBtn:"Detect Once",saveFpvBtn:"Save PNG",fpvTitle:"Hakimi FPV Camera",fpvRaw:"Raw",fpvEnhanced:"Enhanced",fpvQuickDetect:"Pause Live",fpvQuickResume:"Resume Live",petActionsHeading:"HAKIMI PET ACTIONS",actStand:"Stand",actSit:"Sit",actWave:"Wave",actMambo:"Mambo",actStretch:"Stretch",actSleep:"Sleep",actPet:"Head Pat",openVisionBtn:"Open Hakimi Workbench (Full) →",actuatorsHeading:"ACTUATORS & POSTURE",ledLabel:"Collar LED",buzzerLabel:"Buzzer",pitchLabel:"Pitch",serialHeading:"VISION & SERIAL LOG",clearBtn:"Clear",settingsTitle:"SETTINGS",connectLabel:"SIMULATION TARGET",connectSimDesc:"Software-only mode: real-time 3D night FPV capture with local ONNX inference, no hardware required.",connectRealDesc:"Reserved WebSocket interface (ws://192.168.4.1:81) for a future ESP32 carrier.",displaySoundHeading:"DISPLAY & SOUND",optBuzzer:"Play the buzzer through the speakers",optBeam:"Show the ultrasonic beam",optFov:"Show the night vision camera FOV cone",optNight:"Use night lighting by default in 3D arena",optChase:"Camera follows the robot dog",resetSimBtn:"Reset simulation",applyBtn:"Apply",stepLabel:"STAGE {n} OF 6",partsHeading:"HARDWARE MODULES",deployFeaturesHeading:"WORKBENCH CAPABILITIES",deployModelsHeading:"LOCAL ONNX MODELS",deployLogHeading:"DEPLOY LOG",deployBtn:"Deploy Vision Models to Hakimi",deployingBtn:"Checking & deploying…",deployedBtn:"Deployed · Re-check",modelPending:"Pending",modelChecking:"Checking…",modelReady:"Ready",modelMissing:"Missing"}};function rt(i,t,e={}){let s=(qr[i]||qr.zh)[t]??qr.zh[t]??t;for(const[r,o]of Object.entries(e))s=s.replaceAll(`{${r}}`,String(o));return s}function kh(i,t="stm32"){const e={parts:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="3" y="6" width="30" height="24" rx="3" fill="#317660"/><path d="M9 12h18M9 18h18M9 24h18" stroke="#9ad4bf" stroke-width="1.2"/><rect x="7" y="10" width="7" height="5" rx="1" fill="#f6c047"/><rect x="17" y="10" width="9" height="5" rx="1" fill="#1e3a5c"/><circle cx="22" cy="22" r="3" fill="#e5e7eb"/></svg>',chassis:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="7" y="11" width="22" height="10" rx="3" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.6"/><rect x="6" y="13" width="24" height="2.4" rx="1" fill="#f6c047"/><path d="M11 21l-2.5 7M15 21l1.5 7M21 21l-1.5 7M25 21l2.5 7" stroke="#1e3a5c" stroke-width="2.2" stroke-linecap="round"/></svg>',controller:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="9" width="28" height="18" rx="2.5" fill="#1d232f"/><rect x="16" y="12" width="11" height="12" rx="1.5" fill="#c8d0dc"/><path d="M7 13v10h3v-7h3v7" fill="none" stroke="#e8be54" stroke-width="1.5"/><path d="M7 10h22M7 26h22" stroke="#e8be54" stroke-width="2" stroke-dasharray="2 2"/></svg>',electronics:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="9" width="28" height="18" rx="2.5" fill="#1d232f"/><rect x="16" y="12" width="11" height="12" rx="1.5" fill="#c8d0dc"/><path d="M7 13v10h3v-7h3v7" fill="none" stroke="#e8be54" stroke-width="1.5"/><path d="M7 10h22M7 26h22" stroke="#e8be54" stroke-width="2" stroke-dasharray="2 2"/></svg>',vision:'<svg viewBox="0 0 36 36" width="28" height="28"><path d="M9 12l3-5 4 4h4l4-4 3 5v13a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3z" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.5"/><rect x="11.5" y="14" width="13" height="8" rx="1.5" fill="#09111e"/><path d="M13.5 18a2 2 0 0 1 2.8 0M19.7 18a2 2 0 0 1 2.8 0" stroke="#fdd062" stroke-width="1.6" stroke-linecap="round"/><circle cx="18" cy="10" r="3.4" fill="#1e3a5c" stroke="#fdd062" stroke-width="1.2"/><circle cx="18" cy="10" r="1.4" fill="#38bdf8"/></svg>',arena:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="8" y="13" width="20" height="10" rx="4" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.5"/><rect x="12" y="12" width="12" height="3" rx="1.5" fill="#f6c047"/><path d="M12 23l-2 6M24 23l2 6M14 13l-1-5 4 3M22 13l1-5-4 3" stroke="#1e3a5c" stroke-width="2.2" stroke-linecap="round"/><circle cx="18" cy="10" r="1.7" fill="#1f9a78"/></svg>',deploy:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="6" width="28" height="24" rx="4" fill="#13203a"/><path d="M9 13V9h4M23 9h4v4M27 23v4h-4M13 27H9v-4" fill="none" stroke="#fdd062" stroke-width="2" stroke-linecap="round"/><rect x="13" y="13" width="10" height="10" rx="2" fill="none" stroke="#6ee7b7" stroke-width="1.8"/><circle cx="18" cy="18" r="2.2" fill="#fdd062"/></svg>'};return e[i]||e.chassis}function Lc(i="stm32",t="zh"){const e=t==="zh";return[{id:"camera",qty:"1×",step:4,category:e?"夜间视觉核心":"NIGHT VISION",name:e?"夜间广角视觉摄像头模组（IR 补光）":"Wide-angle night vision camera (IR ring)",matLabel:e?"夜间视觉摄像头":"Night vision cam",desc:e?"安装在哈基米额头正中的光学摄像头模组，内置 4 颗微缩红外补光灯与镀膜广角镜头，采集的暗光图像/视频流直接送入「哈基米工作台」进行低光增强与目标检测。":"Head-mounted optical camera with coated wide-angle lens and 4 IR LEDs feeding the Hakimi Workbench.",specs:[{k:e?"光学镜头":"OPTICS",v:e?"广角多层镀膜镜头":"Multi-coated wide-angle"},{k:e?"辅助照明":"ILLUMINATION",v:e?"4× 红外补光 LED":"4× micro IR LED ring"},{k:e?"推理后端":"PIPELINE",v:e?"U-Net 低光增强 + YOLO 双路检测":"U-Net enhance + Dual YOLO"}]},{id:"chassis",qty:"1×",step:2,category:e?"结构件":"STRUCTURE",name:e?"碳纤/亚克力机身底板 + 铜柱框架":"Chassis deck + M2 brass standoffs",matLabel:e?"机身底板与铜柱":"Chassis & standoffs",desc:e?"轻量化 2 mm 机身主框架与四向髋关节舵机安装槽，预留主控、PCA9685、电池仓及前脸云台孔位。":"Lightweight 2 mm main frame with 4 hip servo slots and mounting holes for electronics and head unit.",specs:[{k:e?"尺寸":"DIMENSIONS",v:"142 × 86 × 2 mm"},{k:e?"材质":"MATERIAL",v:e?"3D 打印 PLA+ / 2mm 亚克力":"3D-printed PLA+ / 2 mm acrylic"},{k:e?"铜柱规格":"STANDOFFS",v:"8× M2 × 18 mm"}]},{id:"servos_hip",qty:"4×",step:2,category:e?"执行器":"ACTUATORS",name:e?"MG90S 金属齿舵机（髋关节 ×4）":"MG90S metal-gear servos (4× hip)",matLabel:e?"4× 髋关节舵机":"4× hip MG90S",desc:e?"负责四条腿前后摆动的高扭矩金属齿舵机，对称安装于底板四角。":"Metal-gear 9g servos driving fore-aft hip swing at all four corners.",specs:[{k:e?"工作电压":"VOLTAGE",v:"4.8 – 6.0 V"},{k:e?"堵转扭矩":"TORQUE",v:"2.2 kg·cm (6V)"},{k:e?"峰值电流":"STALL CURRENT",v:"500 – 700 mA / 个"}]},{id:"legs",qty:"4套",step:2,category:e?"连杆机构":"LINKAGE",name:e?"2-DOF 四足连杆 + 4× 膝舵机 + 防滑脚垫":"4× 2-DOF leg links + knee servos + paws",matLabel:e?"4× 腿部连杆与膝舵机":"4× leg links & knees",desc:e?"2-DOF 平面连杆腿（大腿 42 mm、小腿 46 mm），采用肘式向后构型搭配硅胶脚垫。":"Planar 2-DOF legs (42 mm thigh, 46 mm shin) with silicone paw pads for stable trotting.",specs:[{k:e?"连杆长度":"LINK LENGTHS",v:"L1 = 42 mm · L2 = 46 mm"},{k:e?"最大步幅":"STRIDE",v:"±24 mm"},{k:e?"自由度":"DOF",v:"8-DOF (2 per leg)"}]},{id:"driver",qty:"1×",step:3,category:e?"核心电路":"ELECTRONICS",name:e?"PCA9685 16 路 I2C 舵机驱动板":"PCA9685 16-ch I2C PWM servo driver",matLabel:"PCA9685 驱动板",desc:e?"通过 I2C 输出 8 路独立 50 Hz PWM 信号，并经由 V+ 端子独立给舵机供电。":"Generates 16 channels of 12-bit 50 Hz PWM over I2C with a dedicated 5 V servo power bus.",specs:[{k:e?"I2C 地址":"I2C ADDRESS",v:"0x40 (default)"},{k:e?"舵机供电 (V+)":"SERVO RAIL",v:"5.0 V · up to 5 A"},{k:e?"通道分配":"CHANNELS",v:"CH0–CH7 (FL/FR/RL/RR)"}]},{id:"controller",qty:"1×",step:3,category:e?"无线主控":"WIRELESS MCU",name:e?"ESP32 DevKit V1（Wi-Fi / BLE 控制端）":"ESP32 DevKit V1 (Wi-Fi / BLE)",matLabel:"ESP32-WROOM-32",desc:e?"负责四足运动调度、外设控制以及将摄像头画面/状态无线对接至上位机；所有夜间低光增强与目标检测算法均在「哈基米工作台」浏览器端纯软件运行。":"Handles motion control, peripherals, and wireless streaming; all night vision ONNX inference runs in the browser workbench.",specs:[{k:"MCU",v:"ESP-WROOM-32 (240 MHz Dual-core)"},{k:"WIRELESS",v:"Wi-Fi 802.11 b/g/n + BLE"},{k:"I2C",v:"GPIO22 (SCL) · GPIO21 (SDA)"},{k:e?"视觉算力位置":"CV INFERENCE",v:e?"上位机 / 浏览器 ONNX":"Host / Browser ONNX"}]},{id:"power",qty:"1套",step:3,category:e?"电源管理":"POWER",name:e?"2S 18650 电池组 + 5V 3A 降压 + 开关":"2S 18650 pack + 5V 3A buck + switch",matLabel:e?"电池盒与 5V 降压":"Battery & 5V buck",desc:e?"7.4 V 锂电池经 5V 3A DC-DC 降压稳压后为 8 个舵机、主控与外设提供统一共地电源。":"Two 18650 cells (7.4 V) regulated via a 5 V 3 A buck converter for servos and controller.",specs:[{k:e?"输入":"INPUT",v:"7.4 V (2S 18650)"},{k:e?"输出":"OUTPUT",v:"5.0 V · 3 A"}]},{id:"wires",qty:"1束",step:3,category:e?"线束":"WIRING",name:e?"I2C 共享总线与传感器排线束":"Shared I2C bus & sensor harness",matLabel:e?"总线与信号排线":"Signal harness",desc:e?"OLED 与 PCA9685 并联共用 I2C 总线，传感器与电源独立分色走线。":"Color-coded harness linking the shared I2C bus, sensors, and regulated 5 V rail.",specs:[{k:e?"线规":"GAUGE",v:"26 AWG Dupont + 20 AWG power"}]},{id:"oled",qty:"1×",step:4,category:e?"交互屏幕":"DISPLAY",name:e?"0.96 寸 SSD1306 OLED 表情屏":'0.96" SSD1306 OLED faceplate',matLabel:e?'0.96" OLED 表情屏':'0.96" OLED face',desc:e?"128×64 OLED 屏幕与 PCA9685 共用 I2C 总线，实时显示眨眼、开心、警觉等表情状态。":"128×64 I2C OLED rendering live blinking, happy, alert, and sleep faces.",specs:[{k:e?"分辨率":"RESOLUTION",v:"128 × 64 px"},{k:e?"I2C 地址":"I2C ADDRESS",v:"0x3C"}]},{id:"ultrasonic",qty:"1×",step:4,category:e?"环境测距":"SENSOR",name:e?"HC-SR04 超声波测距模块":"HC-SR04 ultrasonic sensor",matLabel:e?"HC-SR04 超声波":"HC-SR04 nose",desc:e?"与头部视觉摄像头形成互补，在近距避障仿真中提供 2–400 cm 前方距离感知。":"Complements vision with 2–400 cm ultrasonic rangefinding for obstacle avoidance.",specs:[{k:e?"测距范围":"RANGE",v:"2 – 400 cm"}]},{id:"touch",qty:"1×",step:4,category:e?"人机交互":"INTERACTION",name:e?"TTP223 头顶电容触摸模块":"TTP223 capacitive touch pad",matLabel:e?"TTP223 触摸传感器":"TTP223 touch",desc:e?"隐藏于头顶壳体内侧，轻触可触发开心摇尾与互动动作。":"Hidden beneath the head shell to trigger happy interactions.",specs:[{k:e?"信号":"OUTPUT",v:"Active HIGH (3.3 V)"}]},{id:"audio_led",qty:"1组",step:4,category:e?"声光反馈":"FEEDBACK",name:e?"有源蜂鸣器 + 项圈状态 LED":"Active buzzer + collar LED",matLabel:e?"蜂鸣器与项圈 LED":"Buzzer & LED",desc:e?"用于开机提示音、避障警报与状态灯指示。":"Provides startup chimes, obstacle alerts, and visual status.",specs:[{k:e?"蜂鸣器":"BUZZER",v:"5 V / 3.3 V Active"}]}]}const Hi=[{id:"parts",num:"01",hash:"#parts"},{id:"chassis",num:"02",hash:"#chassis"},{id:"electronics",num:"03",hash:"#electronics"},{id:"vision",num:"04",hash:"#vision"},{id:"arena",num:"05",hash:"#arena"},{id:"deploy",num:"06",hash:"#deploy"}],zh=[{id:"detection",hash:"#detection",badgeZh:"默认入口",badgeEn:"Default",titleZh:"目标检测",titleEn:"Object Detection",descZh:"支持照片、视频与摄像头实时检测，内置亮度自动路由与双路融合策略。",descEn:"Photo, video, and live camera detection with adaptive routing and dual-branch fusion."},{id:"photo",hash:"#photo",badgeZh:"离线增强",badgeEn:"Offline",titleZh:"照片增强",titleEn:"Photo Enhance",descZh:"暗光照片一键提亮，支持强度调节、场景模式、局部框选增强与前后对比导出。",descEn:"Low-light enhancement with strength slider, scene modes, region selection, and before/after compare."},{id:"video",hash:"#video",badgeZh:"逐帧处理",badgeEn:"Frame-by-frame",titleZh:"视频增强",titleEn:"Video Enhance",descZh:"逐帧提亮暗光视频，处理完成后支持同步对比播放与保存导出。",descEn:"Frame-by-frame dark video enhancement with synchronized playback comparison and export."},{id:"camera",hash:"#camera",badgeZh:"实时取景",badgeEn:"Live",titleZh:"实时取景",titleEn:"Live Camera",descZh:"实时低光取景增强，支持增强画面拍照与录像保存。",descEn:"Real-time low-light viewfinder enhancement with photo capture and video recording."},{id:"scan",hash:"#scan",badgeZh:"OCR 导出",badgeEn:"OCR",titleZh:"文字扫描",titleEn:"Text Scan",descZh:"支持原图/增强图识别、框选旋转与 TXT / 可编辑 Word 文档导出。",descEn:"Text recognition with optional low-light pre-enhancement, crop/rotate, and TXT/DOCX export."}],Fi=[{file:"B_original_finetuned.onnx",roleZh:"快速目标检测模型（分支 B）",roleEn:"Fast Detector (Branch B)",descZh:"原图微调 YOLO 检测器 · 640×640",descEn:"Original-image fine-tuned YOLO · 640×640"},{file:"C_mixed_finetuned.onnx",roleZh:"融合高精度检测模型（分支 C）",roleEn:"Precision Detector (Branch C)",descZh:"增强混合微调 YOLO 检测器 · 640×640",descEn:"Mixed-enhanced fine-tuned YOLO · 640×640"},{file:"best_unet.onnx",roleZh:"静态低光增强网络",roleEn:"Photo / Detection Enhancer",descZh:"轻量化 U-Net 校正场 · 256×256",descEn:"Lightweight U-Net correction field · 256×256"},{file:"nightvision_live.onnx",roleZh:"实时取景增强网络",roleEn:"Live Stream Enhancer",descZh:"面向视频与摄像头的实时低光增强权重",descEn:"Live enhancement weights for video & camera"}];function Dc(i="stm32",t="zh"){const e=t==="zh";return[{id:"parts",num:"01",hash:"#parts",short:e?"零件总览":"Parts",kicker:e?"硬件清单 · 阶段 1 / 6":"HARDWARE · STAGE 1 OF 6",title:e?"全车硬件模块总览":"HARDWARE OVERVIEW",intro:e?"绿色切割垫上平铺展示了哈基米夜间视觉载体的全部 12 个核心模块（含新增的夜间广角视觉摄像头）。悬停列表或点击 3D 标签即可定位查看参数。":"All 12 modules of the Hakimi night vision quadruped laid out on the cutting mat. Hover a row or click any 3D label to inspect specs.",note:e?"提示：无需逐项勾选或准备工具，本页用于快速了解硬件组成；点击右侧「下一步：机身四足」即可预览整机装配动画。":"No checklist required — hover or click any module to inspect specs, then proceed to assembly."},{id:"chassis",num:"02",hash:"#chassis",short:e?"机身四足":"Chassis",kicker:e?"硬件载体 · 阶段 2 / 6":"HARDWARE · STAGE 2 OF 6",title:e?"四足载体结构与舵机":"QUADRUPED CHASSIS & LEGS",intro:e?"以轻量化 8 自由度四足机器人「哈基米」作为夜间视觉算法的物理载体。悬停下方模块可在 3D 视图中定位，点击查看核心参数。":'An 8-DOF quadruped robot ("Hakimi") serves as the mobile carrier for our night vision pipeline. Hover or click a module to inspect.',need:["chassis","servos_hip","legs"],highlights:e?["每条腿由 42 mm 大腿 + 46 mm 小腿构成 2-DOF 平面逆运动学机构。","四足均采用肘式向后弯曲结构，站立与小跑时重心更稳定。","右上角可点击播放按钮预览整机机械装配动画，或开启爆炸视图。"]:["Each leg uses a 42 mm thigh and 46 mm shin 2-DOF planar IK linkage.","Backward-bent knee geometry keeps the center of mass stable during trotting.","Use Play or Exploded view on the toolbar to inspect the mechanical assembly."]},{id:"electronics",num:"03",hash:"#electronics",short:e?"电控供电":"Electronics",kicker:e?"硬件载体 · 阶段 3 / 6":"HARDWARE · STAGE 3 OF 6",title:e?"ESP32 无线主控、驱动与供电":"ESP32, DRIVER & POWER",intro:e?"统一采用 ESP32-WROOM-32 作为载具无线主控（负责舵机步态、传感器与 Wi-Fi 通信）；低光增强与目标检测等 CV 算法全部由上位机/浏览器端 ONNX 纯软件推理。":"Uses ESP32-WROOM-32 as the wireless motion/IO controller; all low-light enhancement and object detection run purely in software via ONNX in the browser.",need:["driver","controller","power","wires"],pins:[{id:"wire_i2c_driver",label:e?"PCA9685 舵机驱动 (SCL / SDA)":"PCA9685 I2C (SCL / SDA)",pin:"IO22 / IO21"},{id:"wire_i2c_oled",label:e?'0.96" OLED 表情屏 (共享 I2C)':'0.96" OLED (Shared I2C)',pin:"IO22 / IO21"},{id:"wire_us",label:e?"HC-SR04 超声波 (Trig / Echo)":"HC-SR04 (Trig / Echo)",pin:"IO18 / IO19"},{id:"wire_touch",label:e?"TTP223 头顶触摸":"TTP223 Head Touch",pin:"IO4"},{id:"wire_buzzer",label:e?"有源蜂鸣器":"Active Buzzer",pin:"IO25"},{id:"wire_led",label:e?"项圈状态 LED":"Collar LED",pin:"IO2"},{id:"wire_power",label:e?"5V 3A 降压供电":"5V 3A Buck Rail",pin:"5V / GND"}],note:e?"悬停上方任意总线行，左侧 3D 模型会单独高亮对应线束。本项目为纯软件视觉课程设计，ESP32 仅作载具控制架构展示。":"Hover any row above to spotlight its wire bundle in 3D. This is a software-focused CV project; ESP32 represents the carrier control layer."},{id:"vision",num:"04",hash:"#vision",short:e?"头部视觉":"Vision",kicker:e?"感知系统 · 阶段 4 / 6":"PERCEPTION · STAGE 4 OF 6",title:e?"夜间视觉摄像头与头部感知":"NIGHT VISION CAMERA & HEAD",intro:e?"在哈基米额头正中新增广角夜间视觉摄像头模组（含 4 颗微缩红外补光灯），配合 OLED 表情屏与超声波测距构成完整的多模态头部感知单元。":"A wide-angle night vision camera with 4 micro IR LEDs sits atop the head alongside the OLED faceplate and ultrasonic nose sensor.",need:["camera","oled","ultrasonic","touch","audio_led"],highlights:e?["摄像头捕获暗光照片、视频流或实时画面，统一送入「哈基米工作台」离线推理。","点击右上角眼睛图标可开启外壳 X-Ray 透视，点击锥体图标可开关视觉视野视锥。","超声波负责近距避障测距，视觉模组负责暗光增强与目标检测。"]:["The camera captures low-light photos, videos, and live feeds for the Hakimi Workbench.","Toggle X-Ray or camera FOV cone in the top-right toolbar to inspect sightlines.","Ultrasonic handles close-range avoidance while the camera runs night vision & detection."]},{id:"arena",num:"05",hash:"#arena",short:e?"3D 仿真":"3D Arena",kicker:e?"夜间仿真 · 阶段 5 / 6":"NIGHT SIM · STAGE 5 OF 6",title:e?"夜间桌面仿真与第一视角检测":"NIGHT ARENA & FPV DETECTION",intro:e?"模拟哈基米在暗光桌面漫游：开启头灯照亮前方目标，右下角实时输出狗头第一视角（FPV）画面，可直接调用本地 ONNX 夜间目标检测与低光增强算法。":"Explore a dark desk with the head lamp on, watch Hakimi’s live FPV camera, and run local ONNX night object detection & enhancement directly on the feed."},{id:"deploy",num:"06",hash:"#deploy",short:e?"算法部署":"Deploy",kicker:e?"视觉算法 · 阶段 6 / 6":"DEPLOYMENT · STAGE 6 OF 6",title:e?"部署夜间视觉算法到哈基米":"DEPLOY NIGHT VISION MODELS",intro:e?"将 4 个本地 ONNX 模型（低光增强 + 夜间目标检测）部署到哈基米视觉大脑。校验就绪后，即可切换至「哈基米工作台」体验哈基米的真实视觉能力。":"Verify and mount the 4 local ONNX models (low-light enhancement + night object detection) onto Hakimi, then switch into the Hakimi Workbench."}]}const wr=[{id:"measure",labelZh:"超声波测距",labelEn:"Measure distance",type:"start",x:40,y:78,descZh:"向 HC-SR04 Trig 发送 10 µs 脉冲并计算前方障碍物距离 d (cm)。",descEn:"Send a 10 µs pulse to HC-SR04 Trig and compute front distance d (cm).",lines:"lines 12–15",code:`float d = HCSR04_ReadCm();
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
Gait_Turn(dir, 650);`}],Ln=4.2,Ss=4.6,hs=1.2,Zr=Ln+Ss-.15,Xe=6.2;function Hh(i,t,e=-1,n=Ln,s=Ss){let r=i,o=t,a=Math.hypot(r,o);if(a<1e-5)r=-hs,o=0,a=hs;else if(a<hs){const f=hs/a;r*=f,o*=f,a=hs}else if(a>Zr){const f=Zr/a;r*=f,o*=f,a=Zr}const l=Math.max(-1,Math.min(1,(a*a-n*n-s*s)/(2*n*s))),c=e*Math.acos(l),h=Math.atan2(-o,-r),d=Math.atan2(s*Math.sin(c),n+s*Math.cos(c));return{hipRad:h-d,kneeRad:c}}const rl=["fl","fr","rl","rr"],Bs={fl:{y:-Xe,z:.4},fr:{y:-Xe,z:.4},rl:{y:-Xe,z:-.4},rr:{y:-Xe,z:-.4}};function ol(i,t,e){return i+(t-i)*e}function Gh({action:i="stand",time:t=0,moveThrottle:e=0,moveTurn:n=0,speedPct:s=70,pitchDeg:r=0,headYawDeg:o=0}={}){const a=.45+s/100*1.15,l={fl:{...Bs.fl},fr:{...Bs.fr},rl:{...Bs.rl},rr:{...Bs.rr}};let c=Xe,h=r*Math.PI/180,d=0,u=0,f=0,g=Math.sin(t*4.5)*.25,v=0,m=o*Math.PI/180,p="STAND";if((Math.abs(e)>.05||Math.abs(n)>.05)&&i!=="sleep"){p=Math.abs(n)>Math.abs(e)?"TURN":"TROT";const y=t*8.5*a,U=2*e,C=1.6*n,P=1.65,I={fl:0,rr:0,fr:Math.PI,rl:Math.PI};for(const w of rl){const L=U+(w==="fl"||w==="rl"?C:-C),V=Math.max(-2.4,Math.min(2.4,L)),B=y+I[w],k=Math.sin(B),tt=Math.max(0,Math.cos(B));l[w].z+=k*V,l[w].y+=tt*P}c=Xe+Math.sin(y*2)*.22,d=Math.sin(y)*.045,g=Math.sin(t*12)*.55,f=Math.sin(y*2)*.1}else if(i==="sit")p="SIT",l.fl={y:-6.4,z:.7},l.fr={y:-6.4,z:.7},l.rl={y:-3.9,z:.8},l.rr={y:-3.9,z:.8},c=5.45,h-=.24,v=.16,g=Math.sin(t*6)*.45;else if(i==="wave")p="WAVE",l.fl={y:-6.2,z:.4},l.rl={y:-4.1,z:.7},l.rr={y:-4.1,z:.7},l.fr={y:-2.2+Math.sin(t*8.5)*.75,z:4.3},c=5.5,h-=.2,d=-.06,v=.14,f=Math.sin(t*8.5)*.16,g=Math.sin(t*9)*.65;else if(i==="mambo"){p="MAMBO";const y=t*9,U=Math.abs(Math.sin(y)),C=Math.sin(y*.5);l.fl={y:-Xe+Math.max(0,Math.sin(y))*1.2,z:.65*Math.cos(y)},l.fr={y:-Xe+Math.max(0,-Math.sin(y))*1.2,z:-.65*Math.cos(y)},l.rl={y:-Xe+Math.max(0,-Math.sin(y))*.95,z:-.4},l.rr={y:-Xe+Math.max(0,Math.sin(y))*.95,z:-.4},c=Xe-.35+U*.7,d=C*.12,h+=Math.sin(y)*.08,u=C*.12,f=Math.sin(y*2)*.28,g=Math.sin(y*1.5)*.85}else i==="stretch"?(p="STRETCH",l.fl={y:-3.2,z:2.9},l.fr={y:-3.2,z:2.9},l.rl={y:-6.5,z:-1.1},l.rr={y:-6.5,z:-1.1},c=5.1,h+=.26,v=-.18,g=Math.sin(t*3.5)*.35):i==="sleep"?(p="SLEEP",l.fl={y:-2.9,z:1.4},l.fr={y:-2.9,z:1.4},l.rl={y:-2.9,z:-.9},l.rr={y:-2.9,z:-.9},c=2.95+Math.sin(t*1.8)*.06,v=-.12,g=Math.sin(t*1.2)*.08):(c=Xe+Math.sin(t*2.2)*.12,f=Math.sin(t*1.7)*.05);const M={};for(const y of rl)M[y]=Hh(l[y].y,l[y].z,-1);return{joints:M,targets:l,bodyY:c,bodyPitch:h,bodyRoll:d,bodyYaw:u,earWiggle:f,tailWag:g,headPitch:v,headYaw:m,gaitLabel:p}}class Vh{constructor(){this.reset()}reset(){this.state="MEASURE",this.timer=0,this.activeNode="measure",this.scanRightCm=120,this.scanLeftCm=120,this.turnDir=1,this.justTurned=!1,this.lastDist=100,this.stuckFrames=0,this.headYawDeg=0,this.action="stand",this.throttle=0,this.turn=0,this.ledAlert=!1,this.beep=!1,this.mood="happy",this.statusText="Measuring distance"}step(t,{frontDistCm:e,leftDistCm:n,rightDistCm:s}){this.timer+=t,this.beep=!1;const r=24,o=22;switch(this.state){case"MEASURE":{this.headYawDeg=0,this.activeNode="way_clear",e>=r&&this.stuckFrames<45?(this.state="TROT_ON",this.timer=0,this.throttle=.9,this.turn=0,this.justTurned=!1,this.ledAlert=!1,this.mood="happy",this.activeNode="drive_on",this.statusText=`Path clear (${e.toFixed(1)} cm) · Trotting`):(this.state="ALERT_STOP",this.timer=0,this.throttle=0,this.turn=0,this.ledAlert=!0,this.beep=!0,this.mood="alert",this.activeNode="stop_beep",this.statusText=`Obstacle at ${e.toFixed(1)} cm · Stop & alert`);break}case"TROT_ON":{this.headYawDeg=0,this.throttle=.9,this.turn=0,this.action="stand",this.activeNode="drive_on",this.mood="happy",Math.abs(e-this.lastDist)<.04?this.stuckFrames++:this.stuckFrames=0,this.lastDist=e,(e<r||this.stuckFrames>=45)&&(this.state="ALERT_STOP",this.timer=0,this.throttle=0,this.ledAlert=!0,this.beep=!0,this.mood="alert",this.activeNode="stop_beep",this.statusText=this.stuckFrames>=45?"Stuck detected · Backing off":`Obstacle at ${e.toFixed(1)} cm`);break}case"ALERT_STOP":{this.throttle=0,this.turn=0,this.activeNode=this.timer<.25?"stop_beep":"stuck_check",this.timer>=.45&&(this.stuckFrames>=45?(this.state="BACK_OFF",this.timer=0,this.stuckFrames=0,this.activeNode="back_off"):(this.state="LOOK_RIGHT",this.timer=0,this.activeNode="look_around"));break}case"BACK_OFF":{this.throttle=-.75,this.turn=0,this.headYawDeg=0,this.activeNode="back_off",this.statusText="Backing up safely",this.timer>=.65&&(this.throttle=0,this.state="LOOK_RIGHT",this.timer=0);break}case"LOOK_RIGHT":{this.throttle=0,this.headYawDeg=ol(0,-45,Math.min(1,this.timer/.35)),this.activeNode="look_around",this.statusText="Scanning right side...",this.timer>=.45&&(this.scanRightCm=s,this.state="LOOK_LEFT",this.timer=0);break}case"LOOK_LEFT":{this.throttle=0,this.headYawDeg=ol(-45,45,Math.min(1,this.timer/.45)),this.activeNode="look_around",this.statusText="Scanning left side...",this.timer>=.55&&(this.scanLeftCm=n,this.headYawDeg=0,this.state="DECIDE_TURN",this.timer=0,this.activeNode="room_to_turn");break}case"DECIDE_TURN":{this.activeNode="room_to_turn",Math.max(this.scanLeftCm,this.scanRightCm)<o?(this.state="BACK_OFF",this.timer=0,this.activeNode="back_again",this.statusText="Too tight · Backing up"):(this.justTurned?this.activeNode="same_way":(this.turnDir=this.scanLeftCm>=this.scanRightCm?1:-1,this.activeNode="pick_clear_side"),this.justTurned=!0,this.state="TURN",this.timer=0,this.statusText=`Left ${this.scanLeftCm.toFixed(0)} cm · Right ${this.scanRightCm.toFixed(0)} cm`);break}case"TURN":{this.throttle=0,this.turn=this.turnDir*.9,this.activeNode="do_turn",this.ledAlert=!1,this.mood="happy",this.timer>=.65&&(this.turn=0,this.state="MEASURE",this.timer=0);break}}return{action:this.action,throttle:this.throttle,turn:this.turn,headYawDeg:this.headYawDeg,ledAlert:this.ledAlert,beep:this.beep,mood:this.mood,activeNode:this.activeNode,statusText:this.statusText,scanLeftCm:this.scanLeftCm,scanRightCm:this.scanRightCm}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Da="170",Gi={ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wh=0,al=1,Xh=2,Ic=1,Nc=2,Pn=3,Zn=0,ze=1,ln=2,qn=0,Vi=1,ll=2,cl=3,hl=4,$h=5,ci=100,Yh=101,qh=102,Zh=103,Kh=104,jh=200,Jh=201,Qh=202,td=203,Fo=204,Bo=205,ed=206,nd=207,id=208,sd=209,rd=210,od=211,ad=212,ld=213,cd=214,ko=0,zo=1,Ho=2,Yi=3,Go=4,Vo=5,Wo=6,Xo=7,Uc=0,hd=1,dd=2,Nn=0,ud=1,fd=2,pd=3,Oc=4,md=5,gd=6,_d=7,Fc=300,qi=301,Zi=302,$o=303,Yo=304,Or=306,qo=1e3,di=1001,Zo=1002,dn=1003,vd=1004,ks=1005,_n=1006,Kr=1007,ui=1008,On=1009,Bc=1010,kc=1011,As=1012,Ia=1013,pi=1014,Dn=1015,Ls=1016,Na=1017,Ua=1018,Ki=1020,zc=35902,Hc=1021,Gc=1022,hn=1023,Vc=1024,Wc=1025,Wi=1026,ji=1027,Xc=1028,Oa=1029,$c=1030,Fa=1031,Ba=1033,pr=33776,mr=33777,gr=33778,_r=33779,Ko=35840,jo=35841,Jo=35842,Qo=35843,ta=36196,ea=37492,na=37496,ia=37808,sa=37809,ra=37810,oa=37811,aa=37812,la=37813,ca=37814,ha=37815,da=37816,ua=37817,fa=37818,pa=37819,ma=37820,ga=37821,vr=36492,_a=36494,va=36495,Yc=36283,xa=36284,ya=36285,Ma=36286,xd=3200,yd=3201,qc=0,Md=1,Yn="",Re="srgb",es="srgb-linear",Fr="linear",ce="srgb",xi=7680,dl=519,Sd=512,bd=513,Ed=514,Zc=515,wd=516,Td=517,Ad=518,Cd=519,ul=35044,fl="300 es",In=2e3,Tr=2001;class _i{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xr=Math.PI/180,Ar=180/Math.PI;function ns(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function Rd(i,t){return(i%t+t)%t}function jr(i,t,e){return(1-e)*i+e*t}function ds(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Pd={DEG2RAD:xr};class Q{constructor(t=0,e=0){Q.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kt{constructor(t,e,n,s,r,o,a,l,c){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],T=s[1],M=s[4],y=s[7],U=s[2],C=s[5],P=s[8];return r[0]=o*v+a*T+l*U,r[3]=o*m+a*M+l*C,r[6]=o*p+a*y+l*P,r[1]=c*v+h*T+d*U,r[4]=c*m+h*M+d*C,r[7]=c*p+h*y+d*P,r[2]=u*v+f*T+g*U,r[5]=u*m+f*M+g*C,r[8]=u*p+f*y+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Jr.makeScale(t,e)),this}rotate(t){return this.premultiply(Jr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Jr=new Kt;function Kc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ld(){const i=Cr("canvas");return i.style.display="block",i}const pl={};function ys(i){i in pl||(pl[i]=!0,console.warn(i))}function Dd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Id(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Nd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ee={enabled:!0,workingColorSpace:es,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(i.r=Un(i.r),i.g=Un(i.g),i.b=Un(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(i.r=Xi(i.r),i.g=Xi(i.g),i.b=Xi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yn?Fr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const ml=[.64,.33,.3,.6,.15,.06],gl=[.2126,.7152,.0722],_l=[.3127,.329],vl=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xl=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[es]:{primaries:ml,whitePoint:_l,transfer:Fr,toXYZ:vl,fromXYZ:xl,luminanceCoefficients:gl,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:ml,whitePoint:_l,transfer:ce,toXYZ:vl,fromXYZ:xl,luminanceCoefficients:gl,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}});let yi;class Ud{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{yi===void 0&&(yi=Cr("canvas")),yi.width=t.width,yi.height=t.height;const n=yi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=yi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Cr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Un(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Un(e[n]/255)*255):e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Od=0;class jc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qr(s[o].image)):r.push(Qr(s[o]))}else r=Qr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Qr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ud.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fd=0;class He extends _i{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=di,s=di,r=_n,o=ui,a=hn,l=On,c=He.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ns(),this.name="",this.source=new jc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qo:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case Zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qo:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case Zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Fc;He.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,s=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,y=(f+1)/2,U=(p+1)/2,C=(h+u)/4,P=(d+v)/4,I=(g+m)/4;return M>y&&M>U?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=C/n,r=P/n):y>U?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=C/s,r=I/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=P/r,s=I/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(d-v)/T,this.z=(u-h)/T,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bd extends _i{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new He(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new jc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kn extends Bd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Jc extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class kd extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const u=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==u||c!==f||h!==g){let m=1-a;const p=l*u+c*f+h*g+d*v,T=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const U=Math.sqrt(M),C=Math.atan2(U,p*T);m=Math.sin(m*C)/U,a=Math.sin(a*C)/U}const y=a*T;if(l=l*m+u*y,c=c*m+f*y,h=h*m+g*y,d=d*m+v*y,m===1-a){const U=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=U,c*=U,h*=U,d*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return to.copy(this).projectOnVector(t),this.sub(to)}reflect(t){return this.sub(to.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const to=new A,yl=new jn;class Ds{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zs.copy(n.boundingBox)),zs.applyMatrix4(t.matrixWorld),this.union(zs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),Hs.subVectors(this.max,us),Mi.subVectors(t.a,us),Si.subVectors(t.b,us),bi.subVectors(t.c,us),kn.subVectors(Si,Mi),zn.subVectors(bi,Si),ei.subVectors(Mi,bi);let e=[0,-kn.z,kn.y,0,-zn.z,zn.y,0,-ei.z,ei.y,kn.z,0,-kn.x,zn.z,0,-zn.x,ei.z,0,-ei.x,-kn.y,kn.x,0,-zn.y,zn.x,0,-ei.y,ei.x,0];return!eo(e,Mi,Si,bi,Hs)||(e=[1,0,0,0,1,0,0,0,1],!eo(e,Mi,Si,bi,Hs))?!1:(Gs.crossVectors(kn,zn),e=[Gs.x,Gs.y,Gs.z],eo(e,Mi,Si,bi,Hs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const En=[new A,new A,new A,new A,new A,new A,new A,new A],rn=new A,zs=new Ds,Mi=new A,Si=new A,bi=new A,kn=new A,zn=new A,ei=new A,us=new A,Hs=new A,Gs=new A,ni=new A;function eo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ni.fromArray(i,r);const a=s.x*Math.abs(ni.x)+s.y*Math.abs(ni.y)+s.z*Math.abs(ni.z),l=t.dot(ni),c=e.dot(ni),h=n.dot(ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const zd=new Ds,fs=new A,no=new A;class Br{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):zd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fs.subVectors(t,this.center);const e=fs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(no.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fs.copy(t.center).add(no)),this.expandByPoint(fs.copy(t.center).sub(no))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wn=new A,io=new A,Vs=new A,Hn=new A,so=new A,Ws=new A,ro=new A;class kr{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){io.copy(t).add(e).multiplyScalar(.5),Vs.copy(e).sub(t).normalize(),Hn.copy(this.origin).sub(io);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Vs),a=Hn.dot(this.direction),l=-Hn.dot(Vs),c=Hn.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(io).addScaledVector(Vs,u),f}intersectSphere(t,e){wn.subVectors(t.center,this.origin);const n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,s,r){so.subVectors(e,t),Ws.subVectors(n,t),ro.crossVectors(so,Ws);let o=this.direction.dot(ro),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hn.subVectors(this.origin,t);const l=a*this.direction.dot(Ws.crossVectors(Hn,Ws));if(l<0)return null;const c=a*this.direction.dot(so.cross(Hn));if(c<0||l+c>o)return null;const h=-a*Hn.dot(ro);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,g,v,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,g,v,m)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ei.setFromMatrixColumn(t,0).length(),r=1/Ei.setFromMatrixColumn(t,1).length(),o=1/Ei.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,g=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u+v*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,g=c*h,v=c*d;e[0]=u-v*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=a*h,v=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=o*l,f=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hd,t,Gd)}lookAt(t,e,n){const s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Gn.crossVectors(n,Ye),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Gn.crossVectors(n,Ye)),Gn.normalize(),Xs.crossVectors(Ye,Gn),s[0]=Gn.x,s[4]=Xs.x,s[8]=Ye.x,s[1]=Gn.y,s[5]=Xs.y,s[9]=Ye.y,s[2]=Gn.z,s[6]=Xs.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],T=n[3],M=n[7],y=n[11],U=n[15],C=s[0],P=s[4],I=s[8],w=s[12],S=s[1],L=s[5],V=s[9],B=s[13],k=s[2],tt=s[6],$=s[10],ot=s[14],Y=s[3],mt=s[7],yt=s[11],At=s[15];return r[0]=o*C+a*S+l*k+c*Y,r[4]=o*P+a*L+l*tt+c*mt,r[8]=o*I+a*V+l*$+c*yt,r[12]=o*w+a*B+l*ot+c*At,r[1]=h*C+d*S+u*k+f*Y,r[5]=h*P+d*L+u*tt+f*mt,r[9]=h*I+d*V+u*$+f*yt,r[13]=h*w+d*B+u*ot+f*At,r[2]=g*C+v*S+m*k+p*Y,r[6]=g*P+v*L+m*tt+p*mt,r[10]=g*I+v*V+m*$+p*yt,r[14]=g*w+v*B+m*ot+p*At,r[3]=T*C+M*S+y*k+U*Y,r[7]=T*P+M*L+y*tt+U*mt,r[11]=T*I+M*V+y*$+U*yt,r[15]=T*w+M*B+y*ot+U*At,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*d-s*c*d-r*a*u+n*c*u+s*a*f-n*l*f)+v*(+e*l*f-e*c*u+r*o*u-s*o*f+s*c*h-r*l*h)+m*(+e*c*d-e*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*d+e*a*u+s*o*d-n*o*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],T=d*m*c-v*u*c+v*l*f-a*m*f-d*l*p+a*u*p,M=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,y=h*v*c-g*d*c+g*a*f-o*v*f-h*a*p+o*d*p,U=g*d*l-h*v*l-g*a*u+o*v*u+h*a*m-o*d*m,C=e*T+n*M+s*y+r*U;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/C;return t[0]=T*P,t[1]=(v*u*r-d*m*r-v*s*f+n*m*f+d*s*p-n*u*p)*P,t[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*p+n*l*p)*P,t[3]=(d*l*r-a*u*r-d*s*c+n*u*c+a*s*f-n*l*f)*P,t[4]=M*P,t[5]=(h*m*r-g*u*r+g*s*f-e*m*f-h*s*p+e*u*p)*P,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*P,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*f+e*l*f)*P,t[8]=y*P,t[9]=(g*d*r-h*v*r-g*n*f+e*v*f+h*n*p-e*d*p)*P,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*p+e*a*p)*P,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*f-e*a*f)*P,t[12]=U*P,t[13]=(h*v*s-g*d*s+g*n*u-e*v*u-h*n*m+e*d*m)*P,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*m-e*a*m)*P,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*u+e*a*u)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,v=o*h,m=o*d,p=a*d,T=l*c,M=l*h,y=l*d,U=n.x,C=n.y,P=n.z;return s[0]=(1-(v+p))*U,s[1]=(f+y)*U,s[2]=(g-M)*U,s[3]=0,s[4]=(f-y)*C,s[5]=(1-(u+p))*C,s[6]=(m+T)*C,s[7]=0,s[8]=(g+M)*P,s[9]=(m-T)*P,s[10]=(1-(u+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ei.set(s[0],s[1],s[2]).length();const o=Ei.set(s[4],s[5],s[6]).length(),a=Ei.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],on.copy(this);const c=1/r,h=1/o,d=1/a;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=d,on.elements[9]*=d,on.elements[10]*=d,e.setFromRotationMatrix(on),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=In){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let f,g;if(a===In)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Tr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=In){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*c,f=(n+s)*h;let g,v;if(a===In)g=(o+r)*d,v=-2*d;else if(a===Tr)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ei=new A,on=new fe,Hd=new A(0,0,0),Gd=new A(1,1,1),Gn=new A,Xs=new A,Ye=new A,Ml=new fe,Sl=new jn;class Mn{constructor(t=0,e=0,n=0,s=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ml,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class ka{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Vd=0;const bl=new A,wi=new jn,Tn=new fe,$s=new A,ps=new A,Wd=new A,Xd=new jn,El=new A(1,0,0),wl=new A(0,1,0),Tl=new A(0,0,1),Al={type:"added"},$d={type:"removed"},Ti={type:"childadded",child:null},oo={type:"childremoved",child:null};class ye extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new A,e=new Mn,n=new jn,s=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Kt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.multiply(wi),this}rotateOnWorldAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.premultiply(wi),this}rotateX(t){return this.rotateOnAxis(El,t)}rotateY(t){return this.rotateOnAxis(wl,t)}rotateZ(t){return this.rotateOnAxis(Tl,t)}translateOnAxis(t,e){return bl.copy(t).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(El,t)}translateY(t){return this.translateOnAxis(wl,t)}translateZ(t){return this.translateOnAxis(Tl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$s.copy(t):$s.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(ps,$s,this.up):Tn.lookAt($s,ps,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),wi.setFromRotationMatrix(Tn),this.quaternion.premultiply(wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Al),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($d),oo.child=t,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Al),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,t,Wd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,Xd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ye.DEFAULT_UP=new A(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new A,An=new A,ao=new A,Cn=new A,Ai=new A,Ci=new A,Cl=new A,lo=new A,co=new A,ho=new A,uo=new de,fo=new de,po=new de;class cn{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),An.subVectors(n,e),ao.subVectors(t,e);const o=an.dot(an),a=an.dot(An),l=an.dot(ao),c=An.dot(An),h=An.dot(ao),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(o,Cn.y),l.addScaledVector(a,Cn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return uo.setScalar(0),fo.setScalar(0),po.setScalar(0),uo.fromBufferAttribute(t,e),fo.fromBufferAttribute(t,n),po.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uo,r.x),o.addScaledVector(fo,r.y),o.addScaledVector(po,r.z),o}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),An.subVectors(t,e),an.cross(An).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),An.subVectors(this.a,this.b),an.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return cn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ai.subVectors(s,n),Ci.subVectors(r,n),lo.subVectors(t,n);const l=Ai.dot(lo),c=Ci.dot(lo);if(l<=0&&c<=0)return e.copy(n);co.subVectors(t,s);const h=Ai.dot(co),d=Ci.dot(co);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ai,o);ho.subVectors(t,r);const f=Ai.dot(ho),g=Ci.dot(ho);if(g>=0&&f<=g)return e.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ci,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Cl.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Cl,a);const p=1/(m+v+u);return o=v*p,a=u*p,e.copy(n).addScaledVector(Ai,o).addScaledVector(Ci,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function mo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Rd(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=mo(o,r,t+1/3),this.g=mo(o,r,t),this.b=mo(o,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){const n=Qc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return ee.fromWorkingColorSpace(Ie.copy(this),t),Math.round(Ee(Ie.r*255,0,255))*65536+Math.round(Ee(Ie.g*255,0,255))*256+Math.round(Ee(Ie.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Ie.copy(this),e);const n=Ie.r,s=Ie.g,r=Ie.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=Re){ee.fromWorkingColorSpace(Ie.copy(this),t);const e=Ie.r,n=Ie.g,s=Ie.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(Ys);const n=jr(Vn.h,Ys.h,e),s=jr(Vn.s,Ys.s,e),r=jr(Vn.l,Ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new qt;qt.NAMES=Qc;let Yd=0;class is extends _i{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=ns(),this.name="",this.blending=Vi,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fo,this.blendDst=Bo,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fo&&(n.blendSrc=this.blendSrc),this.blendDst!==Bo&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Jn extends is{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new A,qs=new Q;class xn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ul,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qs.fromBufferAttribute(this,e),qs.applyMatrix3(t),this.setXY(e,qs.x,qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ds(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),r=Ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ul&&(t.usage=this.usage),t}}class th extends xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class eh extends xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends xn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let qd=0;const Ke=new fe,go=new ye,Ri=new A,qe=new Ds,ms=new Ds,Ce=new A;class Fe extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kc(t)?eh:th)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,n){return Ke.makeTranslation(t,e,n),this.applyMatrix4(Ke),this}scale(t,e,n){return Ke.makeScale(t,e,n),this.applyMatrix4(Ke),this}lookAt(t){return go.lookAt(t),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Br);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(qe.min,ms.min),qe.expandByPoint(Ce),Ce.addVectors(qe.max,ms.max),qe.expandByPoint(Ce)):(qe.expandByPoint(ms.min),qe.expandByPoint(ms.max))}qe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ce.fromBufferAttribute(a,c),l&&(Ri.fromBufferAttribute(t,c),Ce.add(Ri)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new A,l[I]=new A;const c=new A,h=new A,d=new A,u=new Q,f=new Q,g=new Q,v=new A,m=new A;function p(I,w,S){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,S),u.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,S),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(L),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[I].add(v),a[w].add(v),a[S].add(v),l[I].add(m),l[w].add(m),l[S].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,w=T.length;I<w;++I){const S=T[I],L=S.start,V=S.count;for(let B=L,k=L+V;B<k;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const M=new A,y=new A,U=new A,C=new A;function P(I){U.fromBufferAttribute(s,I),C.copy(U);const w=a[I];M.copy(w),M.sub(U.multiplyScalar(U.dot(w))).normalize(),y.crossVectors(C,w);const L=y.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,L)}for(let I=0,w=T.length;I<w;++I){const S=T[I],L=S.start,V=S.count;for(let B=L,k=L+V;B<k;B+=3)P(t.getX(B+0)),P(t.getX(B+1)),P(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,d=new A;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new xn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rl=new fe,ii=new kr,Zs=new Br,Pl=new A,Ks=new A,js=new A,Js=new A,_o=new A,Qs=new A,Ll=new A,tr=new A;class wt extends ye{constructor(t=new Fe,e=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Qs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(_o.fromBufferAttribute(d,t),o?Qs.addScaledVector(_o,h):Qs.addScaledVector(_o.sub(e),h))}e.add(Qs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(r),ii.copy(t.ray).recast(t.near),!(Zs.containsPoint(ii.origin)===!1&&(ii.intersectSphere(Zs,Pl)===null||ii.origin.distanceToSquared(Pl)>(t.far-t.near)**2))&&(Rl.copy(r).invert(),ii.copy(t.ray).applyMatrix4(Rl),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ii)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=T,U=M;y<U;y+=3){const C=a.getX(y),P=a.getX(y+1),I=a.getX(y+2);s=er(this,p,t,n,c,h,d,C,P,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const T=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=er(this,o,t,n,c,h,d,T,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=T,U=M;y<U;y+=3){const C=y,P=y+1,I=y+2;s=er(this,p,t,n,c,h,d,C,P,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const T=m,M=m+1,y=m+2;s=er(this,o,t,n,c,h,d,T,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Zd(i,t,e,n,s,r,o,a){let l;if(t.side===ze?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Zn,a),l===null)return null;tr.copy(a),tr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(tr);return c<e.near||c>e.far?null:{distance:c,point:tr.clone(),object:i}}function er(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ks),i.getVertexPosition(l,js),i.getVertexPosition(c,Js);const h=Zd(i,t,e,n,Ks,js,Js,Ll);if(h){const d=new A;cn.getBarycoord(Ll,Ks,js,Js,d),s&&(h.uv=cn.getInterpolatedAttribute(s,a,l,c,d,new Q)),r&&(h.uv1=cn.getInterpolatedAttribute(r,a,l,c,d,new Q)),o&&(h.normal=cn.getInterpolatedAttribute(o,a,l,c,d,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new A,materialIndex:0};cn.getNormal(Ks,js,Js,u.normal),h.face=u,h.barycoord=d}return h}class tn extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2));function g(v,m,p,T,M,y,U,C,P,I,w){const S=y/P,L=U/I,V=y/2,B=U/2,k=C/2,tt=P+1,$=I+1;let ot=0,Y=0;const mt=new A;for(let yt=0;yt<$;yt++){const At=yt*L-B;for(let Ht=0;Ht<tt;Ht++){const te=Ht*S-V;mt[v]=te*T,mt[m]=At*M,mt[p]=k,c.push(mt.x,mt.y,mt.z),mt[v]=0,mt[m]=0,mt[p]=C>0?1:-1,h.push(mt.x,mt.y,mt.z),d.push(Ht/P),d.push(1-yt/I),ot+=1}}for(let yt=0;yt<I;yt++)for(let At=0;At<P;At++){const Ht=u+At+tt*yt,te=u+At+tt*(yt+1),J=u+(At+1)+tt*(yt+1),lt=u+(At+1)+tt*yt;l.push(Ht,te,lt),l.push(te,J,lt),Y+=6}a.addGroup(f,Y,w),f+=Y,u+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ji(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=Ji(i[e]);for(const s in n)t[s]=n[s]}return t}function Kd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const jd={clone:Ji,merge:Be};var Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends is{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=Kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ih extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=In}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wn=new A,Dl=new Q,Il=new Q;class ke extends ih{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,Dl,Il),e.subVectors(Il,Dl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Pi=-90,Li=1;class tu extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ke(Pi,Li,t,e);s.layers=this.layers,this.add(s);const r=new ke(Pi,Li,t,e);r.layers=this.layers,this.add(r);const o=new ke(Pi,Li,t,e);o.layers=this.layers,this.add(o);const a=new ke(Pi,Li,t,e);a.layers=this.layers,this.add(a);const l=new ke(Pi,Li,t,e);l.layers=this.layers,this.add(l);const c=new ke(Pi,Li,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class sh extends He{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:qi,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class eu extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new sh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_n}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:qn});r.uniforms.tEquirect.value=e;const o=new wt(s,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=_n),new tu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const vo=new A,nu=new A,iu=new Kt;class $n{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=vo.subVectors(n,e).cross(nu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(vo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||iu.getNormalMatrix(t),s=this.coplanarPoint(vo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const si=new Br,nr=new A;class za{constructor(t=new $n,e=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],T=s[13],M=s[14],y=s[15];if(n[0].setComponents(l-r,u-c,m-f,y-p).normalize(),n[1].setComponents(l+r,u+c,m+f,y+p).normalize(),n[2].setComponents(l+o,u+h,m+g,y+T).normalize(),n[3].setComponents(l-o,u-h,m-g,y-T).normalize(),n[4].setComponents(l-a,u-d,m-v,y-M).normalize(),e===In)n[5].setComponents(l+a,u+d,m+v,y+M).normalize();else if(e===Tr)n[5].setComponents(a,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(t){return si.center.set(0,0,0),si.radius=.7071067811865476,si.applyMatrix4(t.matrixWorld),this.intersectsSphere(si)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(nr.x=s.normal.x>0?t.max.x:t.min.x,nr.y=s.normal.y>0?t.max.y:t.min.y,nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function rh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function su(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class ss extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const T=p*u-o;for(let M=0;M<c;M++){const y=M*d-r;g.push(y,-T,0),v.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){const M=T+c*p,y=T+c*(p+1),U=T+1+c*(p+1),C=T+1+c*p;f.push(M,y,C),f.push(y,U,C)}this.setIndex(f),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ss(t.width,t.height,t.widthSegments,t.heightSegments)}}var ru=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ou=`#ifdef USE_ALPHAHASH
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
#endif`,au=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,du=`#ifdef USE_AOMAP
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
#endif`,uu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fu=`#ifdef USE_BATCHING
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
#endif`,pu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_u=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vu=`#ifdef USE_IRIDESCENCE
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
#endif`,xu=`#ifdef USE_BUMPMAP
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
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Au=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cu=`#define PI 3.141592653589793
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
} // validated`,Ru=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pu=`vec3 transformedNormal = objectNormal;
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
#endif`,Lu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Du=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Iu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ou=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fu=`#ifdef USE_ENVMAP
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
#endif`,Bu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ku=`#ifdef USE_ENVMAP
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
#endif`,zu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hu=`#ifdef USE_ENVMAP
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
#endif`,Gu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$u=`#ifdef USE_GRADIENTMAP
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
}`,Yu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ku=`uniform bool receiveShadow;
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
#endif`,ju=`#ifdef USE_ENVMAP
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
#endif`,Ju=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nf=`PhysicalMaterial material;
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
#endif`,sf=`struct PhysicalMaterial {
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
}`,rf=`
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
#endif`,of=`#if defined( RE_IndirectDiffuse )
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
#endif`,af=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,df=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ff=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mf=`#if defined( USE_POINTS_UV )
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
#endif`,gf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mf=`#ifdef USE_MORPHTARGETS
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
#endif`,Sf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ef=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Af=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cf=`#ifdef USE_NORMALMAP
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
#endif`,Rf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Df=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,If=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ff=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wf=`float getShadowMask() {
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
}`,Xf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$f=`#ifdef USE_SKINNING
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
#endif`,Yf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qf=`#ifdef USE_SKINNING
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
#endif`,Zf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qf=`#ifdef USE_TRANSMISSION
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
#endif`,tp=`#ifdef USE_TRANSMISSION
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,op=`uniform sampler2D t2D;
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dp=`#include <common>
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
}`,up=`#if DEPTH_PACKING == 3200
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
}`,fp=`#define DISTANCE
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
}`,pp=`#define DISTANCE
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`uniform float scale;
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
}`,vp=`uniform vec3 diffuse;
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
}`,xp=`#include <common>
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
}`,yp=`uniform vec3 diffuse;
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
}`,Mp=`#define LAMBERT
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
}`,Sp=`#define LAMBERT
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
}`,bp=`#define MATCAP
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
}`,Ep=`#define MATCAP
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
}`,wp=`#define NORMAL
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
}`,Tp=`#define NORMAL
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
}`,Ap=`#define PHONG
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
}`,Cp=`#define PHONG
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
}`,Rp=`#define STANDARD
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
}`,Pp=`#define STANDARD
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
}`,Lp=`#define TOON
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
}`,Dp=`#define TOON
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
}`,Ip=`uniform float size;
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
}`,Np=`uniform vec3 diffuse;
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
}`,Up=`#include <common>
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
}`,Op=`uniform vec3 color;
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
}`,Fp=`uniform float rotation;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:ru,alphahash_pars_fragment:ou,alphamap_fragment:au,alphamap_pars_fragment:lu,alphatest_fragment:cu,alphatest_pars_fragment:hu,aomap_fragment:du,aomap_pars_fragment:uu,batching_pars_vertex:fu,batching_vertex:pu,begin_vertex:mu,beginnormal_vertex:gu,bsdfs:_u,iridescence_fragment:vu,bumpmap_pars_fragment:xu,clipping_planes_fragment:yu,clipping_planes_pars_fragment:Mu,clipping_planes_pars_vertex:Su,clipping_planes_vertex:bu,color_fragment:Eu,color_pars_fragment:wu,color_pars_vertex:Tu,color_vertex:Au,common:Cu,cube_uv_reflection_fragment:Ru,defaultnormal_vertex:Pu,displacementmap_pars_vertex:Lu,displacementmap_vertex:Du,emissivemap_fragment:Iu,emissivemap_pars_fragment:Nu,colorspace_fragment:Uu,colorspace_pars_fragment:Ou,envmap_fragment:Fu,envmap_common_pars_fragment:Bu,envmap_pars_fragment:ku,envmap_pars_vertex:zu,envmap_physical_pars_fragment:ju,envmap_vertex:Hu,fog_vertex:Gu,fog_pars_vertex:Vu,fog_fragment:Wu,fog_pars_fragment:Xu,gradientmap_pars_fragment:$u,lightmap_pars_fragment:Yu,lights_lambert_fragment:qu,lights_lambert_pars_fragment:Zu,lights_pars_begin:Ku,lights_toon_fragment:Ju,lights_toon_pars_fragment:Qu,lights_phong_fragment:tf,lights_phong_pars_fragment:ef,lights_physical_fragment:nf,lights_physical_pars_fragment:sf,lights_fragment_begin:rf,lights_fragment_maps:of,lights_fragment_end:af,logdepthbuf_fragment:lf,logdepthbuf_pars_fragment:cf,logdepthbuf_pars_vertex:hf,logdepthbuf_vertex:df,map_fragment:uf,map_pars_fragment:ff,map_particle_fragment:pf,map_particle_pars_fragment:mf,metalnessmap_fragment:gf,metalnessmap_pars_fragment:_f,morphinstance_vertex:vf,morphcolor_vertex:xf,morphnormal_vertex:yf,morphtarget_pars_vertex:Mf,morphtarget_vertex:Sf,normal_fragment_begin:bf,normal_fragment_maps:Ef,normal_pars_fragment:wf,normal_pars_vertex:Tf,normal_vertex:Af,normalmap_pars_fragment:Cf,clearcoat_normal_fragment_begin:Rf,clearcoat_normal_fragment_maps:Pf,clearcoat_pars_fragment:Lf,iridescence_pars_fragment:Df,opaque_fragment:If,packing:Nf,premultiplied_alpha_fragment:Uf,project_vertex:Of,dithering_fragment:Ff,dithering_pars_fragment:Bf,roughnessmap_fragment:kf,roughnessmap_pars_fragment:zf,shadowmap_pars_fragment:Hf,shadowmap_pars_vertex:Gf,shadowmap_vertex:Vf,shadowmask_pars_fragment:Wf,skinbase_vertex:Xf,skinning_pars_vertex:$f,skinning_vertex:Yf,skinnormal_vertex:qf,specularmap_fragment:Zf,specularmap_pars_fragment:Kf,tonemapping_fragment:jf,tonemapping_pars_fragment:Jf,transmission_fragment:Qf,transmission_pars_fragment:tp,uv_pars_fragment:ep,uv_pars_vertex:np,uv_vertex:ip,worldpos_vertex:sp,background_vert:rp,background_frag:op,backgroundCube_vert:ap,backgroundCube_frag:lp,cube_vert:cp,cube_frag:hp,depth_vert:dp,depth_frag:up,distanceRGBA_vert:fp,distanceRGBA_frag:pp,equirect_vert:mp,equirect_frag:gp,linedashed_vert:_p,linedashed_frag:vp,meshbasic_vert:xp,meshbasic_frag:yp,meshlambert_vert:Mp,meshlambert_frag:Sp,meshmatcap_vert:bp,meshmatcap_frag:Ep,meshnormal_vert:wp,meshnormal_frag:Tp,meshphong_vert:Ap,meshphong_frag:Cp,meshphysical_vert:Rp,meshphysical_frag:Pp,meshtoon_vert:Lp,meshtoon_frag:Dp,points_vert:Ip,points_frag:Np,shadow_vert:Up,shadow_frag:Op,sprite_vert:Fp,sprite_frag:Bp},Mt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},mn={basic:{uniforms:Be([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Be([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Be([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Be([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Be([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Be([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Be([Mt.points,Mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Be([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Be([Mt.common,Mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Be([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Be([Mt.sprite,Mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Be([Mt.common,Mt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Be([Mt.lights,Mt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};mn.physical={uniforms:Be([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const ir={r:0,b:0,g:0},ri=new Mn,kp=new fe;function zp(i,t,e,n,s,r,o){const a=new qt(0);let l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?e:t).get(M)),M}function v(T){let M=!1;const y=g(T);y===null?p(a,l):y&&y.isColor&&(p(y,1),M=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,M){const y=g(M);y&&(y.isCubeTexture||y.mapping===Or)?(h===void 0&&(h=new wt(new tn(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Ji(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ri.copy(M.backgroundRotation),ri.x*=-1,ri.y*=-1,ri.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(kp.makeRotationFromEuler(ri)),h.material.toneMapped=ee.getTransfer(y.colorSpace)!==ce,(d!==y||u!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new wt(new ss(2,2),new Qn({name:"BackgroundMaterial",uniforms:Ji(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ee.getTransfer(y.colorSpace)!==ce,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,M){T.getRGB(ir,nh(i)),n.buffers.color.setClear(ir.r,ir.g,ir.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(a,l)},render:v,addToRenderList:m}}function Hp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(S,L,V,B,k){let tt=!1;const $=d(B,V,L);r!==$&&(r=$,c(r.object)),tt=f(S,B,V,k),tt&&g(S,B,V,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,y(S,L,V,B),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function d(S,L,V){const B=V.wireframe===!0;let k=n[S.id];k===void 0&&(k={},n[S.id]=k);let tt=k[L.id];tt===void 0&&(tt={},k[L.id]=tt);let $=tt[B];return $===void 0&&($=u(l()),tt[B]=$),$}function u(S){const L=[],V=[],B=[];for(let k=0;k<e;k++)L[k]=0,V[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:V,attributeDivisors:B,object:S,attributes:{},index:null}}function f(S,L,V,B){const k=r.attributes,tt=L.attributes;let $=0;const ot=V.getAttributes();for(const Y in ot)if(ot[Y].location>=0){const yt=k[Y];let At=tt[Y];if(At===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(At=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(At=S.instanceColor)),yt===void 0||yt.attribute!==At||At&&yt.data!==At.data)return!0;$++}return r.attributesNum!==$||r.index!==B}function g(S,L,V,B){const k={},tt=L.attributes;let $=0;const ot=V.getAttributes();for(const Y in ot)if(ot[Y].location>=0){let yt=tt[Y];yt===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(yt=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(yt=S.instanceColor));const At={};At.attribute=yt,yt&&yt.data&&(At.data=yt.data),k[Y]=At,$++}r.attributes=k,r.attributesNum=$,r.index=B}function v(){const S=r.newAttributes;for(let L=0,V=S.length;L<V;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){const V=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;V[S]=1,B[S]===0&&(i.enableVertexAttribArray(S),B[S]=1),k[S]!==L&&(i.vertexAttribDivisor(S,L),k[S]=L)}function T(){const S=r.newAttributes,L=r.enabledAttributes;for(let V=0,B=L.length;V<B;V++)L[V]!==S[V]&&(i.disableVertexAttribArray(V),L[V]=0)}function M(S,L,V,B,k,tt,$){$===!0?i.vertexAttribIPointer(S,L,V,k,tt):i.vertexAttribPointer(S,L,V,B,k,tt)}function y(S,L,V,B){v();const k=B.attributes,tt=V.getAttributes(),$=L.defaultAttributeValues;for(const ot in tt){const Y=tt[ot];if(Y.location>=0){let mt=k[ot];if(mt===void 0&&(ot==="instanceMatrix"&&S.instanceMatrix&&(mt=S.instanceMatrix),ot==="instanceColor"&&S.instanceColor&&(mt=S.instanceColor)),mt!==void 0){const yt=mt.normalized,At=mt.itemSize,Ht=t.get(mt);if(Ht===void 0)continue;const te=Ht.buffer,J=Ht.type,lt=Ht.bytesPerElement,Ct=J===i.INT||J===i.UNSIGNED_INT||mt.gpuType===Ia;if(mt.isInterleavedBufferAttribute){const ut=mt.data,Dt=ut.stride,St=mt.offset;if(ut.isInstancedInterleavedBuffer){for(let Gt=0;Gt<Y.locationSize;Gt++)p(Y.location+Gt,ut.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Gt=0;Gt<Y.locationSize;Gt++)m(Y.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Gt=0;Gt<Y.locationSize;Gt++)M(Y.location+Gt,At/Y.locationSize,J,yt,Dt*lt,(St+At/Y.locationSize*Gt)*lt,Ct)}else{if(mt.isInstancedBufferAttribute){for(let ut=0;ut<Y.locationSize;ut++)p(Y.location+ut,mt.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let ut=0;ut<Y.locationSize;ut++)m(Y.location+ut);i.bindBuffer(i.ARRAY_BUFFER,te);for(let ut=0;ut<Y.locationSize;ut++)M(Y.location+ut,At/Y.locationSize,J,yt,At*lt,At/Y.locationSize*ut*lt,Ct)}}else if($!==void 0){const yt=$[ot];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(Y.location,yt);break;case 3:i.vertexAttrib3fv(Y.location,yt);break;case 4:i.vertexAttrib4fv(Y.location,yt);break;default:i.vertexAttrib1fv(Y.location,yt)}}}}T()}function U(){I();for(const S in n){const L=n[S];for(const V in L){const B=L[V];for(const k in B)h(B[k].object),delete B[k];delete L[V]}delete n[S]}}function C(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const V in L){const B=L[V];for(const k in B)h(B[k].object),delete B[k];delete L[V]}delete n[S.id]}function P(S){for(const L in n){const V=n[L];if(V[S.id]===void 0)continue;const B=V[S.id];for(const k in B)h(B[k].object),delete B[k];delete V[S.id]}}function I(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:U,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:T}}function Gp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Vp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==hn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const I=P===Ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==On&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Dn&&!I)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:U,maxSamples:C}}function Wp(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new $n,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const T=r?0:n,M=T*4;let y=p.clippingState||null;l.value=y,y=h(g,u,M,f);for(let U=0;U!==M;++U)y[U]=e[U];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,T=u.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=f;M!==v;++M,y+=4)o.copy(d[M]).applyMatrix4(T,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Xp(i){let t=new WeakMap;function e(o,a){return a===$o?o.mapping=qi:a===Yo&&(o.mapping=Zi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===$o||a===Yo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new eu(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class oh extends ih{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ki=4,Nl=[.125,.215,.35,.446,.526,.582],hi=20,xo=new oh,Ul=new qt;let yo=null,Mo=0,So=0,bo=!1;const ai=(1+Math.sqrt(5))/2,Di=1/ai,Ol=[new A(-ai,Di,0),new A(ai,Di,0),new A(-Di,0,ai),new A(Di,0,ai),new A(0,ai,-Di),new A(0,ai,Di),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class Sa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){yo=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yo,Mo,So),this._renderer.xr.enabled=bo,t.scissorTest=!1,sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qi||t.mapping===Zi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yo=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Ls,format:hn,colorSpace:es,depthBuffer:!1},s=Fl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$p(r)),this._blurMaterial=Yp(r,t,e)}return s}_compileMaterial(t){const e=new wt(this._lodPlanes[0],t);this._renderer.compile(e,xo)}_sceneToCubeUV(t,e,n,s){const a=new ke(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Ul),h.toneMapping=Nn,h.autoClear=!1;const f=new Jn({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),g=new wt(new tn,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Ul),v=!0);for(let p=0;p<6;p++){const T=p%3;T===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):T===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const M=this._cubeSize;sr(s,T*M,p>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===qi||t.mapping===Zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new wt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;sr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,xo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ol[(s-r-1)%Ol.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new wt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*hi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):hi;m>hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hi}`);const p=[];let T=0;for(let P=0;P<hi;++P){const I=P/v,w=Math.exp(-I*I/2);p.push(w),P===0?T+=w:P<m&&(T+=2*w)}for(let P=0;P<p.length;P++)p[P]=p[P]/T;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;const y=this._sizeLods[s],U=3*y*(s>M-ki?s-M+ki:0),C=4*(this._cubeSize-y);sr(e,U,C,3*y,2*y),l.setRenderTarget(e),l.render(d,xo)}}function $p(i){const t=[],e=[],n=[];let s=i;const r=i-ki+1+Nl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ki?l=Nl[o-i+ki-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,v=3,m=2,p=1,T=new Float32Array(v*g*f),M=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let C=0;C<f;C++){const P=C%3*2/3-1,I=C>2?0:-1,w=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];T.set(w,v*g*C),M.set(u,m*g*C);const S=[C,C,C,C,C,C];y.set(S,p*g*C)}const U=new Fe;U.setAttribute("position",new xn(T,v)),U.setAttribute("uv",new xn(M,m)),U.setAttribute("faceIndex",new xn(y,p)),t.push(U),s>ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fl(i,t,e){const n=new Kn(i,t,e);return n.texture.mapping=Or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Yp(i,t,e){const n=new Float32Array(hi),s=new A(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Bl(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function kl(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ha(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Ha(){return`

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
	`}function qp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===$o||l===Yo,h=l===qi||l===Zi;if(c||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Sa(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Sa(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Zp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ys("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Kp(i,t,e,n){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const T=f.array;v=f.version;for(let M=0,y=T.length;M<y;M+=3){const U=T[M+0],C=T[M+1],P=T[M+2];u.push(U,C,C,P,P,U)}}else if(g!==void 0){const T=g.array;v=g.version;for(let M=0,y=T.length/3-1;M<y;M+=3){const U=M+0,C=M+1,P=M+2;u.push(U,C,C,P,P,U)}}else return;const m=new(Kc(u)?eh:th)(u,1);m.version=v;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function jp(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*o,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,v,0,g);let p=0;for(let T=0;T<g;T++)p+=f[T]*v[T];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Jp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Qp(i,t,e){const n=new WeakMap,s=new de;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let w=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,U=1;y>t.maxTextureSize&&(U=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const C=new Float32Array(y*U*4*d),P=new Jc(C,y,U,d);P.type=Dn,P.needsUpdate=!0;const I=M*4;for(let S=0;S<d;S++){const L=m[S],V=p[S],B=T[S],k=y*U*4*S;for(let tt=0;tt<L.count;tt++){const $=tt*I;f===!0&&(s.fromBufferAttribute(L,tt),C[k+$+0]=s.x,C[k+$+1]=s.y,C[k+$+2]=s.z,C[k+$+3]=0),g===!0&&(s.fromBufferAttribute(V,tt),C[k+$+4]=s.x,C[k+$+5]=s.y,C[k+$+6]=s.z,C[k+$+7]=0),v===!0&&(s.fromBufferAttribute(B,tt),C[k+$+8]=s.x,C[k+$+9]=s.y,C[k+$+10]=s.z,C[k+$+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:P,size:new Q(y,U)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function tm(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class ah extends He{constructor(t,e,n,s,r,o,a,l,c,h=Wi){if(h!==Wi&&h!==ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Wi&&(n=pi),n===void 0&&h===ji&&(n=Ki),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:dn,this.minFilter=l!==void 0?l:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const lh=new He,zl=new ah(1,1),ch=new Jc,hh=new kd,dh=new sh,Hl=[],Gl=[],Vl=new Float32Array(16),Wl=new Float32Array(9),Xl=new Float32Array(4);function rs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Hl[s];if(r===void 0&&(r=new Float32Array(s),Hl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zr(i,t){let e=Gl[t];e===void 0&&(e=new Int32Array(t),Gl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function em(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function rm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;Xl.set(n),i.uniformMatrix2fv(this.addr,!1,Xl),Te(e,n)}}function om(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;Wl.set(n),i.uniformMatrix3fv(this.addr,!1,Wl),Te(e,n)}}function am(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;Vl.set(n),i.uniformMatrix4fv(this.addr,!1,Vl),Te(e,n)}}function lm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function um(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function gm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zl.compareFunction=Zc,r=zl):r=lh,e.setTexture2D(t||r,s)}function _m(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hh,s)}function vm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||dh,s)}function xm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ch,s)}function ym(i){switch(i){case 5126:return em;case 35664:return nm;case 35665:return im;case 35666:return sm;case 35674:return rm;case 35675:return om;case 35676:return am;case 5124:case 35670:return lm;case 35667:case 35671:return cm;case 35668:case 35672:return hm;case 35669:case 35673:return dm;case 5125:return um;case 36294:return fm;case 36295:return pm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return gm;case 35679:case 36299:case 36307:return _m;case 35680:case 36300:case 36308:case 36293:return vm;case 36289:case 36303:case 36311:case 36292:return xm}}function Mm(i,t){i.uniform1fv(this.addr,t)}function Sm(i,t){const e=rs(t,this.size,2);i.uniform2fv(this.addr,e)}function bm(i,t){const e=rs(t,this.size,3);i.uniform3fv(this.addr,e)}function Em(i,t){const e=rs(t,this.size,4);i.uniform4fv(this.addr,e)}function wm(i,t){const e=rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tm(i,t){const e=rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Am(i,t){const e=rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cm(i,t){i.uniform1iv(this.addr,t)}function Rm(i,t){i.uniform2iv(this.addr,t)}function Pm(i,t){i.uniform3iv(this.addr,t)}function Lm(i,t){i.uniform4iv(this.addr,t)}function Dm(i,t){i.uniform1uiv(this.addr,t)}function Im(i,t){i.uniform2uiv(this.addr,t)}function Nm(i,t){i.uniform3uiv(this.addr,t)}function Um(i,t){i.uniform4uiv(this.addr,t)}function Om(i,t,e){const n=this.cache,s=t.length,r=zr(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||lh,r[o])}function Fm(i,t,e){const n=this.cache,s=t.length,r=zr(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||hh,r[o])}function Bm(i,t,e){const n=this.cache,s=t.length,r=zr(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||dh,r[o])}function km(i,t,e){const n=this.cache,s=t.length,r=zr(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ch,r[o])}function zm(i){switch(i){case 5126:return Mm;case 35664:return Sm;case 35665:return bm;case 35666:return Em;case 35674:return wm;case 35675:return Tm;case 35676:return Am;case 5124:case 35670:return Cm;case 35667:case 35671:return Rm;case 35668:case 35672:return Pm;case 35669:case 35673:return Lm;case 5125:return Dm;case 36294:return Im;case 36295:return Nm;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Om;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Bm;case 36289:case 36303:case 36311:case 36292:return km}}class Hm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ym(e.type)}}class Gm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zm(e.type)}}class Vm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Eo=/(\w+)(\])?(\[|\.)?/g;function $l(i,t){i.seq.push(t),i.map[t.id]=t}function Wm(i,t,e){const n=i.name,s=n.length;for(Eo.lastIndex=0;;){const r=Eo.exec(n),o=Eo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$l(e,c===void 0?new Hm(a,i,t):new Gm(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Vm(a),$l(e,d)),e=d}}}class yr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Wm(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Yl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Xm=37297;let $m=0;function Ym(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ql=new Kt;function qm(i){ee._getMatrix(ql,ee.workingColorSpace,i);const t=`mat3( ${ql.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Fr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ym(i.getShaderSource(t),o)}else return s}function Zm(i,t){const e=qm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Km(i,t){let e;switch(t){case ud:e="Linear";break;case fd:e="Reinhard";break;case pd:e="Cineon";break;case Oc:e="ACESFilmic";break;case gd:e="AgX";break;case _d:e="Neutral";break;case md:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const rr=new A;function jm(){ee.getLuminanceCoefficients(rr);const i=rr.x.toFixed(4),t=rr.y.toFixed(4),e=rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)}function Qm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function t0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ms(i){return i!==""}function Kl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const e0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ba(i){return i.replace(e0,i0)}const n0=new Map;function i0(i,t){let e=Jt[t];if(e===void 0){const n=n0.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ba(e)}const s0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jl(i){return i.replace(s0,r0)}function r0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ql(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function o0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ic?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Pn&&(t="SHADOWMAP_TYPE_VSM"),t}function a0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qi:case Zi:t="ENVMAP_TYPE_CUBE";break;case Or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function l0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Zi:t="ENVMAP_MODE_REFRACTION";break}return t}function c0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Uc:t="ENVMAP_BLENDING_MULTIPLY";break;case hd:t="ENVMAP_BLENDING_MIX";break;case dd:t="ENVMAP_BLENDING_ADD";break}return t}function h0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function d0(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=o0(e),c=a0(e),h=l0(e),d=c0(e),u=h0(e),f=Jm(e),g=Qm(r),v=s.createProgram();let m,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ms).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ms).join(`
`),p.length>0&&(p+=`
`)):(m=[Ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),p=[Ql(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Nn?Km("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Zm("linearToOutputTexel",e.outputColorSpace),jm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ms).join(`
`)),o=ba(o),o=Kl(o,e),o=jl(o,e),a=ba(a),a=Kl(a,e),a=jl(a,e),o=Jl(o),a=Jl(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=T+m+o,y=T+p+a,U=Yl(s,s.VERTEX_SHADER,M),C=Yl(s,s.FRAGMENT_SHADER,y);s.attachShader(v,U),s.attachShader(v,C),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(L){if(i.debug.checkShaderErrors){const V=s.getProgramInfoLog(v).trim(),B=s.getShaderInfoLog(U).trim(),k=s.getShaderInfoLog(C).trim();let tt=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,U,C);else{const ot=Zl(s,U,"vertex"),Y=Zl(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+V+`
`+ot+`
`+Y)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(B===""||k==="")&&($=!1);$&&(L.diagnostics={runnable:tt,programLog:V,vertexShader:{log:B,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(U),s.deleteShader(C),I=new yr(s,v),w=t0(s,v)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Xm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$m++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=U,this.fragmentShader=C,this}let u0=0;class f0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new p0(t),e.set(t,n)),n}}class p0{constructor(t){this.id=u0++,this.code=t,this.usedTimes=0}}function m0(i,t,e,n,s,r,o){const a=new ka,l=new f0,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,S,L,V,B){const k=V.fog,tt=B.geometry,$=w.isMeshStandardMaterial?V.environment:null,ot=(w.isMeshStandardMaterial?e:t).get(w.envMap||$),Y=ot&&ot.mapping===Or?ot.image.height:null,mt=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const yt=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,At=yt!==void 0?yt.length:0;let Ht=0;tt.morphAttributes.position!==void 0&&(Ht=1),tt.morphAttributes.normal!==void 0&&(Ht=2),tt.morphAttributes.color!==void 0&&(Ht=3);let te,J,lt,Ct;if(mt){const ne=mn[mt];te=ne.vertexShader,J=ne.fragmentShader}else te=w.vertexShader,J=w.fragmentShader,l.update(w),lt=l.getVertexShaderID(w),Ct=l.getFragmentShaderID(w);const ut=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),St=B.isInstancedMesh===!0,Gt=B.isBatchedMesh===!0,Qt=!!w.map,et=!!w.matcap,dt=!!ot,R=!!w.aoMap,It=!!w.lightMap,at=!!w.bumpMap,it=!!w.normalMap,nt=!!w.displacementMap,z=!!w.emissiveMap,K=!!w.metalnessMap,E=!!w.roughnessMap,x=w.anisotropy>0,N=w.clearcoat>0,H=w.dispersion>0,Z=w.iridescence>0,q=w.sheen>0,vt=w.transmission>0,ft=x&&!!w.anisotropyMap,bt=N&&!!w.clearcoatMap,jt=N&&!!w.clearcoatNormalMap,ct=N&&!!w.clearcoatRoughnessMap,Rt=Z&&!!w.iridescenceMap,kt=Z&&!!w.iridescenceThicknessMap,Wt=q&&!!w.sheenColorMap,Tt=q&&!!w.sheenRoughnessMap,xt=!!w.specularMap,Pt=!!w.specularColorMap,Vt=!!w.specularIntensityMap,D=vt&&!!w.transmissionMap,_t=vt&&!!w.thicknessMap,G=!!w.gradientMap,j=!!w.alphaMap,st=w.alphaTest>0,ht=!!w.alphaHash,Bt=!!w.extensions;let le=Nn;w.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(le=i.toneMapping);const Ae={shaderID:mt,shaderType:w.type,shaderName:w.name,vertexShader:te,fragmentShader:J,defines:w.defines,customVertexShaderID:lt,customFragmentShaderID:Ct,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Gt,batchingColor:Gt&&B._colorsTexture!==null,instancing:St,instancingColor:St&&B.instanceColor!==null,instancingMorph:St&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:es,alphaToCoverage:!!w.alphaToCoverage,map:Qt,matcap:et,envMap:dt,envMapMode:dt&&ot.mapping,envMapCubeUVHeight:Y,aoMap:R,lightMap:It,bumpMap:at,normalMap:it,displacementMap:u&&nt,emissiveMap:z,normalMapObjectSpace:it&&w.normalMapType===Md,normalMapTangentSpace:it&&w.normalMapType===qc,metalnessMap:K,roughnessMap:E,anisotropy:x,anisotropyMap:ft,clearcoat:N,clearcoatMap:bt,clearcoatNormalMap:jt,clearcoatRoughnessMap:ct,dispersion:H,iridescence:Z,iridescenceMap:Rt,iridescenceThicknessMap:kt,sheen:q,sheenColorMap:Wt,sheenRoughnessMap:Tt,specularMap:xt,specularColorMap:Pt,specularIntensityMap:Vt,transmission:vt,transmissionMap:D,thicknessMap:_t,gradientMap:G,opaque:w.transparent===!1&&w.blending===Vi&&w.alphaToCoverage===!1,alphaMap:j,alphaTest:st,alphaHash:ht,combine:w.combine,mapUv:Qt&&v(w.map.channel),aoMapUv:R&&v(w.aoMap.channel),lightMapUv:It&&v(w.lightMap.channel),bumpMapUv:at&&v(w.bumpMap.channel),normalMapUv:it&&v(w.normalMap.channel),displacementMapUv:nt&&v(w.displacementMap.channel),emissiveMapUv:z&&v(w.emissiveMap.channel),metalnessMapUv:K&&v(w.metalnessMap.channel),roughnessMapUv:E&&v(w.roughnessMap.channel),anisotropyMapUv:ft&&v(w.anisotropyMap.channel),clearcoatMapUv:bt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:jt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&v(w.sheenRoughnessMap.channel),specularMapUv:xt&&v(w.specularMap.channel),specularColorMapUv:Pt&&v(w.specularColorMap.channel),specularIntensityMapUv:Vt&&v(w.specularIntensityMap.channel),transmissionMapUv:D&&v(w.transmissionMap.channel),thicknessMapUv:_t&&v(w.thicknessMap.channel),alphaMapUv:j&&v(w.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(it||x),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!tt.attributes.uv&&(Qt||j),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Dt,skinning:B.isSkinnedMesh===!0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Ht,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Qt&&w.map.isVideoTexture===!0&&ee.getTransfer(w.map.colorSpace)===ce,decodeVideoTextureEmissive:z&&w.emissiveMap.isVideoTexture===!0&&ee.getTransfer(w.emissiveMap.colorSpace)===ce,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ln,flipSided:w.side===ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Bt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&w.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function p(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)S.push(L),S.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(T(S,w),M(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function T(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function M(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){const S=g[w.type];let L;if(S){const V=mn[S];L=jd.clone(V.uniforms)}else L=w.uniforms;return L}function U(w,S){let L;for(let V=0,B=h.length;V<B;V++){const k=h[V];if(k.cacheKey===S){L=k,++L.usedTimes;break}}return L===void 0&&(L=new d0(i,S,w,r),h.push(L)),L}function C(w){if(--w.usedTimes===0){const S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function P(w){l.remove(w)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:U,releaseProgram:C,releaseShaderCache:P,programs:h,dispose:I}}function g0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function tc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ec(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,g,v,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function a(d,u,f,g,v,m){const p=o(d,u,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,g,v,m){const p=o(d,u,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||_0),n.length>1&&n.sort(u||tc),s.length>1&&s.sort(u||tc)}function h(){for(let d=t,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function v0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new ec,i.set(n,[o])):s>=r.length?(o=new ec,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function x0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new qt};break;case"SpotLight":e={position:new A,direction:new A,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function y0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let M0=0;function S0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function b0(i){const t=new x0,e=y0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);const s=new A,r=new fe,o=new fe;function a(c){let h=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,T=0,M=0,y=0,U=0,C=0,P=0;c.sort(S0);for(let w=0,S=c.length;w<S;w++){const L=c[w],V=L.color,B=L.intensity,k=L.distance,tt=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=V.r*B,d+=V.g*B,u+=V.b*B;else if(L.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(L.sh.coefficients[$],B);P++}else if(L.isDirectionalLight){const $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const ot=L.shadow,Y=e.get(L);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=tt,n.directionalShadowMatrix[f]=L.shadow.matrix,T++}n.directional[f]=$,f++}else if(L.isSpotLight){const $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(V).multiplyScalar(B),$.distance=k,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[v]=$;const ot=L.shadow;if(L.map&&(n.spotLightMap[U]=L.map,U++,ot.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[v]=ot.matrix,L.castShadow){const Y=e.get(L);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=tt,y++}v++}else if(L.isRectAreaLight){const $=t.get(L);$.color.copy(V).multiplyScalar(B),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=$,m++}else if(L.isPointLight){const $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){const ot=L.shadow,Y=e.get(L);Y.shadowIntensity=ot.intensity,Y.shadowBias=ot.bias,Y.shadowNormalBias=ot.normalBias,Y.shadowRadius=ot.radius,Y.shadowMapSize=ot.mapSize,Y.shadowCameraNear=ot.camera.near,Y.shadowCameraFar=ot.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=tt,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=$,g++}else if(L.isHemisphereLight){const $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(B),$.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[p]=$,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==T||I.numPointShadows!==M||I.numSpotShadows!==y||I.numSpotMaps!==U||I.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+U-C,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,I.directionalLength=f,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=T,I.numPointShadows=M,I.numSpotShadows=y,I.numSpotMaps=U,I.numLightProbes=P,n.version=M0++)}function l(c,h){let d=0,u=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){const M=c[p];if(M.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function nc(i){const t=new b0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function E0(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new nc(i),t.set(s,[a])):r>=o.length?(a=new nc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class w0 extends is{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class T0 extends is{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const A0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C0=`uniform sampler2D shadow_pass;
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
}`;function R0(i,t,e){let n=new za;const s=new Q,r=new Q,o=new de,a=new w0({depthPacking:yd}),l=new T0,c={},h=e.maxTextureSize,d={[Zn]:ze,[ze]:Zn,[ln]:ln},u=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:A0,fragmentShader:C0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Fe;g.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new wt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ic;let p=this.type;this.render=function(C,P,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const w=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),V=i.state;V.setBlending(qn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const B=p!==Pn&&this.type===Pn,k=p===Pn&&this.type!==Pn;for(let tt=0,$=C.length;tt<$;tt++){const ot=C[tt],Y=ot.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const mt=Y.getFrameExtents();if(s.multiply(mt),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/mt.x),s.x=r.x*mt.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/mt.y),s.y=r.y*mt.y,Y.mapSize.y=r.y)),Y.map===null||B===!0||k===!0){const At=this.type!==Pn?{minFilter:dn,magFilter:dn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Kn(s.x,s.y,At),Y.map.texture.name=ot.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const yt=Y.getViewportCount();for(let At=0;At<yt;At++){const Ht=Y.getViewport(At);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),V.viewport(o),Y.updateMatrices(ot,At),n=Y.getFrustum(),y(P,I,Y.camera,ot,this.type)}Y.isPointLightShadow!==!0&&this.type===Pn&&T(Y,I),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,S,L)};function T(C,P){const I=t.update(v);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Kn(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(P,null,I,u,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(P,null,I,f,v,null)}function M(C,P,I,w){let S=null;const L=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)S=L;else if(S=I.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const V=S.uuid,B=P.uuid;let k=c[V];k===void 0&&(k={},c[V]=k);let tt=k[B];tt===void 0&&(tt=S.clone(),k[B]=tt,P.addEventListener("dispose",U)),S=tt}if(S.visible=P.visible,S.wireframe=P.wireframe,w===Pn?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:d[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const V=i.properties.get(S);V.light=I}return S}function y(C,P,I,w,S){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===Pn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const B=t.update(C),k=C.material;if(Array.isArray(k)){const tt=B.groups;for(let $=0,ot=tt.length;$<ot;$++){const Y=tt[$],mt=k[Y.materialIndex];if(mt&&mt.visible){const yt=M(C,mt,w,S);C.onBeforeShadow(i,C,P,I,B,yt,Y),i.renderBufferDirect(I,null,B,yt,C,Y),C.onAfterShadow(i,C,P,I,B,yt,Y)}}}else if(k.visible){const tt=M(C,k,w,S);C.onBeforeShadow(i,C,P,I,B,tt,null),i.renderBufferDirect(I,null,B,tt,C,null),C.onAfterShadow(i,C,P,I,B,tt,null)}}const V=C.children;for(let B=0,k=V.length;B<k;B++)y(V[B],P,I,w,S)}function U(C){C.target.removeEventListener("dispose",U);for(const I in c){const w=c[I],S=C.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const P0={[ko]:zo,[Ho]:Wo,[Go]:Xo,[Yi]:Vo,[zo]:ko,[Wo]:Ho,[Xo]:Go,[Vo]:Yi};function L0(i,t){function e(){let D=!1;const _t=new de;let G=null;const j=new de(0,0,0,0);return{setMask:function(st){G!==st&&!D&&(i.colorMask(st,st,st,st),G=st)},setLocked:function(st){D=st},setClear:function(st,ht,Bt,le,Ae){Ae===!0&&(st*=le,ht*=le,Bt*=le),_t.set(st,ht,Bt,le),j.equals(_t)===!1&&(i.clearColor(st,ht,Bt,le),j.copy(_t))},reset:function(){D=!1,G=null,j.set(-1,0,0,0)}}}function n(){let D=!1,_t=!1,G=null,j=null,st=null;return{setReversed:function(ht){if(_t!==ht){const Bt=t.get("EXT_clip_control");_t?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const le=st;st=null,this.setClear(le)}_t=ht},getReversed:function(){return _t},setTest:function(ht){ht?ut(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(ht){G!==ht&&!D&&(i.depthMask(ht),G=ht)},setFunc:function(ht){if(_t&&(ht=P0[ht]),j!==ht){switch(ht){case ko:i.depthFunc(i.NEVER);break;case zo:i.depthFunc(i.ALWAYS);break;case Ho:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case Go:i.depthFunc(i.EQUAL);break;case Vo:i.depthFunc(i.GEQUAL);break;case Wo:i.depthFunc(i.GREATER);break;case Xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=ht}},setLocked:function(ht){D=ht},setClear:function(ht){st!==ht&&(_t&&(ht=1-ht),i.clearDepth(ht),st=ht)},reset:function(){D=!1,G=null,j=null,st=null,_t=!1}}}function s(){let D=!1,_t=null,G=null,j=null,st=null,ht=null,Bt=null,le=null,Ae=null;return{setTest:function(ne){D||(ne?ut(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(ne){_t!==ne&&!D&&(i.stencilMask(ne),_t=ne)},setFunc:function(ne,Pe,en){(G!==ne||j!==Pe||st!==en)&&(i.stencilFunc(ne,Pe,en),G=ne,j=Pe,st=en)},setOp:function(ne,Pe,en){(ht!==ne||Bt!==Pe||le!==en)&&(i.stencilOp(ne,Pe,en),ht=ne,Bt=Pe,le=en)},setLocked:function(ne){D=ne},setClear:function(ne){Ae!==ne&&(i.clearStencil(ne),Ae=ne)},reset:function(){D=!1,_t=null,G=null,j=null,st=null,ht=null,Bt=null,le=null,Ae=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,T=null,M=null,y=null,U=null,C=null,P=new qt(0,0,0),I=0,w=!1,S=null,L=null,V=null,B=null,k=null;const tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,ot=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Y)[1]),$=ot>=1):Y.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),$=ot>=2);let mt=null,yt={};const At=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),te=new de().fromArray(At),J=new de().fromArray(Ht);function lt(D,_t,G,j){const st=new Uint8Array(4),ht=i.createTexture();i.bindTexture(D,ht),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<G;Bt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(_t+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return ht}const Ct={};Ct[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(Yi),at(!1),it(al),ut(i.CULL_FACE),R(qn);function ut(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Dt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function St(D,_t){return d[D]!==_t?(i.bindFramebuffer(D,_t),d[D]=_t,D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=_t),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function Gt(D,_t){let G=f,j=!1;if(D){G=u.get(_t),G===void 0&&(G=[],u.set(_t,G));const st=D.textures;if(G.length!==st.length||G[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Bt=st.length;ht<Bt;ht++)G[ht]=i.COLOR_ATTACHMENT0+ht;G.length=st.length,j=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,j=!0);j&&i.drawBuffers(G)}function Qt(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const et={[ci]:i.FUNC_ADD,[Yh]:i.FUNC_SUBTRACT,[qh]:i.FUNC_REVERSE_SUBTRACT};et[Zh]=i.MIN,et[Kh]=i.MAX;const dt={[jh]:i.ZERO,[Jh]:i.ONE,[Qh]:i.SRC_COLOR,[Fo]:i.SRC_ALPHA,[rd]:i.SRC_ALPHA_SATURATE,[id]:i.DST_COLOR,[ed]:i.DST_ALPHA,[td]:i.ONE_MINUS_SRC_COLOR,[Bo]:i.ONE_MINUS_SRC_ALPHA,[sd]:i.ONE_MINUS_DST_COLOR,[nd]:i.ONE_MINUS_DST_ALPHA,[od]:i.CONSTANT_COLOR,[ad]:i.ONE_MINUS_CONSTANT_COLOR,[ld]:i.CONSTANT_ALPHA,[cd]:i.ONE_MINUS_CONSTANT_ALPHA};function R(D,_t,G,j,st,ht,Bt,le,Ae,ne){if(D===qn){v===!0&&(Dt(i.BLEND),v=!1);return}if(v===!1&&(ut(i.BLEND),v=!0),D!==$h){if(D!==m||ne!==w){if((p!==ci||y!==ci)&&(i.blendEquation(i.FUNC_ADD),p=ci,y=ci),ne)switch(D){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ll:i.blendFunc(i.ONE,i.ONE);break;case cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ll:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}T=null,M=null,U=null,C=null,P.set(0,0,0),I=0,m=D,w=ne}return}st=st||_t,ht=ht||G,Bt=Bt||j,(_t!==p||st!==y)&&(i.blendEquationSeparate(et[_t],et[st]),p=_t,y=st),(G!==T||j!==M||ht!==U||Bt!==C)&&(i.blendFuncSeparate(dt[G],dt[j],dt[ht],dt[Bt]),T=G,M=j,U=ht,C=Bt),(le.equals(P)===!1||Ae!==I)&&(i.blendColor(le.r,le.g,le.b,Ae),P.copy(le),I=Ae),m=D,w=!1}function It(D,_t){D.side===ln?Dt(i.CULL_FACE):ut(i.CULL_FACE);let G=D.side===ze;_t&&(G=!G),at(G),D.blending===Vi&&D.transparent===!1?R(qn):R(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const j=D.stencilWrite;a.setTest(j),j&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),z(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(D){S!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),S=D)}function it(D){D!==Wh?(ut(i.CULL_FACE),D!==L&&(D===al?i.cullFace(i.BACK):D===Xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),L=D}function nt(D){D!==V&&($&&i.lineWidth(D),V=D)}function z(D,_t,G){D?(ut(i.POLYGON_OFFSET_FILL),(B!==_t||k!==G)&&(i.polygonOffset(_t,G),B=_t,k=G)):Dt(i.POLYGON_OFFSET_FILL)}function K(D){D?ut(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function E(D){D===void 0&&(D=i.TEXTURE0+tt-1),mt!==D&&(i.activeTexture(D),mt=D)}function x(D,_t,G){G===void 0&&(mt===null?G=i.TEXTURE0+tt-1:G=mt);let j=yt[G];j===void 0&&(j={type:void 0,texture:void 0},yt[G]=j),(j.type!==D||j.texture!==_t)&&(mt!==G&&(i.activeTexture(G),mt=G),i.bindTexture(D,_t||Ct[D]),j.type=D,j.texture=_t)}function N(){const D=yt[mt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function H(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function vt(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function kt(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Wt(D){te.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),te.copy(D))}function Tt(D){J.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),J.copy(D))}function xt(D,_t){let G=c.get(_t);G===void 0&&(G=new WeakMap,c.set(_t,G));let j=G.get(D);j===void 0&&(j=i.getUniformBlockIndex(_t,D.name),G.set(D,j))}function Pt(D,_t){const j=c.get(_t).get(D);l.get(_t)!==j&&(i.uniformBlockBinding(_t,j,D.__bindingPointIndex),l.set(_t,j))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},mt=null,yt={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,T=null,M=null,y=null,U=null,C=null,P=new qt(0,0,0),I=0,w=!1,S=null,L=null,V=null,B=null,k=null,te.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Dt,bindFramebuffer:St,drawBuffers:Gt,useProgram:Qt,setBlending:R,setMaterial:It,setFlipSided:at,setCullFace:it,setLineWidth:nt,setPolygonOffset:z,setScissorTest:K,activeTexture:E,bindTexture:x,unbindTexture:N,compressedTexImage2D:H,compressedTexImage3D:Z,texImage2D:Rt,texImage3D:kt,updateUBOMapping:xt,uniformBlockBinding:Pt,texStorage2D:jt,texStorage3D:ct,texSubImage2D:q,texSubImage3D:vt,compressedTexSubImage2D:ft,compressedTexSubImage3D:bt,scissor:Wt,viewport:Tt,reset:Vt}}function ic(i,t,e,n){const s=D0(n);switch(e){case Hc:return i*t;case Vc:return i*t;case Wc:return i*t*2;case Xc:return i*t/s.components*s.byteLength;case Oa:return i*t/s.components*s.byteLength;case $c:return i*t*2/s.components*s.byteLength;case Fa:return i*t*2/s.components*s.byteLength;case Gc:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case Ba:return i*t*4/s.components*s.byteLength;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gr:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:case Qo:return Math.max(i,16)*Math.max(t,8)/4;case Ko:case Jo:return Math.max(i,8)*Math.max(t,8)/2;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ra:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case la:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ha:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ma:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ga:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vr:case _a:case va:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yc:case xa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ya:case Ma:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function D0(i){switch(i){case On:case Bc:return{byteLength:1,components:1};case As:case kc:case Ls:return{byteLength:2,components:1};case Na:case Ua:return{byteLength:2,components:4};case pi:case Ia:case Dn:return{byteLength:4,components:1};case zc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function I0(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Q,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return f?new OffscreenCanvas(E,x):Cr("canvas")}function v(E,x,N){let H=1;const Z=K(E);if((Z.width>N||Z.height>N)&&(H=N/Math.max(Z.width,Z.height)),H<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const q=Math.floor(H*Z.width),vt=Math.floor(H*Z.height);d===void 0&&(d=g(q,vt));const ft=x?g(q,vt):d;return ft.width=q,ft.height=vt,ft.getContext("2d").drawImage(E,0,0,q,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+vt+")."),ft}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,x,N,H,Z=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let q=x;if(x===i.RED&&(N===i.FLOAT&&(q=i.R32F),N===i.HALF_FLOAT&&(q=i.R16F),N===i.UNSIGNED_BYTE&&(q=i.R8)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.R8UI),N===i.UNSIGNED_SHORT&&(q=i.R16UI),N===i.UNSIGNED_INT&&(q=i.R32UI),N===i.BYTE&&(q=i.R8I),N===i.SHORT&&(q=i.R16I),N===i.INT&&(q=i.R32I)),x===i.RG&&(N===i.FLOAT&&(q=i.RG32F),N===i.HALF_FLOAT&&(q=i.RG16F),N===i.UNSIGNED_BYTE&&(q=i.RG8)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RG8UI),N===i.UNSIGNED_SHORT&&(q=i.RG16UI),N===i.UNSIGNED_INT&&(q=i.RG32UI),N===i.BYTE&&(q=i.RG8I),N===i.SHORT&&(q=i.RG16I),N===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RGB8UI),N===i.UNSIGNED_SHORT&&(q=i.RGB16UI),N===i.UNSIGNED_INT&&(q=i.RGB32UI),N===i.BYTE&&(q=i.RGB8I),N===i.SHORT&&(q=i.RGB16I),N===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),N===i.UNSIGNED_INT&&(q=i.RGBA32UI),N===i.BYTE&&(q=i.RGBA8I),N===i.SHORT&&(q=i.RGBA16I),N===i.INT&&(q=i.RGBA32I)),x===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),x===i.RGBA){const vt=Z?Fr:ee.getTransfer(H);N===i.FLOAT&&(q=i.RGBA32F),N===i.HALF_FLOAT&&(q=i.RGBA16F),N===i.UNSIGNED_BYTE&&(q=vt===ce?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function y(E,x){let N;return E?x===null||x===pi||x===Ki?N=i.DEPTH24_STENCIL8:x===Dn?N=i.DEPTH32F_STENCIL8:x===As&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===pi||x===Ki?N=i.DEPTH_COMPONENT24:x===Dn?N=i.DEPTH_COMPONENT32F:x===As&&(N=i.DEPTH_COMPONENT16),N}function U(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==dn&&E.minFilter!==_n?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function C(E){const x=E.target;x.removeEventListener("dispose",C),I(x),x.isVideoTexture&&h.delete(x)}function P(E){const x=E.target;x.removeEventListener("dispose",P),S(x)}function I(E){const x=n.get(E);if(x.__webglInit===void 0)return;const N=E.source,H=u.get(N);if(H){const Z=H[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&w(E),Object.keys(H).length===0&&u.delete(N)}n.remove(E)}function w(E){const x=n.get(E);i.deleteTexture(x.__webglTexture);const N=E.source,H=u.get(N);delete H[x.__cacheKey],o.memory.textures--}function S(E){const x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(x.__webglFramebuffer[H]))for(let Z=0;Z<x.__webglFramebuffer[H].length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[H][Z]);else i.deleteFramebuffer(x.__webglFramebuffer[H]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[H])}else{if(Array.isArray(x.__webglFramebuffer))for(let H=0;H<x.__webglFramebuffer.length;H++)i.deleteFramebuffer(x.__webglFramebuffer[H]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let H=0;H<x.__webglColorRenderbuffer.length;H++)x.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[H]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const N=E.textures;for(let H=0,Z=N.length;H<Z;H++){const q=n.get(N[H]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(N[H])}n.remove(E)}let L=0;function V(){L=0}function B(){const E=L;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),L+=1,E}function k(E){const x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function tt(E,x){const N=n.get(E);if(E.isVideoTexture&&nt(E),E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){const H=E.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(N,E,x);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function $(E,x){const N=n.get(E);if(E.version>0&&N.__version!==E.version){J(N,E,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function ot(E,x){const N=n.get(E);if(E.version>0&&N.__version!==E.version){J(N,E,x);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function Y(E,x){const N=n.get(E);if(E.version>0&&N.__version!==E.version){lt(N,E,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}const mt={[qo]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Zo]:i.MIRRORED_REPEAT},yt={[dn]:i.NEAREST,[vd]:i.NEAREST_MIPMAP_NEAREST,[ks]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Kr]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},At={[Sd]:i.NEVER,[Cd]:i.ALWAYS,[bd]:i.LESS,[Zc]:i.LEQUAL,[Ed]:i.EQUAL,[Ad]:i.GEQUAL,[wd]:i.GREATER,[Td]:i.NOTEQUAL};function Ht(E,x){if(x.type===Dn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===_n||x.magFilter===Kr||x.magFilter===ks||x.magFilter===ui||x.minFilter===_n||x.minFilter===Kr||x.minFilter===ks||x.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,mt[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,mt[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,mt[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,yt[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,yt[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,At[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===dn||x.minFilter!==ks&&x.minFilter!==ui||x.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function te(E,x){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",C));const H=x.source;let Z=u.get(H);Z===void 0&&(Z={},u.set(H,Z));const q=k(x);if(q!==E.__cacheKey){Z[q]===void 0&&(Z[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),Z[q].usedTimes++;const vt=Z[E.__cacheKey];vt!==void 0&&(Z[E.__cacheKey].usedTimes--,vt.usedTimes===0&&w(x)),E.__cacheKey=q,E.__webglTexture=Z[q].texture}return N}function J(E,x,N){let H=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(H=i.TEXTURE_3D);const Z=te(E,x),q=x.source;e.bindTexture(H,E.__webglTexture,i.TEXTURE0+N);const vt=n.get(q);if(q.version!==vt.__version||Z===!0){e.activeTexture(i.TEXTURE0+N);const ft=ee.getPrimaries(ee.workingColorSpace),bt=x.colorSpace===Yn?null:ee.getPrimaries(x.colorSpace),jt=x.colorSpace===Yn||ft===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let ct=v(x.image,!1,s.maxTextureSize);ct=z(x,ct);const Rt=r.convert(x.format,x.colorSpace),kt=r.convert(x.type);let Wt=M(x.internalFormat,Rt,kt,x.colorSpace,x.isVideoTexture);Ht(H,x);let Tt;const xt=x.mipmaps,Pt=x.isVideoTexture!==!0,Vt=vt.__version===void 0||Z===!0,D=q.dataReady,_t=U(x,ct);if(x.isDepthTexture)Wt=y(x.format===ji,x.type),Vt&&(Pt?e.texStorage2D(i.TEXTURE_2D,1,Wt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Wt,ct.width,ct.height,0,Rt,kt,null));else if(x.isDataTexture)if(xt.length>0){Pt&&Vt&&e.texStorage2D(i.TEXTURE_2D,_t,Wt,xt[0].width,xt[0].height);for(let G=0,j=xt.length;G<j;G++)Tt=xt[G],Pt?D&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,Tt.width,Tt.height,Rt,kt,Tt.data):e.texImage2D(i.TEXTURE_2D,G,Wt,Tt.width,Tt.height,0,Rt,kt,Tt.data);x.generateMipmaps=!1}else Pt?(Vt&&e.texStorage2D(i.TEXTURE_2D,_t,Wt,ct.width,ct.height),D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,Rt,kt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,ct.width,ct.height,0,Rt,kt,ct.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Pt&&Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Wt,xt[0].width,xt[0].height,ct.depth);for(let G=0,j=xt.length;G<j;G++)if(Tt=xt[G],x.format!==hn)if(Rt!==null)if(Pt){if(D)if(x.layerUpdates.size>0){const st=ic(Tt.width,Tt.height,x.format,x.type);for(const ht of x.layerUpdates){const Bt=Tt.data.subarray(ht*st/Tt.data.BYTES_PER_ELEMENT,(ht+1)*st/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,ht,Tt.width,Tt.height,1,Rt,Bt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,Tt.width,Tt.height,ct.depth,Rt,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,Wt,Tt.width,Tt.height,ct.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,Tt.width,Tt.height,ct.depth,Rt,kt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,G,Wt,Tt.width,Tt.height,ct.depth,0,Rt,kt,Tt.data)}else{Pt&&Vt&&e.texStorage2D(i.TEXTURE_2D,_t,Wt,xt[0].width,xt[0].height);for(let G=0,j=xt.length;G<j;G++)Tt=xt[G],x.format!==hn?Rt!==null?Pt?D&&e.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,Tt.width,Tt.height,Rt,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,G,Wt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?D&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,Tt.width,Tt.height,Rt,kt,Tt.data):e.texImage2D(i.TEXTURE_2D,G,Wt,Tt.width,Tt.height,0,Rt,kt,Tt.data)}else if(x.isDataArrayTexture)if(Pt){if(Vt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Wt,ct.width,ct.height,ct.depth),D)if(x.layerUpdates.size>0){const G=ic(ct.width,ct.height,x.format,x.type);for(const j of x.layerUpdates){const st=ct.data.subarray(j*G/ct.data.BYTES_PER_ELEMENT,(j+1)*G/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,ct.width,ct.height,1,Rt,kt,st)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Rt,kt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,ct.width,ct.height,ct.depth,0,Rt,kt,ct.data);else if(x.isData3DTexture)Pt?(Vt&&e.texStorage3D(i.TEXTURE_3D,_t,Wt,ct.width,ct.height,ct.depth),D&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Rt,kt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,ct.width,ct.height,ct.depth,0,Rt,kt,ct.data);else if(x.isFramebufferTexture){if(Vt)if(Pt)e.texStorage2D(i.TEXTURE_2D,_t,Wt,ct.width,ct.height);else{let G=ct.width,j=ct.height;for(let st=0;st<_t;st++)e.texImage2D(i.TEXTURE_2D,st,Wt,G,j,0,Rt,kt,null),G>>=1,j>>=1}}else if(xt.length>0){if(Pt&&Vt){const G=K(xt[0]);e.texStorage2D(i.TEXTURE_2D,_t,Wt,G.width,G.height)}for(let G=0,j=xt.length;G<j;G++)Tt=xt[G],Pt?D&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,Rt,kt,Tt):e.texImage2D(i.TEXTURE_2D,G,Wt,Rt,kt,Tt);x.generateMipmaps=!1}else if(Pt){if(Vt){const G=K(ct);e.texStorage2D(i.TEXTURE_2D,_t,Wt,G.width,G.height)}D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,kt,ct)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Rt,kt,ct);m(x)&&p(H),vt.__version=q.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function lt(E,x,N){if(x.image.length!==6)return;const H=te(E,x),Z=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+N);const q=n.get(Z);if(Z.version!==q.__version||H===!0){e.activeTexture(i.TEXTURE0+N);const vt=ee.getPrimaries(ee.workingColorSpace),ft=x.colorSpace===Yn?null:ee.getPrimaries(x.colorSpace),bt=x.colorSpace===Yn||vt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const jt=x.isCompressedTexture||x.image[0].isCompressedTexture,ct=x.image[0]&&x.image[0].isDataTexture,Rt=[];for(let j=0;j<6;j++)!jt&&!ct?Rt[j]=v(x.image[j],!0,s.maxCubemapSize):Rt[j]=ct?x.image[j].image:x.image[j],Rt[j]=z(x,Rt[j]);const kt=Rt[0],Wt=r.convert(x.format,x.colorSpace),Tt=r.convert(x.type),xt=M(x.internalFormat,Wt,Tt,x.colorSpace),Pt=x.isVideoTexture!==!0,Vt=q.__version===void 0||H===!0,D=Z.dataReady;let _t=U(x,kt);Ht(i.TEXTURE_CUBE_MAP,x);let G;if(jt){Pt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,xt,kt.width,kt.height);for(let j=0;j<6;j++){G=Rt[j].mipmaps;for(let st=0;st<G.length;st++){const ht=G[st];x.format!==hn?Wt!==null?Pt?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,st,0,0,ht.width,ht.height,Wt,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,st,xt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,st,0,0,ht.width,ht.height,Wt,Tt,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,st,xt,ht.width,ht.height,0,Wt,Tt,ht.data)}}}else{if(G=x.mipmaps,Pt&&Vt){G.length>0&&_t++;const j=K(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,xt,j.width,j.height)}for(let j=0;j<6;j++)if(ct){Pt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Rt[j].width,Rt[j].height,Wt,Tt,Rt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,xt,Rt[j].width,Rt[j].height,0,Wt,Tt,Rt[j].data);for(let st=0;st<G.length;st++){const Bt=G[st].image[j].image;Pt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,st+1,0,0,Bt.width,Bt.height,Wt,Tt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,st+1,xt,Bt.width,Bt.height,0,Wt,Tt,Bt.data)}}else{Pt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Wt,Tt,Rt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,xt,Wt,Tt,Rt[j]);for(let st=0;st<G.length;st++){const ht=G[st];Pt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,st+1,0,0,Wt,Tt,ht.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,st+1,xt,Wt,Tt,ht.image[j])}}}m(x)&&p(i.TEXTURE_CUBE_MAP),q.__version=Z.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Ct(E,x,N,H,Z,q){const vt=r.convert(N.format,N.colorSpace),ft=r.convert(N.type),bt=M(N.internalFormat,vt,ft,N.colorSpace),jt=n.get(x),ct=n.get(N);if(ct.__renderTarget=x,!jt.__hasExternalTextures){const Rt=Math.max(1,x.width>>q),kt=Math.max(1,x.height>>q);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,q,bt,Rt,kt,x.depth,0,vt,ft,null):e.texImage2D(Z,q,bt,Rt,kt,0,vt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),it(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,Z,ct.__webglTexture,0,at(x)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,Z,ct.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(E,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){const H=x.depthTexture,Z=H&&H.isDepthTexture?H.type:null,q=y(x.stencilBuffer,Z),vt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=at(x);it(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,q,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,q,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,E)}else{const H=x.textures;for(let Z=0;Z<H.length;Z++){const q=H[Z],vt=r.convert(q.format,q.colorSpace),ft=r.convert(q.type),bt=M(q.internalFormat,vt,ft,q.colorSpace),jt=at(x);N&&it(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,bt,x.width,x.height):it(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,bt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,bt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const H=n.get(x.depthTexture);H.__renderTarget=x,(!H.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),tt(x.depthTexture,0);const Z=H.__webglTexture,q=at(x);if(x.depthTexture.format===Wi)it(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(x.depthTexture.format===ji)it(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function St(E){const x=n.get(E),N=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){const H=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),H){const Z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,H.removeEventListener("dispose",Z)};H.addEventListener("dispose",Z),x.__depthDisposeCallback=Z}x.__boundDepthTexture=H}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");Dt(x.__webglFramebuffer,E)}else if(N){x.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[H]),x.__webglDepthbuffer[H]===void 0)x.__webglDepthbuffer[H]=i.createRenderbuffer(),ut(x.__webglDepthbuffer[H],E,!1);else{const Z=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ut(x.__webglDepthbuffer,E,!1);else{const H=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,Z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(E,x,N){const H=n.get(E);x!==void 0&&Ct(H.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&St(E)}function Qt(E){const x=E.texture,N=n.get(E),H=n.get(x);E.addEventListener("dispose",P);const Z=E.textures,q=E.isWebGLCubeRenderTarget===!0,vt=Z.length>1;if(vt||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=x.version,o.memory.textures++),q){N.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[ft]=[];for(let bt=0;bt<x.mipmaps.length;bt++)N.__webglFramebuffer[ft][bt]=i.createFramebuffer()}else N.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let ft=0;ft<x.mipmaps.length;ft++)N.__webglFramebuffer[ft]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(vt)for(let ft=0,bt=Z.length;ft<bt;ft++){const jt=n.get(Z[ft]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&it(E)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ft=0;ft<Z.length;ft++){const bt=Z[ft];N.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[ft]);const jt=r.convert(bt.format,bt.colorSpace),ct=r.convert(bt.type),Rt=M(bt.internalFormat,jt,ct,bt.colorSpace,E.isXRRenderTarget===!0),kt=at(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Rt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,N.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(N.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,x);for(let ft=0;ft<6;ft++)if(x.mipmaps&&x.mipmaps.length>0)for(let bt=0;bt<x.mipmaps.length;bt++)Ct(N.__webglFramebuffer[ft][bt],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt);else Ct(N.__webglFramebuffer[ft],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(x)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let ft=0,bt=Z.length;ft<bt;ft++){const jt=Z[ft],ct=n.get(jt);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),Ht(i.TEXTURE_2D,jt),Ct(N.__webglFramebuffer,E,jt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),m(jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ft=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,H.__webglTexture),Ht(ft,x),x.mipmaps&&x.mipmaps.length>0)for(let bt=0;bt<x.mipmaps.length;bt++)Ct(N.__webglFramebuffer[bt],E,x,i.COLOR_ATTACHMENT0,ft,bt);else Ct(N.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,ft,0);m(x)&&p(ft),e.unbindTexture()}E.depthBuffer&&St(E)}function et(E){const x=E.textures;for(let N=0,H=x.length;N<H;N++){const Z=x[N];if(m(Z)){const q=T(E),vt=n.get(Z).__webglTexture;e.bindTexture(q,vt),p(q),e.unbindTexture()}}}const dt=[],R=[];function It(E){if(E.samples>0){if(it(E)===!1){const x=E.textures,N=E.width,H=E.height;let Z=i.COLOR_BUFFER_BIT;const q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(E),ft=x.length>1;if(ft)for(let bt=0;bt<x.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let bt=0;bt<x.length;bt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[bt]);const jt=n.get(x[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,N,H,0,0,N,H,Z,i.NEAREST),l===!0&&(dt.length=0,R.length=0,dt.push(i.COLOR_ATTACHMENT0+bt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(dt.push(q),R.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let bt=0;bt<x.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[bt]);const jt=n.get(x[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function at(E){return Math.min(s.maxSamples,E.samples)}function it(E){const x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function nt(E){const x=o.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function z(E,x){const N=E.colorSpace,H=E.format,Z=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==es&&N!==Yn&&(ee.getTransfer(N)===ce?(H!==hn||Z!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function K(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=V,this.setTexture2D=tt,this.setTexture2DArray=$,this.setTexture3D=ot,this.setTextureCube=Y,this.rebindTextures=Gt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=it}function N0(i,t){function e(n,s=Yn){let r;const o=ee.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Na)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ua)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bc)return i.BYTE;if(n===kc)return i.SHORT;if(n===As)return i.UNSIGNED_SHORT;if(n===Ia)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Ls)return i.HALF_FLOAT;if(n===Hc)return i.ALPHA;if(n===Gc)return i.RGB;if(n===hn)return i.RGBA;if(n===Vc)return i.LUMINANCE;if(n===Wc)return i.LUMINANCE_ALPHA;if(n===Wi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===Xc)return i.RED;if(n===Oa)return i.RED_INTEGER;if(n===$c)return i.RG;if(n===Fa)return i.RG_INTEGER;if(n===Ba)return i.RGBA_INTEGER;if(n===pr||n===mr||n===gr||n===_r)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ko||n===jo||n===Jo||n===Qo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ta||n===ea||n===na)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ta||n===ea)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===na)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===da||n===ua||n===fa||n===pa||n===ma||n===ga)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ia)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ra)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===aa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===la)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ca)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ha)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===da)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ua)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ma)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ga)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vr||n===_a||n===va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vr)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_a)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yc||n===xa||n===ya||n===Ma)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ma)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class U0 extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Xt extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const O0={type:"move"};class wo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(O0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const F0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B0=`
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

}`;class k0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new He,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Qn({vertexShader:F0,fragmentShader:B0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new wt(new ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class z0 extends _i{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const v=new k0,m=e.getContextAttributes();let p=null,T=null;const M=[],y=[],U=new Q;let C=null;const P=new ke;P.viewport=new de;const I=new ke;I.viewport=new de;const w=[P,I],S=new U0;let L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let lt=M[J];return lt===void 0&&(lt=new wo,M[J]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(J){let lt=M[J];return lt===void 0&&(lt=new wo,M[J]=lt),lt.getGripSpace()},this.getHand=function(J){let lt=M[J];return lt===void 0&&(lt=new wo,M[J]=lt),lt.getHandSpace()};function B(J){const lt=y.indexOf(J.inputSource);if(lt===-1)return;const Ct=M[lt];Ct!==void 0&&(Ct.update(J.inputSource,J.frame,c||o),Ct.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",tt);for(let J=0;J<M.length;J++){const lt=y[J];lt!==null&&(y[J]=null,M[J].disconnect(lt))}L=null,V=null,v.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,T=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",tt),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){const lt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Kn(f.framebufferWidth,f.framebufferHeight,{format:hn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let lt=null,Ct=null,ut=null;m.depth&&(ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=m.stencil?ji:Wi,Ct=m.stencil?Ki:pi);const Dt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new Kn(u.textureWidth,u.textureHeight,{format:hn,type:On,depthTexture:new ah(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function tt(J){for(let lt=0;lt<J.removed.length;lt++){const Ct=J.removed[lt],ut=y.indexOf(Ct);ut>=0&&(y[ut]=null,M[ut].disconnect(Ct))}for(let lt=0;lt<J.added.length;lt++){const Ct=J.added[lt];let ut=y.indexOf(Ct);if(ut===-1){for(let St=0;St<M.length;St++)if(St>=y.length){y.push(Ct),ut=St;break}else if(y[St]===null){y[St]=Ct,ut=St;break}if(ut===-1)break}const Dt=M[ut];Dt&&Dt.connect(Ct)}}const $=new A,ot=new A;function Y(J,lt,Ct){$.setFromMatrixPosition(lt.matrixWorld),ot.setFromMatrixPosition(Ct.matrixWorld);const ut=$.distanceTo(ot),Dt=lt.projectionMatrix.elements,St=Ct.projectionMatrix.elements,Gt=Dt[14]/(Dt[10]-1),Qt=Dt[14]/(Dt[10]+1),et=(Dt[9]+1)/Dt[5],dt=(Dt[9]-1)/Dt[5],R=(Dt[8]-1)/Dt[0],It=(St[8]+1)/St[0],at=Gt*R,it=Gt*It,nt=ut/(-R+It),z=nt*-R;if(lt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(z),J.translateZ(nt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Dt[10]===-1)J.projectionMatrix.copy(lt.projectionMatrix),J.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const K=Gt+nt,E=Qt+nt,x=at-z,N=it+(ut-z),H=et*Qt/E*K,Z=dt*Qt/E*K;J.projectionMatrix.makePerspective(x,N,H,Z,K,E),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function mt(J,lt){lt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(lt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let lt=J.near,Ct=J.far;v.texture!==null&&(v.depthNear>0&&(lt=v.depthNear),v.depthFar>0&&(Ct=v.depthFar)),S.near=I.near=P.near=lt,S.far=I.far=P.far=Ct,(L!==S.near||V!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,V=S.far),P.layers.mask=J.layers.mask|2,I.layers.mask=J.layers.mask|4,S.layers.mask=P.layers.mask|I.layers.mask;const ut=J.parent,Dt=S.cameras;mt(S,ut);for(let St=0;St<Dt.length;St++)mt(Dt[St],ut);Dt.length===2?Y(S,P,I):S.projectionMatrix.copy(P.projectionMatrix),yt(J,S,ut)};function yt(J,lt,Ct){Ct===null?J.matrix.copy(lt.matrixWorld):(J.matrix.copy(Ct.matrixWorld),J.matrix.invert(),J.matrix.multiply(lt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(lt.projectionMatrix),J.projectionMatrixInverse.copy(lt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ar*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let At=null;function Ht(J,lt){if(h=lt.getViewerPose(c||o),g=lt,h!==null){const Ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let ut=!1;Ct.length!==S.cameras.length&&(S.cameras.length=0,ut=!0);for(let St=0;St<Ct.length;St++){const Gt=Ct[St];let Qt=null;if(f!==null)Qt=f.getViewport(Gt);else{const dt=d.getViewSubImage(u,Gt);Qt=dt.viewport,St===0&&(t.setRenderTargetTextures(T,dt.colorTexture,u.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(T))}let et=w[St];et===void 0&&(et=new ke,et.layers.enable(St),et.viewport=new de,w[St]=et),et.matrix.fromArray(Gt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Gt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),St===0&&(S.matrix.copy(et.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ut===!0&&S.cameras.push(et)}const Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const St=d.getDepthInformation(Ct[0]);St&&St.isValid&&St.texture&&v.init(t,St,s.renderState)}}for(let Ct=0;Ct<M.length;Ct++){const ut=y[Ct],Dt=M[Ct];ut!==null&&Dt!==void 0&&Dt.update(ut,lt,c||o)}At&&At(J,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}const te=new rh;te.setAnimationLoop(Ht),this.setAnimationLoop=function(J){At=J},this.dispose=function(){}}}const oi=new Mn,H0=new fe;function G0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,nh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,T,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const T=t.get(p),M=T.envMap,y=T.envMapRotation;M&&(m.envMap.value=M,oi.copy(y),oi.x*=-1,oi.y*=-1,oi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),m.envMapRotation.value.setFromMatrix4(H0.makeRotationFromEuler(oi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const T=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V0(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,M){const y=M.program;n.uniformBlockBinding(T,y)}function c(T,M){let y=s[T.id];y===void 0&&(g(T),y=h(T),s[T.id]=y,T.addEventListener("dispose",m));const U=M.program;n.updateUBOMapping(T,U);const C=t.render.frame;r[T.id]!==C&&(u(T),r[T.id]=C)}function h(T){const M=d();T.__bindingPointIndex=M;const y=i.createBuffer(),U=T.__size,C=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,U,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function d(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){const M=s[T.id],y=T.uniforms,U=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let C=0,P=y.length;C<P;C++){const I=Array.isArray(y[C])?y[C]:[y[C]];for(let w=0,S=I.length;w<S;w++){const L=I[w];if(f(L,C,w,U)===!0){const V=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let k=0;for(let tt=0;tt<B.length;tt++){const $=B[tt],ot=v($);typeof $=="number"||typeof $=="boolean"?(L.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,V+k,L.__data)):$.isMatrix3?(L.__data[0]=$.elements[0],L.__data[1]=$.elements[1],L.__data[2]=$.elements[2],L.__data[3]=0,L.__data[4]=$.elements[3],L.__data[5]=$.elements[4],L.__data[6]=$.elements[5],L.__data[7]=0,L.__data[8]=$.elements[6],L.__data[9]=$.elements[7],L.__data[10]=$.elements[8],L.__data[11]=0):($.toArray(L.__data,k),k+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(T,M,y,U){const C=T.value,P=M+"_"+y;if(U[P]===void 0)return typeof C=="number"||typeof C=="boolean"?U[P]=C:U[P]=C.clone(),!0;{const I=U[P];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return U[P]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function g(T){const M=T.uniforms;let y=0;const U=16;for(let P=0,I=M.length;P<I;P++){const w=Array.isArray(M[P])?M[P]:[M[P]];for(let S=0,L=w.length;S<L;S++){const V=w[S],B=Array.isArray(V.value)?V.value:[V.value];for(let k=0,tt=B.length;k<tt;k++){const $=B[k],ot=v($),Y=y%U,mt=Y%ot.boundary,yt=Y+mt;y+=mt,yt!==0&&U-yt<ot.storage&&(y+=U-yt),V.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=y,y+=ot.storage}}}const C=y%U;return C>0&&(y+=U-C),T.__size=y,T.__cache={},this}function v(T){const M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function m(T){const M=T.target;M.removeEventListener("dispose",m);const y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class W0{constructor(t={}){const{canvas:e=Ld(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const T=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Re,this.toneMapping=Nn,this.toneMappingExposure=1;const y=this;let U=!1,C=0,P=0,I=null,w=-1,S=null;const L=new de,V=new de;let B=null;const k=new qt(0);let tt=0,$=e.width,ot=e.height,Y=1,mt=null,yt=null;const At=new de(0,0,$,ot),Ht=new de(0,0,$,ot);let te=!1;const J=new za;let lt=!1,Ct=!1;const ut=new fe,Dt=new fe,St=new A,Gt=new de,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function dt(){return I===null?Y:1}let R=n;function It(b,O){return e.getContext(b,O)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Da}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",ht,!1),R===null){const O="webgl2";if(R=It(O,b),R===null)throw It(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let at,it,nt,z,K,E,x,N,H,Z,q,vt,ft,bt,jt,ct,Rt,kt,Wt,Tt,xt,Pt,Vt,D;function _t(){at=new Zp(R),at.init(),Pt=new N0(R,at),it=new Vp(R,at,t,Pt),nt=new L0(R,at),it.reverseDepthBuffer&&u&&nt.buffers.depth.setReversed(!0),z=new Jp(R),K=new g0,E=new I0(R,at,nt,K,it,Pt,z),x=new Xp(y),N=new qp(y),H=new su(R),Vt=new Hp(R,H),Z=new Kp(R,H,z,Vt),q=new tm(R,Z,H,z),Wt=new Qp(R,it,E),ct=new Wp(K),vt=new m0(y,x,N,at,it,Vt,ct),ft=new G0(y,K),bt=new v0,jt=new E0(at),kt=new zp(y,x,N,nt,q,f,l),Rt=new R0(y,q,it),D=new V0(R,z,it,nt),Tt=new Gp(R,at,z),xt=new jp(R,at,z),z.programs=vt.programs,y.capabilities=it,y.extensions=at,y.properties=K,y.renderLists=bt,y.shadowMap=Rt,y.state=nt,y.info=z}_t();const G=new z0(y,R);this.xr=G,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const b=at.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=at.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(b){b!==void 0&&(Y=b,this.setSize($,ot,!1))},this.getSize=function(b){return b.set($,ot)},this.setSize=function(b,O,W=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=b,ot=O,e.width=Math.floor(b*Y),e.height=Math.floor(O*Y),W===!0&&(e.style.width=b+"px",e.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set($*Y,ot*Y).floor()},this.setDrawingBufferSize=function(b,O,W){$=b,ot=O,Y=W,e.width=Math.floor(b*W),e.height=Math.floor(O*W),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(At)},this.setViewport=function(b,O,W,X){b.isVector4?At.set(b.x,b.y,b.z,b.w):At.set(b,O,W,X),nt.viewport(L.copy(At).multiplyScalar(Y).round())},this.getScissor=function(b){return b.copy(Ht)},this.setScissor=function(b,O,W,X){b.isVector4?Ht.set(b.x,b.y,b.z,b.w):Ht.set(b,O,W,X),nt.scissor(V.copy(Ht).multiplyScalar(Y).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(b){nt.setScissorTest(te=b)},this.setOpaqueSort=function(b){mt=b},this.setTransparentSort=function(b){yt=b},this.getClearColor=function(b){return b.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(b=!0,O=!0,W=!0){let X=0;if(b){let F=!1;if(I!==null){const pt=I.texture.format;F=pt===Ba||pt===Fa||pt===Oa}if(F){const pt=I.texture.type,Et=pt===On||pt===pi||pt===As||pt===Ki||pt===Na||pt===Ua,Nt=kt.getClearColor(),Ut=kt.getClearAlpha(),$t=Nt.r,Zt=Nt.g,Ot=Nt.b;Et?(g[0]=$t,g[1]=Zt,g[2]=Ot,g[3]=Ut,R.clearBufferuiv(R.COLOR,0,g)):(v[0]=$t,v[1]=Zt,v[2]=Ot,v[3]=Ut,R.clearBufferiv(R.COLOR,0,v))}else X|=R.COLOR_BUFFER_BIT}O&&(X|=R.DEPTH_BUFFER_BIT),W&&(X|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),bt.dispose(),jt.dispose(),K.dispose(),x.dispose(),N.dispose(),q.dispose(),Vt.dispose(),D.dispose(),vt.dispose(),G.dispose(),G.removeEventListener("sessionstart",nn),G.removeEventListener("sessionend",Us),ti.stop()};function j(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function st(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const b=z.autoReset,O=Rt.enabled,W=Rt.autoUpdate,X=Rt.needsUpdate,F=Rt.type;_t(),z.autoReset=b,Rt.enabled=O,Rt.autoUpdate=W,Rt.needsUpdate=X,Rt.type=F}function ht(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Bt(b){const O=b.target;O.removeEventListener("dispose",Bt),le(O)}function le(b){Ae(b),K.remove(b)}function Ae(b){const O=K.get(b).programs;O!==void 0&&(O.forEach(function(W){vt.releaseProgram(W)}),b.isShaderMaterial&&vt.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,W,X,F,pt){O===null&&(O=Qt);const Et=F.isMesh&&F.matrixWorld.determinant()<0,Nt=Oh(b,O,W,X,F);nt.setMaterial(X,Et);let Ut=W.index,$t=1;if(X.wireframe===!0){if(Ut=Z.getWireframeAttribute(W),Ut===void 0)return;$t=2}const Zt=W.drawRange,Ot=W.attributes.position;let ie=Zt.start*$t,ue=(Zt.start+Zt.count)*$t;pt!==null&&(ie=Math.max(ie,pt.start*$t),ue=Math.min(ue,(pt.start+pt.count)*$t)),Ut!==null?(ie=Math.max(ie,0),ue=Math.min(ue,Ut.count)):Ot!=null&&(ie=Math.max(ie,0),ue=Math.min(ue,Ot.count));const pe=ue-ie;if(pe<0||pe===1/0)return;Vt.setup(F,X,Nt,W,Ut);let Ge,re=Tt;if(Ut!==null&&(Ge=H.get(Ut),re=xt,re.setIndex(Ge)),F.isMesh)X.wireframe===!0?(nt.setLineWidth(X.wireframeLinewidth*dt()),re.setMode(R.LINES)):re.setMode(R.TRIANGLES);else if(F.isLine){let Ft=X.linewidth;Ft===void 0&&(Ft=1),nt.setLineWidth(Ft*dt()),F.isLineSegments?re.setMode(R.LINES):F.isLineLoop?re.setMode(R.LINE_LOOP):re.setMode(R.LINE_STRIP)}else F.isPoints?re.setMode(R.POINTS):F.isSprite&&re.setMode(R.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)re.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))re.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ft=F._multiDrawStarts,bn=F._multiDrawCounts,oe=F._multiDrawCount,sn=Ut?H.get(Ut).bytesPerElement:1,vi=K.get(X).currentProgram.getUniforms();for(let $e=0;$e<oe;$e++)vi.setValue(R,"_gl_DrawID",$e),re.render(Ft[$e]/sn,bn[$e])}else if(F.isInstancedMesh)re.renderInstances(ie,pe,F.count);else if(W.isInstancedBufferGeometry){const Ft=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,bn=Math.min(W.instanceCount,Ft);re.renderInstances(ie,pe,bn)}else re.render(ie,pe)};function ne(b,O,W){b.transparent===!0&&b.side===ln&&b.forceSinglePass===!1?(b.side=ze,b.needsUpdate=!0,Fs(b,O,W),b.side=Zn,b.needsUpdate=!0,Fs(b,O,W),b.side=ln):Fs(b,O,W)}this.compile=function(b,O,W=null){W===null&&(W=b),p=jt.get(W),p.init(O),M.push(p),W.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),b!==W&&b.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const X=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const pt=F.material;if(pt)if(Array.isArray(pt))for(let Et=0;Et<pt.length;Et++){const Nt=pt[Et];ne(Nt,W,F),X.add(Nt)}else ne(pt,W,F),X.add(pt)}),M.pop(),p=null,X},this.compileAsync=function(b,O,W=null){const X=this.compile(b,O,W);return new Promise(F=>{function pt(){if(X.forEach(function(Et){K.get(Et).currentProgram.isReady()&&X.delete(Et)}),X.size===0){F(b);return}setTimeout(pt,10)}at.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Pe=null;function en(b){Pe&&Pe(b)}function nn(){ti.stop()}function Us(){ti.start()}const ti=new rh;ti.setAnimationLoop(en),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(b){Pe=b,G.setAnimationLoop(b),b===null?ti.stop():ti.start()},G.addEventListener("sessionstart",nn),G.addEventListener("sessionend",Us),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(O),O=G.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,O,I),p=jt.get(b,M.length),p.init(O),M.push(p),Dt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),J.setFromProjectionMatrix(Dt),Ct=this.localClippingEnabled,lt=ct.init(this.clippingPlanes,Ct),m=bt.get(b,T.length),m.init(),T.push(m),G.enabled===!0&&G.isPresenting===!0){const pt=y.xr.getDepthSensingMesh();pt!==null&&Yr(pt,O,-1/0,y.sortObjects)}Yr(b,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(mt,yt),et=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,et&&kt.addToRenderList(m,b),this.info.render.frame++,lt===!0&&ct.beginShadows();const W=p.state.shadowsArray;Rt.render(W,b,O),lt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,F=m.transmissive;if(p.setupLights(),O.isArrayCamera){const pt=O.cameras;if(F.length>0)for(let Et=0,Nt=pt.length;Et<Nt;Et++){const Ut=pt[Et];tl(X,F,b,Ut)}et&&kt.render(b);for(let Et=0,Nt=pt.length;Et<Nt;Et++){const Ut=pt[Et];Qa(m,b,Ut,Ut.viewport)}}else F.length>0&&tl(X,F,b,O),et&&kt.render(b),Qa(m,b,O);I!==null&&(E.updateMultisampleRenderTarget(I),E.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(y,b,O),Vt.resetDefaultState(),w=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],lt===!0&&ct.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Yr(b,O,W,X){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||J.intersectsSprite(b)){X&&Gt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Dt);const Et=q.update(b),Nt=b.material;Nt.visible&&m.push(b,Et,Nt,W,Gt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||J.intersectsObject(b))){const Et=q.update(b),Nt=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Gt.copy(b.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Gt.copy(Et.boundingSphere.center)),Gt.applyMatrix4(b.matrixWorld).applyMatrix4(Dt)),Array.isArray(Nt)){const Ut=Et.groups;for(let $t=0,Zt=Ut.length;$t<Zt;$t++){const Ot=Ut[$t],ie=Nt[Ot.materialIndex];ie&&ie.visible&&m.push(b,Et,ie,W,Gt.z,Ot)}}else Nt.visible&&m.push(b,Et,Nt,W,Gt.z,null)}}const pt=b.children;for(let Et=0,Nt=pt.length;Et<Nt;Et++)Yr(pt[Et],O,W,X)}function Qa(b,O,W,X){const F=b.opaque,pt=b.transmissive,Et=b.transparent;p.setupLightsView(W),lt===!0&&ct.setGlobalState(y.clippingPlanes,W),X&&nt.viewport(L.copy(X)),F.length>0&&Os(F,O,W),pt.length>0&&Os(pt,O,W),Et.length>0&&Os(Et,O,W),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function tl(b,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Kn(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Ls:On,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const pt=p.state.transmissionRenderTarget[X.id],Et=X.viewport||L;pt.setSize(Et.z,Et.w);const Nt=y.getRenderTarget();y.setRenderTarget(pt),y.getClearColor(k),tt=y.getClearAlpha(),tt<1&&y.setClearColor(16777215,.5),y.clear(),et&&kt.render(W);const Ut=y.toneMapping;y.toneMapping=Nn;const $t=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),lt===!0&&ct.setGlobalState(y.clippingPlanes,X),Os(b,W,X),E.updateMultisampleRenderTarget(pt),E.updateRenderTargetMipmap(pt),at.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Ot=0,ie=O.length;Ot<ie;Ot++){const ue=O[Ot],pe=ue.object,Ge=ue.geometry,re=ue.material,Ft=ue.group;if(re.side===ln&&pe.layers.test(X.layers)){const bn=re.side;re.side=ze,re.needsUpdate=!0,el(pe,W,X,Ge,re,Ft),re.side=bn,re.needsUpdate=!0,Zt=!0}}Zt===!0&&(E.updateMultisampleRenderTarget(pt),E.updateRenderTargetMipmap(pt))}y.setRenderTarget(Nt),y.setClearColor(k,tt),$t!==void 0&&(X.viewport=$t),y.toneMapping=Ut}function Os(b,O,W){const X=O.isScene===!0?O.overrideMaterial:null;for(let F=0,pt=b.length;F<pt;F++){const Et=b[F],Nt=Et.object,Ut=Et.geometry,$t=X===null?Et.material:X,Zt=Et.group;Nt.layers.test(W.layers)&&el(Nt,O,W,Ut,$t,Zt)}}function el(b,O,W,X,F,pt){b.onBeforeRender(y,O,W,X,F,pt),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(y,O,W,X,b,pt),F.transparent===!0&&F.side===ln&&F.forceSinglePass===!1?(F.side=ze,F.needsUpdate=!0,y.renderBufferDirect(W,O,X,F,b,pt),F.side=Zn,F.needsUpdate=!0,y.renderBufferDirect(W,O,X,F,b,pt),F.side=ln):y.renderBufferDirect(W,O,X,F,b,pt),b.onAfterRender(y,O,W,X,F,pt)}function Fs(b,O,W){O.isScene!==!0&&(O=Qt);const X=K.get(b),F=p.state.lights,pt=p.state.shadowsArray,Et=F.state.version,Nt=vt.getParameters(b,F.state,pt,O,W),Ut=vt.getProgramCacheKey(Nt);let $t=X.programs;X.environment=b.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(b.isMeshStandardMaterial?N:x).get(b.envMap||X.environment),X.envMapRotation=X.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,$t===void 0&&(b.addEventListener("dispose",Bt),$t=new Map,X.programs=$t);let Zt=$t.get(Ut);if(Zt!==void 0){if(X.currentProgram===Zt&&X.lightsStateVersion===Et)return il(b,Nt),Zt}else Nt.uniforms=vt.getUniforms(b),b.onBeforeCompile(Nt,y),Zt=vt.acquireProgram(Nt,Ut),$t.set(Ut,Zt),X.uniforms=Nt.uniforms;const Ot=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ot.clippingPlanes=ct.uniform),il(b,Nt),X.needsLights=Bh(b),X.lightsStateVersion=Et,X.needsLights&&(Ot.ambientLightColor.value=F.state.ambient,Ot.lightProbe.value=F.state.probe,Ot.directionalLights.value=F.state.directional,Ot.directionalLightShadows.value=F.state.directionalShadow,Ot.spotLights.value=F.state.spot,Ot.spotLightShadows.value=F.state.spotShadow,Ot.rectAreaLights.value=F.state.rectArea,Ot.ltc_1.value=F.state.rectAreaLTC1,Ot.ltc_2.value=F.state.rectAreaLTC2,Ot.pointLights.value=F.state.point,Ot.pointLightShadows.value=F.state.pointShadow,Ot.hemisphereLights.value=F.state.hemi,Ot.directionalShadowMap.value=F.state.directionalShadowMap,Ot.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ot.spotShadowMap.value=F.state.spotShadowMap,Ot.spotLightMatrix.value=F.state.spotLightMatrix,Ot.spotLightMap.value=F.state.spotLightMap,Ot.pointShadowMap.value=F.state.pointShadowMap,Ot.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=Zt,X.uniformsList=null,Zt}function nl(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=yr.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function il(b,O){const W=K.get(b);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Oh(b,O,W,X,F){O.isScene!==!0&&(O=Qt),E.resetTextureUnits();const pt=O.fog,Et=X.isMeshStandardMaterial?O.environment:null,Nt=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:es,Ut=(X.isMeshStandardMaterial?N:x).get(X.envMap||Et),$t=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Zt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ot=!!W.morphAttributes.position,ie=!!W.morphAttributes.normal,ue=!!W.morphAttributes.color;let pe=Nn;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(pe=y.toneMapping);const Ge=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,re=Ge!==void 0?Ge.length:0,Ft=K.get(X),bn=p.state.lights;if(lt===!0&&(Ct===!0||b!==S)){const Ze=b===S&&X.id===w;ct.setState(X,b,Ze)}let oe=!1;X.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==bn.state.version||Ft.outputColorSpace!==Nt||F.isBatchedMesh&&Ft.batching===!1||!F.isBatchedMesh&&Ft.batching===!0||F.isBatchedMesh&&Ft.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ft.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ft.instancing===!1||!F.isInstancedMesh&&Ft.instancing===!0||F.isSkinnedMesh&&Ft.skinning===!1||!F.isSkinnedMesh&&Ft.skinning===!0||F.isInstancedMesh&&Ft.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ft.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ft.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ft.instancingMorph===!1&&F.morphTexture!==null||Ft.envMap!==Ut||X.fog===!0&&Ft.fog!==pt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ct.numPlanes||Ft.numIntersection!==ct.numIntersection)||Ft.vertexAlphas!==$t||Ft.vertexTangents!==Zt||Ft.morphTargets!==Ot||Ft.morphNormals!==ie||Ft.morphColors!==ue||Ft.toneMapping!==pe||Ft.morphTargetsCount!==re)&&(oe=!0):(oe=!0,Ft.__version=X.version);let sn=Ft.currentProgram;oe===!0&&(sn=Fs(X,O,F));let vi=!1,$e=!1,ls=!1;const me=sn.getUniforms(),pn=Ft.uniforms;if(nt.useProgram(sn.program)&&(vi=!0,$e=!0,ls=!0),X.id!==w&&(w=X.id,$e=!0),vi||S!==b){nt.buffers.depth.getReversed()?(ut.copy(b.projectionMatrix),Id(ut),Nd(ut),me.setValue(R,"projectionMatrix",ut)):me.setValue(R,"projectionMatrix",b.projectionMatrix),me.setValue(R,"viewMatrix",b.matrixWorldInverse);const Fn=me.map.cameraPosition;Fn!==void 0&&Fn.setValue(R,St.setFromMatrixPosition(b.matrixWorld)),it.logarithmicDepthBuffer&&me.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&me.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,$e=!0,ls=!0)}if(F.isSkinnedMesh){me.setOptional(R,F,"bindMatrix"),me.setOptional(R,F,"bindMatrixInverse");const Ze=F.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),me.setValue(R,"boneTexture",Ze.boneTexture,E))}F.isBatchedMesh&&(me.setOptional(R,F,"batchingTexture"),me.setValue(R,"batchingTexture",F._matricesTexture,E),me.setOptional(R,F,"batchingIdTexture"),me.setValue(R,"batchingIdTexture",F._indirectTexture,E),me.setOptional(R,F,"batchingColorTexture"),F._colorsTexture!==null&&me.setValue(R,"batchingColorTexture",F._colorsTexture,E));const cs=W.morphAttributes;if((cs.position!==void 0||cs.normal!==void 0||cs.color!==void 0)&&Wt.update(F,W,sn),($e||Ft.receiveShadow!==F.receiveShadow)&&(Ft.receiveShadow=F.receiveShadow,me.setValue(R,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(pn.envMap.value=Ut,pn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(pn.envMapIntensity.value=O.environmentIntensity),$e&&(me.setValue(R,"toneMappingExposure",y.toneMappingExposure),Ft.needsLights&&Fh(pn,ls),pt&&X.fog===!0&&ft.refreshFogUniforms(pn,pt),ft.refreshMaterialUniforms(pn,X,Y,ot,p.state.transmissionRenderTarget[b.id]),yr.upload(R,nl(Ft),pn,E)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(yr.upload(R,nl(Ft),pn,E),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&me.setValue(R,"center",F.center),me.setValue(R,"modelViewMatrix",F.modelViewMatrix),me.setValue(R,"normalMatrix",F.normalMatrix),me.setValue(R,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ze=X.uniformsGroups;for(let Fn=0,Bn=Ze.length;Fn<Bn;Fn++){const sl=Ze[Fn];D.update(sl,sn),D.bind(sl,sn)}}return sn}function Fh(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function Bh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,O,W){K.get(b.texture).__webglTexture=O,K.get(b.depthTexture).__webglTexture=W;const X=K.get(b);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,O){const W=K.get(b);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,W=0){I=b,C=O,P=W;let X=!0,F=null,pt=!1,Et=!1;if(b){const Ut=K.get(b);if(Ut.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(R.FRAMEBUFFER,null),X=!1;else if(Ut.__webglFramebuffer===void 0)E.setupRenderTarget(b);else if(Ut.__hasExternalTextures)E.rebindTextures(b,K.get(b.texture).__webglTexture,K.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ot=b.depthTexture;if(Ut.__boundDepthTexture!==Ot){if(Ot!==null&&K.has(Ot)&&(b.width!==Ot.image.width||b.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(b)}}const $t=b.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Et=!0);const Zt=K.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Zt[O])?F=Zt[O][W]:F=Zt[O],pt=!0):b.samples>0&&E.useMultisampledRTT(b)===!1?F=K.get(b).__webglMultisampledFramebuffer:Array.isArray(Zt)?F=Zt[W]:F=Zt,L.copy(b.viewport),V.copy(b.scissor),B=b.scissorTest}else L.copy(At).multiplyScalar(Y).floor(),V.copy(Ht).multiplyScalar(Y).floor(),B=te;if(nt.bindFramebuffer(R.FRAMEBUFFER,F)&&X&&nt.drawBuffers(b,F),nt.viewport(L),nt.scissor(V),nt.setScissorTest(B),pt){const Ut=K.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ut.__webglTexture,W)}else if(Et){const Ut=K.get(b.texture),$t=O||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ut.__webglTexture,W||0,$t)}w=-1},this.readRenderTargetPixels=function(b,O,W,X,F,pt,Et){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=K.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Et!==void 0&&(Nt=Nt[Et]),Nt){nt.bindFramebuffer(R.FRAMEBUFFER,Nt);try{const Ut=b.texture,$t=Ut.format,Zt=Ut.type;if(!it.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-X&&W>=0&&W<=b.height-F&&R.readPixels(O,W,X,F,Pt.convert($t),Pt.convert(Zt),pt)}finally{const Ut=I!==null?K.get(I).__webglFramebuffer:null;nt.bindFramebuffer(R.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(b,O,W,X,F,pt,Et){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=K.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Et!==void 0&&(Nt=Nt[Et]),Nt){const Ut=b.texture,$t=Ut.format,Zt=Ut.type;if(!it.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=b.width-X&&W>=0&&W<=b.height-F){nt.bindFramebuffer(R.FRAMEBUFFER,Nt);const Ot=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ot),R.bufferData(R.PIXEL_PACK_BUFFER,pt.byteLength,R.STREAM_READ),R.readPixels(O,W,X,F,Pt.convert($t),Pt.convert(Zt),0);const ie=I!==null?K.get(I).__webglFramebuffer:null;nt.bindFramebuffer(R.FRAMEBUFFER,ie);const ue=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Dd(R,ue,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ot),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,pt),R.deleteBuffer(Ot),R.deleteSync(ue),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,O=null,W=0){b.isTexture!==!0&&(ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,b=arguments[1]);const X=Math.pow(2,-W),F=Math.floor(b.image.width*X),pt=Math.floor(b.image.height*X),Et=O!==null?O.x:0,Nt=O!==null?O.y:0;E.setTexture2D(b,0),R.copyTexSubImage2D(R.TEXTURE_2D,W,0,0,Et,Nt,F,pt),nt.unbindTexture()},this.copyTextureToTexture=function(b,O,W=null,X=null,F=0){b.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,b=arguments[1],O=arguments[2],F=arguments[3]||0,W=null);let pt,Et,Nt,Ut,$t,Zt,Ot,ie,ue;const pe=b.isCompressedTexture?b.mipmaps[F]:b.image;W!==null?(pt=W.max.x-W.min.x,Et=W.max.y-W.min.y,Nt=W.isBox3?W.max.z-W.min.z:1,Ut=W.min.x,$t=W.min.y,Zt=W.isBox3?W.min.z:0):(pt=pe.width,Et=pe.height,Nt=pe.depth||1,Ut=0,$t=0,Zt=0),X!==null?(Ot=X.x,ie=X.y,ue=X.z):(Ot=0,ie=0,ue=0);const Ge=Pt.convert(O.format),re=Pt.convert(O.type);let Ft;O.isData3DTexture?(E.setTexture3D(O,0),Ft=R.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(E.setTexture2DArray(O,0),Ft=R.TEXTURE_2D_ARRAY):(E.setTexture2D(O,0),Ft=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,O.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,O.unpackAlignment);const bn=R.getParameter(R.UNPACK_ROW_LENGTH),oe=R.getParameter(R.UNPACK_IMAGE_HEIGHT),sn=R.getParameter(R.UNPACK_SKIP_PIXELS),vi=R.getParameter(R.UNPACK_SKIP_ROWS),$e=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,pe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,pe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ut),R.pixelStorei(R.UNPACK_SKIP_ROWS,$t),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Zt);const ls=b.isDataArrayTexture||b.isData3DTexture,me=O.isDataArrayTexture||O.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const pn=K.get(b),cs=K.get(O),Ze=K.get(pn.__renderTarget),Fn=K.get(cs.__renderTarget);nt.bindFramebuffer(R.READ_FRAMEBUFFER,Ze.__webglFramebuffer),nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let Bn=0;Bn<Nt;Bn++)ls&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,K.get(b).__webglTexture,F,Zt+Bn),b.isDepthTexture?(me&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,K.get(O).__webglTexture,F,ue+Bn),R.blitFramebuffer(Ut,$t,pt,Et,Ot,ie,pt,Et,R.DEPTH_BUFFER_BIT,R.NEAREST)):me?R.copyTexSubImage3D(Ft,F,Ot,ie,ue+Bn,Ut,$t,pt,Et):R.copyTexSubImage2D(Ft,F,Ot,ie,ue+Bn,Ut,$t,pt,Et);nt.bindFramebuffer(R.READ_FRAMEBUFFER,null),nt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else me?b.isDataTexture||b.isData3DTexture?R.texSubImage3D(Ft,F,Ot,ie,ue,pt,Et,Nt,Ge,re,pe.data):O.isCompressedArrayTexture?R.compressedTexSubImage3D(Ft,F,Ot,ie,ue,pt,Et,Nt,Ge,pe.data):R.texSubImage3D(Ft,F,Ot,ie,ue,pt,Et,Nt,Ge,re,pe):b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,F,Ot,ie,pt,Et,Ge,re,pe.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,F,Ot,ie,pe.width,pe.height,Ge,pe.data):R.texSubImage2D(R.TEXTURE_2D,F,Ot,ie,pt,Et,Ge,re,pe);R.pixelStorei(R.UNPACK_ROW_LENGTH,bn),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,oe),R.pixelStorei(R.UNPACK_SKIP_PIXELS,sn),R.pixelStorei(R.UNPACK_SKIP_ROWS,vi),R.pixelStorei(R.UNPACK_SKIP_IMAGES,$e),F===0&&O.generateMipmaps&&R.generateMipmap(Ft),nt.unbindTexture()},this.copyTextureToTexture3D=function(b,O,W=null,X=null,F=0){return b.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,b=arguments[2],O=arguments[3],F=arguments[4]||0),ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,O,W,X,F)},this.initRenderTarget=function(b){K.get(b).__webglFramebuffer===void 0&&E.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?E.setTextureCube(b,0):b.isData3DTexture?E.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?E.setTexture2DArray(b,0):E.setTexture2D(b,0),nt.unbindTexture()},this.resetState=function(){C=0,P=0,I=null,nt.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}class Ga{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=n}clone(){return new Ga(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class uh extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class fh extends is{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Rr=new A,Pr=new A,sc=new fe,gs=new kr,or=new Br,To=new A,rc=new A;class X0 extends ye{constructor(t=new Fe,e=new fh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Rr.fromBufferAttribute(e,s-1),Pr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Rr.distanceTo(Pr);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(s),or.radius+=r,t.ray.intersectsSphere(or)===!1)return;sc.copy(s).invert(),gs.copy(t.ray).applyMatrix4(sc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=h.getX(v),T=h.getX(v+1),M=ar(this,t,gs,l,p,T);M&&e.push(M)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=ar(this,t,gs,l,v,m);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=c){const p=ar(this,t,gs,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=ar(this,t,gs,l,g-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ar(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(Rr.fromBufferAttribute(o,s),Pr.fromBufferAttribute(o,r),e.distanceSqToSegment(Rr,Pr,To,rc)>n)return;To.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(To);if(!(l<t.near||l>t.far))return{distance:l,point:rc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const oc=new A,ac=new A;class $0 extends X0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)oc.fromBufferAttribute(e,s),ac.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+oc.distanceTo(ac);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class os extends He{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Q:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new A,s=[],r=[],o=[],a=new A,l=new fe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ee(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ee(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Va extends Sn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Q){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Y0 extends Va{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Wa(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const lr=new A,Ao=new Wa,Co=new Wa,Ro=new Wa;class ph extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(lr.subVectors(s[0],s[1]).add(s[0]),c=lr);const d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(lr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=lr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ao.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,v,m),Co.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,v,m),Ro.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Ao.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Co.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ro.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Ao.calc(l),Co.calc(l),Ro.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function lc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function q0(i,t){const e=1-i;return e*e*t}function Z0(i,t){return 2*(1-i)*i*t}function K0(i,t){return i*i*t}function bs(i,t,e,n){return q0(i,t)+Z0(i,e)+K0(i,n)}function j0(i,t){const e=1-i;return e*e*e*t}function J0(i,t){const e=1-i;return 3*e*e*i*t}function Q0(i,t){return 3*(1-i)*i*i*t}function tg(i,t){return i*i*i*t}function Es(i,t,e,n,s){return j0(i,t)+J0(i,e)+Q0(i,n)+tg(i,s)}class mh extends Sn{constructor(t=new Q,e=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Q){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Es(t,s.x,r.x,o.x,a.x),Es(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class eg extends Sn{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Es(t,s.x,r.x,o.x,a.x),Es(t,s.y,r.y,o.y,a.y),Es(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gh extends Sn{constructor(t=new Q,e=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Q){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ng extends Sn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _h extends Sn{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(bs(t,s.x,r.x,o.x),bs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vh extends Sn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(bs(t,s.x,r.x,o.x),bs(t,s.y,r.y,o.y),bs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xh extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Q){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(lc(a,l.x,c.x,h.x,d.x),lc(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Q().fromArray(s))}return this}}var Lr=Object.freeze({__proto__:null,ArcCurve:Y0,CatmullRomCurve3:ph,CubicBezierCurve:mh,CubicBezierCurve3:eg,EllipseCurve:Va,LineCurve:gh,LineCurve3:ng,QuadraticBezierCurve:_h,QuadraticBezierCurve3:vh,SplineCurve:xh});class ig extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Lr[s.type]().fromJSON(s))}return this}}class cc extends ig{constructor(t){super(),this.type="Path",this.currentPoint=new Q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new gh(this.currentPoint.clone(),new Q(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new _h(this.currentPoint.clone(),new Q(t,e),new Q(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new mh(this.currentPoint.clone(),new Q(t,e),new Q(n,s),new Q(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new xh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Va(t,e,n,s,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Hr extends Fe{constructor(t=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ee(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,d=new A,u=new Q,f=new A,g=new A,v=new A;let m=0,p=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let T=0;T<=e;T++){const M=n+T*h*s,y=Math.sin(M),U=Math.cos(M);for(let C=0;C<=t.length-1;C++){d.x=t[C].x*y,d.y=t[C].y,d.z=t[C].x*U,o.push(d.x,d.y,d.z),u.x=T/e,u.y=C/(t.length-1),a.push(u.x,u.y);const P=l[3*C+0]*y,I=l[3*C+1],w=l[3*C+0]*U;c.push(P,I,w)}}for(let T=0;T<e;T++)for(let M=0;M<t.length-1;M++){const y=M+T*t.length,U=y,C=y+t.length,P=y+t.length+1,I=y+1;r.push(U,C,I),r.push(P,I,C)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hr(t.points,t.segments,t.phiStart,t.phiLength)}}class Gr extends Fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new A,h=new Q;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class un extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const v=[],m=n/2;let p=0;T(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function T(){const y=new A,U=new A;let C=0;const P=(e-t)/n;for(let I=0;I<=r;I++){const w=[],S=I/r,L=S*(e-t)+t;for(let V=0;V<=s;V++){const B=V/s,k=B*l+a,tt=Math.sin(k),$=Math.cos(k);U.x=L*tt,U.y=-S*n+m,U.z=L*$,d.push(U.x,U.y,U.z),y.set(tt,P,$).normalize(),u.push(y.x,y.y,y.z),f.push(B,1-S),w.push(g++)}v.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){const S=v[w][I],L=v[w+1][I],V=v[w+1][I+1],B=v[w][I+1];(t>0||w!==0)&&(h.push(S,L,B),C+=3),(e>0||w!==r-1)&&(h.push(L,V,B),C+=3)}c.addGroup(p,C,0),p+=C}function M(y){const U=g,C=new Q,P=new A;let I=0;const w=y===!0?t:e,S=y===!0?1:-1;for(let V=1;V<=s;V++)d.push(0,m*S,0),u.push(0,S,0),f.push(.5,.5),g++;const L=g;for(let V=0;V<=s;V++){const k=V/s*l+a,tt=Math.cos(k),$=Math.sin(k);P.x=w*$,P.y=m*S,P.z=w*tt,d.push(P.x,P.y,P.z),u.push(0,S,0),C.x=tt*.5+.5,C.y=$*.5*S+.5,f.push(C.x,C.y),g++}for(let V=0;V<s;V++){const B=U+V,k=L+V;y===!0?h.push(k,k+1,B):h.push(k+1,k,B),I+=3}c.addGroup(p,I,y===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vr extends un{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Vr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xa extends cc{constructor(t){super(t),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new cc().fromJSON(s))}return this}}const sg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=yh(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,d,u,f;if(n&&(r=cg(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)d=i[g],u=i[g+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Cs(r,o,e,a,l,f,0),o}};function yh(i,t,e,n,s){let r,o;if(s===yg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=hc(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=hc(r,i[r],i[r+1],o);return o&&Wr(o,o.next)&&(Ps(o),o=o.next),o}function mi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Wr(e,e.next)||ve(e.prev,e,e.next)===0)){if(Ps(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Cs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&pg(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?og(i,n,s,r):rg(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ps(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ag(mi(i),t,e),Cs(i,t,e,n,s,r,2)):o===2&&lg(i,t,e,n,s,r):Cs(mi(i),t,e,n,s,r,1);break}}}function rg(i){const t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&zi(s,a,r,l,o,c,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function og(i,t,e,n){const s=i.prev,r=i,o=i.next;if(ve(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,v=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,p=Ea(f,g,t,e,n),T=Ea(v,m,t,e,n);let M=i.prevZ,y=i.nextZ;for(;M&&M.z>=p&&y&&y.z<=T;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&zi(a,h,l,d,c,u,M.x,M.y)&&ve(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&zi(a,h,l,d,c,u,y.x,y.y)&&ve(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&zi(a,h,l,d,c,u,M.x,M.y)&&ve(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=T;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&zi(a,h,l,d,c,u,y.x,y.y)&&ve(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ag(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Wr(s,r)&&Mh(s,n,n.next,r)&&Rs(s,r)&&Rs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ps(n),Ps(n.next),n=i=r),n=n.next}while(n!==i);return mi(n)}function lg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_g(o,a)){let l=Sh(o,a);o=mi(o,o.next),l=mi(l,l.next),Cs(o,t,e,n,s,r,0),Cs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function cg(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=yh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(gg(c));for(s.sort(hg),r=0;r<s.length;r++)e=dg(s[r],e);return e}function hg(i,t){return i.x-t.x}function dg(i,t){const e=ug(i,t);if(!e)return t;const n=Sh(e,i);return mi(n,n.next),mi(e,e.next)}function ug(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&zi(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Rs(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&fg(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function fg(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function pg(i,t,e,n){let s=i;do s.z===0&&(s.z=Ea(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,mg(s)}function mg(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Ea(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function gg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function zi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function _g(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!vg(i,t)&&(Rs(i,t)&&Rs(t,i)&&xg(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||Wr(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Wr(i,t){return i.x===t.x&&i.y===t.y}function Mh(i,t,e,n){const s=hr(ve(i,t,e)),r=hr(ve(i,t,n)),o=hr(ve(e,n,i)),a=hr(ve(e,n,t));return!!(s!==r&&o!==a||s===0&&cr(i,e,t)||r===0&&cr(i,n,t)||o===0&&cr(e,i,n)||a===0&&cr(e,t,n))}function cr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function hr(i){return i>0?1:i<0?-1:0}function vg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Mh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Rs(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function xg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Sh(i,t){const e=new wa(i.i,i.x,i.y),n=new wa(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hc(i,t,e,n){const s=new wa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ps(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wa(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function yg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class ws{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ws.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];dc(t),uc(n,t);let o=t.length;e.forEach(dc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,uc(n,e[l]);const a=sg.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function dc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function uc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Is extends Fe{constructor(t=new Xa([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:Mg;let M,y=!1,U,C,P,I;p&&(M=p.getSpacedPoints(h),y=!0,u=!1,U=p.computeFrenetFrames(h,!1),C=new A,P=new A,I=new A),u||(m=0,f=0,g=0,v=0);const w=a.extractPoints(c);let S=w.shape;const L=w.holes;if(!ws.isClockWise(S)){S=S.reverse();for(let et=0,dt=L.length;et<dt;et++){const R=L[et];ws.isClockWise(R)&&(L[et]=R.reverse())}}const B=ws.triangulateShape(S,L),k=S;for(let et=0,dt=L.length;et<dt;et++){const R=L[et];S=S.concat(R)}function tt(et,dt,R){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(dt,R)}const $=S.length,ot=B.length;function Y(et,dt,R){let It,at,it;const nt=et.x-dt.x,z=et.y-dt.y,K=R.x-et.x,E=R.y-et.y,x=nt*nt+z*z,N=nt*E-z*K;if(Math.abs(N)>Number.EPSILON){const H=Math.sqrt(x),Z=Math.sqrt(K*K+E*E),q=dt.x-z/H,vt=dt.y+nt/H,ft=R.x-E/Z,bt=R.y+K/Z,jt=((ft-q)*E-(bt-vt)*K)/(nt*E-z*K);It=q+nt*jt-et.x,at=vt+z*jt-et.y;const ct=It*It+at*at;if(ct<=2)return new Q(It,at);it=Math.sqrt(ct/2)}else{let H=!1;nt>Number.EPSILON?K>Number.EPSILON&&(H=!0):nt<-Number.EPSILON?K<-Number.EPSILON&&(H=!0):Math.sign(z)===Math.sign(E)&&(H=!0),H?(It=-z,at=nt,it=Math.sqrt(x)):(It=nt,at=z,it=Math.sqrt(x/2))}return new Q(It/it,at/it)}const mt=[];for(let et=0,dt=k.length,R=dt-1,It=et+1;et<dt;et++,R++,It++)R===dt&&(R=0),It===dt&&(It=0),mt[et]=Y(k[et],k[R],k[It]);const yt=[];let At,Ht=mt.concat();for(let et=0,dt=L.length;et<dt;et++){const R=L[et];At=[];for(let It=0,at=R.length,it=at-1,nt=It+1;It<at;It++,it++,nt++)it===at&&(it=0),nt===at&&(nt=0),At[It]=Y(R[It],R[it],R[nt]);yt.push(At),Ht=Ht.concat(At)}for(let et=0;et<m;et++){const dt=et/m,R=f*Math.cos(dt*Math.PI/2),It=g*Math.sin(dt*Math.PI/2)+v;for(let at=0,it=k.length;at<it;at++){const nt=tt(k[at],mt[at],It);ut(nt.x,nt.y,-R)}for(let at=0,it=L.length;at<it;at++){const nt=L[at];At=yt[at];for(let z=0,K=nt.length;z<K;z++){const E=tt(nt[z],At[z],It);ut(E.x,E.y,-R)}}}const te=g+v;for(let et=0;et<$;et++){const dt=u?tt(S[et],Ht[et],te):S[et];y?(P.copy(U.normals[0]).multiplyScalar(dt.x),C.copy(U.binormals[0]).multiplyScalar(dt.y),I.copy(M[0]).add(P).add(C),ut(I.x,I.y,I.z)):ut(dt.x,dt.y,0)}for(let et=1;et<=h;et++)for(let dt=0;dt<$;dt++){const R=u?tt(S[dt],Ht[dt],te):S[dt];y?(P.copy(U.normals[et]).multiplyScalar(R.x),C.copy(U.binormals[et]).multiplyScalar(R.y),I.copy(M[et]).add(P).add(C),ut(I.x,I.y,I.z)):ut(R.x,R.y,d/h*et)}for(let et=m-1;et>=0;et--){const dt=et/m,R=f*Math.cos(dt*Math.PI/2),It=g*Math.sin(dt*Math.PI/2)+v;for(let at=0,it=k.length;at<it;at++){const nt=tt(k[at],mt[at],It);ut(nt.x,nt.y,d+R)}for(let at=0,it=L.length;at<it;at++){const nt=L[at];At=yt[at];for(let z=0,K=nt.length;z<K;z++){const E=tt(nt[z],At[z],It);y?ut(E.x,E.y+M[h-1].y,M[h-1].x+R):ut(E.x,E.y,d+R)}}}J(),lt();function J(){const et=s.length/3;if(u){let dt=0,R=$*dt;for(let It=0;It<ot;It++){const at=B[It];Dt(at[2]+R,at[1]+R,at[0]+R)}dt=h+m*2,R=$*dt;for(let It=0;It<ot;It++){const at=B[It];Dt(at[0]+R,at[1]+R,at[2]+R)}}else{for(let dt=0;dt<ot;dt++){const R=B[dt];Dt(R[2],R[1],R[0])}for(let dt=0;dt<ot;dt++){const R=B[dt];Dt(R[0]+$*h,R[1]+$*h,R[2]+$*h)}}n.addGroup(et,s.length/3-et,0)}function lt(){const et=s.length/3;let dt=0;Ct(k,dt),dt+=k.length;for(let R=0,It=L.length;R<It;R++){const at=L[R];Ct(at,dt),dt+=at.length}n.addGroup(et,s.length/3-et,1)}function Ct(et,dt){let R=et.length;for(;--R>=0;){const It=R;let at=R-1;at<0&&(at=et.length-1);for(let it=0,nt=h+m*2;it<nt;it++){const z=$*it,K=$*(it+1),E=dt+It+z,x=dt+at+z,N=dt+at+K,H=dt+It+K;St(E,x,N,H)}}}function ut(et,dt,R){l.push(et),l.push(dt),l.push(R)}function Dt(et,dt,R){Gt(et),Gt(dt),Gt(R);const It=s.length/3,at=T.generateTopUV(n,s,It-3,It-2,It-1);Qt(at[0]),Qt(at[1]),Qt(at[2])}function St(et,dt,R,It){Gt(et),Gt(dt),Gt(It),Gt(dt),Gt(R),Gt(It);const at=s.length/3,it=T.generateSideWallUV(n,s,at-6,at-3,at-2,at-1);Qt(it[0]),Qt(it[1]),Qt(it[3]),Qt(it[1]),Qt(it[2]),Qt(it[3])}function Gt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function Qt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Sg(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Lr[s.type]().fromJSON(s)),new Is(n,t.options)}}const Mg={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Q(r,o),new Q(a,l),new Q(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Q(o,1-l),new Q(c,1-d),new Q(u,1-g),new Q(v,1-p)]:[new Q(a,1-l),new Q(h,1-d),new Q(f,1-g),new Q(m,1-p)]}};function Sg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class $i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new A,u=new A,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const T=[],M=p/n;let y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let U=0;U<=e;U++){const C=U/e;d.x=-t*Math.cos(s+C*r)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(s+C*r)*Math.sin(o+M*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(C+y,1-M),T.push(c++)}h.push(T)}for(let p=0;p<n;p++)for(let T=0;T<e;T++){const M=h[p][T+1],y=h[p][T],U=h[p+1][T],C=h[p+1][T+1];(p!==0||o>0)&&f.push(M,y,C),(p!==n-1||l<Math.PI)&&f.push(y,U,C)}this.setIndex(f),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Dr extends Fe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new A,d=new A,u=new A;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,T=(s+1)*f+g;o.push(v,m,T),o.push(m,p,T)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class $a extends Fe{constructor(t=new vh(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new A,l=new A,c=new Q;let h=new A;const d=[],u=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function v(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),T(),p()}function m(M){h=t.getPointAt(M/e,h);const y=o.normals[M],U=o.binormals[M];for(let C=0;C<=s;C++){const P=C/s*Math.PI*2,I=Math.sin(P),w=-Math.cos(P);l.x=w*y.x+I*U.x,l.y=w*y.y+I*U.y,l.z=w*y.z+I*U.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){const U=(s+1)*(M-1)+(y-1),C=(s+1)*M+(y-1),P=(s+1)*M+y,I=(s+1)*(M-1)+y;g.push(U,C,I),g.push(C,P,I)}}function T(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)c.x=M/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new $a(new Lr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class zt extends is{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ya extends zt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Xr extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class bg extends Xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Po=new fe,fc=new A,pc=new A;class qa{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new za,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;fc.setFromMatrixPosition(t.matrixWorld),e.position.copy(fc),pc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pc),e.updateMatrixWorld(),Po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Po),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Po)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Eg extends qa{constructor(){super(new ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Ar*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class wg extends Xr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Eg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const mc=new fe,_s=new A,Lo=new A;class Tg extends qa{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Q(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_s.setFromMatrixPosition(t.matrixWorld),n.position.copy(_s),Lo.copy(n.position),Lo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Lo),n.updateMatrixWorld(),s.makeTranslation(-_s.x,-_s.y,-_s.z),mc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mc)}}class Ag extends Xr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Tg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Cg extends qa{constructor(){super(new oh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Do extends Xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new Cg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const gc=new fe;class Rg{constructor(t,e,n=0,s=1/0){this.ray=new kr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ka,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gc),this}intersectObject(t,e=!0,n=[]){return Ta(t,this,n,e),n.sort(_c),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ta(t[s],this,n,e);return n.sort(_c),n}}function _c(i,t){return i.distance-t.distance}function Ta(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Ta(r[o],t,e,!0)}}class vc{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class xc extends $0{constructor(t=10,e=10,n=4473924,s=8947848){n=new qt(n),s=new qt(s);const r=e/2,o=t/e,a=t/2,l=[],c=[];for(let u=0,f=0,g=-a;u<=e;u++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);const v=u===r?n:s;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}const h=new Fe;h.setAttribute("position",new se(l,3)),h.setAttribute("color",new se(c,3));const d=new fh({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Pg extends _i{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Da}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Da);const yc={type:"change"},Za={type:"start"},bh={type:"end"},dr=new kr,Mc=new $n,Lg=Math.cos(70*Pd.DEG2RAD),Se=new A,We=2*Math.PI,he={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Io=1e-6;class Dg extends Pg{constructor(t,e=null){super(t,e),this.state=he.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Gi.ROTATE,MIDDLE:Gi.DOLLY,RIGHT:Gi.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new jn,this._lastTargetPosition=new A,this._quat=new jn().setFromUnitVectors(t.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vc,this._sphericalDelta=new vc,this._scale=1,this._panOffset=new A,this._rotateStart=new Q,this._rotateEnd=new Q,this._rotateDelta=new Q,this._panStart=new Q,this._panEnd=new Q,this._panDelta=new Q,this._dollyStart=new Q,this._dollyEnd=new Q,this._dollyDelta=new Q,this._dollyDirection=new A,this._mouse=new Q,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ng.bind(this),this._onPointerDown=Ig.bind(this),this._onPointerUp=Ug.bind(this),this._onContextMenu=Gg.bind(this),this._onMouseWheel=Bg.bind(this),this._onKeyDown=kg.bind(this),this._onTouchStart=zg.bind(this),this._onTouchMove=Hg.bind(this),this._onMouseDown=Og.bind(this),this._onMouseMove=Fg.bind(this),this._interceptControlDown=Vg.bind(this),this._interceptControlUp=Wg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yc),this.update(),this.state=he.NONE}update(t=null){const e=this.object.position;Se.copy(e).sub(this.target),Se.applyQuaternion(this._quat),this._spherical.setFromVector3(Se),this.autoRotate&&this.state===he.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=We:n>Math.PI&&(n-=We),s<-Math.PI?s+=We:s>Math.PI&&(s-=We),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Se.setFromSpherical(this._spherical),Se.applyQuaternion(this._quatInverse),e.copy(this.target).add(Se),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Se.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Se.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(dr.origin.copy(this.object.position),dr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(dr.direction))<Lg?this.object.lookAt(this.target):(Mc.setFromNormalAndCoplanarPoint(this.object.up,this.target),dr.intersectPlane(Mc,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Io||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Io||this._lastTargetPosition.distanceToSquared(this.target)>Io?(this.dispatchEvent(yc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?We/60*this.autoRotateSpeed*t:We/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Se.setFromMatrixColumn(e,0),Se.multiplyScalar(-t),this._panOffset.add(Se)}_panUp(t,e){this.screenSpacePanning===!0?Se.setFromMatrixColumn(e,1):(Se.setFromMatrixColumn(e,0),Se.crossVectors(this.object.up,Se)),Se.multiplyScalar(t),this._panOffset.add(Se)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Se.copy(s).sub(this.target);let r=Se.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(We*this._rotateDelta.x/e.clientHeight),this._rotateUp(We*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(We*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-We*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(We*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-We*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(We*this._rotateDelta.x/e.clientHeight),this._rotateUp(We*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Q,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Ig(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Ng(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ug(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bh),this.state=he.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Og(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Gi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=he.DOLLY;break;case Gi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=he.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=he.ROTATE}break;case Gi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=he.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=he.PAN}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Za)}function Fg(i){switch(this.state){case he.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case he.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case he.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Bg(i){this.enabled===!1||this.enableZoom===!1||this.state!==he.NONE||(i.preventDefault(),this.dispatchEvent(Za),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(bh))}function kg(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function zg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=he.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=he.TOUCH_PAN;break;default:this.state=he.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=he.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=he.TOUCH_DOLLY_ROTATE;break;default:this.state=he.NONE}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Za)}function Hg(i){switch(this._trackPointer(i),this.state){case he.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case he.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case he.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case he.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=he.NONE}}function Gg(i){this.enabled!==!1&&i.preventDefault()}function Vg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Wg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Xg extends uh{constructor(){super();const t=new tn;t.deleteAttribute("uv");const e=new zt({side:ze}),n=new zt,s=new Ag(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new wt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new wt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new wt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new wt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new wt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new wt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new wt(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const u=new wt(t,Ii(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const f=new wt(t,Ii(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new wt(t,Ii(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new wt(t,Ii(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new wt(t,Ii(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new wt(t,Ii(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Ii(i){const t=new Jn;return t.color.setScalar(i),t}const vs=new A;function je(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;vs.copy(t),vs[n]=0,vs.normalize();const c=.5*o/(o+a),h=1-vs.angleTo(i)/l;return Math.sign(vs[e])===1?h*c:a/(o+a)+c+c*(1-h)}class Ue extends tn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new A,l=new A,c=new A(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,g=new A,v=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),u[p+0]=je(g,l,"z","y",r,n),u[p+1]=1-je(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),u[p+0]=1-je(g,l,"z","y",r,n),u[p+1]=1-je(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),u[p+0]=1-je(g,l,"x","z",r,t),u[p+1]=je(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),u[p+0]=1-je(g,l,"x","z",r,t),u[p+1]=1-je(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),u[p+0]=1-je(g,l,"x","y",r,t),u[p+1]=1-je(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),u[p+0]=je(g,l,"x","y",r,t),u[p+1]=1-je(g,l,"y","x",r,e);break}}}function $g(){const i=document.createElement("canvas");i.width=1024,i.height=704;const t=i.getContext("2d");t.fillStyle="#317660",t.fillRect(0,0,i.width,i.height);const e=32,n=30,s=20,r=(i.width-e*2)/n,o=(i.height-e*2)/s;t.strokeStyle="rgba(235, 245, 240, 0.22)",t.lineWidth=1;for(let l=0;l<=n;l++){const c=e+l*r;t.beginPath(),t.moveTo(c,e),t.lineTo(c,i.height-e),t.stroke()}for(let l=0;l<=s;l++){const c=e+l*o;t.beginPath(),t.moveTo(e,c),t.lineTo(i.width-e,c),t.stroke()}t.strokeStyle="rgba(245, 250, 248, 0.45)",t.lineWidth=2;for(let l=0;l<=n;l+=5){const c=e+l*r;t.beginPath(),t.moveTo(c,e),t.lineTo(c,i.height-e),t.stroke()}for(let l=0;l<=s;l+=5){const c=e+l*o;t.beginPath(),t.moveTo(e,c),t.lineTo(i.width-e,c),t.stroke()}t.strokeStyle="rgba(255, 255, 255, 0.65)",t.lineWidth=3,t.strokeRect(e,e,i.width-e*2,i.height-e*2),t.fillStyle="rgba(245, 252, 248, 0.85)",t.font='bold 18px "Oswald", sans-serif',t.textAlign="center",t.textBaseline="middle";for(let l=5;l<=25;l+=5)t.fillText(String(l),e+l*r,i.height-e/2);t.font='bold 14px "JetBrains Mono", monospace',t.textAlign="left",t.fillText("MANBOKIT · CM",e+6,e-14);const a=new os(i);return a.colorSpace=Re,a.anisotropy=8,a}function Yg(){const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d"),e=new os(i);e.colorSpace=Re;let n="";function s(r="happy",o=!1){const a=`${r}:${o?1:0}`;if(a===n)return;n=a;const l=t.createRadialGradient(128,64,16,128,64,140);l.addColorStop(0,"#0c182c"),l.addColorStop(1,"#060c17"),t.fillStyle=l,t.fillRect(0,0,256,128),t.fillStyle="rgba(120, 235, 255, 0.04)";for(let h=0;h<128;h+=3)t.fillRect(0,h,256,1);t.strokeStyle="#7ef9ff",t.fillStyle="#7ef9ff",t.lineCap="round",t.lineJoin="round",t.shadowColor="#3de8ff",t.shadowBlur=10;const c=o&&r!=="sleep"&&r!=="alert"?"blink":r;if(c==="blink")t.lineWidth=8,t.beginPath(),t.moveTo(46,58),t.lineTo(96,58),t.moveTo(160,58),t.lineTo(210,58),t.stroke(),t.lineWidth=5,t.beginPath(),t.arc(128,86,14,.15*Math.PI,.85*Math.PI),t.stroke();else if(c==="mambo"){const h=(d,u,f)=>{t.beginPath(),t.moveTo(d,u+f*.35),t.bezierCurveTo(d-f,u-f*.3,d-f*.5,u-f,d,u-f*.35),t.bezierCurveTo(d+f*.5,u-f,d+f,u-f*.3,d,u+f*.35),t.fill()};t.fillStyle="#ff7eb6",t.shadowColor="#ff5ea3",h(72,54,24),h(184,54,24),t.fillStyle="rgba(255, 126, 182, 0.45)",t.shadowBlur=0,t.beginPath(),t.ellipse(42,82,13,6,0,0,Math.PI*2),t.ellipse(214,82,13,6,0,0,Math.PI*2),t.fill(),t.strokeStyle="#7ef9ff",t.shadowColor="#3de8ff",t.shadowBlur=8,t.lineWidth=5,t.beginPath(),t.arc(120,88,9,0,Math.PI),t.arc(138,88,9,0,Math.PI),t.stroke()}else c==="pet"?(t.lineWidth=8,t.beginPath(),t.moveTo(52,40),t.lineTo(86,56),t.lineTo(52,72),t.moveTo(204,40),t.lineTo(170,56),t.lineTo(204,72),t.stroke(),t.fillStyle="rgba(255, 126, 182, 0.72)",t.shadowBlur=0,t.beginPath(),t.ellipse(44,84,14,7,0,0,Math.PI*2),t.ellipse(212,84,14,7,0,0,Math.PI*2),t.fill(),t.lineWidth=5,t.shadowBlur=8,t.beginPath(),t.arc(128,84,16,.1*Math.PI,.9*Math.PI),t.stroke()):c==="alert"?(t.lineWidth=7,t.strokeStyle="#ffd166",t.shadowColor="#ffb703",t.beginPath(),t.arc(72,54,22,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(184,54,22,0,Math.PI*2),t.stroke(),t.fillStyle="#ffd166",t.beginPath(),t.arc(72,54,8,0,Math.PI*2),t.arc(184,54,8,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.shadowBlur=0,t.beginPath(),t.arc(68,49,3,0,Math.PI*2),t.arc(180,49,3,0,Math.PI*2),t.fill(),t.strokeStyle="#ffd166",t.beginPath(),t.arc(128,94,8,0,Math.PI*2),t.stroke()):c==="sleep"?(t.lineWidth=6,t.beginPath(),t.arc(72,56,18,.1*Math.PI,.9*Math.PI),t.stroke(),t.beginPath(),t.arc(184,56,18,.1*Math.PI,.9*Math.PI),t.stroke(),t.shadowBlur=0,t.font='bold 24px "JetBrains Mono", monospace',t.fillText("Zzz",194,30)):(t.lineWidth=8,t.beginPath(),t.arc(72,62,22,1.12*Math.PI,1.88*Math.PI),t.stroke(),t.beginPath(),t.arc(184,62,22,1.12*Math.PI,1.88*Math.PI),t.stroke(),t.fillStyle="rgba(255, 130, 175, 0.42)",t.shadowBlur=0,t.beginPath(),t.ellipse(44,82,13,6,0,0,Math.PI*2),t.ellipse(212,82,13,6,0,0,Math.PI*2),t.fill(),t.strokeStyle="#7ef9ff",t.shadowColor="#3de8ff",t.shadowBlur=8,t.lineWidth=5,t.beginPath(),t.arc(120,86,8,.05*Math.PI,.95*Math.PI),t.arc(136,86,8,.05*Math.PI,.95*Math.PI),t.stroke());t.shadowBlur=0,e.needsUpdate=!0}return s("happy",!1),{canvas:i,texture:e,draw:s}}function as(i="stm32"){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),n=(r,o,a=5)=>{e.fillStyle="#e6bd53",e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.fill(),e.fillStyle="#1b2028",e.beginPath(),e.arc(r,o,a*.42,0,Math.PI*2),e.fill()};if(i==="stm32"){e.fillStyle="#14509e",e.fillRect(0,0,512,256),e.strokeStyle="rgba(72, 145, 224, 0.45)",e.lineWidth=2;for(let r=0;r<20;r++){const o=42+r*21.5;n(o,18,5.5),n(o,238,5.5),e.beginPath(),e.moveTo(o,24),e.lineTo(256+(r-9.5)*4,128),e.stroke()}e.fillStyle="rgba(255,255,255,0.88)",e.font='bold 16px "JetBrains Mono", monospace',e.fillText("STM32F103C8T6",36,56),e.font='12px "JetBrains Mono", monospace',e.fillText("PB6 PB7 PA8 PA9 3V3 GND",36,212),e.fillText("BOOT0  BOOT1",350,56)}else if(i==="esp32"){e.fillStyle="#1d232f",e.fillRect(0,0,512,256),e.strokeStyle="rgba(95, 112, 138, 0.35)",e.lineWidth=2;for(let r=0;r<15;r++){const o=46+r*28;n(o,18,6),n(o,238,6)}e.strokeStyle="#e5b84b",e.lineWidth=4,e.beginPath(),e.moveTo(46,60),e.lineTo(46,196),e.lineTo(66,196),e.lineTo(66,80),e.lineTo(86,80),e.lineTo(86,196),e.stroke(),e.fillStyle="#dbe4f0",e.font='bold 16px "JetBrains Mono", monospace',e.fillText("ESP32-DEVKIT V1",110,56),e.font='12px "JetBrains Mono", monospace',e.fillText("IO21 IO22 IO18 IO19 VIN",110,212)}else if(i==="pca9685"){e.fillStyle="#143c70",e.fillRect(0,0,512,256);for(const[r,o]of[[20,20],[492,20],[20,236],[492,236]])n(r,o,10);e.strokeStyle="rgba(255,255,255,0.22)",e.lineWidth=2,e.strokeRect(10,10,492,236),e.fillStyle="#ffffff",e.font='bold 18px "JetBrains Mono", monospace',e.fillText("PCA9685 16-CH 12-BIT PWM",110,224),e.font='13px "JetBrains Mono", monospace',e.fillText("V+  GND",22,165),e.fillText("PWM  V+  GND",380,145)}else if(i==="hcsr04"){e.fillStyle="#165a9c",e.fillRect(0,0,512,256);for(const[r,o]of[[22,22],[490,22],[22,234],[490,234]])n(r,o,9);e.fillStyle="#ffffff",e.font='bold 20px "JetBrains Mono", monospace',e.fillText("HC-SR04",214,34),e.font='14px "JetBrains Mono", monospace',e.fillText("VCC  TRIG  ECHO  GND",168,236)}else i==="buck"?(e.fillStyle="#1a5a92",e.fillRect(0,0,512,256),n(24,24,9),n(488,232,9),e.fillStyle="#ffffff",e.font='bold 18px "JetBrains Mono", monospace',e.fillText("LM2596 / 5V 3A BUCK",142,34),e.font='14px "JetBrains Mono", monospace',e.fillText("IN+  IN-",24,230),e.fillText("OUT+ OUT-",390,230)):(e.fillStyle="#b93232",e.fillRect(0,0,512,256),e.strokeStyle="#e5b84b",e.lineWidth=6,e.beginPath(),e.arc(256,128,72,0,Math.PI*2),e.stroke(),e.fillStyle="#ffffff",e.font='bold 18px "JetBrains Mono", monospace',e.fillText("TTP223 TOUCH",188,236));const s=new os(t);return s.colorSpace=Re,s.anisotropy=4,s}function qg(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#2563d4",t.fillRect(0,0,256,256);const e=t.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,255,255,0.05)"),e.addColorStop(.35,"rgba(255,255,255,0.22)"),e.addColorStop(.7,"rgba(0,0,0,0.12)"),e.addColorStop(1,"rgba(0,0,0,0.04)"),t.fillStyle=e,t.fillRect(0,0,256,256),t.fillStyle="#13203a",t.fillRect(0,28,256,36),t.fillStyle="#ffffff",t.font='bold 18px "JetBrains Mono", monospace',t.fillText("18650 3.7V 2600mAh",24,52),t.font='bold 15px "Roboto Condensed", sans-serif',t.fillText("LI-ION · PROTECTED",58,138);const n=new os(i);return n.colorSpace=Re,n}function Zg(){const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d");t.fillStyle="#1f2633",t.fillRect(0,0,128,128),t.fillStyle="#8b95a5";for(let n=12;n<120;n+=12)for(let s=12;s<120;s+=12)Math.hypot(s-64,n-64)<52&&(t.beginPath(),t.arc(s,n,2.5,0,Math.PI*2),t.fill());t.strokeStyle="#c8d0dc",t.lineWidth=6,t.beginPath(),t.arc(64,64,58,0,Math.PI*2),t.stroke();const e=new os(i);return e.colorSpace=Re,e}const gt={cream:new zt({color:16052192,roughness:.36,metalness:.04}),creamWarm:new zt({color:15459537,roughness:.42,metalness:.04}),amber:new zt({color:16171079,roughness:.32,metalness:.06}),amberDeep:new zt({color:14918955,roughness:.35,metalness:.08}),navy:new zt({color:1981020,roughness:.4,metalness:.12}),servoBlue:new zt({color:1590136,roughness:.32,metalness:.08}),brass:new zt({color:13936196,roughness:.25,metalness:.85}),gold:new zt({color:15253076,roughness:.22,metalness:.9}),silver:new zt({color:14015459,roughness:.22,metalness:.88}),darkSteel:new zt({color:3883597,roughness:.35,metalness:.72}),darkPlastic:new zt({color:2106671,roughness:.55,metalness:.1}),rubber:new zt({color:1777188,roughness:.82,metalness:.02}),greenTerm:new zt({color:2071160,roughness:.38,metalness:.05}),whiteHorn:new zt({color:16250350,roughness:.3,metalness:.02})};function Lt(i,t,e,n,s,r=3){const o=new wt(new Ue(i,t,e,r,n),s.clone());return o.castShadow=!0,o.receiveShadow=!0,o}function ae(i,t,e,n,s){const r=new wt(new un(i,t,e,n),s.clone());return r.castShadow=!0,r.receiveShadow=!0,r}function gi(i=.16){const t=new Xt,e=ae(i,i,i*.65,12,gt.silver);t.add(e);const n=Lt(i*1.15,i*.22,i*.22,.02,gt.darkSteel,1);n.position.y=i*.3;const s=Lt(i*.22,i*.22,i*1.15,.02,gt.darkSteel,1);return s.position.y=i*.3,t.add(n,s),t}function vn(i,t=.22,e=2106671,n=.42){const s=new Xt,r=Lt(i*t,.2,t,.03,new zt({color:e,roughness:.5}),1);r.position.y=.1,s.add(r);const o=new tn(.055,n,.055);for(let a=0;a<i;a++){const l=new wt(o,gt.gold.clone());l.position.set((a-(i-1)/2)*t,.1+n/2,0),l.castShadow=!0,s.add(l)}return s}function Aa(i=.34,t=.78){const e=new Xt,n=ae(i,i,t,18,gt.darkPlastic);n.position.y=t/2;const s=ae(i*.88,i*.88,.04,18,gt.silver);s.position.y=t+.01;const r=Lt(i*.3,t*.92,.06,.01,gt.whiteHorn,1);return r.position.set(0,t/2,i*.96),e.add(n,s,r),e}function Eh(i,t){const e=t/2,n=new Xa;return n.absarc(0,0,e,0,Math.PI,!1),n.lineTo(-e,-i),n.absarc(0,-i,e,Math.PI,Math.PI*2,!1),n.lineTo(e,0),n}function Kg(){const i=new Xt,t=Lt(8.2,.34,13.8,.14,gt.cream,3);i.add(t);const e=Lt(4.8,.06,8.6,.06,gt.creamWarm,2);e.position.y=.16,i.add(e);const n=[];for(const h of[-1,1]){const d=Lt(.42,.48,12.6,.14,gt.amber,2);d.position.set(h*4.05,.1,0),d.userData.baseX=h*4.05,d.userData.side=h,i.add(d),n.push(d)}const s=[[-3.4,5.6],[3.4,5.6],[-3.4,1.5],[3.4,1.5],[-3.4,-2.5],[3.4,-2.5],[-3.4,-5.8],[3.4,-5.8]],r=[],o=[];for(const[h,d]of s){const u=ae(.22,.22,1.8,6,gt.brass);u.position.set(h,1.05,d),u.userData.baseY=1.05;const f=gi(.16);f.position.set(h,1.98,d),f.userData.baseY=1.98,i.add(u,f),r.push(u),o.push(f)}const a=new Xt;a.position.set(0,.55,-6.75);const l=Lt(.62,1.3,.62,.22,gt.cream,2);l.position.set(0,.55,-.25),l.rotation.x=-.38;const c=Lt(.72,1.15,.72,.28,gt.amber,2);return c.position.set(0,1.48,-.72),c.rotation.x=-.62,a.add(l,c),i.add(a),{group:i,tailPivot:a,rails:n,standoffs:r,screws:o}}function jg(){const i=new Xt,t=Lt(7.8,2.35,11.4,.95,gt.cream,4);t.position.set(0,2.55,-.45),i.add(t);const e=Lt(2.2,.22,9.4,.1,gt.amber,2);e.position.set(0,3.68,-.5),i.add(e);for(const r of[-1,1]){const o=Lt(.55,1.35,8.8,.25,gt.creamWarm,3);o.position.set(r*3.85,2.05,-.4),i.add(o);for(let a=0;a<3;a++){const l=Lt(.14,.55,.34,.05,gt.navy,1);l.position.set(r*4.12,2.1,1.6-a*.9),l.rotation.x=.25,i.add(l)}}const n=ae(.42,.42,.08,16,gt.amberDeep);n.position.set(0,3.79,-3.2),i.add(n);for(const[r,o]of[[-.45,-3.72],[-.16,-3.88],[.16,-3.88],[.45,-3.72]]){const a=ae(.14,.14,.08,12,gt.amberDeep);a.position.set(r,3.79,o),i.add(a)}const s=Lt(5.6,.7,1.2,.3,gt.navy,3);return s.position.set(0,2.05,5.25),i.add(s),i}function Sc(){const i=new Xt,t=Lt(1.22,2.22,2.26,.12,gt.servoBlue,2);i.add(t);const e=Lt(1.26,.24,3.24,.06,gt.servoBlue,2);e.position.y=.56,i.add(e);for(const c of[-1.42,1.42]){const h=gi(.12);h.position.set(0,.7,c),i.add(h)}const n=ae(.56,.58,.48,20,gt.servoBlue);n.position.set(0,1.28,.45);const s=ae(.28,.28,.48,14,gt.servoBlue);s.position.set(0,1.28,-.15),i.add(n,s);const r=ae(.22,.22,.28,16,gt.brass);r.position.set(0,1.62,.45);const o=Lt(.45,.16,1.4,.07,gt.whiteHorn,2);o.position.set(0,1.72,.15);const a=gi(.11);return a.position.set(0,1.82,.45),i.add(r,o,a),[4861467,14034984,16219904].forEach((c,h)=>{const d=ae(.055,.055,.55,8,new zt({color:c,roughness:.5}));d.rotation.x=Math.PI/2,d.position.set((h-1)*.12,-.75,-1.35),i.add(d)}),i}function Jg(i){const t=new Xt,e=Eh(Ln,1.38),n=new Is(e,{depth:.44,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2,curveSegments:14});n.rotateY(Math.PI/2),n.translate(-.22,0,0);const s=new wt(n,gt.cream.clone());s.castShadow=!0,s.receiveShadow=!0,t.add(s);const r=Lt(.08,Ln*.56,.44,.04,gt.amber,2);r.position.set(i*.25,-Ln*.5,0),t.add(r);const o=ae(.24,.24,.86,12,gt.brass);o.rotation.z=Math.PI/2,o.position.set(0,0,0),t.add(o);const a=ae(.24,.24,1.48,12,gt.brass);return a.rotation.z=Math.PI/2,a.position.set(i*.08,-Ln,0),t.add(a),t}function Qg(i){const t=new Xt,e=Ss-.96,n=Eh(e,.86),s=new Is(n,{depth:.38,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2,curveSegments:14});s.rotateY(Math.PI/2),s.translate(-.19,0,0);const r=new wt(s,gt.navy.clone());r.castShadow=!0,r.receiveShadow=!0,t.add(r);const o=Lt(.94,.74,1.38,.26,gt.rubber,3);o.position.set(0,-Ss+.37,.14),t.add(o);const a=Lt(.58,.22,.3,.08,gt.amber,2);a.position.set(0,-Ss+.25,.74),t.add(a);const l=gi(.15);return l.rotation.z=i>0?-Math.PI/2:Math.PI/2,l.position.set(i*.28,0,0),t.add(l),t}function t_(){const i=new Xt,t=Lt(4.8,.2,2.6,.06,new zt({map:as("pca9685"),roughness:.42}),2);i.add(t);const e=[];for(const[l,c]of[[-2.15,-1.05],[2.15,-1.05],[-2.15,1.05],[2.15,1.05]]){const h=gi(.13);h.position.set(l,.14,c),h.userData.baseY=.14,i.add(h),e.push(h)}const n=Lt(.82,.68,1.16,.08,gt.greenTerm,2);n.position.set(-1.85,.44,0),i.add(n);for(const l of[-.28,.28]){const c=gi(.14);c.position.set(-1.85,.79,l),i.add(c)}const s=Aa(.32,.75);s.position.set(-1.1,.1,-.55),i.add(s);const r=Lt(.75,.14,.55,.02,gt.darkPlastic,1);r.position.set(.25,.16,-.35),i.add(r);const o=[];for(let l=0;l<4;l++){const c=new Xt,h=-.3+l*.88,d=vn(4,.18,16171079,.36);d.position.set(h,.1,.45);const u=vn(4,.18,13187899,.36);u.position.set(h,.1,.68);const f=vn(4,.18,2106671,.36);f.position.set(h,.1,.91),c.add(d,u,f),i.add(c),o.push(c)}const a=vn(6,.18,2106671,.38);return a.rotation.y=Math.PI/2,a.position.set(2.25,.1,0),i.add(a),{group:i,screws:e,headerBanks:o}}function e_(){const i=new Xt,t=Lt(5.2,.2,2.3,.06,new zt({map:as("stm32"),roughness:.4}),2);i.add(t);const e=Lt(.88,.16,.88,.03,gt.darkPlastic,1);e.position.set(0,.16,0),e.rotation.y=Math.PI/4;const n=Lt(1.04,.06,1.04,.02,gt.silver,1);n.position.set(0,.12,0),n.rotation.y=Math.PI/4,i.add(n,e);const s=Lt(.45,.16,.24,.08,gt.silver,2);s.position.set(-.95,.18,.35);const r=ae(.08,.08,.36,10,gt.silver);r.rotation.z=Math.PI/2,r.position.set(-.95,.18,-.35),i.add(s,r);for(const u of[-.25,.25]){const f=Lt(.42,.28,.22,.04,gt.amber,1);f.position.set(1.35,.24,u),i.add(f)}const o=Lt(.38,.12,.38,.03,gt.silver,1);o.position.set(.85,.16,0);const a=ae(.1,.1,.14,12,gt.whiteHorn);a.position.set(.85,.24,0),i.add(o,a);const l=Lt(.65,.32,.78,.06,gt.silver,2);l.position.set(-2.45,.24,0);const c=vn(18,.22,2106671,.38);c.position.set(0,.1,-.95);const h=vn(18,.22,2106671,.38);h.position.set(0,.1,.95);const d=vn(4,.2,2106671,.38);return d.rotation.y=Math.PI/2,d.position.set(2.4,.1,0),i.add(l,c,h,d),i}function n_(){const i=new Xt,t=Lt(5.4,.22,2.8,.07,new zt({map:as("esp32"),roughness:.42}),2);i.add(t);const e=Lt(1.75,.34,1.75,.06,gt.silver,2);e.position.set(.9,.28,0),i.add(e);const n=Lt(.5,.12,.5,.02,gt.darkPlastic,1);n.position.set(-1.35,.16,.2);const s=Lt(.55,.16,.42,.02,gt.darkPlastic,1);s.position.set(-.6,.18,-.55),i.add(n,s);for(const l of[-.75,.75]){const c=Lt(.36,.16,.28,.03,gt.silver,1);c.position.set(-2.15,.18,l),i.add(c)}const r=Lt(.7,.34,.84,.07,gt.silver,2);r.position.set(-2.5,.26,0);const o=vn(15,.26,2106671,.4);o.position.set(0,.11,-1.18);const a=vn(15,.26,2106671,.4);return a.position.set(0,.11,1.18),i.add(r,o,a),i}function i_(){const i=new Xt,t=Lt(6.4,3.8,1.8,.55,gt.cream,4);i.add(t);const e=Lt(5.2,1.55,.75,.35,gt.creamWarm,3);e.position.set(0,-1.05,.65),i.add(e);const n=new Xa;n.moveTo(-.55,0),n.quadraticCurveTo(-.7,1.35,0,1.95),n.quadraticCurveTo(.7,1.35,.55,0),n.closePath();const s=new Is(n,{depth:.5,bevelEnabled:!0,bevelThickness:.14,bevelSize:.14,bevelSegments:3}),r=new Xt,o=new wt(s,gt.cream.clone());o.castShadow=!0;const a=Lt(.55,1.15,.16,.15,gt.amber,2);a.position.set(0,.9,.54),r.add(o,a),r.position.set(2.55,1.6,-.25),r.rotation.z=-.24;const l=new Xt,c=new wt(s,gt.cream.clone());c.castShadow=!0;const h=Lt(.55,1.15,.16,.15,gt.amber,2);h.position.set(0,.9,.54),l.add(c,h),l.position.set(-2.55,1.6,-.25),l.rotation.z=.24,i.add(r,l);const d=Yg(),u=Lt(4.5,2.35,.3,.14,gt.darkPlastic,2);u.position.set(0,.45,.85);const f=new wt(new ss(3.95,1.98),new Jn({map:d.texture}));f.position.set(0,.45,1.01);const g=Lt(4.3,2.25,.15,.04,gt.servoBlue,1);g.position.set(0,.45,-.82),i.add(u,f,g);for(const[v,m]of[[-1.9,1.35],[1.9,1.35],[-1.9,-.45],[1.9,-.45]]){const p=gi(.11);p.rotation.x=Math.PI/2,p.position.set(v,m,1),i.add(p)}return{group:i,earL:r,earR:l,oledFace:d,oledScreen:f}}function s_(){const i=new Xt,t=Lt(4.4,1.5,.22,.05,new zt({map:as("hcsr04"),roughness:.42}),2);i.add(t);const e=Zg();for(const l of[-1,1]){const c=ae(.58,.58,.95,24,gt.silver);c.rotation.x=Math.PI/2,c.position.set(l*1.25,0,.48);const h=new wt(new Gr(.49,20),new Jn({map:e}));h.position.set(l*1.25,0,.96),i.add(c,h)}const n=Lt(.75,.28,.22,.1,gt.silver,2);n.position.set(0,.48,.18),i.add(n);const s=vn(4,.22,2106671,.36);s.rotation.x=-Math.PI/2,s.position.set(0,-.62,-.15),i.add(s);const r=new Vr(4.2,22,24,1,!0);r.translate(0,-11,0),r.rotateX(-Math.PI/2);const o=new Jn({color:15297357,transparent:!0,opacity:.22,side:ln,depthWrite:!1}),a=new wt(r,o);return a.position.set(0,0,.95),a.visible=!1,i.add(a),{group:i,beamCone:a}}function r_(){const i=new Xt,t=Lt(1.6,.2,1.6,.06,new zt({map:as("ttp223"),roughness:.4}),2),e=ae(.55,.55,.06,20,gt.gold);e.position.y=.11;const n=Lt(.28,.1,.2,.02,gt.darkPlastic,1);return n.position.set(0,.12,.55),i.add(t,e,n),i}function o_(){const i=new Xt,t=ae(.66,.66,.92,24,gt.darkPlastic);t.position.set(-3.2,.68,1.8);const e=ae(.52,.52,.04,20,gt.darkSteel);e.position.set(-3.2,1.15,1.8);const n=ae(.13,.13,.06,12,gt.rubber);n.position.set(-3.2,1.16,1.8),i.add(t,e,n);const s=new zt({color:14690344,emissive:0,emissiveIntensity:0,roughness:.18,metalness:.05}),r=new wt(new $i(.42,18,18),s);r.position.set(3.2,.8,4.1);const o=ae(.46,.46,.26,18,s);o.position.set(3.2,.54,4.1);const a=ae(.48,.52,.25,16,gt.darkPlastic);a.position.set(3.2,.35,4.1);const l=Lt(.22,.22,.65,.08,new zt({color:14600348,roughness:.5}),2);l.position.set(2.65,.35,3.6);const c=Lt(.24,.24,.07,.02,new zt({color:13183530}),1);c.position.set(2.65,.35,3.45);const h=Lt(.24,.24,.07,.02,new zt({color:13183530}),1);h.position.set(2.65,.35,3.58);const d=Lt(.24,.24,.07,.02,new zt({color:7028251}),1);return d.position.set(2.65,.35,3.71),i.add(r,o,a,l,c,h,d),{group:i,ledMat:s}}function a_(){const i=new Xt,t=Lt(4.35,1.55,7.25,.18,gt.darkPlastic,3);t.position.set(0,2.52,-3.6),t.userData.baseY=2.52,i.add(t);const e=new zt({map:qg(),roughness:.28,metalness:.12}),n=[];for(const g of[-1.02,1.02]){const v=new Xt,m=ae(.9,.9,6.5,22,e);m.rotation.x=Math.PI/2;const p=ae(.45,.45,.14,16,gt.silver);p.rotation.x=Math.PI/2,p.position.set(0,0,3.28);const T=ae(.84,.84,.08,18,gt.whiteHorn);T.rotation.x=Math.PI/2,T.position.set(0,0,3.24),v.add(m,p,T),v.position.set(g,2.84,-3.6),v.userData.baseY=2.84,i.add(v),n.push(v)}const s=new Xt,r=Lt(2.5,.18,1.8,.05,new zt({map:as("buck"),roughness:.42}),2),o=Lt(.82,.56,.82,.08,gt.darkSteel,2);o.position.set(.1,.36,.15);const a=Lt(.48,.48,.36,.04,gt.servoBlue,1);a.position.set(-.68,.32,-.45);const l=ae(.11,.11,.1,12,gt.brass);l.position.set(-.68,.58,-.45);const c=Aa(.24,.55);c.position.set(.82,.09,-.48);const h=Aa(.24,.55);h.position.set(.82,.09,.48),s.add(r,o,a,l,c,h),s.position.set(-2.45,.36,-4.15),s.userData.baseY=.36,i.add(s);const d=new Xt;d.position.set(-3.75,.44,-1.8),d.userData.baseY=.44;const u=Lt(.82,.52,1.42,.08,gt.darkPlastic,2),f=Lt(.42,.35,.45,.06,gt.silver,1);return f.position.set(0,.34,.18),d.add(u,f),i.add(d),{group:i,holder:t,cells:n,buckGroup:s,swGroup:d,swKnob:f}}function l_(){const i=new Xt,t={},e=[{id:"wire_i2c_driver",strands:[{color:16032353,offset:[.09,0,0]},{color:2792847,offset:[-.09,0,0]}],pts:[[.5,2.05,.4],[.85,1.4,1.8],[.4,.72,3]]},{id:"wire_i2c_oled",strands:[{color:16032353,offset:[.09,0,0]},{color:2792847,offset:[-.09,0,0]}],pts:[[-.5,2.05,.4],[-.4,2.15,3.5],[0,1.65,5.95]]},{id:"wire_us",strands:[{color:14034984,offset:[-.15,0,0]},{color:3835647,offset:[-.05,0,0]},{color:16171079,offset:[.05,0,0]},{color:2106671,offset:[.15,0,0]}],pts:[[.9,2.05,.8],[1.65,1.5,3.8],[.8,.32,6.7]]},{id:"wire_touch",strands:[{color:15087942,offset:[-.06,0,0]},{color:2106671,offset:[.06,0,0]}],pts:[[-.9,2.05,.8],[-1.2,2.85,3.6],[0,3.25,6.1]]},{id:"wire_buzzer",strands:[{color:10182117,offset:[0,0,-.06]},{color:2106671,offset:[0,0,.06]}],pts:[[-1,2.05,-.2],[-2.5,1.5,.8],[-3.2,.9,1.8]]},{id:"wire_led",strands:[{color:16760331,offset:[0,0,-.06]},{color:2106671,offset:[0,0,.06]}],pts:[[1,2.05,.2],[2.4,1.4,2.2],[3.2,.7,4.1]]},{id:"wire_power",strands:[{color:14034984,offset:[-.09,0,0]},{color:2106671,offset:[.09,0,0]}],pts:[[-2.5,.72,-4],[-2.6,.95,-.5],[-1.9,.8,3.2]]}];for(const n of e){const s=new Xt;for(const a of n.strands){const l=n.pts.map(u=>new A(u[0]+a.offset[0],u[1]+a.offset[1],u[2]+a.offset[2])),c=new ph(l),h=new $a(c,22,.055,8,!1),d=new wt(h,new zt({color:a.color,roughness:.45}));d.castShadow=!0,d.userData.isWireTube=!0,d.userData.fullDrawCount=h.index?h.index.count:h.attributes.position.count,s.add(d)}const r=n.strands.length*.14+.08,o=[{pt:n.pts[0],role:"start"},{pt:n.pts[n.pts.length-1],role:"end"}];for(const{pt:a,role:l}of o){const c=Lt(r,.28,.28,.04,gt.darkPlastic,1);c.position.set(...a),c.userData.plugRole=l,s.add(c)}s.userData={wireId:n.id},i.add(s),t[n.id]=s}return{wiresGroup:i,wireGroups:t}}function c_(){const i=new Xt,t=Lt(1.65,.32,.92,.08,gt.navy,2);t.position.set(0,-.46,0);const e=Lt(1.88,1.05,.88,.18,gt.darkSteel,3);e.position.set(0,.08,0);const n=Lt(1.72,.14,.72,.05,gt.amber,2);n.position.set(0,.62,0);const s=Lt(1.7,.88,.12,.03,gt.servoBlue,1);s.position.set(0,.06,-.48);const r=Lt(.95,.18,.18,.02,gt.darkPlastic,1);r.position.set(0,-.22,-.52);const o=ae(.47,.51,.42,28,gt.darkPlastic);o.rotation.x=Math.PI/2,o.position.set(0,.08,.54);const a=ae(.43,.43,.07,28,gt.gold);a.rotation.x=Math.PI/2,a.position.set(0,.08,.74);const l=ae(.36,.39,.18,28,gt.darkSteel);l.rotation.x=Math.PI/2,l.position.set(0,.08,.78);const c=new zt({color:730432,emissive:671074,emissiveIntensity:.45,roughness:.08,metalness:.92}),h=new wt(new $i(.31,24,16,0,Math.PI*2,0,Math.PI*.42),c);h.rotation.x=Math.PI/2,h.position.set(0,.08,.74);const d=new wt(new Gr(.08,16),new Jn({color:9684477,transparent:!0,opacity:.65}));d.position.set(.11,.19,.98);const u=new zt({color:4132888,emissive:16723532,emissiveIntensity:.55,roughness:.2,metalness:.1}),f=[[-.64,.28],[.64,.28],[-.64,-.14],[.64,-.14]];for(const[M,y]of f){const U=ae(.11,.12,.08,14,gt.darkPlastic);U.rotation.x=Math.PI/2,U.position.set(M,y,.45);const C=new wt(new $i(.08,12,12),u);C.position.set(M,y,.48),i.add(U,C)}const g=new zt({color:16171079,emissive:16171079,emissiveIntensity:.8,roughness:.18,metalness:.1}),v=new wt(new $i(.095,12,12),g);v.position.set(.62,.69,.16);const m=new Vr(5.6,18,32,1,!0);m.translate(0,-9,0),m.rotateX(-Math.PI/2);const p=new Jn({color:16633954,transparent:!0,opacity:.16,side:ln,depthWrite:!1}),T=new wt(m,p);return T.position.set(0,.08,.96),T.visible=!1,i.add(t,e,n,s,r,o,a,l,h,d,v,T),{group:i,fovCone:T,statusLedMat:g,irMat:u}}const Qi=i=>Math.max(0,Math.min(1,i)),Xn=i=>1-Math.pow(1-Qi(i),3),bc=i=>{const t=Qi(i);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},Rn=i=>{const t=Qi(i),e=1.70158;return 1+(e+1)*Math.pow(t-1,3)+e*Math.pow(t-1,2)},ge=(i,t,e)=>Qi((i-t)/Math.max(1e-4,e-t));function Je(i,t,e){return i+(t-i)*e}function h_(){const i=new Xt,t=new Xt;t.position.set(0,Xe,0),i.add(t);const e={},{group:n,tailPivot:s,rails:r,standoffs:o,screws:a}=Kg();n.userData={partId:"chassis",step:2,assembledPos:new A(0,0,0),matPos:new A(-8.5,.35,-4.4),explodeOffset:new A(0,-.7,0)},t.add(n),e.chassis=n;const l=new Xt,c=[{key:"fl",x:4.35,z:4.8,side:1},{key:"fr",x:-4.35,z:4.8,side:-1},{key:"rl",x:4.35,z:-4.8,side:1},{key:"rr",x:-4.35,z:-4.8,side:-1}],h=[];for(const z of c){const K=Sc();K.rotation.z=z.side>0?-Math.PI/2:Math.PI/2;const E=z.x-z.side*.65;K.position.set(E,-.15,z.z),K.userData.baseX=E,K.userData.side=z.side,l.add(K),h.push(K)}l.userData={partId:"servos_hip",step:2,assembledPos:new A(0,0,0),matPos:new A(-9.5,1.1,2.2),explodeOffset:new A(0,.35,0)},t.add(l),e.servos_hip=l;const d=new Xt,u={};for(const z of c){const K=new Xt,E=z.x+z.side*.45;K.position.set(E,-.15,z.z),K.userData.baseX=E,K.userData.side=z.side;const x=new Xt,N=Jg(z.side);x.add(N);const H=Sc();H.scale.setScalar(.76),H.rotation.z=z.side>0?-Math.PI/2:Math.PI/2,H.position.set(-z.side*.88,-Ln,0),x.add(H);const Z=new Xt,q=z.side*.62;Z.position.set(q,-Ln,0),Z.userData.baseX=q,Z.userData.side=z.side;const vt=Qg(z.side);Z.add(vt),x.add(Z),K.add(x),d.add(K),u[z.key]={hipPivot:K,thighGroup:x,shinGroup:Z}}d.userData={partId:"legs",step:2,assembledPos:new A(0,0,0),matPos:new A(-1.6,1.2,4.4),explodeOffset:new A(0,-1.2,0)},t.add(d),e.legs=d;const{group:f,screws:g,headerBanks:v}=t_();f.position.set(0,.48,3.2),f.userData={partId:"driver",step:3,assembledPos:new A(0,.48,3.2),matPos:new A(2.6,.35,-5),explodeOffset:new A(0,1.8,0)},t.add(f),e.driver=f;const m=new Xt,p=e_(),T=n_();T.visible=!1,m.add(p,T),m.rotation.y=Math.PI/2,m.position.set(0,1.95,-.2),m.userData={partId:"controller",step:3,assembledPos:new A(0,1.95,-.2),matPos:new A(8.4,.35,-4.8),explodeOffset:new A(0,2.8,0)},t.add(m),e.controller=m;const M=new Xt;M.position.set(0,1.45,6.4);const{group:y,earL:U,earR:C,oledFace:P,oledScreen:I}=i_();y.userData={partId:"oled",step:4,assembledPos:new A(0,0,0),matPos:new A(8.6,1.8,.8),explodeOffset:new A(0,1.5,2)},M.add(y),e.oled=y;const{group:w,beamCone:S}=s_();w.position.set(0,-1.05,.95),w.userData={partId:"ultrasonic",step:4,assembledPos:new A(0,-1.05,.95),matPos:new A(8.6,.8,5),explodeOffset:new A(0,.2,2.8)},M.add(w),e.ultrasonic=w;const L=r_();L.position.set(0,1.96,-.38),L.userData={partId:"touch",step:4,assembledPos:new A(0,1.96,-.38),matPos:new A(4.2,.35,5.4),explodeOffset:new A(0,2.9,1.2)},M.add(L),e.touch=L;const{group:V,fovCone:B,statusLedMat:k,irMat:tt}=c_();V.position.set(0,2.38,.38),V.userData={partId:"camera",step:4,assembledPos:new A(0,2.38,.38),matPos:new A(.2,1,.2),explodeOffset:new A(0,3.2,2.4)};const $=new ye;$.position.set(0,.08,1.05),V.add($),M.add(V),e.camera=V,t.add(M);const{group:ot,ledMat:Y}=o_();ot.userData={partId:"audio_led",step:4,assembledPos:new A(0,0,0),matPos:new A(3.8,.55,1.4),explodeOffset:new A(0,1.9,0)},t.add(ot),e.audio_led=ot;const{group:mt,holder:yt,cells:At,buckGroup:Ht,swGroup:te,swKnob:J}=a_();mt.userData={partId:"power",step:3,assembledPos:new A(0,0,0),matPos:new A(-2,1,-5),explodeOffset:new A(0,3.4,-.8)},t.add(mt),e.power=mt;const{wiresGroup:lt,wireGroups:Ct}=l_();lt.userData={partId:"wires",step:3,assembledPos:new A(0,0,0),matPos:new A(-8.4,.3,6.2),explodeOffset:new A(0,2.2,0)},t.add(lt),e.wires=lt;const ut=jg();ut.userData={partId:"shell",step:4,isShell:!0,assembledPos:new A(0,0,0),matPos:new A(0,0,0),explodeOffset:new A(0,4.2,0)},t.add(ut),e.shell=ut,i.traverse(z=>{z.isMesh&&z.material&&(z.userData.origMat={opacity:z.material.opacity??1,transparent:!!z.material.transparent,emissive:z.material.emissive?z.material.emissive.clone():null,emissiveIntensity:z.material.emissiveIntensity??0})});let Dt=0;const St={bodyY:Xe,bodyPitch:0,bodyRoll:0,bodyYaw:0,tailWag:0,headPitch:0,headYaw:0,earWiggle:0,joints:{fl:{hipRad:0,kneeRad:0},fr:{hipRad:0,kneeRad:0},rl:{hipRad:0,kneeRad:0},rr:{hipRad:0,kneeRad:0}}};function Gt(z){p.visible=z==="stm32",T.visible=z==="esp32"}function Qt(z){Y.emissive.setHex(z?16722474:0),Y.emissiveIntensity=z?2:0}function et(z,K=120){if(S.visible=z,z){const E=Math.max(4,Math.min(28,K*.42));S.scale.set(E/22,E/22,E/22)}}function dt(z,K=!1){B.visible=z,B.material.color.setHex(K?3126159:16633954),B.material.opacity=K?.2:.14,k.color.setHex(K?3126159:16171079),k.emissive.setHex(K?3126159:16171079),k.emissiveIntensity=K?1.8:.85,tt.emissiveIntensity=z||K?1.35:.45}let R=null;function It(z){z?(R={fov:B.visible,beam:S.visible},B.visible=!1,S.visible=!1):R&&(B.visible=R.fov,S.visible=R.beam,R=null)}function at(z,K=.016,E=!1){const x=E?1:1-Math.exp(-12*Math.max(.001,K));St.bodyY=Je(St.bodyY,z.bodyY,x),St.bodyPitch=Je(St.bodyPitch,z.bodyPitch,x),St.bodyRoll=Je(St.bodyRoll,z.bodyRoll,x),St.bodyYaw=Je(St.bodyYaw,z.bodyYaw,x),St.tailWag=Je(St.tailWag,z.tailWag,x),St.headPitch=Je(St.headPitch,z.headPitch,x),St.headYaw=Je(St.headYaw,z.headYaw,x),St.earWiggle=Je(St.earWiggle,z.earWiggle,x),t.position.y=St.bodyY,t.rotation.set(St.bodyPitch,St.bodyYaw,St.bodyRoll),s.rotation.z=St.tailWag,M.rotation.set(St.headPitch,St.headYaw,0),U.rotation.z=-.24-St.earWiggle,C.rotation.z=.24+St.earWiggle;for(const[Z,q]of Object.entries(z.joints)){const vt=u[Z],ft=St.joints[Z];!vt||!ft||(ft.hipRad=Je(ft.hipRad,q.hipRad,x),ft.kneeRad=Je(ft.kneeRad,q.kneeRad,x),vt.thighGroup.rotation.x=ft.hipRad,vt.shinGroup.rotation.x=ft.kneeRad)}i.updateMatrixWorld(!0);const N=new A;let H=1/0;for(const Z of Object.values(u))N.set(0,-4.6,.14),Z.shinGroup.localToWorld(N),N.y<H&&(H=N.y),N.set(0,-Ln-.55,0),Z.thighGroup.localToWorld(N),N.y<H&&(H=N.y);N.set(0,-.95,0),t.localToWorld(N),N.y<H&&(H=N.y),Number.isFinite(H)&&H<.02&&(t.position.y+=.02-H)}function it(){n.rotation.set(0,0,0),r.forEach(z=>z.position.x=z.userData.baseX),o.forEach(z=>z.position.y=z.userData.baseY),a.forEach(z=>{z.position.y=z.userData.baseY,z.rotation.y=0}),h.forEach(z=>z.position.x=z.userData.baseX);for(const z of Object.values(u))z.hipPivot.position.x=z.hipPivot.userData.baseX,z.shinGroup.position.x=z.shinGroup.userData.baseX;f.rotation.set(0,0,0),g.forEach(z=>{z.position.y=z.userData.baseY,z.rotation.y=0}),m.rotation.set(0,Math.PI/2,0),yt.position.y=yt.userData.baseY,At.forEach(z=>z.position.y=z.userData.baseY),Ht.position.y=Ht.userData.baseY,te.position.y=te.userData.baseY,J.position.z=.18;for(const z of Object.values(Ct))z.traverse(K=>{K.userData.isWireTube&&K.geometry&&K.geometry.setDrawRange(0,1/0),K.userData.plugRole&&K.scale.setScalar(1)})}function nt({stepNum:z,isMatLayout:K,explodeAmt:E,highlightPartId:x,highlightWireId:N,animPhase:H,isPlaying:Z=!1,shellXray:q=!1,dt:vt=.016}){const ft=1-Math.exp(-8.5*Math.max(.001,vt));if(Dt=Je(Dt,E,ft),it(),K){t.position.set(0,0,0),t.rotation.set(0,0,0),M.position.set(0,0,0),M.rotation.set(0,0,0),s.rotation.set(0,0,0);for(const xt of Object.values(u))xt.thighGroup.rotation.set(0,0,0),xt.shinGroup.rotation.set(0,0,0)}else M.position.set(0,1.45,6.4);for(const[xt,Pt]of Object.entries(e)){const Vt=Pt.userData;if(K)Pt.visible=!Vt.isShell,Pt.position.copy(Vt.matPos);else{Pt.visible=Vt.step<=z;const D=Vt.assembledPos.clone().addScaledVector(Vt.explodeOffset,Dt);Pt.position.copy(D)}}let bt=-1,jt=null,ct=null,Rt=null;if(!K&&(Z||H<.999)){const xt=Qi(H);if(z===2){const Pt=Xn(ge(xt,0,.22));n.position.y+=(1-Pt)*2.8,r.forEach(st=>{st.position.x=st.userData.baseX+st.userData.side*(1-Pt)*1.6});const Vt=ge(xt,.16,.42);o.forEach((st,ht)=>{const Bt=Rn(ge(Vt,ht*.05,ht*.05+.45));st.position.y=st.userData.baseY+(1-Bt)*2.2}),a.forEach((st,ht)=>{const Bt=Xn(ge(Vt,ht*.05+.12,ht*.05+.55));st.position.y=st.userData.baseY+(1-Bt)*2.4,st.rotation.y=(1-Bt)*Math.PI*2});const D=ge(xt,.36,.62);h.forEach((st,ht)=>{const Bt=Rn(ge(D,ht*.12,ht*.12+.5));st.position.x=st.userData.baseX+st.userData.side*(1-Bt)*2.4});const _t=ge(xt,.56,.82),G=ge(xt,.72,.96);Object.values(u).forEach((st,ht)=>{const Bt=Rn(ge(_t,ht*.12,ht*.12+.52));st.hipPivot.position.x=st.hipPivot.userData.baseX+st.hipPivot.userData.side*(1-Bt)*2.5;const le=Rn(ge(G,ht*.12,ht*.12+.52));st.shinGroup.position.x=st.shinGroup.userData.baseX+st.shinGroup.userData.side*(1-le)*2});const j=ge(xt,.88,1);j>0&&(Rt={flex:Math.sin(j*Math.PI*2)*.12}),bt=xt<.38?0:xt<.65?1:2}else if(z===3){const Pt=Xn(ge(xt,0,.25));f.position.y+=(1-Pt)*2.8,f.rotation.x=(1-Pt)*.18;const Vt=Rn(ge(xt,.18,.44));m.position.y+=(1-Vt)*3;const D=Xn(ge(xt,.34,.56));yt.position.y=yt.userData.baseY+(1-D)*2.5,At.forEach((ht,Bt)=>{const le=Rn(ge(xt,.42+Bt*.08,.62+Bt*.08));ht.position.y=ht.userData.baseY+(1-le)*2.2});const _t=Xn(ge(xt,.48,.68));Ht.position.y=Ht.userData.baseY+(1-_t)*2;const G=bc(ge(xt,.64,.78));J.position.z=Je(-.22,.18,G);const j=ge(xt,.62,1),st=["wire_i2c_driver","wire_i2c_oled","wire_us","wire_touch","wire_buzzer","wire_led","wire_power"];if(j>0){const ht=1/st.length,Bt=Math.min(st.length-1,Math.floor(j/ht));jt=st[Bt],st.forEach((le,Ae)=>{const ne=Ct[le];if(!ne)return;const Pe=Qi((j-Ae*ht)/ht),en=bc(Pe);ne.traverse(nn=>{if(nn.userData.isWireTube&&nn.geometry){const Us=Math.floor(nn.userData.fullDrawCount*en);nn.geometry.setDrawRange(0,Us)}nn.userData.plugRole==="start"?nn.scale.setScalar(Pe>.02?Math.min(1,Pe*6):.001):nn.userData.plugRole==="end"&&nn.scale.setScalar(Pe>.82?Math.min(1,(Pe-.82)*6):.001)})})}bt=xt<.28?0:xt<.56?1:2}else if(z===4){const Pt=Rn(ge(xt,0,.28));y.position.z+=(1-Pt)*2.8,U.rotation.z=-.24-Math.sin(Pt*Math.PI)*.2,C.rotation.z=.24+Math.sin(Pt*Math.PI)*.2;const Vt=Rn(ge(xt,.22,.44));w.position.z+=(1-Vt)*2.4;const D=Xn(ge(xt,.36,.54));L.position.y+=(1-D)*2.2;const _t=Rn(ge(xt,.46,.72));V.position.y+=(1-_t)*3,V.position.z+=(1-_t)*1.4;const G=Xn(ge(xt,.68,.9));ut.position.y+=(1-G)*4.2;const j=Xn(ge(xt,.6,.85));ot.position.y+=(1-j)*1.8,xt>.72&&(ct=!0);const st=ge(xt,.76,1);st>0&&(Rt={headYaw:Math.sin(st*Math.PI*2)*.34,tailWag:Math.sin(st*Math.PI*5)*.45}),bt=xt<.45?0:xt<.72?1:2}}const kt=N||jt,Wt=!!x,Tt=!!kt;for(const[xt,Pt]of Object.entries(e)){if(xt==="wires"&&Tt)continue;const Vt=Wt&&xt===x,D=Wt&&!Vt||Tt,_t=Pt.userData.isShell&&q;Pt.traverse(G=>{if(!G.isMesh||!G.userData.origMat||G===S||G===B||G===I)return;const j=G.userData.origMat;_t?(G.material.transparent=!0,G.material.opacity=.24,G.material.depthWrite=!1,G.material.emissive&&(G.material.emissiveIntensity=0)):D?(G.material.transparent=!0,G.material.opacity=.22,G.material.depthWrite=!0,G.material.emissive&&(G.material.emissiveIntensity=0)):(G.material.transparent=j.transparent,G.material.opacity=j.opacity,G.material.depthWrite=!0,G.material.emissive&&(G.material.emissive.copy(Vt?new qt(16633954):j.emissive),G.material.emissiveIntensity=Vt?.35:j.emissiveIntensity))})}if(z===3&&(Z||H<.999)&&H<.4){const xt=Math.min(3,Math.floor(H/.4*4));v.forEach((Pt,Vt)=>{Pt.traverse(D=>{D.isMesh&&D.material&&D.material.emissive&&(D.material.emissive.setHex(Vt===xt?16633954:0),D.material.emissiveIntensity=Vt===xt?.5:0)})})}for(const[xt,Pt]of Object.entries(Ct)){const Vt=!Tt||xt===kt;Pt.traverse(D=>{!D.isMesh||!D.userData.origMat||(D.material.transparent=!Vt,D.material.opacity=Vt?1:.14,D.material.emissive&&(D.material.emissive.setHex(Tt&&xt===kt?16633954:0),D.material.emissiveIntensity=Tt&&xt===kt?.55:0))})}return{activeTaskIndex:bt,activeAutoWireId:jt,stepSelfTestLed:ct,stepSelfTestPose:Rt}}return{root:i,bodyRoot:t,partGroups:e,cameraGroup:V,fpvAnchor:$,oledFace:P,setBoard:Gt,setLedState:Qt,setBeamVisible:et,setFovVisible:dt,setConesTemporaryHidden:It,applyPose:at,applyBuildState:nt}}const li=55,Ca=[{kind:"bottle",x:-4.2,z:22,r:2.2,h:10.6,color:"#58b4d1",label:"瓶子"},{kind:"cup",x:4.5,z:21,r:2.8,h:5.8,rot:-.55,color:"#f4f1ea",label:"杯子"},{kind:"bottle_wine",x:-19,z:14,r:1.9,h:11.4,color:"#2b6e44",label:"酒瓶"},{kind:"chair",x:-22,z:25.5,w:8.5,d:8.5,h:12.6,rot:.72,color:"#c48a4e",label:"椅子"},{kind:"car",x:23,z:22.5,w:7.4,d:14.5,h:5.6,rot:-1.88,color:"#c83430",label:"汽车"},{kind:"table",x:0,z:-24,w:15,d:10,h:8.4,rot:.08,color:"#b8834b",label:"餐桌"}];function d_(){const i=document.createElement("canvas");i.width=256,i.height=96;const t=i.getContext("2d");t.fillStyle="#f8f6ee",t.fillRect(0,0,256,96),t.fillStyle="#1e3a5c",t.fillRect(0,0,256,16),t.fillRect(0,80,256,16),t.fillStyle="#3b82b6",t.fillRect(16,30,120,12),t.fillStyle="#8cb4d0",t.fillRect(16,50,88,7),t.fillRect(16,62,68,7),t.fillStyle="#e6b843",t.beginPath(),t.arc(204,48,18,0,Math.PI*2),t.fill();const e=new os(i);return e.colorSpace=Re,e}function Ec(i,t,e,n=!1){const s=new Xt,r=new Ya({color:e,roughness:.14,metalness:.06,transparent:!0,opacity:n?.92:.78,clearcoat:.9,clearcoatRoughness:.12}),o=n?[new Q(0,0),new Q(i,0),new Q(i*1.02,t*.56),new Q(i*.92,t*.64),new Q(i*.42,t*.74),new Q(i*.34,t*.94),new Q(i*.38,t*.96),new Q(i*.34,t),new Q(0,t)]:[new Q(0,0),new Q(i*.96,0),new Q(i,t*.08),new Q(i,t*.58),new Q(i*.94,t*.66),new Q(i*.55,t*.78),new Q(i*.34,t*.85),new Q(i*.34,t*.95),new Q(0,t*.95)],a=new wt(new Hr(o,32),r);if(a.castShadow=!0,a.receiveShadow=!0,s.add(a),!n){const d=new zt({color:3907010,roughness:.25,transparent:!0,opacity:.52}),u=new wt(new un(i*.88,i*.88,t*.52,24),d);u.position.y=t*.265,s.add(u)}const l=new zt({map:d_(),roughness:.68,metalness:0}),c=new wt(new un(i+.05,i+.05,t*.24,28,1,!0),l);c.position.y=n?t*.3:t*.36,s.add(c);const h=new wt(new un(i*.39,i*.39,t*.095,24),new zt({color:n?6035995:1454676,roughness:.36}));return h.position.y=n?t*.96:t*.955,h.castShadow=!0,s.add(h),s}function wh(i,t){const e=new Xt,n=new Ya({color:16250093,roughness:.18,metalness:.04,clearcoat:.8,clearcoatRoughness:.15}),s=new wt(new un(i*1.48,i*1,.42,32),n);s.position.y=.21,s.castShadow=!0,s.receiveShadow=!0,e.add(s);const r=[new Q(0,.38),new Q(i*.82,.38),new Q(i*.96,t*.55),new Q(i,t),new Q(i*.88,t),new Q(i*.84,t*.55),new Q(i*.72,.72),new Q(0,.72)],o=new wt(new Hr(r,32),n);o.castShadow=!0,o.receiveShadow=!0,e.add(o);const a=new wt(new un(i*.86,i*.86,.18,28),new zt({color:3875090,roughness:.18}));a.position.y=t-.55,e.add(a);const l=new wt(new Dr(i*.99,.09,10,32),new zt({color:1981020,roughness:.35}));l.rotation.x=Math.PI/2,l.position.y=t-.1,e.add(l);const c=new wt(new Dr(t*.3,.34,14,28,Math.PI*1.15),n);return c.rotation.z=-Math.PI*.57,c.position.set(i*.92,t*.54,0),c.castShadow=!0,e.add(c),e}function u_(){const i=new Xt,t=new zt({color:13143376,roughness:.52}),e=new zt({color:10184756,roughness:.58}),n=6,s=6.4,r=6;for(const[c,h]of[[-2.7,-2.5],[2.7,-2.5],[-2.7,2.5],[2.7,2.5]]){const d=new wt(new Ue(.68,n,.68,2,.1),e);d.position.set(c,n/2,h),d.castShadow=!0,d.receiveShadow=!0,i.add(d)}for(const c of[-2.5,2.5]){const h=new wt(new Ue(5.2,.38,.38,1,.06),e);h.position.set(0,1.9,c),i.add(h)}const o=new wt(new Ue(s,.58,r,2,.14),t);o.position.y=n+.25,o.castShadow=!0,o.receiveShadow=!0,i.add(o);for(const c of[-2.7,2.7]){const h=new wt(new Ue(.66,6.4,.66,2,.1),t);h.position.set(c,n+3.5,-2.6),h.castShadow=!0,i.add(h)}const a=new wt(new Ue(6.2,.9,.62,2,.14),t);a.position.set(0,n+6.4,-2.6),a.castShadow=!0,i.add(a);const l=new wt(new Ue(5.2,.5,.44,1,.08),e);l.position.set(0,n+2.1,-2.6),i.add(l);for(const c of[-1.4,0,1.4]){const h=new wt(new Ue(.45,4.1,.34,1,.06),t);h.position.set(c,n+4.2,-2.6),h.castShadow=!0,i.add(h)}return i}function f_(){const i=new Xt,t=new Ya({color:13381164,roughness:.24,metalness:.42,clearcoat:.95,clearcoatRoughness:.12}),e=new zt({color:1451062,roughness:.08,metalness:.85}),n=new zt({color:1448223,roughness:.85}),s=new zt({color:14278888,roughness:.22,metalness:.88}),r=new wt(new Ue(6.8,2.2,13.8,3,.55),t);r.position.y=2.05,r.castShadow=!0,r.receiveShadow=!0,i.add(r);const o=new wt(new Ue(5.8,2.1,6.8,3,.6),t);o.position.set(0,3.85,-.5),o.castShadow=!0,i.add(o);const a=new wt(new tn(5.1,1.65,.2),e);a.position.set(0,3.7,2.9),a.rotation.x=-.35;const l=new wt(new tn(5,1.55,.2),e);l.position.set(0,3.65,-3.9),l.rotation.x=.38,i.add(a,l);for(const u of[-1,1]){const f=new wt(new tn(.16,1.35,5.2),e);f.position.set(u*2.86,3.85,-.5),i.add(f)}for(const[u,f]of[[-3.35,4.1],[3.35,4.1],[-3.35,-4.1],[3.35,-4.1]]){const g=new wt(new un(1.42,1.42,.95,24),n);g.rotation.z=Math.PI/2,g.position.set(u,1.42,f),g.castShadow=!0;const v=new wt(new un(.86,.86,1,18),s);v.rotation.z=Math.PI/2,v.position.set(u,1.42,f),i.add(g,v)}const c=new zt({color:16775388,emissive:16770206,emissiveIntensity:1.8});for(const u of[-2.2,2.2]){const f=new wt(new Ue(1.25,.6,.26,1,.1),c);f.position.set(u,2.15,6.86),i.add(f)}const h=new wt(new Ue(2.6,.72,.2,1,.08),n);h.position.set(0,1.72,6.86),i.add(h);const d=new zt({color:16726832,emissive:16722464,emissiveIntensity:1.2});for(const u of[-2.3,2.3]){const f=new wt(new Ue(1.2,.52,.22,1,.08),d);f.position.set(u,2.25,-6.86),i.add(f)}return i}function p_(){const i=new Xt,t=new zt({color:12749394,roughness:.56}),e=new zt({color:9396274,roughness:.6}),n=7.4;for(const[o,a]of[[-6.2,-4],[6.2,-4],[-6.2,4],[6.2,4]]){const l=new wt(new Ue(.85,n,.85,2,.12),e);l.position.set(o,n/2,a),l.castShadow=!0,l.receiveShadow=!0,i.add(l)}const s=new wt(new Ue(14.8,.85,9.8,2,.2),t);s.position.y=n+.4,s.castShadow=!0,s.receiveShadow=!0,i.add(s);const r=wh(1.5,3.2);return r.position.set(-2.5,n+.82,.8),r.rotation.y=.5,i.add(r),i}function m_(i){let t;if(i.kind==="bottle")t=Ec(i.r,i.h,i.color,!1);else if(i.kind==="bottle_wine")t=Ec(i.r,i.h,i.color,!0);else if(i.kind==="cup")t=wh(i.r,i.h);else if(i.kind==="chair")t=u_();else if(i.kind==="car")t=f_();else if(i.kind==="table")t=p_();else{t=new Xt;const e=new wt(new Ue(i.w||6,i.h||6,i.d||6,3,.5),new zt({color:i.color||"#d49a5a",roughness:.58}));e.position.y=(i.h||6)/2,t.add(e)}return t.rotation.y=i.rot||0,t.position.set(i.x,0,i.z),t}const Mr=new Uint8ClampedArray(256);for(let i=0;i<256;i++)Mr[i]=Math.min(255,Math.round(Math.pow(i/255,1/2.2)*255));function g_(i,t){const e=new uh,n=new qt(16184296),s=new qt(725536);e.background=n.clone(),e.fog=new Ga(16184296,85,190);const r=new ke(40,1,.5,400);r.position.set(16,15,22);const o=640,a=400,l=new ke(50,o/a,.35,150),c=new Kn(o,a),h=new Uint8Array(o*a*4);let d=null;const u=new W0({antialias:!0,powerPreference:"high-performance"});u.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),u.shadowMap.enabled=!0,u.shadowMap.type=Nc,u.toneMapping=Oc,u.toneMappingExposure=1.05,i.appendChild(u.domElement);const f=new Sa(u);e.environment=f.fromScene(new Xg,.04).texture,e.environmentIntensity=.62;const g=new Dg(r,u.domElement);g.enableDamping=!0,g.dampingFactor=.08,g.maxPolarAngle=Math.PI/2-.04,g.minDistance=8,g.maxDistance=95,g.target.set(0,3.2,0);const v={active:!1,pos:new A,target:new A};g.addEventListener("start",()=>{v.active=!1});const m=new bg(16776693,14209214,.9);e.add(m);const p=new Do(16775402,1.45);p.position.set(22,38,24),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),p.shadow.camera.near=5,p.shadow.camera.far=120,p.shadow.camera.left=-45,p.shadow.camera.right=45,p.shadow.camera.top=45,p.shadow.camera.bottom=-45,p.shadow.bias=-5e-4,e.add(p);const T=new Do(15660543,.42);T.position.set(-20,18,-18),e.add(T);const M=new Do(10207487,0);M.position.set(-18,22,32),e.add(M);const y=new wg(16774107,0,68,Math.PI/3.8,.52,1.05);y.castShadow=!1;const U=new ye;e.add(y,U),y.target=U;const C=new ss(320,320),P=new zt({color:16052452,roughness:.92,metalness:0}),I=new wt(C,P);I.rotation.x=-Math.PI/2,I.receiveShadow=!0,e.add(I);const w=new xc(240,48,14736075,15328470);w.position.y=.01,e.add(w);const S=new xc(240,48,2504788,1582394);S.position.y=.012,S.visible=!1,e.add(S);const L=new wt(new tn(30,.16,20),new zt({map:$g(),roughness:.78}));L.position.set(0,.08,0),L.receiveShadow=!0,e.add(L);const V=new Xt,B=[];for(const it of Ca){const nt=m_(it);V.add(nt),nt.traverse(z=>{z.isMesh&&B.push(z)})}V.visible=!1,e.add(V);const k=h_();e.add(k.root);let tt=!1,$=!1;function ot(){$&&tt?(e.background.copy(s),e.fog.color.copy(s),m.color.setHex(8956124),m.groundColor.setHex(1450032),m.intensity=.44,p.intensity=.28,T.intensity=.2,M.intensity=.48,e.environmentIntensity=.24,P.color.setHex(1449259),w.visible=!1,S.visible=!0,y.intensity=115,u.toneMappingExposure=1.1):(e.background.copy(n),e.fog.color.copy(n),m.color.setHex(16776693),m.groundColor.setHex(14209214),m.intensity=.9,p.intensity=1.45,T.intensity=.42,M.intensity=0,e.environmentIntensity=.62,P.color.setHex(16052452),w.visible=!0,S.visible=!1,y.intensity=0,u.toneMappingExposure=1.05)}function Y(it){tt=!!it,ot()}const mt=new Map;function yt(it,nt,z){if(!t)return;if(!nt){t.innerHTML="",mt.clear();return}const K=i.clientWidth,E=i.clientHeight;if(!(K===0||E===0))for(const x of it){const N=k.partGroups[x.id];if(!N)continue;let H=mt.get(x.id);H||(H=document.createElement("button"),H.type="button",H.className="mat-label",H.textContent=x.matLabel,H.dataset.partId=x.id,t.appendChild(H),mt.set(x.id,H));const Z=new A;N.getWorldPosition(Z),Z.y+=1.4,Z.project(r);const q=(Z.x*.5+.5)*K,vt=(-Z.y*.5+.5)*E,ft=Z.z<1&&q>28&&q<K-28&&vt>26&&vt<E-24;H.style.display=ft?"block":"none",H.style.left=`${q}px`,H.style.top=`${vt}px`,H.classList.toggle("is-active",z===x.id)}}function At(it){$=!!it,L.visible=!it,V.visible=it,it||(k.root.position.set(0,0,0),k.root.rotation.set(0,0,0)),ot()}const Ht={parts:{pos:[0,26,17],target:[0,.5,0]},chassis:{pos:[15.5,11.5,18],target:[0,3.6,.2]},electronics:{pos:[13,14.5,13.5],target:[0,5.2,.6]},vision:{pos:[14.5,11.8,22.5],target:[0,6.2,8.2]},deploy:{pos:[15.5,12.2,23.5],target:[0,5.8,7.2]}};function te(it,nt=null,z=null,K=!1){let E,x;if(nt&&k.partGroups[nt]){const N=new A;k.partGroups[nt].getWorldPosition(N),E=N,x=new A(N.x+11,N.y+8,N.z+13)}else if(it==="mat")E=new A(0,.5,0),x=new A(0,26,17);else if(it==="arena"){const N=k.root.position.x,H=k.root.position.z;E=new A(N,4.2,H+10),x=new A(N+22,17,H-15)}else z&&Ht[z]?(E=new A(...Ht[z].target),x=new A(...Ht[z].pos)):(E=new A(0,4.2,.5),x=new A(16,14,19));K?(v.active=!1,g.target.copy(E),r.position.copy(x)):(v.target.copy(E),v.pos.copy(x),v.active=!0)}function J(it){if(!it)return;const nt=k.root.position.x,z=k.root.position.z,K=k.root.rotation.y,E=nt-Math.sin(K)*22,x=z-Math.cos(K)*22;r.position.lerp(new A(E,15,x),.08),g.target.lerp(new A(nt+Math.sin(K)*8,4.5,z+Math.cos(K)*8),.14)}const lt=new A,Ct=new jn,ut=new A,Dt=new A;function St(){k.root.updateMatrixWorld(!0),k.fpvAnchor.getWorldPosition(lt),k.cameraGroup.getWorldQuaternion(Ct),ut.set(0,-.14,1).applyQuaternion(Ct).normalize(),Dt.copy(lt).addScaledVector(ut,18),y.position.copy(lt),U.position.copy(Dt),l.position.copy(lt),l.lookAt(Dt)}function Gt(it){if(!it)return;St();const nt=u.getRenderTarget(),z=u.toneMapping;k.setConesTemporaryHidden(!0),u.toneMapping=Nn,u.setRenderTarget(c),u.render(e,l),u.readRenderTargetPixels(c,0,0,o,a,h),u.setRenderTarget(nt),u.toneMapping=z,k.setConesTemporaryHidden(!1),it.width!==o&&(it.width=o),it.height!==a&&(it.height=a);const K=it.getContext("2d");d||(d=K.createImageData(o,a));const E=d.data;for(let x=0;x<a;x++){const N=(a-1-x)*o*4,H=x*o*4;for(let Z=0;Z<o*4;Z+=4){const q=N+Z,vt=H+Z;E[vt]=Mr[h[q]],E[vt+1]=Mr[h[q+1]],E[vt+2]=Mr[h[q+2]],E[vt+3]=255}}K.putImageData(d,0,0)}const Qt=new Rg;function et(it=0){const nt=k.root.rotation.y+it,z=new A(Math.sin(nt),0,Math.cos(nt)).normalize(),K=new A(k.root.position.x+z.x*7.2,4.5,k.root.position.z+z.z*7.2);Qt.set(K,z),Qt.far=140;const E=Qt.intersectObjects(B,!1);let x=140;if(E.length>0&&(x=Math.min(x,E[0].distance)),Math.abs(z.x)>1e-4){const N=((z.x>0?li:-li)-K.x)/z.x;N>0&&(x=Math.min(x,N))}if(Math.abs(z.z)>1e-4){const N=((z.z>0?li:-li)-K.z)/z.z;N>0&&(x=Math.min(x,N))}return Math.max(2,x)}function dt(it,nt){if(Math.abs(it)>li-8||Math.abs(nt)>li-8)return!0;const z=6.8;for(const K of Ca){const E=K.r?K.r:Math.max(K.w,K.d)*.46;if(Math.hypot(it-K.x,nt-K.z)<z+E)return!0}return!1}function R(){const it=i.clientWidth,nt=i.clientHeight;it<=0||nt<=0||(r.aspect=it/nt,r.updateProjectionMatrix(),u.setSize(it,nt,!1))}new ResizeObserver(R).observe(i),R();function at(it=.016){if(v.active){const nt=1-Math.exp(-6.5*Math.max(.001,it));r.position.lerp(v.pos,nt),g.target.lerp(v.target,nt),r.position.distanceTo(v.pos)<.08&&g.target.distanceTo(v.target)<.08&&(v.active=!1)}St(),g.update(),u.render(e,r)}return{scene:e,camera:r,controls:g,dog:k,setMode:At,setNightMode:Y,frameCamera:te,updateChaseCamera:J,renderFpvToCanvas:Gt,measureDistanceCm:et,checkCollision:dt,syncMatLabels:yt,render:at}}function __(i,{dogX:t,dogZ:e,dogYaw:n,obstacles:s,arenaHalfSize:r}){if(!i)return;const o=i.getContext("2d"),a=i.width,l=i.height;o.clearRect(0,0,a,l),o.fillStyle="#f8f5ea",o.fillRect(0,0,a,l),o.strokeStyle="#e4dfd1",o.lineWidth=1;const c=a/8;for(let f=1;f<8;f++)o.beginPath(),o.moveTo(f*c,0),o.lineTo(f*c,l),o.stroke(),o.beginPath(),o.moveTo(0,f*c),o.lineTo(a,f*c),o.stroke();const h=f=>(f+r)/(r*2)*a;for(const f of s){const g=h(f.x),v=h(f.z);if(o.fillStyle=f.color||"#d59f63",f.kind==="cylinder"){const m=f.r/(r*2)*a;o.beginPath(),o.arc(g,v,Math.max(4,m),0,Math.PI*2),o.fill()}else{const m=f.w/(r*2)*a,p=f.d/(r*2)*l;o.save(),o.translate(g,v),o.rotate(-(f.rot||0)),o.fillRect(-m/2,-p/2,m,p),o.restore()}}const d=h(t),u=h(e);o.save(),o.translate(d,u),o.rotate(-n),o.fillStyle="rgba(235, 112, 82, 0.22)",o.beginPath(),o.moveTo(0,4),o.lineTo(-10,26),o.lineTo(10,26),o.closePath(),o.fill(),o.fillStyle="#1e3a5c",o.beginPath(),o.roundRect(-6,-8,12,16,3),o.fill(),o.fillStyle="#fdd062",o.beginPath(),o.arc(0,6,4,0,Math.PI*2),o.fill(),o.restore()}let Ni=null;function v_(){if(!Ni&&typeof window<"u"){const i=window.AudioContext||window.webkitAudioContext;i&&(Ni=new i)}return Ni&&Ni.state==="suspended"&&Ni.resume().catch(()=>{}),Ni}function Ir(i=880,t=.09,e="sine",n=.08){const s=v_();if(!s)return;const r=s.currentTime,o=s.createOscillator(),a=s.createGain();o.type=e,o.frequency.setValueAtTime(i,r),a.gain.setValueAtTime(n,r),a.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(a),a.connect(s.destination),o.start(r),o.stop(r+t+.02)}function Nr(i=!0){i&&(Ir(980,.07,"triangle",.07),setTimeout(()=>Ir(1320,.09,"triangle",.07),75))}function Th(i=!0){i&&Ir(620,.11,"square",.05)}function Ah(i=!0){if(!i)return;[659,784,987,1318].forEach((e,n)=>{setTimeout(()=>Ir(e,.08,"triangle",.065),n*95)})}const x_=[["measure","way_clear"],["way_clear","drive_on"],["way_clear","stop_beep"],["stop_beep","stuck_check"],["stuck_check","back_off"],["stuck_check","look_around"],["look_around","room_to_turn"],["room_to_turn","back_again"],["room_to_turn","pick_clear_side"]];function y_(i,t,e="zh",n=!1){const s=e==="zh",r=Object.fromEntries(wr.map(l=>[l.id,l])),o=x_.map(([l,c])=>{const h=r[l],d=r[c],u=h.x+56,f=h.y+20,g=d.x+56,v=d.y+20;return`<line x1="${u}" y1="${f}" x2="${g}" y2="${v}" stroke="#b9b29f" stroke-width="2" />`}).join(""),a=wr.map(l=>{const c=i===l.id,h=t===l.id,d=s?l.labelZh:l.labelEn;let u="#faf7ee",f="#cfc7b2",g="#1a2440";l.type==="start"?(u="#1e3a5c",f="#1e3a5c",g="#ffffff"):l.type==="decision"&&(u="#ffd977",f="#e0a928",g="#2b2611"),c&&(f="#1f9a78",l.type==="action"&&(u="#e8f7f1")),h&&(f="#0e1932");const v=l.x+56,m=l.y+20,p=l.type==="decision"?`<polygon points="${v},${m-22} ${v+58},${m} ${v},${m+22} ${v-58},${m}" fill="${u}" stroke="${f}" stroke-width="${c||h?3:1.6}" />`:`<rect x="${l.x}" y="${l.y}" width="112" height="40" rx="${l.type==="start"?20:8}" fill="${u}" stroke="${f}" stroke-width="${c||h?3:1.6}" />`;return`
      <g class="flow-node ${c?"is-active":""} ${h?"is-selected":""}" data-flow-id="${l.id}" style="cursor:${n?"default":"pointer"}">
        ${p}
        <text x="${v}" y="${m+4}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${g}" font-family="'Roboto Condensed','Noto Sans SC',sans-serif">${d}</text>
      </g>
    `}).join("");return`<svg viewBox="0 -10 980 205" class="flow-svg" xmlns="http://www.w3.org/2000/svg">${o}${a}</svg>`}const M_="modulepreload",S_=function(i,t){return new URL(i,t).href},wc={},b_=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let o=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=o(e.map(h=>{if(h=S_(h,n),h in wc)return;wc[h]=!0;const d=h.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(!!n)for(let v=a.length-1;v>=0;v--){const m=a[v];if(m.href===h&&(!d||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const g=document.createElement("link");if(g.rel=d?"stylesheet":M_,d||(g.as="script"),g.crossOrigin="",g.href=h,c&&g.setAttribute("nonce",c),document.head.appendChild(g),d)return new Promise((v,m)=>{g.addEventListener("load",v),g.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})},Ra=["自行车","船","瓶子","公交车","汽车","猫","椅子","杯子","狗","摩托车","人","餐桌"],Le=256,Tc=.75;function Pa(i){return new URL(i,window.location.href).href}const E_={B:"快速 (B)",auto:"自动路由",C:"高精度 (U-Net+B/C)"};function w_(){if(typeof Worker!="function"||typeof OffscreenCanvas!="function"||typeof createImageBitmap!="function")return null;let i;try{i=new Worker(Pa("./workbench/detection-live-worker.js?v=detection-8"),{type:"module"})}catch{return null}let t=0,e=null,n=!1,s=!1,r=null;function o(a,l){if(!e)return;const{resolve:c,reject:h,timer:d}=e;e=null,clearTimeout(d),a?h(a):c(l)}return i.onmessage=({data:a})=>{(e==null?void 0:e.id)===a.id&&o(a.error?new Error(a.error):null,a.result)},i.onerror=a=>{a.preventDefault(),r=new Error(a.message||"后台检测线程不可用"),o(r)},i.onmessageerror=()=>{r=new Error("后台检测结果读取失败"),o(r)},{async run(a,l="B",c=.25){if(r)throw r;if(n||e||s)return null;s=!0;const h=performance.now();try{const d=await createImageBitmap(a);if(n||r)throw d.close(),r||new DOMException("已停止检测","AbortError");const u=++t,f=await new Promise((M,y)=>{e={id:u,resolve:M,reject:y,timer:setTimeout(()=>o(new Error("后台检测超时")),45e3)};try{i.postMessage({id:u,bitmap:d,requested:l},[d])}catch(U){d.close(),o(U)}}),g=Math.round(performance.now()-h),m=(f.fused||f.raw||[]).filter(M=>M.score>=c),p=f.model||l,T=l==="auto"?`自动 → ${p==="C"?"高精度":"快速"}`:E_[l]||p;return{boxes:m,elapsedMs:g,provider:String(f.provider||"wasm").toUpperCase(),modelUsed:p,modeLabel:T}}finally{s=!1}},close(){n||(n=!0,i.terminate(),o(new DOMException("已停止检测","AbortError")))}}}let ur=null;async function T_(){return ur||(ur=(async()=>{const i=Pa("./workbench/vendor/"),t=await b_(()=>import(`${i}ort.all.min.mjs`),[],import.meta.url);t.env.wasm.wasmPaths=i,t.env.wasm.numThreads=crossOriginIsolated?Math.min(4,navigator.hardwareConcurrency||1):1,t.env.logLevel="error";const e=await fetch(Pa("./workbench/model/nightvision_live.onnx"));if(!e.ok)throw new Error("增强模型加载失败");const n=await e.arrayBuffer(),s=["webgpu","webgl","wasm"];let r=null,o="wasm";for(const a of s){if(a==="webgpu")try{if(!navigator.gpu||!await navigator.gpu.requestAdapter())continue}catch{continue}try{r=await t.InferenceSession.create(n,{executionProviders:[a]}),o=a;break}catch{}}if(!r)throw new Error("无法初始化增强推理会话");return{ort:t,session:r,provider:o}})().catch(i=>{throw ur=null,i})),ur}const Ka=document.createElement("canvas");Ka.width=Le;Ka.height=Le;const Ac=Ka.getContext("2d",{willReadFrequently:!0}),xs=new Float32Array(3*Le*Le);async function A_(i,t){const{ort:e,session:n}=await T_(),s=Le*Le;Ac.drawImage(i,0,0,Le,Le);const r=Ac.getImageData(0,0,Le,Le).data;for(let g=0,v=0;g<s;g++,v+=4)xs[g]=r[v]/255,xs[s+g]=r[v+1]/255,xs[2*s+g]=r[v+2]/255;const o=new e.Tensor("float32",xs,[1,3,Le,Le]);let a,l;try{a=await n.run({photo:o});const g=a.enhanced||a[n.outputNames[0]];l=Float32Array.from(await g.getData())}finally{o.dispose(),a&&Object.values(a).forEach(g=>g.dispose())}const c=i.width,h=i.height;t.width!==c&&(t.width=c),t.height!==h&&(t.height=h);const d=t.getContext("2d",{willReadFrequently:!0});d.drawImage(i,0,0);const u=d.getImageData(0,0,c,h),f=u.data;for(let g=0;g<h;g++){const m=Math.min(Le-1,Math.floor(g/h*Le))*Le;for(let p=0;p<c;p++){const T=Math.min(Le-1,Math.floor(p/c*Le)),M=m+T,y=(g*c+p)*4;for(let U=0;U<3;U++){const C=f[y+U],P=(l[U*s+M]-xs[U*s+M])*255,I=Math.max(0,Math.min(255,Math.round(C+P)));f[y+U]=Math.round((1-Tc)*C+Tc*I)}}}d.putImageData(u,0,0)}const Cc=["#e7c85b","#65dbd4","#c7a8ff","#f6a06a","#79c5ff","#f6a6cb","#9de47c","#e5d5a0","#adbbff","#f08f81","#68dfbf","#9bd3ec"];function C_(i,t,e,n){const s=i.width,r=i.height,o=i.getContext("2d");if(o.clearRect(0,0,s,r),!t||t.length===0)return;const a=s/e,l=r/n,c=Math.max(12,Math.round(s/32));o.font=`700 ${c}px "Microsoft YaHei UI", system-ui, sans-serif`,o.lineWidth=Math.max(2,Math.round(s/240));for(const h of[...t].reverse()){const d=h.x1*a,u=h.y1*l,f=Math.max(6,(h.x2-h.x1)*a),g=Math.max(6,(h.y2-h.y1)*l),v=Cc[h.cls%Cc.length];o.strokeStyle=v,o.strokeRect(d,u,f,g);const m=`${Ra[h.cls]} ${Math.round(h.score*100)}%`,p=Math.min(s,o.measureText(m).width+12),T=c+8,M=Math.max(0,Math.min(d,s-p)),y=Math.max(0,u-T);o.fillStyle=v,o.fillRect(M,y,p,T),o.fillStyle="#0e1932",o.fillText(m,M+6,y+c+2,p-8)}}const Ch="hakimi_vision_state_v3",Sr="./workbench/#detection";function R_(){try{return JSON.parse(localStorage.getItem(Ch)||"{}")}catch{return{}}}const Ui=R_(),_={stepIdx:0,board:"esp32",lang:Ui.lang==="en"?"en":"zh",partDetailId:null,hoveredPartId:null,hoveredWireId:null,isPlaying:!1,playSpeed:1,animPhase:1,exploded:!1,shellXray:!1,showFov:Ui.showFov??!0,nightMode:Ui.nightMode??!0,settingsOpen:!1,flowModalOpen:!1,selectedFlowId:"way_clear",deploy:{status:"idle",models:Object.fromEntries(Fi.map(i=>[i.file,{state:"pending",sizeMB:null}])),logs:[]},vision:{mode:"B",view:"raw",live:!0,running:!1,boxes:[],hasEnhanced:!1,enhancing:!1,summaryText:"",provider:"",lastElapsedMs:0,lastModeLabel:"",lastTargetLabel:"—"},simConfig:{target:"sim",buzzerAudio:Ui.buzzerAudio??!0,showBeam:Ui.showBeam??!1,chaseCam:Ui.chaseCam??!1},drive:{mode:"manual",speedPct:70,pitchDeg:0,action:"stand",ledOn:!1,buzzerOn:!1,mood:"happy",gaitLabel:"STAND",frontDistCm:22,keys:{up:!1,down:!1,left:!1,right:!1},dpad:{throttle:0,turn:0},serialLines:[]}};function Qe(){try{localStorage.setItem(Ch,JSON.stringify({lang:_.lang,buzzerAudio:_.simConfig.buzzerAudio,showBeam:_.simConfig.showBeam,showFov:_.showFov,nightMode:_.nightMode,chaseCam:_.simConfig.chaseCam}))}catch{}}function yn(i){return String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")}function _e(i,t=""){const n=new Date().toTimeString().slice(0,8);_.drive.serialLines.push({ts:n,msg:i,level:t}),_.drive.serialLines.length>60&&_.drive.serialLines.shift();const s=document.getElementById("serial-log");s&&(s.innerHTML=Rh(),s.scrollTop=s.scrollHeight)}function Oi(i,t=""){const n=new Date().toTimeString().slice(0,8);_.deploy.logs.push({ts:n,msg:i,level:t}),_.deploy.logs.length>40&&_.deploy.logs.shift();const s=document.getElementById("deploy-log");s&&(s.innerHTML=Ph(),s.scrollTop=s.scrollHeight)}function Rh(){return _.drive.serialLines.map(i=>`<div class="${i.level==="warn"?"serial-line--warn":i.level==="ok"?"serial-line--ok":""}">[${i.ts}] ${yn(i.msg)}</div>`).join("")}function Ph(){return _.deploy.logs.length===0?`<div>${_.lang==="zh"?"等待部署指令，点击上方按钮校验本地 ONNX 权重…":"Ready. Click Deploy to verify local ONNX weights…"}</div>`:_.deploy.logs.map(i=>`<div class="${i.level==="warn"?"serial-line--warn":i.level==="ok"?"serial-line--ok":""}">[${i.ts}] ${yn(i.msg)}</div>`).join("")}function Oe(){var i;return((i=Hi[_.stepIdx])==null?void 0:i.id)||"parts"}function Lh(){const i=window.location.hash||"#parts",t=Hi.findIndex(e=>e.hash===i);_.stepIdx=t>=0?t:0,_.partDetailId=null,_.hoveredPartId=null,_.hoveredWireId=null,_.isPlaying=!1,_.animPhase=1,_.exploded=!1}Lh();const P_=document.getElementById("app");P_.innerHTML=`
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
`;const Yt=g_(document.getElementById("canvas-wrap"),document.getElementById("label-layer")),Ur=new Vh;_e("Hakimi Vision 3D Simulator ready","ok");_e("Controller: ESP32-WROOM-32 · Inference: Browser ONNX");_e("Night Vision Camera + Head SpotLight mounted","ok");function fn(){const i=Oe()==="arena",t=document.getElementById("fpv-card");if(!t||(t.style.display=i?"block":"none",!i))return;const e=document.getElementById("fpv-title-txt"),n=t.querySelector(".fpv-live-dot"),s=document.getElementById("fpv-tab-raw"),r=document.getElementById("fpv-tab-enh"),o=document.getElementById("fpv-canvas"),a=document.getElementById("fpv-enhanced"),l=document.getElementById("fpv-status"),c=document.getElementById("btn-fpv-quick-detect"),h=document.getElementById("btn-detect-fpv"),d=document.getElementById("vision-summary"),u=document.getElementById("hud-target");e&&(e.textContent=rt(_.lang,"fpvTitle")),n&&n.classList.toggle("is-paused",!_.vision.live),s&&(s.textContent=rt(_.lang,"fpvRaw"),s.classList.toggle("is-active",_.vision.view==="raw")),r&&(r.textContent=rt(_.lang,"fpvEnhanced"),r.disabled=!1,r.classList.toggle("is-active",_.vision.view==="enhanced")),o&&a&&(o.hidden=_.vision.view==="enhanced"&&_.vision.hasEnhanced,a.hidden=!(_.vision.view==="enhanced"&&_.vision.hasEnhanced)),c&&(c.disabled=!1,c.textContent=_.vision.live?rt(_.lang,"fpvQuickDetect"):rt(_.lang,"fpvQuickResume")),h&&(h.textContent=gn?_.lang==="zh"?"检测中…":"Detecting…":rt(_.lang,"singleDetectBtn"),h.disabled=gn);const f=_.vision.provider?`${_.vision.provider} · ${_.vision.lastElapsedMs}ms`:"";l&&(l.textContent=_.vision.summaryText?`${f?f+" · ":""}${_.vision.summaryText}`:_.vision.running?_.lang==="zh"?"后台加载模型中…":"Loading Worker model…":_.lang==="zh"?"实时检测已暂停":"Live paused"),d&&(_.vision.summaryText?d.innerHTML=`
        <div class="vision-summary__top">
          <span>${yn(_.vision.lastModeLabel||"ONNX")}</span>
          ${f?`<span class="vision-summary__badge">${yn(f)}</span>`:""}
        </div>
        <div class="vision-summary__body">${yn(_.vision.summaryText)}</div>
      `:_.vision.running&&(d.innerHTML=`<div class="vision-summary__body">${_.lang==="zh"?"正在后台 Web Worker 中初始化 WebGPU / WASM 模型（不卡顿 3D 画面）…":"Initializing WebGPU / WASM model in background Worker…"}</div>`)),u&&(u.textContent=_.vision.lastTargetLabel)}document.getElementById("fpv-tab-raw").onclick=()=>{_.vision.view="raw",fn()};document.getElementById("fpv-tab-enh").onclick=()=>{_.vision.view="enhanced",fn(),Ih(!0)};document.getElementById("btn-fpv-quick-detect").onclick=()=>{_.vision.live=!_.vision.live,_e(`Live FPV detection -> ${_.vision.live?"ON":"PAUSED"}`),fn();const i=document.getElementById("btn-toggle-live");i&&(i.textContent=_.vision.live?rt(_.lang,"liveOnBtn"):rt(_.lang,"liveOffBtn")),_.vision.live&&ts()};function L_(){const i=document.getElementById("topbar");i.innerHTML=`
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
          <span class="credit__kicker">${rt(_.lang,"subtitlePrefix")}</span>
          <span class="credit__sub">${rt(_.lang,"subtitleText")}</span>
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
      <button type="button" class="icon-pill icon-pill--sq" id="btn-settings" title="${rt(_.lang,"settingsTitle")}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.2.64.78 1.08 1.45 1.09H21a2 2 0 1 1 0 4h-.09c-.67.01-1.25.45-1.51 1z"/>
        </svg>
      </button>
      <a href="${Sr}" class="workbench-link">${rt(_.lang,"switchWorkbench")}</a>
    </div>
  `,document.getElementById("btn-lang").onclick=()=>{_.lang=_.lang==="zh"?"en":"zh",Qe(),$r()},document.getElementById("btn-settings").onclick=()=>{_.settingsOpen=!0,Ne()}}function xe(){const i=Oe(),t=i==="arena",e=i==="deploy",n=document.getElementById("bench-card"),s=document.getElementById("bench-top-left"),r=document.getElementById("bench-tools"),o=document.getElementById("minimap-wrap");if(n&&n.classList.toggle("is-night",t&&_.nightMode),Yt.setNightMode(t&&_.nightMode),t)s.innerHTML=`
      <div class="bench__title-row">
        <div class="badge-circle">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <circle cx="12" cy="12" r="9"/><path d="M12 3v4M3 12h4M21 12h-4M12 21v-4"/>
          </svg>
        </div>
        <div class="bench__heading">${_.nightMode?rt(_.lang,"arenaTitle"):rt(_.lang,"arenaTitleDay")}</div>
        <div class="night-pill-toggle">
          <button type="button" class="night-pill-btn ${_.nightMode?"is-active":""}" id="btn-mode-night">🌙 ${rt(_.lang,"nightModeBtn")}</button>
          <button type="button" class="night-pill-btn ${_.nightMode?"":"is-active"}" id="btn-mode-day">☀ ${rt(_.lang,"dayModeBtn")}</button>
        </div>
      </div>
      <div class="hud-row">
        <div class="hud__item"><div class="hud__k">${rt(_.lang,"hudDistance")}</div><div class="hud__v" id="hud-dist">${_.drive.frontDistCm.toFixed(1)} cm</div></div>
        <div class="hud__item"><div class="hud__k">${rt(_.lang,"hudGait")}</div><div class="hud__v" id="hud-gait">${_.drive.gaitLabel}</div></div>
        <div class="hud__item"><div class="hud__k">${rt(_.lang,"hudMode")}</div><div class="hud__v" id="hud-mode">${_.drive.mode.toUpperCase()}</div></div>
        <div class="hud__item"><div class="hud__k">${rt(_.lang,"hudTarget")}</div><div class="hud__v" id="hud-target">${yn(_.vision.lastTargetLabel)}</div></div>
      </div>
    `,r.innerHTML=`
      <button type="button" class="tool ${_.nightMode?"is-active":""}" id="tool-night" title="${rt(_.lang,"nightTitle")}">
        ${_.nightMode?"🌙":"☀"}
      </button>
      <button type="button" class="tool ${_.showFov?"is-active":""}" id="tool-fov" title="${rt(_.lang,"fovTitle")}">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/>
        </svg>
      </button>
      <button type="button" class="tool ${_.shellXray?"is-active":""}" id="tool-xray" title="${rt(_.lang,"xrayTitle")}">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>
        </svg>
      </button>
      <button type="button" class="tool ${_.simConfig.chaseCam?"is-active":""}" id="tool-chase" title="${rt(_.lang,"chaseTitle")}">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>
        </svg>
      </button>
      <button type="button" class="tool" id="tool-flow" title="${rt(_.lang,"flowTitle")}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h6v9M6 9v6h9"/>
        </svg>
      </button>
    `,document.getElementById("btn-mode-night").onclick=()=>{_.nightMode=!0,Qe(),xe()},document.getElementById("btn-mode-day").onclick=()=>{_.nightMode=!1,Qe(),xe()},document.getElementById("tool-night").onclick=()=>{_.nightMode=!_.nightMode,Qe(),xe()},document.getElementById("tool-fov").onclick=()=>{_.showFov=!_.showFov,Qe(),xe()},document.getElementById("tool-xray").onclick=()=>{_.shellXray=!_.shellXray,xe()},document.getElementById("tool-chase").onclick=()=>{_.simConfig.chaseCam=!_.simConfig.chaseCam,Qe(),xe()},document.getElementById("tool-flow").onclick=()=>{_.flowModalOpen=!0,Ne()},o.style.display="block";else{s.innerHTML=`
      <div class="bench__title-row">
        <div class="badge-circle">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
            ${e?'<path d="M4 9V5h4M16 5h4v4M20 15v4h-4M8 19H4v-4"/><circle cx="12" cy="12" r="3"/>':'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'}
          </svg>
        </div>
        <div class="bench__heading">${e?rt(_.lang,"deployTitle"):rt(_.lang,"workbenchTitle")}</div>
        ${e&&_.deploy.status==="done"?`<div class="pill--status"><span class="status-dot"></span><span>${_.lang==="zh"?"视觉算法已挂载":"Models Ready"}</span></div>`:""}
      </div>
    `;const a=_.stepIdx>=1&&_.stepIdx<=3,l=_.stepIdx>=3,c=_.stepIdx>=3,h=_.stepIdx>=1;r.innerHTML=`
      ${a?`<button type="button" class="tool tool--primary" id="tool-play" title="${rt(_.lang,"playTitle")}">
              ${_.isPlaying?'<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>':'<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>'}
             </button>
             <button type="button" class="tool" id="tool-speed" title="${rt(_.lang,"speedTitle")}">${_.playSpeed}×</button>`:""}
      ${c?`<button type="button" class="tool ${_.showFov?"is-active":""}" id="tool-fov" title="${rt(_.lang,"fovTitle")}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/>
              </svg>
             </button>`:""}
      ${l?`<button type="button" class="tool ${_.shellXray?"is-active":""}" id="tool-xray" title="${rt(_.lang,"xrayTitle")}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>
              </svg>
             </button>`:""}
      ${h?`<button type="button" class="tool ${_.exploded?"is-active":""}" id="tool-explode" title="${rt(_.lang,"explodeTitle")}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
             </button>`:""}
    `,c&&(document.getElementById("tool-fov").onclick=()=>{_.showFov=!_.showFov,Qe(),xe()}),l&&(document.getElementById("tool-xray").onclick=()=>{_.shellXray=!_.shellXray,xe()}),a&&(document.getElementById("tool-play").onclick=()=>{_.isPlaying=!_.isPlaying,_.isPlaying&&_.animPhase>=1&&(_.animPhase=0),xe()},document.getElementById("tool-speed").onclick=()=>{_.playSpeed=_.playSpeed===1?2:_.playSpeed===2?.5:1,xe()}),h&&(document.getElementById("tool-explode").onclick=()=>{_.exploded=!_.exploded,xe()}),o.style.display="none"}fn()}function Dh(){const i=Dc("esp32",_.lang),t=document.getElementById("timeline"),e=i.map((s,r)=>{const o=r<_.stepIdx||s.id==="deploy"&&_.deploy.status==="done";return`
        <button type="button" class="stepcard ${r===_.stepIdx?"is-active":""} ${o?"is-done":""}" data-step-idx="${r}">
          <div class="stepcard__icon">${kh(s.id,"esp32")}</div>
          <div class="stepcard__meta">
            <span class="stepcard__num">${o&&r!==_.stepIdx?"✓ ":""}${s.num}</span>
            <span class="stepcard__name">${s.short}</span>
          </div>
        </button>
      `}).join("");t.innerHTML=`
    <button type="button" class="nav-arrow" id="tl-prev" ${_.stepIdx===0?"disabled":""}>‹</button>
    <div class="timeline-track" id="tl-track">${e}</div>
    <button type="button" class="nav-arrow" id="tl-next" ${_.stepIdx===i.length-1?"disabled":""}>›</button>
  `,t.querySelectorAll("[data-step-idx]").forEach(s=>{s.onclick=()=>fi(Number(s.dataset.stepIdx))}),document.getElementById("tl-prev").onclick=()=>fi(_.stepIdx-1),document.getElementById("tl-next").onclick=()=>fi(_.stepIdx+1);const n=t.querySelector(".stepcard.is-active");n&&n.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}function be(){const i=Lc("esp32",_.lang),t=Dc("esp32",_.lang),e=t[_.stepIdx],n=document.getElementById("lesson-card");if(_.partDetailId){const o=i.find(a=>a.id===_.partDetailId);if(o){const a=t[o.step-1]||e;n.innerHTML=`
        <div class="lesson__body">
          <div class="partview__top">
            <button type="button" class="pill-back" id="btn-part-back">${rt(_.lang,"backToStep",{n:e.num,short:e.short})}</button>
            <span class="kbd">${rt(_.lang,"escBadge")}</span>
          </div>
          <div class="lesson__kicker">${o.category}</div>
          <h2 class="lesson__title">${o.name}</h2>
          <p class="lesson__intro" style="margin-top:10px;">${o.desc}</p>
          <div class="section-bar"><span class="section-bar__title">${rt(_.lang,"specsHeading")}</span></div>
          <div class="tile-list">
            ${o.specs.map(l=>`<div class="spec-row"><span class="spec-row__k">${l.k}</span><span class="spec-row__v">${l.v}</span></div>`).join("")}
          </div>
          <div class="note-box">${rt(_.lang,"fittedInStep",{n:a.num,short:a.short})}</div>
        </div>
      `,document.getElementById("btn-part-back").onclick=()=>{_.partDetailId=null,_.hoveredPartId=null,Yt.frameCamera(e.id==="parts"?"mat":"bench",null,e.id),be()};return}}let s="";if(e.id==="parts")s=`
      <p class="lesson__intro">${e.intro}</p>
      <div class="section-bar">
        <span class="section-bar__title">${rt(_.lang,"partsHeading")}</span>
        <span class="section-bar__count">${i.length} 项</span>
      </div>
      <div class="tile-list">
        ${i.map(o=>`
            <button type="button" class="need-chip" data-part-open="${o.id}" data-part-hover="${o.id}">
              <span class="qty-pill">${o.qty}</span>
              <span class="bom-row__name">${o.name}</span>
            </button>`).join("")}
      </div>
      ${e.note?`<div class="note-box">${e.note}</div>`:""}
    `;else if(e.id==="arena"){const o=_.drive,a=_.vision;s=`
      <div class="section-bar" style="margin-top:0;"><span class="section-bar__title">${rt(_.lang,"visionHeading")}</span></div>
      <div class="vision-panel">
        <div class="seg" style="width:100%;">
          <button type="button" class="seg__btn ${a.mode==="B"?"is-active":""}" data-vmode="B" style="flex:1;justify-content:center;">${rt(_.lang,"detectModeFast")}</button>
          <button type="button" class="seg__btn ${a.mode==="auto"?"is-active":""}" data-vmode="auto" style="flex:1;justify-content:center;">${rt(_.lang,"detectModeAuto")}</button>
          <button type="button" class="seg__btn ${a.mode==="C"?"is-active":""}" data-vmode="C" style="flex:1;justify-content:center;">${rt(_.lang,"detectModePrecision")}</button>
        </div>
        <div class="vision-btn-row">
          <button type="button" class="btn-primary" id="btn-toggle-live">
            ${a.live?rt(_.lang,"liveOnBtn"):rt(_.lang,"liveOffBtn")}
          </button>
          <button type="button" class="pet-btn" id="btn-detect-fpv">${rt(_.lang,"singleDetectBtn")}</button>
          <button type="button" class="pet-btn" id="btn-save-fpv">${rt(_.lang,"saveFpvBtn")}</button>
        </div>
        <div class="vision-summary" id="vision-summary">
          ${a.summaryText?`<strong>${yn(a.lastModeLabel||"ONNX")}</strong>${a.provider?` · <strong>${yn(a.provider)} · ${a.lastElapsedMs}ms</strong>`:""} · ${yn(a.summaryText)}`:_.lang==="zh"?"进入仿真后自动在后台 Web Worker（WebGPU 优先）连续实时检测，不卡顿 3D 画面。":"Continuous off-thread Worker detection (WebGPU-first) runs automatically in #arena."}
        </div>
        <a href="${Sr}" class="btn-deploy-wb" style="width:100%;">${rt(_.lang,"openVisionBtn")}</a>
      </div>

      <div class="section-bar"><span class="section-bar__title">${rt(_.lang,"driveHeading")}</span></div>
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
            <div class="slider-row__head"><span>${rt(_.lang,"speedLabel")}</span><span id="val-speed">${o.speedPct}%</span></div>
            <input type="range" min="20" max="100" value="${o.speedPct}" class="slider" id="rng-speed" />
          </div>
          <div>
            <div style="font-size:12.5px;font-weight:600;margin-bottom:4px;">${rt(_.lang,"modeLabel")}</div>
            <div class="seg" style="width:100%;justify-content:space-between;">
              <button type="button" class="seg__btn ${o.mode==="manual"?"is-active":""}" data-mode="manual" style="flex:1;justify-content:center;">${rt(_.lang,"modeManual")}</button>
              <button type="button" class="seg__btn ${o.mode==="auto"?"is-active":""}" data-mode="auto" style="flex:1;justify-content:center;">${rt(_.lang,"modeAuto")}</button>
              <button type="button" class="seg__btn ${o.mode==="stop"?"is-active":""}" data-mode="stop" style="flex:1;justify-content:center;">${rt(_.lang,"modeStop")}</button>
            </div>
          </div>
        </div>
      </div>

      <div class="section-bar"><span class="section-bar__title">${rt(_.lang,"petActionsHeading")}</span></div>
      <div class="pet-actions">
        ${[["stand","actStand"],["sit","actSit"],["wave","actWave"],["mambo","actMambo"],["stretch","actStretch"],["sleep","actSleep"]].map(([l,c])=>`<button type="button" class="pet-btn ${o.action===l?"is-active":""}" data-pet-act="${l}">${rt(_.lang,c)}</button>`).join("")}
        <button type="button" class="pet-btn" id="btn-head-pat">🐾 ${rt(_.lang,"actPet")}</button>
      </div>

      <div class="section-bar"><span class="section-bar__title">${rt(_.lang,"actuatorsHeading")}</span></div>
      <div class="actuators-row">
        <div class="switch-tile">
          <span>${rt(_.lang,"ledLabel")}</span>
          <button type="button" class="toggle ${o.ledOn?"is-on":""}" id="tgl-led"></button>
        </div>
        <div class="switch-tile">
          <span>${rt(_.lang,"buzzerLabel")}</span>
          <button type="button" class="toggle ${o.buzzerOn?"is-on":""}" id="tgl-buzzer"></button>
        </div>
      </div>
      <div class="slider-row" style="margin-top:10px;">
        <div class="slider-row__head"><span>${rt(_.lang,"pitchLabel")}</span><span id="val-pitch">${o.pitchDeg}°</span></div>
        <input type="range" min="-18" max="18" value="${o.pitchDeg}" class="slider" id="rng-pitch" />
      </div>

      <div class="kbd-strip">
        <span><span class="kbd">WASD</span> 移动</span>
        <span><span class="kbd">Space</span> 急停</span>
        <span><span class="kbd">N</span> 夜/昼</span>
        <span><span class="kbd">V</span> 视锥</span>
        <span><span class="kbd">C</span> 跟随</span>
      </div>

      <div class="section-bar">
        <span class="section-bar__title">${rt(_.lang,"serialHeading")}</span>
        <button type="button" class="term-btn" id="btn-clear-serial" style="background:#edeae0;color:var(--ink);">${rt(_.lang,"clearBtn")}</button>
      </div>
      <div class="terminal">
        <div class="serial-log" id="serial-log">${Rh()}</div>
      </div>
    `}else if(e.id==="deploy"){const o=_.lang==="zh",a=_.deploy.status==="running",l=_.deploy.status==="done";s=`
      <p class="lesson__intro">${e.intro}</p>
      <div class="deploy-actions-bar">
        <button type="button" class="btn-primary" id="btn-run-deploy" ${a?"disabled":""}>
          ${a?rt(_.lang,"deployingBtn"):l?rt(_.lang,"deployedBtn"):rt(_.lang,"deployBtn")}
        </button>
        <a href="${Sr}" class="btn-deploy-wb ${l?"is-ready":""}">${rt(_.lang,"enterWorkbench")}</a>
      </div>

      <div class="section-bar"><span class="section-bar__title">${rt(_.lang,"deployFeaturesHeading")}</span></div>
      <div class="feature-grid">
        ${zh.map((c,h)=>`
          <a href="./workbench/${c.hash}" class="feature-card ${h===0?"is-primary":""}">
            <div class="feature-card__body">
              <div class="feature-card__head">
                <span class="feature-card__title">${o?c.titleZh:c.titleEn}</span>
                <span class="feature-card__badge">${o?c.badgeZh:c.badgeEn}</span>
              </div>
              <div class="feature-card__desc">${o?c.descZh:c.descEn}</div>
            </div>
            <span class="feature-card__arrow">→</span>
          </a>`).join("")}
      </div>

      <div class="section-bar"><span class="section-bar__title">${rt(_.lang,"deployModelsHeading")}</span></div>
      <div class="tile-list">
        ${Fi.map(c=>{const h=_.deploy.models[c.file]||{state:"pending",sizeMB:null},d=h.state==="checking"?"is-checking":h.state==="ready"?"is-ready":h.state==="missing"?"is-missing":"",u=h.state==="checking"?rt(_.lang,"modelChecking"):h.state==="ready"?h.sizeMB?`${rt(_.lang,"modelReady")} · ${h.sizeMB} MB`:rt(_.lang,"modelReady"):h.state==="missing"?rt(_.lang,"modelMissing"):rt(_.lang,"modelPending");return`
            <div class="model-row">
              <div class="model-row__meta">
                <div class="model-row__file">${c.file}</div>
                <div class="model-row__desc">${o?`${c.roleZh} · ${c.descZh}`:`${c.roleEn} · ${c.descEn}`}</div>
              </div>
              <span class="model-status ${d}">${u}</span>
            </div>`}).join("")}
      </div>

      <div class="section-bar"><span class="section-bar__title">${rt(_.lang,"deployLogHeading")}</span></div>
      <div class="terminal">
        <div class="serial-log" id="deploy-log">${Ph()}</div>
      </div>
    `}else{const o=(e.need||[]).map(a=>i.find(l=>l.id===a)).filter(Boolean);s=`
      <p class="lesson__intro">${e.intro}</p>
      <div class="section-bar"><span class="section-bar__title">${rt(_.lang,"modulesHeading")}</span></div>
      <div class="tile-list">
        ${o.map(a=>`
            <button type="button" class="need-chip" data-part-open="${a.id}" data-part-hover="${a.id}">
              <span class="qty-pill">${a.qty}</span>
              <span class="bom-row__name">${a.name}</span>
            </button>`).join("")}
      </div>
      ${e.pins?`
        <div class="section-bar">
          <span class="section-bar__title">${rt(_.lang,"pinMapHeading")}</span>
        </div>
        <div class="tile-list">
          ${e.pins.map(a=>`
              <div class="pin-row" data-wire-hover="${a.id}">
                <span class="pin-row__label">${a.label}</span>
                <span class="pin-badge">${a.pin}</span>
              </div>`).join("")}
        </div>`:""}
      ${e.highlights?`
        <div class="section-bar"><span class="section-bar__title">${rt(_.lang,"highlightsHeading")}</span></div>
        <div class="highlight-list">
          ${e.highlights.map((a,l)=>`
              <div class="highlight-row">
                <span class="highlight-dot">${l+1}</span>
                <span>${a}</span>
              </div>`).join("")}
        </div>`:""}
      ${e.note?`<div class="note-box">${e.note}</div>`:""}
    `}const r=t[_.stepIdx+1];n.innerHTML=`
    <div class="lesson__head">
      <div class="badge-circle badge-circle--lg">${e.num}</div>
      <div>
        <div class="lesson__kicker">${e.kicker}</div>
        <h1 class="lesson__title">${e.title}</h1>
      </div>
    </div>
    <div class="lesson__body">${s}</div>
    <div class="lesson__foot">
      <button type="button" class="btn-ghost" id="btn-prev-step" ${_.stepIdx===0?"disabled":""}>${rt(_.lang,"backBtn")}</button>
      <span style="font-size:12px;color:var(--muted);">${rt(_.lang,"stepsHint")}</span>
      ${r?`<button type="button" class="btn-primary" id="btn-next-step">${rt(_.lang,"nextPrefix")}${r.short} →</button>`:`<a href="${Sr}" class="btn-primary" style="text-decoration:none;display:inline-flex;align-items:center;">${rt(_.lang,"enterWorkbench")}</a>`}
    </div>
  `,U_(e)}let No=null,Ts=null,Rc="",gn=!1,br=!1,Er=0;function D_(){return No||(No=w_()),No}function Ns(){Ts&&(clearTimeout(Ts),Ts=null)}function Ih(i=!1){if(Oe()!=="arena"||_.vision.view!=="enhanced"||br)return;const t=document.getElementById("fpv-canvas"),e=document.getElementById("fpv-enhanced");!t||!e||(br=!0,Yt.renderFpvToCanvas(t),A_(t,e).then(()=>{_.vision.hasEnhanced||(_.vision.hasEnhanced=!0,_e("FPV live U-Net enhancement active","ok")),Oe()==="arena"&&_.vision.view==="enhanced"&&fn()}).catch(n=>{_.vision.view="raw",_e(`Enhance error: ${(n==null?void 0:n.message)||n}`,"warn"),fn()}).finally(()=>{br=!1,i&&(Er=0)}))}function Nh(i=70){Ns(),!(Oe()!=="arena"||!_.vision.live&&!gn)&&(Ts=setTimeout(()=>{Ts=null,Oe()==="arena"&&!_.vision.running&&(gn?La(!1):_.vision.live&&La(!0))},i))}function ts(){Nh(30)}function I_(){Oe()==="arena"&&(gn=!0,fn(),_e("Manual single-frame detect queued…"),_.vision.running||(Ns(),La(!1)))}async function La(i=!1){if(_.vision.running||Oe()!=="arena")return;const t=document.getElementById("fpv-canvas"),e=document.getElementById("fpv-overlay");if(!t||!e)return;const n=D_();if(!n){gn=!1,_.vision.summaryText="当前浏览器不支持后台 Web Worker 检测",fn();return}const s=gn||!i;gn=!1,Yt.renderFpvToCanvas(t),_.vision.running=!0,(s||!_.vision.summaryText)&&fn();try{const r=await n.run(t,_.vision.mode,.25);if(!r||Oe()!=="arena")return;if(_.vision.boxes=r.boxes,_.vision.lastElapsedMs=r.elapsedMs,_.vision.provider=r.provider,_.vision.lastModeLabel=r.modeLabel,C_(e,r.boxes,t.width,t.height),r.boxes.length>0){const o=new Map;for(const h of r.boxes){const d=Ra[h.cls];o.set(d,(o.get(d)||0)+1)}const a=r.boxes[0],l=`${Ra[a.cls]} ${Math.round(a.score*100)}%`,c=[...o.entries()].map(([h,d])=>`${h}×${d}`).join(" ");_.vision.summaryText=`检出 ${r.boxes.length} 个：${c}`,_.vision.lastTargetLabel=l,(s||Rc!==`${r.provider}:${r.modelUsed}`)&&(_e(`FPV [${r.modeLabel} · ${r.provider}] ${l} (${r.elapsedMs}ms)`,"ok"),Rc=`${r.provider}:${r.modelUsed}`)}else _.vision.summaryText=_.lang==="zh"?"当前视野未检出目标":"No detections",_.vision.lastTargetLabel=_.lang==="zh"?"无":"None",s&&_e(`FPV [${r.modeLabel} · ${r.provider}] no detections (${r.elapsedMs}ms)`,"warn")}catch(r){(r==null?void 0:r.name)!=="AbortError"&&(_.vision.summaryText=(r==null?void 0:r.message)||"后台推理失败",_.vision.lastTargetLabel="ERR",_e(`FPV worker error: ${(r==null?void 0:r.message)||r}`,"warn"))}finally{_.vision.running=!1,fn(),Oe()==="arena"&&(gn||_.vision.live)&&Nh(gn?15:70)}}async function N_(){if(_.deploy.status==="running")return;_.deploy.status="running",_.deploy.logs=[],_.showFov=!0,Qe(),Oi("Starting Hakimi Night Vision model deployment…");for(const t of Fi)_.deploy.models[t.file]={state:"checking",sizeMB:null};be();let i=0;for(const t of Fi){_.deploy.models[t.file]={state:"checking",sizeMB:null},be();const e=`./workbench/model/${t.file}`;try{const n=await fetch(e,{method:"HEAD"});if(n.ok){const s=Number(n.headers.get("content-length")||0),r=s>0?(s/(1024*1024)).toFixed(1):null;_.deploy.models[t.file]={state:"ready",sizeMB:r},i++,Oi(`OK  ${t.file}${r?` (${r} MB)`:""}`,"ok")}else _.deploy.models[t.file]={state:"missing",sizeMB:null},Oi(`ERR ${t.file} -> HTTP ${n.status}`,"warn")}catch(n){_.deploy.models[t.file]={state:"missing",sizeMB:null},Oi(`ERR ${t.file} -> ${(n==null?void 0:n.message)||"network error"}`,"warn")}await new Promise(n=>setTimeout(n,200)),be()}_.deploy.status="done",i===Fi.length?(Oi("All 4 ONNX models verified. Hakimi Vision ready!","ok"),Nr(_.simConfig.buzzerAudio)):Oi(`Verified ${i}/${Fi.length} models.`,"warn"),xe(),Dh(),be()}function U_(i){const t=document.getElementById("lesson-card");t.querySelectorAll("[data-part-open]").forEach(s=>{s.onclick=()=>{_.partDetailId=s.dataset.partOpen,_.hoveredPartId=s.dataset.partOpen,Yt.frameCamera("bench",_.partDetailId),be()}}),t.querySelectorAll("[data-part-hover]").forEach(s=>{s.onmouseenter=()=>{_.hoveredPartId=s.dataset.partHover},s.onmouseleave=()=>{_.partDetailId||(_.hoveredPartId=null)}}),t.querySelectorAll("[data-wire-hover]").forEach(s=>{s.onmouseenter=()=>{_.hoveredWireId=s.dataset.wireHover},s.onmouseleave=()=>{_.hoveredWireId=null}});const e=document.getElementById("btn-run-deploy");if(e&&(e.onclick=()=>N_()),i.id==="arena"){t.querySelectorAll("[data-vmode]").forEach(h=>{h.onclick=()=>{_.vision.mode=h.dataset.vmode,_e(`FPV mode -> ${_.vision.mode}`),be(),_.vision.live&&!_.vision.running&&ts()}});const s=document.getElementById("btn-toggle-live");s&&(s.onclick=()=>{_.vision.live=!_.vision.live,_e(`Live FPV detection -> ${_.vision.live?"ON":"PAUSED"}`),s.textContent=_.vision.live?rt(_.lang,"liveOnBtn"):rt(_.lang,"liveOffBtn"),fn(),_.vision.live?ts():Ns()});const r=document.getElementById("btn-detect-fpv");r&&(r.onclick=()=>I_());const o=document.getElementById("btn-save-fpv");o&&(o.onclick=()=>{const h=_.vision.view==="enhanced"&&_.vision.hasEnhanced,d=document.getElementById(h?"fpv-enhanced":"fpv-canvas"),u=document.getElementById("fpv-overlay");if(!d)return;const f=document.createElement("canvas");f.width=d.width,f.height=d.height;const g=f.getContext("2d");g.drawImage(d,0,0),u&&g.drawImage(u,0,0);const v=document.createElement("a");v.href=f.toDataURL("image/png"),v.download=`hakimi-fpv-${_.nightMode?"night":"day"}.png`,v.click(),_e("Saved FPV snapshot PNG","ok")});const a=(h,d)=>{if(h==="stop"){_.drive.mode="stop",_.drive.dpad={throttle:0,turn:0},_e("EMERGENCY STOP"),be();return}d&&(_.drive.mode="manual"),_.drive.dpad=d?{throttle:h==="up"?1:h==="down"?-1:0,turn:h==="left"?1:h==="right"?-1:0}:{throttle:0,turn:0}};t.querySelectorAll("[data-dpad]").forEach(h=>{const d=h.dataset.dpad;h.onpointerdown=()=>a(d,!0),h.onpointerup=()=>a(d,!1),h.onpointerleave=()=>a(d,!1)});const l=document.getElementById("rng-speed");l.oninput=()=>{_.drive.speedPct=Number(l.value),document.getElementById("val-speed").textContent=`${_.drive.speedPct}%`};const c=document.getElementById("rng-pitch");c.oninput=()=>{_.drive.pitchDeg=Number(c.value),document.getElementById("val-pitch").textContent=`${_.drive.pitchDeg}°`},t.querySelectorAll("[data-mode]").forEach(h=>{h.onclick=()=>{_.drive.mode=h.dataset.mode,_.drive.mode==="auto"?(Ur.reset(),_e("Mode -> AUTO (Obstacle avoider active)","ok")):_e(`Mode -> ${_.drive.mode.toUpperCase()}`),xe(),be()}}),t.querySelectorAll("[data-pet-act]").forEach(h=>{h.onclick=()=>{const d=h.dataset.petAct;_.drive.mode="manual",_.drive.action=d,_.drive.mood=d==="mambo"?"mambo":d==="sleep"?"sleep":"happy",d==="mambo"?Ah(_.simConfig.buzzerAudio):Nr(_.simConfig.buzzerAudio),_e(`Pet Action -> ${d.toUpperCase()}`,"ok"),be()}}),document.getElementById("btn-head-pat").onclick=()=>{_.drive.mode="manual",_.drive.mood="pet",_.drive.action="wave",Nr(_.simConfig.buzzerAudio),_e("TTP223 Head Touch -> Happy chirp & wave!","ok"),setTimeout(()=>{_.drive.mood==="pet"&&(_.drive.mood="happy")},2200),be()},document.getElementById("tgl-led").onclick=()=>{_.drive.ledOn=!_.drive.ledOn,_e(`Collar LED: ${_.drive.ledOn?"ON":"OFF"}`),be()},document.getElementById("tgl-buzzer").onclick=()=>{_.drive.buzzerOn=!_.drive.buzzerOn,_.drive.buzzerOn&&Th(_.simConfig.buzzerAudio),_e(`Buzzer: ${_.drive.buzzerOn?"ON":"OFF"}`),be()},document.getElementById("btn-clear-serial").onclick=()=>{_.drive.serialLines=[],document.getElementById("serial-log").innerHTML=""}}document.getElementById("btn-prev-step").onclick=()=>fi(_.stepIdx-1);const n=document.getElementById("btn-next-step");n&&(n.onclick=()=>fi(_.stepIdx+1))}function Ne(){const i=document.getElementById("modal-root");if(!_.settingsOpen&&!_.flowModalOpen){i.innerHTML="";return}if(_.settingsOpen)i.innerHTML=`
      <div class="modal-backdrop" id="modal-bg">
        <div class="modal-card">
          <div class="modal-head">
            <div class="modal-title">${rt(_.lang,"settingsTitle")}</div>
            <button type="button" class="icon-pill icon-pill--sq" id="btn-close-modal">✕</button>
          </div>
          <div class="section-bar"><span class="section-bar__title">${rt(_.lang,"connectLabel")}</span></div>
          <div class="seg" style="width:100%;">
            <button type="button" class="seg__btn ${_.simConfig.target==="sim"?"is-active":""}" data-target="sim" style="flex:1;justify-content:center;">${rt(_.lang,"simPill")}</button>
            <button type="button" class="seg__btn ${_.simConfig.target==="real"?"is-active":""}" data-target="real" style="flex:1;justify-content:center;">${rt(_.lang,"realPill")}</button>
          </div>
          <p style="font-size:13px;color:var(--muted);margin:8px 0 12px;">
            ${_.simConfig.target==="sim"?rt(_.lang,"connectSimDesc"):rt(_.lang,"connectRealDesc")}
          </p>
          <div class="section-bar"><span class="section-bar__title">${rt(_.lang,"displaySoundHeading")}</span></div>
          <div class="tile-list">
            <div class="switch-tile"><span>${rt(_.lang,"optNight")}</span><button type="button" class="toggle ${_.nightMode?"is-on":""}" id="set-night"></button></div>
            <div class="switch-tile"><span>${rt(_.lang,"optBuzzer")}</span><button type="button" class="toggle ${_.simConfig.buzzerAudio?"is-on":""}" id="set-buzzer"></button></div>
            <div class="switch-tile"><span>${rt(_.lang,"optBeam")}</span><button type="button" class="toggle ${_.simConfig.showBeam?"is-on":""}" id="set-beam"></button></div>
            <div class="switch-tile"><span>${rt(_.lang,"optFov")}</span><button type="button" class="toggle ${_.showFov?"is-on":""}" id="set-fov"></button></div>
            <div class="switch-tile"><span>${rt(_.lang,"optChase")}</span><button type="button" class="toggle ${_.simConfig.chaseCam?"is-on":""}" id="set-chase"></button></div>
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:16px;">
            <button type="button" class="btn-ghost" id="btn-reset-sim">${rt(_.lang,"resetSimBtn")}</button>
            <button type="button" class="btn-primary" id="btn-apply-settings">${rt(_.lang,"applyBtn")}</button>
          </div>
        </div>
      </div>
    `,i.querySelectorAll("[data-target]").forEach(t=>{t.onclick=()=>{_.simConfig.target=t.dataset.target,Ne()}}),document.getElementById("set-night").onclick=()=>{_.nightMode=!_.nightMode,Ne()},document.getElementById("set-buzzer").onclick=()=>{_.simConfig.buzzerAudio=!_.simConfig.buzzerAudio,Ne()},document.getElementById("set-beam").onclick=()=>{_.simConfig.showBeam=!_.simConfig.showBeam,Ne()},document.getElementById("set-fov").onclick=()=>{_.showFov=!_.showFov,Ne()},document.getElementById("set-chase").onclick=()=>{_.simConfig.chaseCam=!_.simConfig.chaseCam,Ne()},document.getElementById("btn-reset-sim").onclick=()=>{Yt.dog.root.position.set(0,0,0),Yt.dog.root.rotation.set(0,0,0),Ur.reset(),_e("Simulation pose reset to origin"),_.settingsOpen=!1,Ne()},document.getElementById("btn-close-modal").onclick=document.getElementById("btn-apply-settings").onclick=()=>{Qe(),_.settingsOpen=!1,Ne(),xe()},document.getElementById("modal-bg").onclick=t=>{t.target.id==="modal-bg"&&(_.settingsOpen=!1,Ne())};else if(_.flowModalOpen){const t=wr.find(s=>s.id===_.selectedFlowId)||wr[1],e=_.drive.mode==="auto"?Ur.activeNode:null,n=_.lang==="zh";i.innerHTML=`
      <div class="modal-backdrop" id="modal-bg">
        <div class="modal-card modal-card--wide">
          <div class="modal-head">
            <div>
              <span class="modal-title">${rt(_.lang,"flowModalTitle")}</span>
              <span style="margin-left:10px;font-size:13px;color:var(--muted);">${rt(_.lang,"flowModalSub")}</span>
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="font-size:12.5px;color:var(--muted);">${rt(_.lang,"flowPickHint")}</span>
              <button type="button" class="icon-pill icon-pill--sq" id="btn-close-modal">✕</button>
            </div>
          </div>
          <div class="flow-svg-box" id="flow-modal-svg">${y_(e,_.selectedFlowId,_.lang,!1)}</div>
          <div class="flow-detail-grid">
            <div class="card" style="padding:12px 14px;">
              <span class="qty-pill" style="background:var(--yellow);color:var(--yellow-ink);">${t.type.toUpperCase()}</span>
              <h3 style="margin:8px 0 6px;color:var(--ink);">${n?t.labelZh:t.labelEn}</h3>
              <p style="margin:0;font-size:13.5px;color:var(--ink-soft);">${n?t.descZh:t.descEn}</p>
            </div>
            <div class="terminal">
              <div class="terminal__bar"><span>hakimi_esp32_vision.ino · ${t.lines}</span></div>
              <pre class="terminal__pre"><code>${yn(t.code)}</code></pre>
            </div>
          </div>
        </div>
      </div>
    `,i.querySelectorAll("[data-flow-id]").forEach(s=>{s.onclick=()=>{_.selectedFlowId=s.dataset.flowId,Ne()}}),document.getElementById("btn-close-modal").onclick=()=>{_.flowModalOpen=!1,Ne()},document.getElementById("modal-bg").onclick=s=>{s.target.id==="modal-bg"&&(_.flowModalOpen=!1,Ne())}}}function fi(i,t=!0){const e=Math.max(0,Math.min(Hi.length-1,i));_.stepIdx=e,_.partDetailId=null,_.hoveredPartId=null,_.hoveredWireId=null,_.exploded=!1;const n=Hi[e].id,s=e>=1&&e<=3;t&&s?(_.isPlaying=!0,_.animPhase=0):(_.isPlaying=!1,_.animPhase=1),n!=="arena"&&Ns(),t&&n==="arena"&&(_.drive.mode="manual",_.drive.action="stand",_.drive.mood="happy",Nr(_.simConfig.buzzerAudio));const r=Hi[e].hash;window.location.hash!==r&&(window.location.hash=r);const o=n==="arena",a=n==="parts";Yt.setMode(o),Yt.frameCamera(a?"mat":o?"arena":"bench",null,n,!1),$r(),o&&_.vision.live&&ts()}function $r(){L_(),xe(),Dh(),be(),Ne()}window.addEventListener("hashchange",()=>{if(window.location.hash===Hi[_.stepIdx].hash)return;const i=_.stepIdx;Lh(),i!==_.stepIdx&&_.stepIdx>=1&&_.stepIdx<=3&&(_.isPlaying=!0,_.animPhase=0);const t=Oe();t!=="arena"&&Ns();const e=t==="arena",n=t==="parts";Yt.setMode(e),Yt.frameCamera(n?"mat":e?"arena":"bench",null,t,!1),$r(),e&&_.vision.live&&ts()});window.addEventListener("keydown",i=>{if(i.target.tagName==="INPUT"||i.target.tagName==="TEXTAREA")return;const t=i.key.toLowerCase();if(i.key==="Escape"){if(_.settingsOpen||_.flowModalOpen){_.settingsOpen=!1,_.flowModalOpen=!1,Ne();return}if(_.partDetailId){_.partDetailId=null,_.hoveredPartId=null,Yt.frameCamera(Oe()==="parts"?"mat":"bench",null,Oe()),be();return}}if(t==="v"&&_.stepIdx>=3){_.showFov=!_.showFov,Qe(),xe();return}if(Oe()!=="arena"){i.key==="ArrowRight"?fi(_.stepIdx+1):i.key==="ArrowLeft"?fi(_.stepIdx-1):t==="e"&&_.stepIdx>=1?(_.exploded=!_.exploded,xe()):t==="x"&&_.stepIdx>=3&&(_.shellXray=!_.shellXray,xe());return}t==="n"?(_.nightMode=!_.nightMode,Qe(),xe()):t==="w"||i.key==="ArrowUp"?(_.drive.mode="manual",_.drive.keys.up=!0):t==="s"||i.key==="ArrowDown"?(_.drive.mode="manual",_.drive.keys.down=!0):t==="a"||i.key==="ArrowLeft"?(_.drive.mode="manual",_.drive.keys.left=!0):t==="d"||i.key==="ArrowRight"?(_.drive.mode="manual",_.drive.keys.right=!0):i.code==="Space"?(i.preventDefault(),_.drive.mode="stop",_e("EMERGENCY STOP"),be()):t==="l"?(_.drive.ledOn=!_.drive.ledOn,be()):t==="m"?(_.drive.mode="manual",_.drive.action="mambo",_.drive.mood="mambo",Ah(_.simConfig.buzzerAudio),_e("Pet Action -> MAMBO!","ok"),be()):t==="x"?(_.shellXray=!_.shellXray,xe()):t==="c"&&(_.simConfig.chaseCam=!_.simConfig.chaseCam,Qe(),xe())});window.addEventListener("keyup",i=>{const t=i.key.toLowerCase();(t==="w"||i.key==="ArrowUp")&&(_.drive.keys.up=!1),(t==="s"||i.key==="ArrowDown")&&(_.drive.keys.down=!1),(t==="a"||i.key==="ArrowLeft")&&(_.drive.keys.left=!1),(t==="d"||i.key==="ArrowRight")&&(_.drive.keys.right=!1)});document.getElementById("label-layer").addEventListener("click",i=>{const t=i.target.closest("[data-part-id]");t&&(_.partDetailId=t.dataset.partId,_.hoveredPartId=t.dataset.partId,be())});const ja=Oe(),Ja=ja==="arena",O_=ja==="parts";Yt.dog.setBoard("esp32");Yt.setMode(Ja);Yt.frameCamera(O_?"mat":Ja?"arena":"bench",null,ja,!0);$r();Ja&&_.vision.live&&ts();let Pc=performance.now(),fr=0,Uo=0,Oo=0;const F_=Ca.map(i=>({kind:i.r?"cylinder":"box",x:i.x,z:i.z,w:i.w||4,d:i.d||4,r:i.r||4,rot:i.rot||0,color:i.color||"#d49a5a"}));function Uh(i){requestAnimationFrame(Uh);const t=Math.min(.05,(i-Pc)/1e3);Pc=i,fr+=t;const e=Oe(),n=e==="arena",s=e==="deploy",r=e==="parts";if(_.isPlaying){const d=e==="electronics"?3.8:2.8;_.animPhase+=t/d*_.playSpeed,_.animPhase>=1&&(_.animPhase=1,_.isPlaying=!1,xe())}else _.animPhase=1;const o=document.getElementById("bench-progress"),a=document.getElementById("bench-progress-fill");o&&a&&(o.classList.toggle("is-visible",_.isPlaying),a.style.width=`${Math.round(_.animPhase*100)}%`);const l=Math.min(4,_.stepIdx+1),c=Yt.dog.applyBuildState({stepNum:l,isMatLayout:r,explodeAmt:r||n?0:_.exploded?1:0,highlightPartId:_.hoveredPartId,highlightWireId:_.hoveredWireId,animPhase:Math.min(1,_.animPhase),isPlaying:_.isPlaying,shellXray:_.shellXray,dt:t}),h=document.getElementById("lesson-card");if(h&&h.querySelectorAll(".pin-row").forEach(u=>{u.classList.toggle("is-animating",_.isPlaying&&u.dataset.wireHover===c.activeAutoWireId)}),r)Yt.dog.setBeamVisible(!1),Yt.dog.setFovVisible(!1,!1),Yt.dog.oledFace.draw("happy",!1);else{let d=0,u=0,f=0,g="stand",v="happy",m=!1;if(n){const M=Yt.measureDistanceCm(0),y=Yt.measureDistanceCm(Math.PI/4),U=Yt.measureDistanceCm(-Math.PI/4);if(_.drive.frontDistCm=M,_.drive.mode==="auto"){const C=Ur.step(t,{frontDistCm:M,leftDistCm:y,rightDistCm:U});d=C.throttle,u=C.turn,f=C.headYawDeg,g=C.action,v=C.mood,m=C.ledAlert||_.drive.ledOn,C.beep&&(Th(_.simConfig.buzzerAudio),_e(C.statusText,"warn"))}else _.drive.mode==="manual"?(d=(_.drive.keys.up?1:0)-(_.drive.keys.down?1:0)+_.drive.dpad.throttle,u=(_.drive.keys.left?1:0)-(_.drive.keys.right?1:0)+_.drive.dpad.turn,d=Math.max(-1,Math.min(1,d)),u=Math.max(-1,Math.min(1,u)),g=_.drive.action,v=_.drive.mood,m=_.drive.ledOn):(g="stand",v="alert",m=!0);if(Math.abs(u)>.02&&(Yt.dog.root.rotation.y+=u*t*2.1*(.5+_.drive.speedPct/100)),Math.abs(d)>.02){const C=d*t*14*(.4+_.drive.speedPct/120),P=Yt.dog.root.rotation.y,I=Yt.dog.root.position.x+Math.sin(P)*C,w=Yt.dog.root.position.z+Math.cos(P)*C;Yt.checkCollision(I,w)||(Yt.dog.root.position.x=I,Yt.dog.root.position.z=w)}Yt.dog.setBeamVisible(_.simConfig.showBeam,M),Yt.updateChaseCamera(_.simConfig.chaseCam),__(document.getElementById("minimap-canvas"),{dogX:Yt.dog.root.position.x,dogZ:Yt.dog.root.position.z,dogYaw:Yt.dog.root.rotation.y,obstacles:F_,arenaHalfSize:li})}else Yt.dog.setBeamVisible(!1),s&&(f=Math.sin(fr*.9)*18,_.deploy.status==="done"&&(v="mambo"));Yt.dog.setFovVisible(_.stepIdx>=3&&_.showFov,_.deploy.status==="done"||n&&_.nightMode);const p=Gh({action:g,time:fr,moveThrottle:d,moveTurn:u,speedPct:_.drive.speedPct,pitchDeg:n?_.drive.pitchDeg:0,headYawDeg:f});if(!n&&c.stepSelfTestPose&&(typeof c.stepSelfTestPose.headYaw=="number"&&(p.headYaw=c.stepSelfTestPose.headYaw),typeof c.stepSelfTestPose.tailWag=="number"&&(p.tailWag=c.stepSelfTestPose.tailWag),typeof c.stepSelfTestPose.flex=="number"))for(const M of["fl","fr","rl","rr"])p.joints[M].hipRad+=c.stepSelfTestPose.flex,p.joints[M].kneeRad-=c.stepSelfTestPose.flex*1.4;Yt.dog.applyPose(p,t,!1),Yt.dog.setLedState(!!c.stepSelfTestLed||m),_.drive.gaitLabel=p.gaitLabel,_.drive.mood=v;const T=fr%4.2>4.02;if(Yt.dog.oledFace.draw(v,T),n){if(Oo+=t,Oo>=.055){Oo=0;const M=document.getElementById("fpv-canvas");M&&Yt.renderFpvToCanvas(M)}_.vision.view==="enhanced"&&(Er+=t,Er>=.14&&!br&&(Er=0,Ih(!1)))}if(Uo+=t,n&&Uo>.1){Uo=0;const M=document.getElementById("hud-dist"),y=document.getElementById("hud-gait"),U=document.getElementById("hud-mode"),C=document.getElementById("hud-target");M&&(M.textContent=`${_.drive.frontDistCm.toFixed(1)} cm`,M.classList.toggle("is-alert",_.drive.frontDistCm<24)),y&&(y.textContent=_.drive.gaitLabel),U&&(U.textContent=_.drive.mode.toUpperCase()),C&&(C.textContent=_.vision.lastTargetLabel)}}Yt.render(t),Yt.syncMatLabels(Lc("esp32",_.lang),r&&!_.partDetailId,_.hoveredPartId)}requestAnimationFrame(Uh);
