(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const no={zh:{brand:"哈基米视觉平台",subtitlePrefix:"夜间视觉系统",subtitleText:"载体仿真 · 浏览器推理 · 工作台",switchWorkbench:"哈基米工作台 →",navPlatform:"载体与仿真",navHardware:"硬件载体",navDeploy:"算法部署",navArena:"3D 仿真",timelinePrev:"上一阶段",timelineNext:"下一阶段",flowCodeCaption:"仿真逻辑 · 伪代码",navWorkbench:"哈基米工作台",arenaTabVision:"视觉检测",arenaTabControl:"机械狗操控",workbenchTitle:"3D 硬件装配台",arenaTitle:"3D 夜间仿真竞技场",arenaTitleDay:"3D 桌面仿真竞技场",deployTitle:"夜间视觉 · 算法部署台",simPill:"3D 仿真器",realPill:"硬件接口设想",playTitle:"播放 / 暂停装配动画",speedTitle:"切换播放速度",explodeTitle:"爆炸视图 / 复原 (E)",xrayTitle:"外壳透视 X-Ray (X)",fovTitle:"视觉视锥体 (V)",chaseTitle:"跟随视角 (C)",nightTitle:"切换夜间 / 白天光照 (N)",flowTitle:"打开自主决策流程图",backBtn:"← 上一步",nextPrefix:"下一步：",enterWorkbench:"进入哈基米工作台 →",backToStep:"← 返回第 {n} 步 · {short}",escBadge:"Esc",specsHeading:"核心参数",fittedInStep:"集成于第 {n} 步 · {short}",modulesHeading:"包含模块",highlightsHeading:"架构说明",pinMapHeading:"ESP32 总线与引脚映射",flowMiniTitle:"决策流程图",flowAutoOff:"自动巡航未开启",flowModalTitle:"机械狗自主决策逻辑",flowModalSub:"视觉感知与测距避障并行",flowPickHint:"点击节点查看逻辑说明",hudDistance:"前方距离",hudGait:"当前步态",hudMode:"运行模式",hudTarget:"识别目标",driveHeading:"运动控制",speedLabel:"速度",modeLabel:"模式",modeManual:"手动",modeAuto:"自动",modeStop:"急停",nightModeBtn:"夜间",dayModeBtn:"白天",visionHeading:"夜间视觉检测联动",detectModeFast:"快速",detectModeAuto:"自动",detectModePrecision:"高精度",liveOnBtn:"实时检测: 运行中",liveOffBtn:"开启实时检测",singleDetectBtn:"单帧检测",saveFpvBtn:"保存 PNG",fpvTitle:"哈基米第一视角",fpvRaw:"原图",fpvEnhanced:"增强",fpvQuickDetect:"暂停实时",fpvQuickResume:"开启实时",petActionsHeading:"哈基米 互动动作",actStand:"站立",actSit:"坐下",actWave:"招手",actMambo:"曼波舞",actStretch:"伸懒腰",actSleep:"趴下睡觉",actPet:"摸头杀",openVisionBtn:"进入哈基米工作台（完整功能） →",actuatorsHeading:"外设与姿态",ledLabel:"项圈 LED",buzzerLabel:"蜂鸣器",buzzerPreview:"试听",buzzerMuted:"看提示",pitchLabel:"俯仰角",serialHeading:"视觉与仿真日志",clearBtn:"清空",settingsTitle:"仿真与显示设置",connectLabel:"仿真目标",connectSimDesc:"纯软件模式：在 3D 桌面夜间场景中实时取景并调用本地 ONNX 模型推理，无需任何硬件。",connectRealDesc:"实物接口为概念预留。当前演示的运动、传感器与控制逻辑都在浏览器内运行。",displaySoundHeading:"显示与音效",optBuzzer:"通过浏览器扬声器播放蜂鸣器提示音",optBeam:"显示模拟超声波探测范围",optFov:"显示头部夜间视觉摄像头视锥",optNight:"3D 仿真默认启用夜间暗光环境",optChase:"3D 相机自动跟随机械狗移动",resetSimBtn:"重置仿真位置",applyBtn:"应用设置",stepLabel:"阶段 {n} / 6",partsHeading:"全车硬件模块",deployFeaturesHeading:"哈基米工作台能力",deployModelsHeading:"本地 ONNX 模型清单",deployLogHeading:"模型检查日志",deployBtn:"检查模型文件",deployingBtn:"正在检查…",deployedBtn:"重新检查",modelPending:"待校验",modelChecking:"校验中…",modelReady:"可访问",modelMissing:"未找到"},en:{brand:"HAKIMI VISION",subtitlePrefix:"NIGHT VISION SYSTEM",subtitleText:"Simulated carrier · Browser inference · Workbench",switchWorkbench:"Workbench →",navPlatform:"Robot & 3D Sim",navHardware:"Hardware",navDeploy:"Deploy",navArena:"3D Arena",timelinePrev:"Previous stage",timelineNext:"Next stage",flowCodeCaption:"Browser simulation · Pseudocode",navWorkbench:"Workbench",arenaTabVision:"Vision",arenaTabControl:"Controls",workbenchTitle:"3D ASSEMBLY BENCH",arenaTitle:"3D NIGHT ARENA",arenaTitleDay:"3D TEST ARENA",deployTitle:"VISION DEPLOYMENT",simPill:"3D Simulator",realPill:"Future hardware interface",playTitle:"Play / Pause assembly animation",speedTitle:"Playback speed",explodeTitle:"Separate / reassemble modules (E)",xrayTitle:"Shell X-Ray (X)",fovTitle:"Camera FOV cone (V)",chaseTitle:"Chase view (C)",nightTitle:"Toggle Night / Day lighting (N)",flowTitle:"Open autonomous decision flowchart",backBtn:"← Back",nextPrefix:"Next: ",enterWorkbench:"Open Hakimi Workbench →",backToStep:"← Back to step {n} · {short}",escBadge:"Esc",specsHeading:"SPECS",fittedInStep:"Integrated in step {n} · {short}",modulesHeading:"MODULES",highlightsHeading:"HIGHLIGHTS",pinMapHeading:"ESP32 BUS & PIN MAP",flowMiniTitle:"PROGRAM FLOW",flowAutoOff:"Auto is off",flowModalTitle:"HOW THE PET DECIDES",flowModalSub:"Obstacle avoider & pet state machine",flowPickHint:"Pick a box to see its code",hudDistance:"DISTANCE",hudGait:"GAIT",hudMode:"MODE",hudTarget:"DETECTED",driveHeading:"DRIVE",speedLabel:"Speed",modeLabel:"Mode",modeManual:"Manual",modeAuto:"Auto",modeStop:"Stop",nightModeBtn:"Night",dayModeBtn:"Day",visionHeading:"NIGHT VISION DETECTION",detectModeFast:"Fast",detectModeAuto:"Auto",detectModePrecision:"Precision",liveOnBtn:"Live: Running",liveOffBtn:"Start Live",singleDetectBtn:"Detect Once",saveFpvBtn:"Save PNG",fpvTitle:"Hakimi FPV Camera",fpvRaw:"Raw",fpvEnhanced:"Enhanced",fpvQuickDetect:"Pause Live",fpvQuickResume:"Resume Live",petActionsHeading:"HAKIMI PET ACTIONS",actStand:"Stand",actSit:"Sit",actWave:"Wave",actMambo:"Mambo",actStretch:"Stretch",actSleep:"Sleep",actPet:"Head Pat",openVisionBtn:"Open Hakimi Workbench (Full) →",actuatorsHeading:"ACTUATORS & POSTURE",ledLabel:"Collar LED",buzzerLabel:"Buzzer",buzzerPreview:"Play",buzzerMuted:"Show",pitchLabel:"Pitch",serialHeading:"VISION & SIMULATION LOG",clearBtn:"Clear",settingsTitle:"SETTINGS",connectLabel:"SIMULATION TARGET",connectSimDesc:"Software-only mode: real-time 3D night FPV capture with local ONNX inference, no hardware required.",connectRealDesc:"Hardware integration is a concept. Motion, sensors, and control currently run in the browser.",displaySoundHeading:"DISPLAY & SOUND",optBuzzer:"Play the buzzer through the speakers",optBeam:"Show the simulated ultrasonic sensing range",optFov:"Show the night vision camera FOV cone",optNight:"Use night lighting by default in 3D arena",optChase:"Camera follows the robot dog",resetSimBtn:"Reset simulation",applyBtn:"Apply",stepLabel:"STAGE {n} OF 6",partsHeading:"HARDWARE MODULES",deployFeaturesHeading:"WORKBENCH CAPABILITIES",deployModelsHeading:"LOCAL ONNX MODELS",deployLogHeading:"MODEL CHECK LOG",deployBtn:"Check Model Files",deployingBtn:"Checking…",deployedBtn:"Check Again",modelPending:"Pending",modelChecking:"Checking…",modelReady:"Accessible",modelMissing:"Missing"}};function xt(i,t,e={}){let s=(no[i]||no.zh)[t]??no.zh[t]??t;for(const[r,o]of Object.entries(e))s=s.replaceAll(`{${r}}`,String(o));return s}function Wo(i,t){return t==="zh"&&{STAND:"站立",TURN:"转向",TROT:"小跑",SIT:"坐下",WAVE:"招手",MAMBO:"曼波舞",STRETCH:"伸懒腰",SLEEP:"趴睡"}[i]||i}function Tr(i,t){return t==="zh"?{manual:"手动",auto:"自动巡航",stop:"急停"}[i]||i:i.toUpperCase()}function Hh(i){const t={parts:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="3" y="6" width="30" height="24" rx="3" fill="#317660"/><path d="M9 12h18M9 18h18M9 24h18" stroke="#9ad4bf" stroke-width="1.2"/><rect x="7" y="10" width="7" height="5" rx="1" fill="#f6c047"/><rect x="17" y="10" width="9" height="5" rx="1" fill="#1e3a5c"/><circle cx="22" cy="22" r="3" fill="#e5e7eb"/></svg>',chassis:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="7" y="11" width="22" height="10" rx="3" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.6"/><rect x="6" y="13" width="24" height="2.4" rx="1" fill="#f6c047"/><path d="M11 21l-2.5 7M15 21l1.5 7M21 21l-1.5 7M25 21l2.5 7" stroke="#1e3a5c" stroke-width="2.2" stroke-linecap="round"/></svg>',controller:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="9" width="28" height="18" rx="2.5" fill="#1d232f"/><rect x="16" y="12" width="11" height="12" rx="1.5" fill="#c8d0dc"/><path d="M7 13v10h3v-7h3v7" fill="none" stroke="#e8be54" stroke-width="1.5"/><path d="M7 10h22M7 26h22" stroke="#e8be54" stroke-width="2" stroke-dasharray="2 2"/></svg>',electronics:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="9" width="28" height="18" rx="2.5" fill="#1d232f"/><rect x="16" y="12" width="11" height="12" rx="1.5" fill="#c8d0dc"/><path d="M7 13v10h3v-7h3v7" fill="none" stroke="#e8be54" stroke-width="1.5"/><path d="M7 10h22M7 26h22" stroke="#e8be54" stroke-width="2" stroke-dasharray="2 2"/></svg>',vision:'<svg viewBox="0 0 36 36" width="28" height="28"><path d="M9 12l3-5 4 4h4l4-4 3 5v13a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3z" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.5"/><rect x="11.5" y="14" width="13" height="8" rx="1.5" fill="#09111e"/><path d="M13.5 18a2 2 0 0 1 2.8 0M19.7 18a2 2 0 0 1 2.8 0" stroke="#fdd062" stroke-width="1.6" stroke-linecap="round"/><circle cx="18" cy="10" r="3.4" fill="#1e3a5c" stroke="#fdd062" stroke-width="1.2"/><circle cx="18" cy="10" r="1.4" fill="#38bdf8"/></svg>',arena:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="8" y="13" width="20" height="10" rx="4" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.5"/><rect x="12" y="12" width="12" height="3" rx="1.5" fill="#f6c047"/><path d="M12 23l-2 6M24 23l2 6M14 13l-1-5 4 3M22 13l1-5-4 3" stroke="#1e3a5c" stroke-width="2.2" stroke-linecap="round"/><circle cx="18" cy="10" r="1.7" fill="#1f9a78"/></svg>',deploy:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="6" width="28" height="24" rx="4" fill="#13203a"/><path d="M9 13V9h4M23 9h4v4M27 23v4h-4M13 27H9v-4" fill="none" stroke="#fdd062" stroke-width="2" stroke-linecap="round"/><rect x="13" y="13" width="10" height="10" rx="2" fill="none" stroke="#6ee7b7" stroke-width="1.8"/><circle cx="18" cy="18" r="2.2" fill="#fdd062"/></svg>'};return t[i]||t.chassis}function kc(i="zh"){const t=i==="zh";return[{id:"camera",qty:"1×",step:4,category:t?"夜间视觉核心":"NIGHT VISION",name:t?"夜间广角视觉摄像头模组（IR 补光）":"Wide-angle night vision camera (IR ring)",matLabel:t?"夜间视觉摄像头":"Night vision cam",desc:t?"3D 概念中，额头安装广角相机和四颗补光灯。真实近红外补光需要选用能响应相应波长的相机。当前仿真由虚拟相机取景，工作台支持本机摄像头或上传素材。":"The concept shows a wide-angle camera with four illuminators. Real near-IR needs a compatible sensor and optics. The simulation uses a virtual camera, and the Workbench accepts local camera input or files.",specs:[{k:t?"光学镜头":"OPTICS",v:t?"广角镜头，具体型号待选":"Wide-angle lens, model to be selected"},{k:t?"辅助照明":"ILLUMINATION",v:t?"4× 补光灯（概念造型）":"4× illuminators (concept)"},{k:t?"推理后端":"PIPELINE",v:t?"U-Net 低光增强 + YOLO 双路检测":"U-Net + two-pass YOLO fusion"}]},{id:"chassis",qty:"1×",step:2,category:t?"结构件":"STRUCTURE",name:t?"机身底板与铜柱框架（参考设计）":"Chassis deck and brass standoffs (reference design)",matLabel:t?"机身底板与铜柱":"Chassis & standoffs",desc:t?"3D 模型演示底板、八根铜柱以及髋关节和电控模块的位置。":"The model shows the deck, eight standoffs, and mounting locations for the hip joints and electronics.",specs:[{k:t?"仿真底板尺寸（长 × 宽 × 厚）":"SIMULATED DECK (L × W × T)",v:"138 × 82 × 3.4 mm"},{k:t?"候选材料":"MATERIAL OPTIONS",v:t?"PLA+ 或亚克力，待结构验证":"PLA+ or acrylic, pending structural checks"},{k:t?"铜柱规格":"STANDOFFS",v:t?"仿真 8 根，高 18 mm":"8 standoffs, 18 mm tall in the model"}]},{id:"servos_hip",qty:"4×",step:2,category:t?"执行器":"ACTUATORS",name:t?"MG90S 金属齿舵机（髋关节 ×4）":"MG90S metal-gear servos (4× hip)",matLabel:t?"4× 髋关节舵机":"4× hip MG90S",desc:t?"负责四条腿前后摆动的高扭矩金属齿舵机，对称安装于底板四角。":"Metal-gear 9g servos driving fore-aft hip swing at all four corners.",specs:[{k:t?"工作电压":"VOLTAGE",v:"4.8 V (TowerPro)"},{k:t?"堵转扭矩":"TORQUE",v:"1.8 kgf·cm @ 4.8 V"},{k:t?"供电核算":"CURRENT BUDGET",v:t?"按实际批次和负载测量":"Measure for actual units and loads"}]},{id:"legs",qty:"4套",step:2,category:t?"连杆机构":"LINKAGE",name:t?"2-DOF 四足连杆 + 4× 膝舵机 + 防滑脚垫":"4× 2-DOF leg links + knee servos + paws",matLabel:t?"4× 腿部连杆与膝舵机":"4× leg links & knees",desc:t?"2-DOF 平面连杆腿（大腿 42 mm、小腿 46 mm），采用肘式向后构型搭配硅胶脚垫。连杆长度为仿真参数。":"Planar 2-DOF legs (42 mm thigh, 46 mm shin) with silicone paw pads. Link lengths are simulation parameters.",specs:[{k:t?"连杆长度":"LINK LENGTHS",v:"L1 = 42 mm · L2 = 46 mm"},{k:t?"仿真摆动幅度":"SIMULATED SWING",v:"±24 mm"},{k:t?"自由度":"DOF",v:"8-DOF (2 per leg)"}]},{id:"driver",qty:"1×",step:3,category:t?"核心电路":"ELECTRONICS",name:t?"PCA9685 16 路 I2C 舵机驱动板":"PCA9685 16-ch I2C PWM servo driver",matLabel:"PCA9685 驱动板",desc:t?"主控通过 I²C 配置 PCA9685。芯片能输出 16 路 12 位 PWM，频率共用，各路脉宽可调。设计用其中 8 路，频率按舵机规格设定。":"The MCU configures a shared PWM frequency over I²C. Each of the 16 outputs has independent 12-bit pulse control. Eight outputs are assigned to the servos.",specs:[{k:t?"I2C 地址":"I2C ADDRESS",v:"0x40 (default)"},{k:t?"舵机供电 (V+)":"SERVO RAIL",v:t?"外部供电，按舵机规格选压":"External supply sized for the servos"},{k:t?"逻辑供电 (VCC)":"LOGIC SUPPLY",v:"3.3 V"},{k:t?"通道分配":"CHANNELS",v:"CH0–CH7"}]},{id:"controller",qty:"1×",step:3,category:t?"无线主控":"WIRELESS MCU",name:t?"ESP32 DevKit V1（Wi-Fi / BLE 控制端）":"ESP32 DevKit V1 (Wi-Fi / BLE)",matLabel:"ESP32-WROOM-32",desc:t?"硬件设想中，ESP32 负责步态控制、外设和 Wi‑Fi 通信。当前视觉算法在浏览器运行，实体相机及视频传输链路待选型。":"The proposed ESP32 handles motion, peripherals, and Wi-Fi communication. ONNX inference runs in the browser. Hardware camera and streaming interfaces are TBD.",specs:[{k:"MCU",v:"ESP32-WROOM-32 (up to 240 MHz, dual-core)"},{k:"WIRELESS",v:"Wi-Fi 802.11 b/g/n + BLE"},{k:"I2C",v:"GPIO22 (SCL) · GPIO21 (SDA)"},{k:t?"视觉算力位置":"CV INFERENCE",v:t?"上位机 / 浏览器 ONNX":"Host / Browser ONNX"}]},{id:"power",qty:"1套",step:3,category:t?"电源管理":"POWER",name:t?"2S 电池组与稳压供电（参考设计）":"2S battery and regulated supplies (reference design)",matLabel:t?"电池盒与 5V 降压":"Battery & 5V buck",desc:t?"电池包需要与电芯规格匹配的 2S 保护和充电方案。舵机电源与主控电源分支供电并共地。稳压器选型需要核算同时起动、堵转电流、发热和低电量时的压差。":"Use pack protection and charging matched to the cells. Servo and controller supply branches share ground. Size regulators for concurrent start/stall current, heat, and low-battery voltage headroom.",specs:[{k:t?"输入":"INPUT",v:t?"典型 2S 为 7.4 V 标称、8.4 V 满充（以电芯规格为准）":"Typical 2S: 7.4 V nominal, 8.4 V charged; check cell specs"},{k:t?"输出":"OUTPUT",v:t?"按开发板与舵机规格选定，容量待核算":"Check board and servo ratings; current budget TBD"}]},{id:"wires",qty:"1束",step:3,category:t?"线束":"WIRING",name:t?"I2C 共享总线与传感器排线束":"Shared I2C bus & sensor harness",matLabel:t?"总线与信号排线":"Signal harness",desc:t?"OLED 与 PCA9685 并联共用 I2C 总线，传感器与电源独立分色走线。":"Color-coded harness linking the shared I2C bus, sensors, and regulated 5 V rail.",specs:[{k:t?"线规":"GAUGE",v:t?"电源线按电流、压降和接头额定值选定":"Size power wiring for current, voltage drop, and connector ratings"}]},{id:"oled",qty:"1×",step:4,category:t?"交互屏幕":"DISPLAY",name:t?"0.96 寸 SSD1306 OLED 表情屏":'0.96" SSD1306 OLED faceplate',matLabel:t?'0.96" OLED 表情屏':'0.96" OLED face',desc:t?"128×64 OLED 屏幕与 PCA9685 共用 I2C 总线，实时显示眨眼、开心、警觉等表情状态。":"128×64 I2C OLED rendering live blinking, happy, alert, and sleep faces.",specs:[{k:t?"分辨率":"RESOLUTION",v:"128 × 64 px"},{k:t?"I2C 地址":"I2C ADDRESS",v:t?"0x3C 或 0x3D，视模块配置":"0x3C or 0x3D, depending on module"}]},{id:"ultrasonic",qty:"1×",step:4,category:t?"环境测距":"SENSOR",name:t?"HC-SR04 超声波测距模块":"HC-SR04 ultrasonic sensor",matLabel:t?"HC-SR04 超声波":"HC-SR04 nose",desc:t?"常见 5 V 版 HC-SR04 通过测量回波脉宽估算距离。接 ESP32 前需转换 Echo 电平。浏览器用射线求交模拟前方距离。":"The common 5 V HC-SR04 estimates distance from echo pulse width. Shift Echo to 3.3 V logic before connecting to an ESP32. The browser simulates distance with a raycast.",specs:[{k:t?"模块标称测距范围":"MODULE SPECIFIED RANGE",v:"2 – 400 cm"}]},{id:"touch",qty:"1×",step:4,category:t?"人机交互":"INTERACTION",name:t?"TTP223 头顶电容触摸模块":"TTP223 capacitive touch pad",matLabel:t?"TTP223 触摸传感器":"TTP223 touch",desc:t?"用于感知摸头互动，触发开心表情、摇尾等反馈；不参与视觉识别或避障。实物触摸电路尚未接入，仿真可通过「摸头杀」按钮体验。":"Detects a pat for expression and tail-wag feedback, not vision or avoidance. The physical circuit is not connected; the simulation offers a Pet action.",specs:[{k:t?"信号":"OUTPUT",v:t?"3.3 V 供电，选直接高有效模式":"3.3 V supply, configure direct active-high mode"}]},{id:"audio_led",qty:"1组",step:4,category:t?"声光反馈":"FEEDBACK",name:t?"有源蜂鸣器 + 项圈状态 LED":"Active buzzer + collar LED",matLabel:t?"蜂鸣器与项圈 LED":"Buzzer & LED",desc:t?"用于开机提示音、避障警报与状态灯指示。":"Provides startup chimes, obstacle alerts, and visual status.",specs:[{k:t?"蜂鸣器":"BUZZER",v:t?"按器件额定电压供电，GPIO 经驱动控制":"Supply per buzzer rating; GPIO controls a driver"}]}]}const ss=[{id:"parts",num:"01",hash:"#parts"},{id:"chassis",num:"02",hash:"#chassis"},{id:"electronics",num:"03",hash:"#electronics"},{id:"vision",num:"04",hash:"#vision"},{id:"deploy",num:"05",hash:"#deploy"},{id:"arena",num:"06",hash:"#arena"}],Vh=[{id:"detection",hash:"#detection",badgeZh:"物体识别",badgeEn:"Detection",titleZh:"目标检测",titleEn:"Object Detection",descZh:"支持照片、视频与摄像头实时检测，内置亮度自动路由与双路融合策略。",descEn:"Photo, video, and live camera detection with adaptive routing and dual-branch fusion."},{id:"scan",hash:"#scan",badgeZh:"OCR 导出",badgeEn:"OCR",titleZh:"文字扫描",titleEn:"Text Scan",descZh:"支持原图/增强图识别、框选旋转与 TXT / 可编辑 Word 文档导出。",descEn:"Text recognition with optional low-light pre-enhancement, crop/rotate, and TXT/DOCX export."},{id:"photo",hash:"#photo",badgeZh:"离线增强",badgeEn:"Offline",titleZh:"照片增强",titleEn:"Photo Enhance",descZh:"暗光照片一键提亮，支持强度调节、场景模式、局部框选增强与前后对比导出。",descEn:"Low-light enhancement with strength slider, scene modes, region selection, and before/after compare."},{id:"video",hash:"#video",badgeZh:"逐帧处理",badgeEn:"Frame-by-frame",titleZh:"视频增强",titleEn:"Video Enhance",descZh:"逐帧提亮暗光视频，处理完成后支持同步对比播放与保存导出。",descEn:"Frame-by-frame dark video enhancement with synchronized playback comparison and export."},{id:"camera",hash:"#camera",badgeZh:"实时取景",badgeEn:"Live",titleZh:"实时取景",titleEn:"Live Camera",descZh:"实时低光取景增强，支持增强画面拍照与录像保存。",descEn:"Real-time low-light viewfinder enhancement with photo capture and video recording."}],ts=[{file:"B_original_finetuned.onnx",roleZh:"快速目标检测模型",roleEn:"Fast Detector",descZh:"原图微调 YOLO 检测器 · 640×640",descEn:"Original-image fine-tuned YOLO · 640×640"},{file:"C_mixed_finetuned.onnx",roleZh:"高精度目标检测模型",roleEn:"Precision Detector",descZh:"增强混合微调 YOLO 检测器 · 640×640",descEn:"Mixed-enhanced fine-tuned YOLO · 640×640"},{file:"best_unet.onnx",roleZh:"静态低光增强网络",roleEn:"Photo / Detection Enhancer",descZh:"轻量化 U-Net 校正场 · 256×256",descEn:"Lightweight U-Net correction field · 256×256"},{file:"nightvision_live.onnx",roleZh:"实时取景增强网络",roleEn:"Live Stream Enhancer",descZh:"面向视频与摄像头的实时低光增强权重",descEn:"Live enhancement weights for video & camera"}];function hl(i="zh"){const t=i==="zh";return[{id:"parts",num:"01",hash:"#parts",short:t?"零件总览":"Parts",kicker:t?"硬件清单 · 阶段 1 / 6":"HARDWARE · STAGE 1 OF 6",title:t?"概念载体硬件总览":"HARDWARE OVERVIEW",intro:t?"绿色切割垫上平铺展示了哈基米夜间视觉载体的全部 12 个核心模块。悬停列表或点击 3D 标签即可定位查看参数。":"All 12 modules of the Hakimi night vision quadruped laid out on the cutting mat. Hover a row or click any 3D label to inspect specs.",note:t?"提示：无需逐项勾选或准备工具，本页用于快速了解硬件组成；点击右侧「下一步：机身四足」即可预览整机装配动画。":"No checklist required — hover or click any module to inspect specs, then proceed to assembly."},{id:"chassis",num:"02",hash:"#chassis",short:t?"机身四足":"Chassis",kicker:t?"硬件载体 · 阶段 2 / 6":"HARDWARE · STAGE 2 OF 6",title:t?"四足载体结构与舵机":"QUADRUPED CHASSIS & LEGS",intro:t?"模拟一个 8 自由度四足载体。每条腿有髋、膝两个主动关节，头、耳和尾部动作另作动画展示。":"A simulated quadruped has two actuated joints per leg, at hip and knee. Head, ear, and tail animations are separate.",need:["chassis","servos_hip","legs"],highlights:t?["仿真设定大腿 42 mm、小腿 46 mm。程序用平面两连杆逆运动学从目标足点求髋、膝角。","每条腿采用向后弯曲的关节构型，小跑时两组对角腿交替摆动。实体稳定性还需要实测。","播放可查看装配过程；爆炸视图沿装配轴线拉开零件，保留相对位置和朝向。"]:["The simulated thigh and shin are 42 mm and 46 mm. Planar two-link inverse kinematics computes the joint angles from a target foot position.","The knees use the backward-bending configuration. Diagonal leg pairs alternate at the trot. Real stability requires physical tests.","Use Play or Exploded view on the toolbar to inspect the mechanical assembly."]},{id:"electronics",num:"03",hash:"#electronics",short:t?"电控供电":"Electronics",kicker:t?"硬件载体 · 阶段 3 / 6":"HARDWARE · STAGE 3 OF 6",title:t?"ESP32 无线主控、驱动与供电":"ESP32, DRIVER & POWER",intro:t?"参考电控方案使用搭载 ESP32-WROOM-32 的开发板控制步态和外设，并通过 I²C 配置舵机驱动板。":"The reference design uses a board with ESP32-WROOM-32 for motion and I/O and configures the servo driver over I²C.",need:["driver","controller","power","wires"],pins:[{id:"wire_power",label:t?"2S 电池经保护和稳压，舵机与主控分支供电并共地":"Protected 2S pack, regulated servo and MCU branches, common ground",pin:"V+ / VIN / GND"},{id:"wire_i2c_driver",label:t?"PCA9685 逻辑 VCC 用 3.3 V，SCL 和 SDA 上拉到 3.3 V":"PCA9685 logic VCC and SCL/SDA pull-ups use 3.3 V",pin:"SCL GPIO22 · SDA GPIO21"},{id:"wire_i2c_oled",label:t?"选用兼容 3.3 V 逻辑的 OLED 与 PCA9685 并联共用 I²C":"Use a 3.3 V logic-compatible OLED on the shared I²C bus",pin:"VCC / GND / SCL / SDA"},{id:"wire_servos",label:t?"四条腿的髋、膝舵机分别接 PWM，V+ 来自外部舵机电源":"Hip and knee servo signals use PWM; V+ comes from the servo supply",pin:"CH0–CH7 · PWM / V+ / GND"},{id:"wire_us",label:t?"HC-SR04 经接口板转换 Trig / Echo 逻辑电平，再接 ESP32":"Level-shift the 5 V HC-SR04 Echo to 3.3 V logic before connecting the MCU",pin:"Trig GPIO18 · Echo GPIO19"},{id:"wire_touch",label:t?"TTP223 参考接法为 3.3 V 供电，输出送 GPIO4":"TTP223 reference wiring uses a 3.3 V supply and GPIO4 input",pin:"3V3 / GPIO4 / GND"},{id:"wire_buzzer",label:t?"GPIO25 经接口板低侧驱动控制 5 V 有源蜂鸣器":"GPIO25 controls a driver; supply the buzzer at its rated voltage",pin:"GPIO25 → driver"},{id:"wire_led",label:t?"项圈 LED 串联限流电阻。若沿用 GPIO2，需核对其启动电平":"Use a series resistor on the LED and verify boot strapping if using GPIO2",pin:"GPIO2 → R → LED"}],note:t?"悬停或点击接线条目，高亮对应引脚之间的走线。绿色接口板表示供电分配、电平转换和蜂鸣器驱动；实物需核对板型、保护电路及供电容量。":"Hover or click a wiring row to highlight its conceptual route. Head peripheral routes can be previewed before mounting. Real assembly requires the specific board pinout, regulator sizing, level shifting, drivers, and protection."},{id:"vision",num:"04",hash:"#vision",short:t?"头部视觉":"Vision",kicker:t?"感知系统 · 阶段 4 / 6":"PERCEPTION · STAGE 4 OF 6",title:t?"夜间视觉摄像头与头部感知":"NIGHT VISION CAMERA & HEAD",intro:t?"头部概念设计包含相机、补光灯、OLED 表情屏和超声波传感器。完成头部装配后保留少量外露接线，完整走线可在电控供电阶段查看。":"The concept shows a camera, illuminators, an OLED faceplate and an ultrasonic sensor. After mounting the head, a few exposed cables remain visible. Inspect the full harness in the electronics stage.",need:["camera","oled","ultrasonic","touch","audio_led"],highlights:t?["3D 画面由虚拟相机生成。工作台可在浏览器内对照片、视频和本机摄像头画面进行增强和检测。","摄像头前方的视锥始终显示，用于表示虚拟相机的观察方向和范围。","超声波模块用于测距。暗光增强和目标检测由浏览器处理相机画面。"]:["The simulation generates a virtual camera feed. The Workbench processes photos, videos and local camera frames in the browser.","The camera FOV remains visible to indicate its viewing direction and range.","Ultrasonic sensing measures distance. The browser enhances frames and runs object detection."]},{id:"deploy",num:"05",hash:"#deploy",short:t?"算法部署":"Deploy",kicker:t?"视觉算法 · 阶段 5 / 6":"DEPLOYMENT · STAGE 5 OF 6",title:t?"夜间视觉模型与功能":"NIGHT VISION MODELS & FEATURES",intro:t?"视觉模型已随网页发布，使用时自动加载。可选的模型文件检查用于确认 4 个 ONNX 文件是否可访问；无需先检查即可进入仿真或工作台。":"Models load on demand. The optional check verifies access to four ONNX files; the arena and workbench do not require it."},{id:"arena",num:"06",hash:"#arena",short:t?"3D 仿真":"3D Arena",kicker:t?"夜间仿真 · 阶段 6 / 6":"NIGHT SIM · STAGE 6 OF 6",title:t?"夜间桌面仿真与第一视角检测":"NIGHT ARENA & FPV DETECTION",intro:t?"模拟哈基米在暗光桌面漫游：开启头灯照亮前方目标，右下角实时输出狗头第一视角（FPV）画面，可直接调用本地 ONNX 夜间目标检测与低光增强算法。":"Explore a dark desk with the head lamp on, watch Hakimi’s live FPV camera, and run the deployed local ONNX night object detection & enhancement directly on the feed."}]}const Gh=[{id:"measure",labelZh:"超声波测距",labelEn:"Measure distance",type:"start",x:40,y:78,descZh:"浏览器用射线求交模拟前方距离。实物 HC-SR04 则用至少 10 µs 的 Trig 高电平触发，并用回波往返时间估算距离。",descEn:"The browser uses a raycast. A physical HC-SR04 is triggered by a high pulse of at least 10 µs and estimates distance from echo round-trip time.",code:"const frontDistCm = scene.raycastDistance(0);"},{id:"way_clear",labelZh:"前方畅通?",labelEn:"Way clear?",type:"decision",x:175,y:78,descZh:"仿真中，前方距离至少 24 cm 且未判定卡住时，进入前进状态。",descEn:"Clear means no obstacle closer than 24 cm (STOP_CM) and not stuck.",code:`if (d >= STOP_CM && !stuck) {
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
Gait_Turn(dir, 650);`}],mi=(i,t,e,n,s,r,o,a,l)=>({id:i,labelZh:t,labelEn:e,type:n,x:s,y:r,descZh:o,descEn:a,code:l}),Tn=(i,t,e)=>({...Gh.find(n=>n.id===i),x:t,y:e}),Fr=[mi("capture","虚拟相机取景","FPV capture","start",24,69,"虚拟狗头相机生成当前场景画面，送入独立视觉检测流程。","Virtual head camera captures current scene for independent inference.","workbench.renderFpvToCanvas(rawCanvas);"),mi("route","检测模式选择","Detection mode","decision",240,69,"手动选快速或高精度；自动模式根据亮度和近期检测结果选择路线。","Select fast or precision manually, or use brightness and recent detection results in auto mode.","client.run(rawCanvas, state.vision.mode, 0.8);"),mi("fast","原图快速检测","Fast raw detection","action",480,30,"原图送入微调 YOLO，快速输出候选框。","Raw image goes to the fine-tuned YOLO detector.","detect(rawFrame);"),mi("precision","增强 + 双路融合","Enhance + fuse","action",480,108,"U-Net 增强后，同一高精度检测器分别检测原图和增强图，逐类融合结果。","Enhance with U-Net, detect raw and enhanced frames, and merge boxes by class.","fuse(detect(raw), detect(enhanced));"),mi("display","显示类别与置信度","Display detections","action",740,69,"显示检测框、类别、置信度和耗时；识别结果只用于视觉展示，不直接控制行走。","Display boxes, classes and scores. Detections are presented separately from motion control.","drawFpvBoxes(overlayCanvas, result.boxes);"),mi("mode","运动模式选择","Motion mode","decision",24,276,"手动模式由方向控制，急停保持停止，自动巡航使用模拟测距。","Manual control, emergency stop, or autonomous raycast-based cruising.",'if (mode === "auto") autoController.step(dt, distances);'),mi("manual","手动控制 / 急停","Manual / stop","action",240,207,"方向键控制移动，急停时停止步态。","Direction input drives movement; emergency stop halts movement.",'if (mode === "stop") action = "stand";'),Tn("measure",240,276),Tn("way_clear",456,276),Tn("drive_on",672,207),Tn("stop_beep",672,276),Tn("stuck_check",888,276),Tn("back_off",1104,207),Tn("look_around",1104,276),Tn("room_to_turn",888,384),Tn("back_again",672,384),Tn("pick_clear_side",1104,384)],Gn=4.2,Bs=4.6,Es=1.2,io=Gn+Bs-.15,je=6.2;function Wh(i,t,e=-1,n=Gn,s=Bs){let r=i,o=t,a=Math.hypot(r,o);if(a<1e-5)r=-Es,o=0,a=Es;else if(a<Es){const p=Es/a;r*=p,o*=p,a=Es}else if(a>io){const p=io/a;r*=p,o*=p,a=io}const l=Math.max(-1,Math.min(1,(a*a-n*n-s*s)/(2*n*s))),c=e*Math.acos(l),h=Math.atan2(-o,-r),f=Math.atan2(s*Math.sin(c),n+s*Math.cos(c));return{hipRad:h-f,kneeRad:c}}const dl=["fl","fr","rl","rr"],Ks={fl:{y:-je,z:.4},fr:{y:-je,z:.4},rl:{y:-je,z:-.4},rr:{y:-je,z:-.4}};function ul(i,t,e){return i+(t-i)*e}function Xh({action:i="stand",time:t=0,moveThrottle:e=0,moveTurn:n=0,speedPct:s=70,pitchDeg:r=0,headYawDeg:o=0}={}){const a=.45+s/100*1.15,l={fl:{...Ks.fl},fr:{...Ks.fr},rl:{...Ks.rl},rr:{...Ks.rr}};let c=je;const h=r*Math.PI/180;let f=h,u=0,p=0,v=0,_=Math.sin(t*4.5)*.25,m=0,d=o*Math.PI/180,w="STAND";if((Math.abs(e)>.05||Math.abs(n)>.05)&&i!=="sleep"){w=Math.abs(n)>Math.abs(e)?"TURN":"TROT";const C=t*8.5*a,L=2*e,b=1.6*n,S=1.65,D={fl:0,rr:0,fr:Math.PI,rl:Math.PI};for(const B of dl){const I=L+(B==="fl"||B==="rl"?b:-b),z=Math.max(-2.4,Math.min(2.4,I)),V=C+D[B],q=Math.sin(V),G=Math.max(0,Math.cos(V));l[B].z+=q*z,l[B].y+=G*S}c=je+Math.sin(C*2)*.22,u=Math.sin(C)*.045,_=Math.sin(t*12)*.55,v=Math.sin(C*2)*.1}else if(i==="sit")w="SIT",l.fl={y:-6.4,z:.7},l.fr={y:-6.4,z:.7},l.rl={y:-3.9,z:.8},l.rr={y:-3.9,z:.8},c=5.45,f-=.24,m=.16,_=Math.sin(t*6)*.45;else if(i==="wave")w="WAVE",l.fl={y:-6.2,z:.4},l.rl={y:-4.1,z:.7},l.rr={y:-4.1,z:.7},l.fr={y:-2.2+Math.sin(t*8.5)*.75,z:4.3},c=5.5,f-=.2,u=-.06,m=.14,v=Math.sin(t*8.5)*.16,_=Math.sin(t*9)*.65;else if(i==="mambo"){w="MAMBO";const C=t*9,L=Math.abs(Math.sin(C)),b=Math.sin(C*.5);l.fl={y:-je+Math.max(0,Math.sin(C))*1.2,z:.65*Math.cos(C)},l.fr={y:-je+Math.max(0,-Math.sin(C))*1.2,z:-.65*Math.cos(C)},l.rl={y:-je+Math.max(0,-Math.sin(C))*.95,z:-.4},l.rr={y:-je+Math.max(0,Math.sin(C))*.95,z:-.4},c=je-.35+L*.7,u=b*.12,f+=Math.sin(C)*.08,p=b*.12,v=Math.sin(C*2)*.28,_=Math.sin(C*1.5)*.85}else i==="stretch"?(w="STRETCH",l.fl={y:-3.2,z:2.9},l.fr={y:-3.2,z:2.9},l.rl={y:-6.5,z:-1.1},l.rr={y:-6.5,z:-1.1},c=5.1,f+=.26,m=-.18,_=Math.sin(t*3.5)*.35):i==="sleep"?(w="SLEEP",l.fl={y:-2.9,z:1.4},l.fr={y:-2.9,z:1.4},l.rl={y:-2.9,z:-.9},l.rr={y:-2.9,z:-.9},c=2.95+Math.sin(t*1.8)*.06,m=-.12,_=Math.sin(t*1.2)*.08):(c=je+Math.sin(t*2.2)*.12,v=Math.sin(t*1.7)*.05);const y=-.15,U={fl:4.8,fr:4.8,rl:-4.8,rr:-4.8},T={};for(const C of dl){let L=l[C].y,b=l[C].z;if(Math.abs(h)>1e-4){const S=U[C],D=y+L,B=S+b,O=Math.cos(h),I=Math.sin(h),z=y*O-S*I,V=y*I+S*O,q=D-z,G=B-V;L=q*O+G*I,b=-q*I+G*O}T[C]=Wh(L,b,-1)}return{joints:T,targets:l,bodyY:c,bodyPitch:f,bodyRoll:u,bodyYaw:p,earWiggle:v,tailWag:_,headPitch:m,headYaw:d,gaitLabel:w}}class $h{constructor(){this.reset()}reset(){this.state="MEASURE",this.timer=0,this.activeNode="measure",this.scanRightCm=120,this.scanLeftCm=120,this.turnDir=1,this.justTurned=!1,this.lastDist=100,this.stuckFrames=0,this.headYawDeg=0,this.action="stand",this.throttle=0,this.turn=0,this.ledAlert=!1,this.beep=!1,this.mood="happy",this.statusText="Measuring distance"}step(t,{frontDistCm:e,leftDistCm:n,rightDistCm:s}){this.timer+=t,this.beep=!1;const r=24,o=22;switch(this.state){case"MEASURE":{this.headYawDeg=0,this.activeNode="way_clear",e>=r&&this.stuckFrames<45?(this.state="TROT_ON",this.timer=0,this.throttle=.9,this.turn=0,this.justTurned=!1,this.ledAlert=!1,this.mood="happy",this.activeNode="drive_on",this.statusText=`Path clear (${e.toFixed(1)} cm) · Trotting`):(this.state="ALERT_STOP",this.timer=0,this.throttle=0,this.turn=0,this.ledAlert=!0,this.beep=!0,this.mood="alert",this.activeNode="stop_beep",this.statusText=`Obstacle at ${e.toFixed(1)} cm · Stop & alert`);break}case"TROT_ON":{this.headYawDeg=0,this.throttle=.9,this.turn=0,this.action="stand",this.activeNode="drive_on",this.mood="happy",Math.abs(e-this.lastDist)<.04?this.stuckFrames++:this.stuckFrames=0,this.lastDist=e,(e<r||this.stuckFrames>=45)&&(this.state="ALERT_STOP",this.timer=0,this.throttle=0,this.ledAlert=!0,this.beep=!0,this.mood="alert",this.activeNode="stop_beep",this.statusText=this.stuckFrames>=45?"Stuck detected · Backing off":`Obstacle at ${e.toFixed(1)} cm`);break}case"ALERT_STOP":{this.throttle=0,this.turn=0,this.activeNode=this.timer<.25?"stop_beep":"stuck_check",this.timer>=.45&&(this.stuckFrames>=45?(this.state="BACK_OFF",this.timer=0,this.stuckFrames=0,this.activeNode="back_off"):(this.state="LOOK_RIGHT",this.timer=0,this.activeNode="look_around"));break}case"BACK_OFF":{this.throttle=-.75,this.turn=0,this.headYawDeg=0,this.activeNode="back_off",this.statusText="Backing up safely",this.timer>=.65&&(this.throttle=0,this.state="LOOK_RIGHT",this.timer=0);break}case"LOOK_RIGHT":{this.throttle=0,this.headYawDeg=ul(0,-45,Math.min(1,this.timer/.35)),this.activeNode="look_around",this.statusText="Scanning right side...",this.timer>=.45&&(this.scanRightCm=s,this.state="LOOK_LEFT",this.timer=0);break}case"LOOK_LEFT":{this.throttle=0,this.headYawDeg=ul(-45,45,Math.min(1,this.timer/.45)),this.activeNode="look_around",this.statusText="Scanning left side...",this.timer>=.55&&(this.scanLeftCm=n,this.headYawDeg=0,this.state="DECIDE_TURN",this.timer=0,this.activeNode="room_to_turn");break}case"DECIDE_TURN":{this.activeNode="room_to_turn",Math.max(this.scanLeftCm,this.scanRightCm)<o?(this.state="BACK_OFF",this.timer=0,this.activeNode="back_again",this.statusText="Too tight · Backing up"):(this.justTurned?this.activeNode="same_way":(this.turnDir=this.scanLeftCm>=this.scanRightCm?1:-1,this.activeNode="pick_clear_side"),this.justTurned=!0,this.state="TURN",this.timer=0,this.statusText=`Left ${this.scanLeftCm.toFixed(0)} cm · Right ${this.scanRightCm.toFixed(0)} cm`);break}case"TURN":{this.throttle=0,this.turn=this.turnDir*.9,this.activeNode="do_turn",this.ledAlert=!1,this.mood="happy",this.timer>=.65&&(this.turn=0,this.state="MEASURE",this.timer=0);break}}return{action:this.action,throttle:this.throttle,turn:this.turn,headYawDeg:this.headYawDeg,ledAlert:this.ledAlert,beep:this.beep,mood:this.mood,activeNode:this.activeNode,statusText:this.statusText,scanLeftCm:this.scanLeftCm,scanRightCm:this.scanRightCm}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ha="170",rs={ROTATE:0,DOLLY:1,PAN:2},es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yh=0,fl=1,qh=2,zc=1,Hc=2,zn=3,di=0,Qe=1,xn=2,hi=0,os=1,pl=2,ml=3,gl=4,Zh=5,wi=100,Kh=101,jh=102,Jh=103,Qh=104,td=200,ed=201,nd=202,id=203,Xo=204,$o=205,sd=206,rd=207,od=208,ad=209,ld=210,cd=211,hd=212,dd=213,ud=214,Yo=0,qo=1,Zo=2,cs=3,Ko=4,jo=5,Jo=6,Qo=7,Vc=0,fd=1,pd=2,$n=0,md=1,gd=2,vd=3,Gc=4,_d=5,xd=6,yd=7,Wc=300,hs=301,ds=302,ta=303,ea=304,Yr=306,na=1e3,Ti=1001,ia=1002,Sn=1003,Md=1004,js=1005,Pn=1006,so=1007,Ai=1008,qn=1009,Xc=1010,$c=1011,Vs=1012,Va=1013,Pi=1014,Wn=1015,Ys=1016,Ga=1017,Wa=1018,us=1020,Yc=35902,qc=1021,Zc=1022,Mn=1023,Kc=1024,jc=1025,as=1026,fs=1027,Jc=1028,Xa=1029,Qc=1030,$a=1031,Ya=1033,Ar=33776,Cr=33777,Pr=33778,Rr=33779,sa=35840,ra=35841,oa=35842,aa=35843,la=36196,ca=37492,ha=37496,da=37808,ua=37809,fa=37810,pa=37811,ma=37812,ga=37813,va=37814,_a=37815,xa=37816,ya=37817,Ma=37818,Sa=37819,ba=37820,wa=37821,Dr=36492,Ea=36494,Ta=36495,th=36283,Aa=36284,Ca=36285,Pa=36286,Sd=3200,bd=3201,eh=0,wd=1,ci="",ze="srgb",vs="srgb-linear",qr="linear",_e="srgb",Ui=7680,vl=519,Ed=512,Td=513,Ad=514,nh=515,Cd=516,Pd=517,Rd=518,Dd=519,_l=35044,xl="300 es",Xn=2e3,Br=2001;class Ii{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lr=Math.PI/180,kr=180/Math.PI;function _s(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function Oe(i,t,e){return Math.max(t,Math.min(e,i))}function Ld(i,t){return(i%t+t)%t}function ro(i,t,e){return(1-e)*i+e*t}function Ts(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function nn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Id={DEG2RAD:Lr};class ct{constructor(t=0,e=0){ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class re{constructor(t,e,n,s,r,o,a,l,c){re.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],v=n[8],_=s[0],m=s[3],d=s[6],w=s[1],M=s[4],y=s[7],U=s[2],T=s[5],C=s[8];return r[0]=o*_+a*w+l*U,r[3]=o*m+a*M+l*T,r[6]=o*d+a*y+l*C,r[1]=c*_+h*w+f*U,r[4]=c*m+h*M+f*T,r[7]=c*d+h*y+f*C,r[2]=u*_+p*w+v*U,r[5]=u*m+p*M+v*T,r[8]=u*d+p*y+v*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,v=e*f+n*u+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(oo.makeScale(t,e)),this}rotate(t){return this.premultiply(oo.makeRotation(-t)),this}translate(t,e){return this.premultiply(oo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const oo=new re;function ih(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nd(){const i=zr("canvas");return i.style.display="block",i}const yl={};function Os(i){i in yl||(yl[i]=!0,console.warn(i))}function Ud(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Od(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Fd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const de={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(i.r=ls(i.r),i.g=ls(i.g),i.b=ls(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ci?qr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ml=[.64,.33,.3,.6,.15,.06],Sl=[.2126,.7152,.0722],bl=[.3127,.329],wl=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),El=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);de.define({[vs]:{primaries:Ml,whitePoint:bl,transfer:qr,toXYZ:wl,fromXYZ:El,luminanceCoefficients:Sl,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:Ml,whitePoint:bl,transfer:_e,toXYZ:wl,fromXYZ:El,luminanceCoefficients:Sl,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}});let Oi;class Bd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Oi===void 0&&(Oi=zr("canvas")),Oi.width=t.width,Oi.height=t.height;const n=Oi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Oi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=zr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let kd=0;class sh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ao(s[o].image)):r.push(ao(s[o]))}else r=ao(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zd=0;class tn extends Ii{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,n=Ti,s=Ti,r=Pn,o=Ai,a=Mn,l=qn,c=tn.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=_s(),this.name="",this.source=new sh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case na:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case na:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Wc;tn.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,n=0,s=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],v=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,y=(p+1)/2,U=(d+1)/2,T=(h+u)/4,C=(f+_)/4,L=(v+m)/4;return M>y&&M>U?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=C/n):y>U?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=L/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=C/r,s=L/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-v)*(m-v)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-v)/w,this.y=(f-_)/w,this.z=(u-h)/w,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hd extends Ii{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new sh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends Hd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class rh extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vd extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const u=r[o+0],p=r[o+1],v=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=v,t[e+3]=_;return}if(f!==_||l!==u||c!==p||h!==v){let m=1-a;const d=l*u+c*p+h*v+f*_,w=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const U=Math.sqrt(M),T=Math.atan2(U,d*w);m=Math.sin(m*T)/U,a=Math.sin(a*T)/U}const y=a*w;if(l=l*m+u*y,c=c*m+p*y,h=h*m+v*y,f=f*m+_*y,m===1-a){const U=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=U,c*=U,h*=U,f*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],v=r[o+3];return t[e]=a*v+h*f+l*p-c*u,t[e+1]=l*v+h*u+c*f-a*p,t[e+2]=c*v+h*p+a*u-l*f,t[e+3]=h*v-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),p=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*v,this._y=c*p*f-u*h*v,this._z=c*h*v+u*p*f,this._w=c*h*f-u*p*v;break;case"YXZ":this._x=u*h*f+c*p*v,this._y=c*p*f-u*h*v,this._z=c*h*v-u*p*f,this._w=c*h*f+u*p*v;break;case"ZXY":this._x=u*h*f-c*p*v,this._y=c*p*f+u*h*v,this._z=c*h*v+u*p*f,this._w=c*h*f-u*p*v;break;case"ZYX":this._x=u*h*f-c*p*v,this._y=c*p*f+u*h*v,this._z=c*h*v-u*p*f,this._w=c*h*f+u*p*v;break;case"YZX":this._x=u*h*f+c*p*v,this._y=c*p*f+u*h*v,this._z=c*h*v-u*p*f,this._w=c*h*f-u*p*v;break;case"XZY":this._x=u*h*f-c*p*v,this._y=c*p*f-u*h*v,this._z=c*h*v+u*p*f,this._w=c*h*f+u*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){const p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lo.copy(this).projectOnVector(t),this.sub(lo)}reflect(t){return this.sub(lo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lo=new A,Tl=new Zn;class Kn{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(As),Qs.subVectors(this.max,As),Fi.subVectors(t.a,As),Bi.subVectors(t.b,As),ki.subVectors(t.c,As),ti.subVectors(Bi,Fi),ei.subVectors(ki,Bi),gi.subVectors(Fi,ki);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-gi.z,gi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,gi.z,0,-gi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-gi.y,gi.x,0];return!co(e,Fi,Bi,ki,Qs)||(e=[1,0,0,0,1,0,0,0,1],!co(e,Fi,Bi,ki,Qs))?!1:(tr.crossVectors(ti,ei),e=[tr.x,tr.y,tr.z],co(e,Fi,Bi,ki,Qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Nn=[new A,new A,new A,new A,new A,new A,new A,new A],gn=new A,Js=new Kn,Fi=new A,Bi=new A,ki=new A,ti=new A,ei=new A,gi=new A,As=new A,Qs=new A,tr=new A,vi=new A;function co(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vi.fromArray(i,r);const a=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=t.dot(vi),c=e.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Gd=new Kn,Cs=new A,ho=new A;class Zr{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Gd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cs.subVectors(t,this.center);const e=Cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cs.copy(t.center).add(ho)),this.expandByPoint(Cs.copy(t.center).sub(ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Un=new A,uo=new A,er=new A,ni=new A,fo=new A,nr=new A,po=new A;class ps{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uo.copy(t).add(e).multiplyScalar(.5),er.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(uo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(er),a=ni.dot(this.direction),l=-ni.dot(er),c=ni.lengthSq(),h=Math.abs(1-o*o);let f,u,p,v;if(h>0)if(f=o*l-a,u=o*a-l,v=r*h,f>=0)if(u>=-v)if(u<=v){const _=1/h;f*=_,u*=_,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-v?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=v?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(uo).addScaledVector(er,u),p}intersectSphere(t,e){Un.subVectors(t.center,this.origin);const n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,s,r){fo.subVectors(e,t),nr.subVectors(n,t),po.crossVectors(fo,nr);let o=this.direction.dot(po),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ni.subVectors(this.origin,t);const l=a*this.direction.dot(nr.crossVectors(ni,nr));if(l<0)return null;const c=a*this.direction.dot(fo.cross(ni));if(c<0||l+c>o)return null;const h=-a*ni.dot(po);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(t,e,n,s,r,o,a,l,c,h,f,u,p,v,_,m){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,p,v,_,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,p,v,_,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=v,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/zi.setFromMatrixColumn(t,0).length(),r=1/zi.setFromMatrixColumn(t,1).length(),o=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=o*h,p=o*f,v=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+v*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=v+p*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,p=l*f,v=c*h,_=c*f;e[0]=u+_*a,e[4]=v*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-v,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,p=l*f,v=c*h,_=c*f;e[0]=u-_*a,e[4]=-o*f,e[8]=v+p*a,e[1]=p+v*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,p=o*f,v=a*h,_=a*f;e[0]=l*h,e[4]=v*c-p,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=p*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,p=o*c,v=a*l,_=a*c;e[0]=l*h,e[4]=_-u*f,e[8]=v*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+v,e[10]=u-_*f}else if(t.order==="XZY"){const u=o*l,p=o*c,v=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=o*h,e[9]=p*f-v,e[2]=v*f-p,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wd,t,Xd)}lookAt(t,e,n){const s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),ii.crossVectors(n,on),ii.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),ii.crossVectors(n,on)),ii.normalize(),ir.crossVectors(on,ii),s[0]=ii.x,s[4]=ir.x,s[8]=on.x,s[1]=ii.y,s[5]=ir.y,s[9]=on.y,s[2]=ii.z,s[6]=ir.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],v=n[2],_=n[6],m=n[10],d=n[14],w=n[3],M=n[7],y=n[11],U=n[15],T=s[0],C=s[4],L=s[8],b=s[12],S=s[1],D=s[5],B=s[9],O=s[13],I=s[2],z=s[6],V=s[10],q=s[14],G=s[3],ut=s[7],ft=s[11],_t=s[15];return r[0]=o*T+a*S+l*I+c*G,r[4]=o*C+a*D+l*z+c*ut,r[8]=o*L+a*B+l*V+c*ft,r[12]=o*b+a*O+l*q+c*_t,r[1]=h*T+f*S+u*I+p*G,r[5]=h*C+f*D+u*z+p*ut,r[9]=h*L+f*B+u*V+p*ft,r[13]=h*b+f*O+u*q+p*_t,r[2]=v*T+_*S+m*I+d*G,r[6]=v*C+_*D+m*z+d*ut,r[10]=v*L+_*B+m*V+d*ft,r[14]=v*b+_*O+m*q+d*_t,r[3]=w*T+M*S+y*I+U*G,r[7]=w*C+M*D+y*z+U*ut,r[11]=w*L+M*B+y*V+U*ft,r[15]=w*b+M*O+y*q+U*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],v=t[3],_=t[7],m=t[11],d=t[15];return v*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*p-n*l*p)+_*(+e*l*p-e*c*u+r*o*u-s*o*p+s*c*h-r*l*h)+m*(+e*c*f-e*a*p-r*o*f+n*o*p+r*a*h-n*c*h)+d*(-s*a*h-e*l*f+e*a*u+s*o*f-n*o*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],v=t[12],_=t[13],m=t[14],d=t[15],w=f*m*c-_*u*c+_*l*p-a*m*p-f*l*d+a*u*d,M=v*u*c-h*m*c-v*l*p+o*m*p+h*l*d-o*u*d,y=h*_*c-v*f*c+v*a*p-o*_*p-h*a*d+o*f*d,U=v*f*l-h*_*l-v*a*u+o*_*u+h*a*m-o*f*m,T=e*w+n*M+s*y+r*U;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=w*C,t[1]=(_*u*r-f*m*r-_*s*p+n*m*p+f*s*d-n*u*d)*C,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*d+n*l*d)*C,t[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*p-n*l*p)*C,t[4]=M*C,t[5]=(h*m*r-v*u*r+v*s*p-e*m*p-h*s*d+e*u*d)*C,t[6]=(v*l*r-o*m*r-v*s*c+e*m*c+o*s*d-e*l*d)*C,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*p+e*l*p)*C,t[8]=y*C,t[9]=(v*f*r-h*_*r-v*n*p+e*_*p+h*n*d-e*f*d)*C,t[10]=(o*_*r-v*a*r+v*n*c-e*_*c-o*n*d+e*a*d)*C,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*p-e*a*p)*C,t[12]=U*C,t[13]=(h*_*s-v*f*s+v*n*u-e*_*u-h*n*m+e*f*m)*C,t[14]=(v*a*s-o*_*s-v*n*l+e*_*l+o*n*m-e*a*m)*C,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*u+e*a*u)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,v=r*f,_=o*h,m=o*f,d=a*f,w=l*c,M=l*h,y=l*f,U=n.x,T=n.y,C=n.z;return s[0]=(1-(_+d))*U,s[1]=(p+y)*U,s[2]=(v-M)*U,s[3]=0,s[4]=(p-y)*T,s[5]=(1-(u+d))*T,s[6]=(m+w)*T,s[7]=0,s[8]=(v+M)*C,s[9]=(m-w)*C,s[10]=(1-(u+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=zi.set(s[0],s[1],s[2]).length();const o=zi.set(s[4],s[5],s[6]).length(),a=zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vn.copy(this);const c=1/r,h=1/o,f=1/a;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=f,vn.elements[9]*=f,vn.elements[10]*=f,e.setFromRotationMatrix(vn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Xn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let p,v;if(a===Xn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Br)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Xn){const l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*c,p=(n+s)*h;let v,_;if(a===Xn)v=(o+r)*f,_=-2*f;else if(a===Br)v=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const zi=new A,vn=new Me,Wd=new A(0,0,0),Xd=new A(1,1,1),ii=new A,ir=new A,on=new A,Al=new Me,Cl=new Zn;class Dn{constructor(t=0,e=0,n=0,s=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Al.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Al,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class qa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $d=0;const Pl=new A,Hi=new Zn,On=new Me,sr=new A,Ps=new A,Yd=new A,qd=new Zn,Rl=new A(1,0,0),Dl=new A(0,1,0),Ll=new A(0,0,1),Il={type:"added"},Zd={type:"removed"},Vi={type:"childadded",child:null},mo={type:"childremoved",child:null};class Ae extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new A,e=new Dn,n=new Zn,s=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new re}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.premultiply(Hi),this}rotateX(t){return this.rotateOnAxis(Rl,t)}rotateY(t){return this.rotateOnAxis(Dl,t)}rotateZ(t){return this.rotateOnAxis(Ll,t)}translateOnAxis(t,e){return Pl.copy(t).applyQuaternion(this.quaternion),this.position.add(Pl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rl,t)}translateY(t){return this.translateOnAxis(Dl,t)}translateZ(t){return this.translateOnAxis(Ll,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sr.copy(t):sr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Ps,sr,this.up):On.lookAt(sr,Ps,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(On),this.quaternion.premultiply(Hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Il),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zd),mo.child=t,this.dispatchEvent(mo),mo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Il),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,Yd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ae.DEFAULT_UP=new A(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new A,Fn=new A,go=new A,Bn=new A,Gi=new A,Wi=new A,Nl=new A,vo=new A,_o=new A,xo=new A,yo=new ye,Mo=new ye,So=new ye;class yn{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_n.subVectors(t,e),s.cross(_n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_n.subVectors(s,e),Fn.subVectors(n,e),go.subVectors(t,e);const o=_n.dot(_n),a=_n.dot(Fn),l=_n.dot(go),c=Fn.dot(Fn),h=Fn.dot(go),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,p=(c*l-a*h)*u,v=(o*h-a*l)*u;return r.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(o,Bn.y),l.addScaledVector(a,Bn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return yo.setScalar(0),Mo.setScalar(0),So.setScalar(0),yo.fromBufferAttribute(t,e),Mo.fromBufferAttribute(t,n),So.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yo,r.x),o.addScaledVector(Mo,r.y),o.addScaledVector(So,r.z),o}static isFrontFacing(t,e,n,s){return _n.subVectors(n,e),Fn.subVectors(t,e),_n.cross(Fn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),_n.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return yn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Gi.subVectors(s,n),Wi.subVectors(r,n),vo.subVectors(t,n);const l=Gi.dot(vo),c=Wi.dot(vo);if(l<=0&&c<=0)return e.copy(n);_o.subVectors(t,s);const h=Gi.dot(_o),f=Wi.dot(_o);if(h>=0&&f<=h)return e.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Gi,o);xo.subVectors(t,r);const p=Gi.dot(xo),v=Wi.dot(xo);if(v>=0&&p<=v)return e.copy(r);const _=p*c-l*v;if(_<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(Wi,a);const m=h*v-p*f;if(m<=0&&f-h>=0&&p-v>=0)return Nl.subVectors(r,s),a=(f-h)/(f-h+(p-v)),e.copy(s).addScaledVector(Nl,a);const d=1/(m+_+u);return o=_*d,a=u*d,e.copy(n).addScaledVector(Gi,o).addScaledVector(Wi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},rr={h:0,s:0,l:0};function bo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ne{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Ld(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=bo(o,r,t+1/3),this.g=bo(o,r,t),this.b=bo(o,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=oh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return de.fromWorkingColorSpace($e.copy(this),t),Math.round(Oe($e.r*255,0,255))*65536+Math.round(Oe($e.g*255,0,255))*256+Math.round(Oe($e.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace($e.copy(this),e);const n=$e.r,s=$e.g,r=$e.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=ze){de.fromWorkingColorSpace($e.copy(this),t);const e=$e.r,n=$e.g,s=$e.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(rr);const n=ro(si.h,rr.h,e),s=ro(si.s,rr.s,e),r=ro(si.l,rr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $e=new ne;ne.NAMES=oh;let Kd=0;class xs extends Ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=_s(),this.name="",this.blending=os,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xo,this.blendDst=$o,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xo&&(n.blendSrc=this.blendSrc),this.blendDst!==$o&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class jn extends xs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new A,or=new ct;class Rn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_l,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)or.fromBufferAttribute(this,e),or.applyMatrix3(t),this.setXY(e,or.x,or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ts(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=nn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ts(e,this.array)),e}setX(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ts(e,this.array)),e}setY(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ts(e,this.array)),e}setZ(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ts(e,this.array)),e}setW(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array),s=nn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_l&&(t.usage=this.usage),t}}class ah extends Rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class lh extends Rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fe extends Rn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let jd=0;const hn=new Me,wo=new Ae,Xi=new A,an=new Kn,Rs=new Kn,ke=new A;class Ge extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ih(t)?lh:ah)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return wo.lookAt(t),wo.updateMatrix(),this.applyMatrix4(wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Rs.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(an.min,Rs.min),an.expandByPoint(ke),ke.addVectors(an.max,Rs.max),an.expandByPoint(ke)):(an.expandByPoint(Rs.min),an.expandByPoint(Rs.max))}an.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ke.fromBufferAttribute(a,c),l&&(Xi.fromBufferAttribute(t,c),ke.add(Xi)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new A,l[L]=new A;const c=new A,h=new A,f=new A,u=new ct,p=new ct,v=new ct,_=new A,m=new A;function d(L,b,S){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,S),u.fromBufferAttribute(r,L),p.fromBufferAttribute(r,b),v.fromBufferAttribute(r,S),h.sub(c),f.sub(c),p.sub(u),v.sub(u);const D=1/(p.x*v.y-v.x*p.y);isFinite(D)&&(_.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(D),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(D),a[L].add(_),a[b].add(_),a[S].add(_),l[L].add(m),l[b].add(m),l[S].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,b=w.length;L<b;++L){const S=w[L],D=S.start,B=S.count;for(let O=D,I=D+B;O<I;O+=3)d(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const M=new A,y=new A,U=new A,T=new A;function C(L){U.fromBufferAttribute(s,L),T.copy(U);const b=a[L];M.copy(b),M.sub(U.multiplyScalar(U.dot(b))).normalize(),y.crossVectors(T,b);const D=y.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,D)}for(let L=0,b=w.length;L<b;++L){const S=w[L],D=S.start,B=S.count;for(let O=D,I=D+B;O<I;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,f=new A;if(t)for(let u=0,p=t.count;u<p;u+=3){const v=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h);let p=0,v=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let d=0;d<h;d++)u[v++]=c[p++]}return new Rn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ge,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){const u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ul=new Me,_i=new ps,ar=new Zr,Ol=new A,lr=new A,cr=new A,hr=new A,Eo=new A,dr=new A,Fl=new A,ur=new A;class It extends Ae{constructor(t=new Ge,e=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){dr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],f=r[l];h!==0&&(Eo.fromBufferAttribute(f,t),o?dr.addScaledVector(Eo,h):dr.addScaledVector(Eo.sub(e),h))}e.add(dr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(ar.containsPoint(_i.origin)===!1&&(_i.intersectSphere(ar,Ol)===null||_i.origin.distanceToSquared(Ol)>(t.far-t.near)**2))&&(Ul.copy(r).invert(),_i.copy(t.ray).applyMatrix4(Ul),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,_=u.length;v<_;v++){const m=u[v],d=o[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,U=M;y<U;y+=3){const T=a.getX(y),C=a.getX(y+1),L=a.getX(y+2);s=fr(this,d,t,n,c,h,f,T,C,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=v,d=_;m<d;m+=3){const w=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=fr(this,o,t,n,c,h,f,w,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,_=u.length;v<_;v++){const m=u[v],d=o[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,U=M;y<U;y+=3){const T=y,C=y+1,L=y+2;s=fr(this,d,t,n,c,h,f,T,C,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=v,d=_;m<d;m+=3){const w=m,M=m+1,y=m+2;s=fr(this,o,t,n,c,h,f,w,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Jd(i,t,e,n,s,r,o,a){let l;if(t.side===Qe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===di,a),l===null)return null;ur.copy(a),ur.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ur);return c<e.near||c>e.far?null:{distance:c,point:ur.clone(),object:i}}function fr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,lr),i.getVertexPosition(l,cr),i.getVertexPosition(c,hr);const h=Jd(i,t,e,n,lr,cr,hr,Fl);if(h){const f=new A;yn.getBarycoord(Fl,lr,cr,hr,f),s&&(h.uv=yn.getInterpolatedAttribute(s,a,l,c,f,new ct)),r&&(h.uv1=yn.getInterpolatedAttribute(r,a,l,c,f,new ct)),o&&(h.normal=yn.getInterpolatedAttribute(o,a,l,c,f,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new A,materialIndex:0};yn.getNormal(lr,cr,hr,u.normal),h.face=u,h.barycoord=f}return h}class fn extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],f=[];let u=0,p=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2));function v(_,m,d,w,M,y,U,T,C,L,b){const S=y/C,D=U/L,B=y/2,O=U/2,I=T/2,z=C+1,V=L+1;let q=0,G=0;const ut=new A;for(let ft=0;ft<V;ft++){const _t=ft*D-O;for(let Ot=0;Ot<z;Ot++){const Wt=Ot*S-B;ut[_]=Wt*w,ut[m]=_t*M,ut[d]=I,c.push(ut.x,ut.y,ut.z),ut[_]=0,ut[m]=0,ut[d]=T>0?1:-1,h.push(ut.x,ut.y,ut.z),f.push(Ot/C),f.push(1-ft/L),q+=1}}for(let ft=0;ft<L;ft++)for(let _t=0;_t<C;_t++){const Ot=u+_t+z*ft,Wt=u+_t+z*(ft+1),$=u+(_t+1)+z*(ft+1),ht=u+(_t+1)+z*ft;l.push(Ot,Wt,ht),l.push(Wt,$,ht),G+=6}a.addGroup(p,G,b),p+=G,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ms(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ke(i){const t={};for(let e=0;e<i.length;e++){const n=ms(i[e]);for(const s in n)t[s]=n[s]}return t}function Qd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ch(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const tu={clone:ms,merge:Ke};var eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends xs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eu,this.fragmentShader=nu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=Qd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class hh extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new A,Bl=new ct,kl=new ct;class Je extends hh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,Bl,kl),e.subVectors(kl,Bl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $i=-90,Yi=1;class iu extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Je($i,Yi,t,e);s.layers=this.layers,this.add(s);const r=new Je($i,Yi,t,e);r.layers=this.layers,this.add(r);const o=new Je($i,Yi,t,e);o.layers=this.layers,this.add(o);const a=new Je($i,Yi,t,e);a.layers=this.layers,this.add(a);const l=new Je($i,Yi,t,e);l.layers=this.layers,this.add(l);const c=new Je($i,Yi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class dh extends tn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:hs,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class su extends ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new dh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fn(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:hi});r.uniforms.tEquirect.value=e;const o=new It(s,r),a=e.minFilter;return e.minFilter===Ai&&(e.minFilter=Pn),new iu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const To=new A,ru=new A,ou=new re;class li{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=To.subVectors(n,e).cross(ru.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(To),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ou.getNormalMatrix(t),s=this.coplanarPoint(To).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new Zr,pr=new A;class Za{constructor(t=new li,e=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],p=s[8],v=s[9],_=s[10],m=s[11],d=s[12],w=s[13],M=s[14],y=s[15];if(n[0].setComponents(l-r,u-c,m-p,y-d).normalize(),n[1].setComponents(l+r,u+c,m+p,y+d).normalize(),n[2].setComponents(l+o,u+h,m+v,y+w).normalize(),n[3].setComponents(l-o,u-h,m-v,y-w).normalize(),n[4].setComponents(l-a,u-f,m-_,y-M).normalize(),e===Xn)n[5].setComponents(l+a,u+f,m+_,y+M).normalize();else if(e===Br)n[5].setComponents(a,f,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(pr.x=s.normal.x>0?t.max.x:t.min.x,pr.y=s.normal.y>0?t.max.y:t.min.y,pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function uh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function au(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,v)=>p.start-v.start);let u=0;for(let p=1;p<f.length;p++){const v=f[u],_=f[p];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++u,f[u]=_)}f.length=u+1;for(let p=0,v=f.length;p<v;p++){const _=f[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class ys extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],v=[],_=[],m=[];for(let d=0;d<h;d++){const w=d*u-o;for(let M=0;M<c;M++){const y=M*f-r;v.push(y,-w,0),_.push(0,0,1),m.push(M/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<a;w++){const M=w+c*d,y=w+c*(d+1),U=w+1+c*(d+1),T=w+1+c*d;p.push(M,y,T),p.push(y,U,T)}this.setIndex(p),this.setAttribute("position",new fe(v,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ys(t.width,t.height,t.widthSegments,t.heightSegments)}}var lu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cu=`#ifdef USE_ALPHAHASH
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
#endif`,hu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,du=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pu=`#ifdef USE_AOMAP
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
#endif`,mu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gu=`#ifdef USE_BATCHING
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
#endif`,vu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_u=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mu=`#ifdef USE_IRIDESCENCE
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
#endif`,Su=`#ifdef USE_BUMPMAP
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
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Au=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ru=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Du=`#define PI 3.141592653589793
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
} // validated`,Lu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Iu=`vec3 transformedNormal = objectNormal;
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
#endif`,Nu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ou=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bu="gl_FragColor = linearToOutputTexel( gl_FragColor );",ku=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zu=`#ifdef USE_ENVMAP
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
#endif`,Hu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vu=`#ifdef USE_ENVMAP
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
#endif`,Gu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wu=`#ifdef USE_ENVMAP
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
#endif`,Xu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$u=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zu=`#ifdef USE_GRADIENTMAP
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
}`,Ku=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ju=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qu=`uniform bool receiveShadow;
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
#endif`,tf=`#ifdef USE_ENVMAP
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
#endif`,ef=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,of=`PhysicalMaterial material;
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
#endif`,af=`struct PhysicalMaterial {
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
}`,lf=`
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,hf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,df=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ff=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_f=`#if defined( USE_POINTS_UV )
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
#endif`,xf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wf=`#ifdef USE_MORPHTARGETS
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
#endif`,Ef=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Af=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Df=`#ifdef USE_NORMALMAP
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
#endif`,Lf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,If=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ff=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yf=`float getShadowMask() {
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
}`,qf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zf=`#ifdef USE_SKINNING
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
#endif`,Kf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,Jf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ep=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,np=`#ifdef USE_TRANSMISSION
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
#endif`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cp=`uniform sampler2D t2D;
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
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`#include <common>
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
}`,mp=`#if DEPTH_PACKING == 3200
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
}`,gp=`#define DISTANCE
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
}`,vp=`#define DISTANCE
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`uniform float scale;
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
}`,Mp=`uniform vec3 diffuse;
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
}`,Sp=`#include <common>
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
}`,bp=`uniform vec3 diffuse;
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
}`,wp=`#define LAMBERT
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
}`,Ep=`#define LAMBERT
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
}`,Tp=`#define MATCAP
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
}`,Ap=`#define MATCAP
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
}`,Cp=`#define NORMAL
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
}`,Pp=`#define NORMAL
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
}`,Rp=`#define PHONG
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
}`,Dp=`#define PHONG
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
}`,Lp=`#define STANDARD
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
}`,Ip=`#define STANDARD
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
}`,Np=`#define TOON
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
}`,Up=`#define TOON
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
}`,Op=`uniform float size;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,kp=`uniform vec3 color;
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
}`,zp=`uniform float rotation;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:lu,alphahash_pars_fragment:cu,alphamap_fragment:hu,alphamap_pars_fragment:du,alphatest_fragment:uu,alphatest_pars_fragment:fu,aomap_fragment:pu,aomap_pars_fragment:mu,batching_pars_vertex:gu,batching_vertex:vu,begin_vertex:_u,beginnormal_vertex:xu,bsdfs:yu,iridescence_fragment:Mu,bumpmap_pars_fragment:Su,clipping_planes_fragment:bu,clipping_planes_pars_fragment:wu,clipping_planes_pars_vertex:Eu,clipping_planes_vertex:Tu,color_fragment:Au,color_pars_fragment:Cu,color_pars_vertex:Pu,color_vertex:Ru,common:Du,cube_uv_reflection_fragment:Lu,defaultnormal_vertex:Iu,displacementmap_pars_vertex:Nu,displacementmap_vertex:Uu,emissivemap_fragment:Ou,emissivemap_pars_fragment:Fu,colorspace_fragment:Bu,colorspace_pars_fragment:ku,envmap_fragment:zu,envmap_common_pars_fragment:Hu,envmap_pars_fragment:Vu,envmap_pars_vertex:Gu,envmap_physical_pars_fragment:tf,envmap_vertex:Wu,fog_vertex:Xu,fog_pars_vertex:$u,fog_fragment:Yu,fog_pars_fragment:qu,gradientmap_pars_fragment:Zu,lightmap_pars_fragment:Ku,lights_lambert_fragment:ju,lights_lambert_pars_fragment:Ju,lights_pars_begin:Qu,lights_toon_fragment:ef,lights_toon_pars_fragment:nf,lights_phong_fragment:sf,lights_phong_pars_fragment:rf,lights_physical_fragment:of,lights_physical_pars_fragment:af,lights_fragment_begin:lf,lights_fragment_maps:cf,lights_fragment_end:hf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:uf,logdepthbuf_pars_vertex:ff,logdepthbuf_vertex:pf,map_fragment:mf,map_pars_fragment:gf,map_particle_fragment:vf,map_particle_pars_fragment:_f,metalnessmap_fragment:xf,metalnessmap_pars_fragment:yf,morphinstance_vertex:Mf,morphcolor_vertex:Sf,morphnormal_vertex:bf,morphtarget_pars_vertex:wf,morphtarget_vertex:Ef,normal_fragment_begin:Tf,normal_fragment_maps:Af,normal_pars_fragment:Cf,normal_pars_vertex:Pf,normal_vertex:Rf,normalmap_pars_fragment:Df,clearcoat_normal_fragment_begin:Lf,clearcoat_normal_fragment_maps:If,clearcoat_pars_fragment:Nf,iridescence_pars_fragment:Uf,opaque_fragment:Of,packing:Ff,premultiplied_alpha_fragment:Bf,project_vertex:kf,dithering_fragment:zf,dithering_pars_fragment:Hf,roughnessmap_fragment:Vf,roughnessmap_pars_fragment:Gf,shadowmap_pars_fragment:Wf,shadowmap_pars_vertex:Xf,shadowmap_vertex:$f,shadowmask_pars_fragment:Yf,skinbase_vertex:qf,skinning_pars_vertex:Zf,skinning_vertex:Kf,skinnormal_vertex:jf,specularmap_fragment:Jf,specularmap_pars_fragment:Qf,tonemapping_fragment:tp,tonemapping_pars_fragment:ep,transmission_fragment:np,transmission_pars_fragment:ip,uv_pars_fragment:sp,uv_pars_vertex:rp,uv_vertex:op,worldpos_vertex:ap,background_vert:lp,background_frag:cp,backgroundCube_vert:hp,backgroundCube_frag:dp,cube_vert:up,cube_frag:fp,depth_vert:pp,depth_frag:mp,distanceRGBA_vert:gp,distanceRGBA_frag:vp,equirect_vert:_p,equirect_frag:xp,linedashed_vert:yp,linedashed_frag:Mp,meshbasic_vert:Sp,meshbasic_frag:bp,meshlambert_vert:wp,meshlambert_frag:Ep,meshmatcap_vert:Tp,meshmatcap_frag:Ap,meshnormal_vert:Cp,meshnormal_frag:Pp,meshphong_vert:Rp,meshphong_frag:Dp,meshphysical_vert:Lp,meshphysical_frag:Ip,meshtoon_vert:Np,meshtoon_frag:Up,points_vert:Op,points_frag:Fp,shadow_vert:Bp,shadow_frag:kp,sprite_vert:zp,sprite_frag:Hp},Dt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},An={basic:{uniforms:Ke([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Ke([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ne(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Ke([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Ke([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Ke([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new ne(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Ke([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Ke([Dt.points,Dt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Ke([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Ke([Dt.common,Dt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Ke([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Ke([Dt.sprite,Dt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:Ke([Dt.common,Dt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:Ke([Dt.lights,Dt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};An.physical={uniforms:Ke([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};const mr={r:0,b:0,g:0},yi=new Dn,Vp=new Me;function Gp(i,t,e,n,s,r,o){const a=new ne(0);let l=r===!0?0:1,c,h,f=null,u=0,p=null;function v(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function _(w){let M=!1;const y=v(w);y===null?d(a,l):y&&y.isColor&&(d(y,1),M=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,M){const y=v(M);y&&(y.isCubeTexture||y.mapping===Yr)?(h===void 0&&(h=new It(new fn(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:ms(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),yi.copy(M.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vp.makeRotationFromEuler(yi)),h.material.toneMapped=de.getTransfer(y.colorSpace)!==_e,(f!==y||u!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new It(new ys(2,2),new fi({name:"BackgroundMaterial",uniforms:ms(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=de.getTransfer(y.colorSpace)!==_e,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,u=y.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function d(w,M){w.getRGB(mr,ch(i)),n.buffers.color.setClear(mr.r,mr.g,mr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),l=M,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,d(a,l)},render:_,addToRenderList:m}}function Wp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(S,D,B,O,I){let z=!1;const V=f(O,B,D);r!==V&&(r=V,c(r.object)),z=p(S,O,B,I),z&&v(S,O,B,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(S,D,B,O),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function f(S,D,B){const O=B.wireframe===!0;let I=n[S.id];I===void 0&&(I={},n[S.id]=I);let z=I[D.id];z===void 0&&(z={},I[D.id]=z);let V=z[O];return V===void 0&&(V=u(l()),z[O]=V),V}function u(S){const D=[],B=[],O=[];for(let I=0;I<e;I++)D[I]=0,B[I]=0,O[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:O,object:S,attributes:{},index:null}}function p(S,D,B,O){const I=r.attributes,z=D.attributes;let V=0;const q=B.getAttributes();for(const G in q)if(q[G].location>=0){const ft=I[G];let _t=z[G];if(_t===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor)),ft===void 0||ft.attribute!==_t||_t&&ft.data!==_t.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function v(S,D,B,O){const I={},z=D.attributes;let V=0;const q=B.getAttributes();for(const G in q)if(q[G].location>=0){let ft=z[G];ft===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(ft=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(ft=S.instanceColor));const _t={};_t.attribute=ft,ft&&ft.data&&(_t.data=ft.data),I[G]=_t,V++}r.attributes=I,r.attributesNum=V,r.index=O}function _(){const S=r.newAttributes;for(let D=0,B=S.length;D<B;D++)S[D]=0}function m(S){d(S,0)}function d(S,D){const B=r.newAttributes,O=r.enabledAttributes,I=r.attributeDivisors;B[S]=1,O[S]===0&&(i.enableVertexAttribArray(S),O[S]=1),I[S]!==D&&(i.vertexAttribDivisor(S,D),I[S]=D)}function w(){const S=r.newAttributes,D=r.enabledAttributes;for(let B=0,O=D.length;B<O;B++)D[B]!==S[B]&&(i.disableVertexAttribArray(B),D[B]=0)}function M(S,D,B,O,I,z,V){V===!0?i.vertexAttribIPointer(S,D,B,I,z):i.vertexAttribPointer(S,D,B,O,I,z)}function y(S,D,B,O){_();const I=O.attributes,z=B.getAttributes(),V=D.defaultAttributeValues;for(const q in z){const G=z[q];if(G.location>=0){let ut=I[q];if(ut===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(ut=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(ut=S.instanceColor)),ut!==void 0){const ft=ut.normalized,_t=ut.itemSize,Ot=t.get(ut);if(Ot===void 0)continue;const Wt=Ot.buffer,$=Ot.type,ht=Ot.bytesPerElement,Et=$===i.INT||$===i.UNSIGNED_INT||ut.gpuType===Va;if(ut.isInterleavedBufferAttribute){const Y=ut.data,nt=Y.stride,it=ut.offset;if(Y.isInstancedInterleavedBuffer){for(let st=0;st<G.locationSize;st++)d(G.location+st,Y.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let st=0;st<G.locationSize;st++)m(G.location+st);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let st=0;st<G.locationSize;st++)M(G.location+st,_t/G.locationSize,$,ft,nt*ht,(it+_t/G.locationSize*st)*ht,Et)}else{if(ut.isInstancedBufferAttribute){for(let Y=0;Y<G.locationSize;Y++)d(G.location+Y,ut.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Y=0;Y<G.locationSize;Y++)m(G.location+Y);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let Y=0;Y<G.locationSize;Y++)M(G.location+Y,_t/G.locationSize,$,ft,_t*ht,_t/G.locationSize*Y*ht,Et)}}else if(V!==void 0){const ft=V[q];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(G.location,ft);break;case 3:i.vertexAttrib3fv(G.location,ft);break;case 4:i.vertexAttrib4fv(G.location,ft);break;default:i.vertexAttrib1fv(G.location,ft)}}}}w()}function U(){L();for(const S in n){const D=n[S];for(const B in D){const O=D[B];for(const I in O)h(O[I].object),delete O[I];delete D[B]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;const D=n[S.id];for(const B in D){const O=D[B];for(const I in O)h(O[I].object),delete O[I];delete D[B]}delete n[S.id]}function C(S){for(const D in n){const B=n[D];if(B[S.id]===void 0)continue;const O=B[S.id];for(const I in O)h(O[I].object),delete O[I];delete B[S.id]}}function L(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:U,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function Xp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let v=0;v<f;v++)p+=h[v];e.update(p,n,1)}function l(c,h,f,u){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)o(c[v],h[v],u[v]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let v=0;for(let _=0;_<f;_++)v+=h[_]*u[_];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $p(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Mn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const L=C===Ys&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==qn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Wn&&!L)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=v>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:U,maxSamples:T}}function Yp(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new li,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){const v=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{const w=r?0:n,M=w*4;let y=d.clippingState||null;l.value=y,y=h(v,u,M,p);for(let U=0;U!==M;++U)y[U]=e[U];d.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,v){const _=f!==null?f.length:0;let m=null;if(_!==0){if(m=l.value,v!==!0||m===null){const d=p+_*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,y=p;M!==_;++M,y+=4)o.copy(f[M]).applyMatrix4(w,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function qp(i){let t=new WeakMap;function e(o,a){return a===ta?o.mapping=hs:a===ea&&(o.mapping=ds),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ta||a===ea)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new su(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class fh extends hh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ns=4,zl=[.125,.215,.35,.446,.526,.582],Ei=20,Ao=new fh,Hl=new ne;let Co=null,Po=0,Ro=0,Do=!1;const Si=(1+Math.sqrt(5))/2,qi=1/Si,Vl=[new A(-Si,qi,0),new A(Si,qi,0),new A(-qi,0,Si),new A(qi,0,Si),new A(0,Si,-qi),new A(0,Si,qi),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class Ra{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Co=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Co,Po,Ro),this._renderer.xr.enabled=Do,t.scissorTest=!1,gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hs||t.mapping===ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Co=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Ro=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:Ys,format:Mn,colorSpace:vs,depthBuffer:!1},s=Gl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zp(r)),this._blurMaterial=Kp(r,t,e)}return s}_compileMaterial(t){const e=new It(this._lodPlanes[0],t);this._renderer.compile(e,Ao)}_sceneToCubeUV(t,e,n,s){const a=new Je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Hl),h.toneMapping=$n,h.autoClear=!1;const p=new jn({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),v=new It(new fn,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Hl),_=!0);for(let d=0;d<6;d++){const w=d%3;w===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):w===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const M=this._cubeSize;gr(s,w*M,d>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(v,a),h.render(t,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===hs||t.mapping===ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;gr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ao)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Vl[(s-r-1)%Vl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new It(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ei-1),_=r/v,m=isFinite(r)?1+Math.floor(h*_):Ei;m>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);const d=[];let w=0;for(let C=0;C<Ei;++C){const L=C/_,b=Math.exp(-L*L/2);d.push(b),C===0?w+=b:C<m&&(w+=2*b)}for(let C=0;C<d.length;C++)d[C]=d[C]/w;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=v,u.mipInt.value=M-n;const y=this._sizeLods[s],U=3*y*(s>M-ns?s-M+ns:0),T=4*(this._cubeSize-y);gr(e,U,T,3*y,2*y),l.setRenderTarget(e),l.render(f,Ao)}}function Zp(i){const t=[],e=[],n=[];let s=i;const r=i-ns+1+zl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ns?l=zl[o-i+ns-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,v=6,_=3,m=2,d=1,w=new Float32Array(_*v*p),M=new Float32Array(m*v*p),y=new Float32Array(d*v*p);for(let T=0;T<p;T++){const C=T%3*2/3-1,L=T>2?0:-1,b=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];w.set(b,_*v*T),M.set(u,m*v*T);const S=[T,T,T,T,T,T];y.set(S,d*v*T)}const U=new Ge;U.setAttribute("position",new Rn(w,_)),U.setAttribute("uv",new Rn(M,m)),U.setAttribute("faceIndex",new Rn(y,d)),t.push(U),s>ns&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gl(i,t,e){const n=new ui(i,t,e);return n.texture.mapping=Yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Kp(i,t,e){const n=new Float32Array(Ei),s=new A(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Wl(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Xl(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Ka(){return`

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
	`}function jp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ta||l===ea,h=l===hs||l===ds;if(c||h){let f=t.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Ra(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Ra(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Jp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Os("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qp(i,t,e,n){const s={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const v in u.attributes)t.remove(u.attributes[v]);for(const v in u.morphAttributes){const _=u.morphAttributes[v];for(let m=0,d=_.length;m<d;m++)t.remove(_[m])}u.removeEventListener("dispose",o),delete s[u.id];const p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){const u=f.attributes;for(const v in u)t.update(u[v],i.ARRAY_BUFFER);const p=f.morphAttributes;for(const v in p){const _=p[v];for(let m=0,d=_.length;m<d;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(f){const u=[],p=f.index,v=f.attributes.position;let _=0;if(p!==null){const w=p.array;_=p.version;for(let M=0,y=w.length;M<y;M+=3){const U=w[M+0],T=w[M+1],C=w[M+2];u.push(U,T,T,C,C,U)}}else if(v!==void 0){const w=v.array;_=v.version;for(let M=0,y=w.length/3-1;M<y;M+=3){const U=M+0,T=M+1,C=M+2;u.push(U,T,T,C,C,U)}}else return;const m=new(ih(u)?lh:ah)(u,1);m.version=_;const d=r.get(f);d&&t.remove(d),r.set(f,m)}function h(f){const u=r.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function tm(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function c(u,p,v){v!==0&&(i.drawElementsInstanced(n,p,r,u*o,v),e.update(p,n,v))}function h(u,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,v);let m=0;for(let d=0;d<v;d++)m+=p[d];e.update(m,n,1)}function f(u,p,v,_){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)c(u[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,_,0,v);let d=0;for(let w=0;w<v;w++)d+=p[w]*_[w];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function em(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function nm(i,t,e){const n=new WeakMap,s=new ye;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let b=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),v===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,U=1;y>t.maxTextureSize&&(U=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const T=new Float32Array(y*U*4*f),C=new rh(T,y,U,f);C.type=Wn,C.needsUpdate=!0;const L=M*4;for(let S=0;S<f;S++){const D=m[S],B=d[S],O=w[S],I=y*U*4*S;for(let z=0;z<D.count;z++){const V=z*L;p===!0&&(s.fromBufferAttribute(D,z),T[I+V+0]=s.x,T[I+V+1]=s.y,T[I+V+2]=s.z,T[I+V+3]=0),v===!0&&(s.fromBufferAttribute(B,z),T[I+V+4]=s.x,T[I+V+5]=s.y,T[I+V+6]=s.z,T[I+V+7]=0),_===!0&&(s.fromBufferAttribute(O,z),T[I+V+8]=s.x,T[I+V+9]=s.y,T[I+V+10]=s.z,T[I+V+11]=O.itemSize===4?s.w:1)}}u={count:f,texture:C,size:new ct(y,U)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function im(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class ph extends tn{constructor(t,e,n,s,r,o,a,l,c,h=as){if(h!==as&&h!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===as&&(n=Pi),n===void 0&&h===fs&&(n=us),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const mh=new tn,$l=new ph(1,1),gh=new rh,vh=new Vd,_h=new dh,Yl=[],ql=[],Zl=new Float32Array(16),Kl=new Float32Array(9),jl=new Float32Array(4);function Ms(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Yl[s];if(r===void 0&&(r=new Float32Array(s),Yl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Kr(i,t){let e=ql[t];e===void 0&&(e=new Int32Array(t),ql[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function lm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Fe(e,n))return;jl.set(n),i.uniformMatrix2fv(this.addr,!1,jl),Be(e,n)}}function cm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Fe(e,n))return;Kl.set(n),i.uniformMatrix3fv(this.addr,!1,Kl),Be(e,n)}}function hm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Fe(e,n))return;Zl.set(n),i.uniformMatrix4fv(this.addr,!1,Zl),Be(e,n)}}function dm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function mm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function _m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function xm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($l.compareFunction=nh,r=$l):r=mh,e.setTexture2D(t||r,s)}function ym(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vh,s)}function Mm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_h,s)}function Sm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gh,s)}function bm(i){switch(i){case 5126:return sm;case 35664:return rm;case 35665:return om;case 35666:return am;case 35674:return lm;case 35675:return cm;case 35676:return hm;case 5124:case 35670:return dm;case 35667:case 35671:return um;case 35668:case 35672:return fm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return gm;case 36295:return vm;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return Mm;case 36289:case 36303:case 36311:case 36292:return Sm}}function wm(i,t){i.uniform1fv(this.addr,t)}function Em(i,t){const e=Ms(t,this.size,2);i.uniform2fv(this.addr,e)}function Tm(i,t){const e=Ms(t,this.size,3);i.uniform3fv(this.addr,e)}function Am(i,t){const e=Ms(t,this.size,4);i.uniform4fv(this.addr,e)}function Cm(i,t){const e=Ms(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Pm(i,t){const e=Ms(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Rm(i,t){const e=Ms(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dm(i,t){i.uniform1iv(this.addr,t)}function Lm(i,t){i.uniform2iv(this.addr,t)}function Im(i,t){i.uniform3iv(this.addr,t)}function Nm(i,t){i.uniform4iv(this.addr,t)}function Um(i,t){i.uniform1uiv(this.addr,t)}function Om(i,t){i.uniform2uiv(this.addr,t)}function Fm(i,t){i.uniform3uiv(this.addr,t)}function Bm(i,t){i.uniform4uiv(this.addr,t)}function km(i,t,e){const n=this.cache,s=t.length,r=Kr(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||mh,r[o])}function zm(i,t,e){const n=this.cache,s=t.length,r=Kr(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vh,r[o])}function Hm(i,t,e){const n=this.cache,s=t.length,r=Kr(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_h,r[o])}function Vm(i,t,e){const n=this.cache,s=t.length,r=Kr(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gh,r[o])}function Gm(i){switch(i){case 5126:return wm;case 35664:return Em;case 35665:return Tm;case 35666:return Am;case 35674:return Cm;case 35675:return Pm;case 35676:return Rm;case 5124:case 35670:return Dm;case 35667:case 35671:return Lm;case 35668:case 35672:return Im;case 35669:case 35673:return Nm;case 5125:return Um;case 36294:return Om;case 36295:return Fm;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Vm}}class Wm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=bm(e.type)}}class Xm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gm(e.type)}}class $m{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Lo=/(\w+)(\])?(\[|\.)?/g;function Jl(i,t){i.seq.push(t),i.map[t.id]=t}function Ym(i,t,e){const n=i.name,s=n.length;for(Lo.lastIndex=0;;){const r=Lo.exec(n),o=Lo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jl(e,c===void 0?new Wm(a,i,t):new Xm(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new $m(a),Jl(e,f)),e=f}}}class Ir{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ym(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Ql(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const qm=37297;let Zm=0;function Km(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const tc=new re;function jm(i){de._getMatrix(tc,de.workingColorSpace,i);const t=`mat3( ${tc.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case qr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ec(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Km(i.getShaderSource(t),o)}else return s}function Jm(i,t){const e=jm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Qm(i,t){let e;switch(t){case md:e="Linear";break;case gd:e="Reinhard";break;case vd:e="Cineon";break;case Gc:e="ACESFilmic";break;case xd:e="AgX";break;case yd:e="Neutral";break;case _d:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const vr=new A;function t0(){de.getLuminanceCoefficients(vr);const i=vr.x.toFixed(4),t=vr.y.toFixed(4),e=vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function n0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function i0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fs(i){return i!==""}function nc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ic(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const s0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Da(i){return i.replace(s0,o0)}const r0=new Map;function o0(i,t){let e=oe[t];if(e===void 0){const n=r0.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Da(e)}const a0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sc(i){return i.replace(a0,l0)}function l0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function c0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function h0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hs:case ds:t="ENVMAP_TYPE_CUBE";break;case Yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function d0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ds:t="ENVMAP_MODE_REFRACTION";break}return t}function u0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vc:t="ENVMAP_BLENDING_MULTIPLY";break;case fd:t="ENVMAP_BLENDING_MIX";break;case pd:t="ENVMAP_BLENDING_ADD";break}return t}function f0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function p0(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=c0(e),c=h0(e),h=d0(e),f=u0(e),u=f0(e),p=e0(e),v=n0(r),_=s.createProgram();let m,d,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Fs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Fs).join(`
`),d.length>0&&(d+=`
`)):(m=[rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),d=[rc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?oe.tonemapping_pars_fragment:"",e.toneMapping!==$n?Qm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Jm("linearToOutputTexel",e.outputColorSpace),t0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),o=Da(o),o=nc(o,e),o=ic(o,e),a=Da(a),a=nc(a,e),a=ic(a,e),o=sc(o),a=sc(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=w+m+o,y=w+d+a,U=Ql(s,s.VERTEX_SHADER,M),T=Ql(s,s.FRAGMENT_SHADER,y);s.attachShader(_,U),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(D){if(i.debug.checkShaderErrors){const B=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(U).trim(),I=s.getShaderInfoLog(T).trim();let z=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,U,T);else{const q=ec(s,U,"vertex"),G=ec(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+B+`
`+q+`
`+G)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||I==="")&&(V=!1);V&&(D.diagnostics={runnable:z,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:I,prefix:d}})}s.deleteShader(U),s.deleteShader(T),L=new Ir(s,_),b=i0(s,_)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,qm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=U,this.fragmentShader=T,this}let m0=0;class g0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new v0(t),e.set(t,n)),n}}class v0{constructor(t){this.id=m0++,this.code=t,this.usedTimes=0}}function _0(i,t,e,n,s,r,o){const a=new qa,l=new g0,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,D,B,O){const I=B.fog,z=O.geometry,V=b.isMeshStandardMaterial?B.environment:null,q=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),G=q&&q.mapping===Yr?q.image.height:null,ut=v[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const ft=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,_t=ft!==void 0?ft.length:0;let Ot=0;z.morphAttributes.position!==void 0&&(Ot=1),z.morphAttributes.normal!==void 0&&(Ot=2),z.morphAttributes.color!==void 0&&(Ot=3);let Wt,$,ht,Et;if(ut){const Zt=An[ut];Wt=Zt.vertexShader,$=Zt.fragmentShader}else Wt=b.vertexShader,$=b.fragmentShader,l.update(b),ht=l.getVertexShaderID(b),Et=l.getFragmentShaderID(b);const Y=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),it=O.isInstancedMesh===!0,st=O.isBatchedMesh===!0,Mt=!!b.map,K=!!b.matcap,j=!!q,P=!!b.aoMap,gt=!!b.lightMap,rt=!!b.bumpMap,wt=!!b.normalMap,St=!!b.displacementMap,$t=!!b.emissiveMap,Pt=!!b.metalnessMap,R=!!b.roughnessMap,x=b.anisotropy>0,N=b.clearcoat>0,F=b.dispersion>0,J=b.iridescence>0,Z=b.sheen>0,yt=b.transmission>0,dt=x&&!!b.anisotropyMap,vt=N&&!!b.clearcoatMap,zt=N&&!!b.clearcoatNormalMap,ot=N&&!!b.clearcoatRoughnessMap,Ct=J&&!!b.iridescenceMap,kt=J&&!!b.iridescenceThicknessMap,X=Z&&!!b.sheenColorMap,at=Z&&!!b.sheenRoughnessMap,Ht=!!b.specularMap,Ft=!!b.specularColorMap,jt=!!b.specularIntensityMap,k=yt&&!!b.transmissionMap,pt=yt&&!!b.thicknessMap,et=!!b.gradientMap,lt=!!b.alphaMap,Tt=b.alphaTest>0,Lt=!!b.alphaHash,mt=!!b.extensions;let Qt=$n;b.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Qt=i.toneMapping);const ie={shaderID:ut,shaderType:b.type,shaderName:b.name,vertexShader:Wt,fragmentShader:$,defines:b.defines,customVertexShaderID:ht,customFragmentShaderID:Et,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:st,batchingColor:st&&O._colorsTexture!==null,instancing:it,instancingColor:it&&O.instanceColor!==null,instancingMorph:it&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:vs,alphaToCoverage:!!b.alphaToCoverage,map:Mt,matcap:K,envMap:j,envMapMode:j&&q.mapping,envMapCubeUVHeight:G,aoMap:P,lightMap:gt,bumpMap:rt,normalMap:wt,displacementMap:u&&St,emissiveMap:$t,normalMapObjectSpace:wt&&b.normalMapType===wd,normalMapTangentSpace:wt&&b.normalMapType===eh,metalnessMap:Pt,roughnessMap:R,anisotropy:x,anisotropyMap:dt,clearcoat:N,clearcoatMap:vt,clearcoatNormalMap:zt,clearcoatRoughnessMap:ot,dispersion:F,iridescence:J,iridescenceMap:Ct,iridescenceThicknessMap:kt,sheen:Z,sheenColorMap:X,sheenRoughnessMap:at,specularMap:Ht,specularColorMap:Ft,specularIntensityMap:jt,transmission:yt,transmissionMap:k,thicknessMap:pt,gradientMap:et,opaque:b.transparent===!1&&b.blending===os&&b.alphaToCoverage===!1,alphaMap:lt,alphaTest:Tt,alphaHash:Lt,combine:b.combine,mapUv:Mt&&_(b.map.channel),aoMapUv:P&&_(b.aoMap.channel),lightMapUv:gt&&_(b.lightMap.channel),bumpMapUv:rt&&_(b.bumpMap.channel),normalMapUv:wt&&_(b.normalMap.channel),displacementMapUv:St&&_(b.displacementMap.channel),emissiveMapUv:$t&&_(b.emissiveMap.channel),metalnessMapUv:Pt&&_(b.metalnessMap.channel),roughnessMapUv:R&&_(b.roughnessMap.channel),anisotropyMapUv:dt&&_(b.anisotropyMap.channel),clearcoatMapUv:vt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:zt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:X&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:at&&_(b.sheenRoughnessMap.channel),specularMapUv:Ht&&_(b.specularMap.channel),specularColorMapUv:Ft&&_(b.specularColorMap.channel),specularIntensityMapUv:jt&&_(b.specularIntensityMap.channel),transmissionMapUv:k&&_(b.transmissionMap.channel),thicknessMapUv:pt&&_(b.thicknessMap.channel),alphaMapUv:lt&&_(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(wt||x),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(Mt||lt),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:nt,skinning:O.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Ot,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Mt&&b.map.isVideoTexture===!0&&de.getTransfer(b.map.colorSpace)===_e,decodeVideoTextureEmissive:$t&&b.emissiveMap.isVideoTexture===!0&&de.getTransfer(b.emissiveMap.colorSpace)===_e,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===xn,flipSided:b.side===Qe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:mt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&b.extensions.multiDraw===!0||st)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ie.vertexUv1s=c.has(1),ie.vertexUv2s=c.has(2),ie.vertexUv3s=c.has(3),c.clear(),ie}function d(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)S.push(D),S.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(w(S,b),M(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function w(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){const S=v[b.type];let D;if(S){const B=An[S];D=tu.clone(B.uniforms)}else D=b.uniforms;return D}function U(b,S){let D;for(let B=0,O=h.length;B<O;B++){const I=h[B];if(I.cacheKey===S){D=I,++D.usedTimes;break}}return D===void 0&&(D=new p0(i,S,b,r),h.push(D)),D}function T(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:U,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:L}}function x0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function y0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function oc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ac(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,p,v,_,m){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:v,renderOrder:f.renderOrder,z:_,group:m},i[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=v,d.renderOrder=f.renderOrder,d.z=_,d.group=m),t++,d}function a(f,u,p,v,_,m){const d=o(f,u,p,v,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(f,u,p,v,_,m){const d=o(f,u,p,v,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(f,u){e.length>1&&e.sort(f||y0),n.length>1&&n.sort(u||oc),s.length>1&&s.sort(u||oc)}function h(){for(let f=t,u=i.length;f<u;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function M0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new ac,i.set(n,[o])):s>=r.length?(o=new ac,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function S0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new ne};break;case"SpotLight":e={position:new A,direction:new A,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function b0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let w0=0;function E0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function T0(i){const t=new S0,e=b0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);const s=new A,r=new Me,o=new Me;function a(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,v=0,_=0,m=0,d=0,w=0,M=0,y=0,U=0,T=0,C=0;c.sort(E0);for(let b=0,S=c.length;b<S;b++){const D=c[b],B=D.color,O=D.intensity,I=D.distance,z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=B.r*O,f+=B.g*O,u+=B.b*O;else if(D.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(D.sh.coefficients[V],O);C++}else if(D.isDirectionalLight){const V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,G=e.get(D);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=D.shadow.matrix,w++}n.directional[p]=V,p++}else if(D.isSpotLight){const V=t.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(B).multiplyScalar(O),V.distance=I,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[_]=V;const q=D.shadow;if(D.map&&(n.spotLightMap[U]=D.map,U++,q.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[_]=q.matrix,D.castShadow){const G=e.get(D);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=z,y++}_++}else if(D.isRectAreaLight){const V=t.get(D);V.color.copy(B).multiplyScalar(O),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=V,m++}else if(D.isPointLight){const V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){const q=D.shadow,G=e.get(D);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,n.pointShadow[v]=G,n.pointShadowMap[v]=z,n.pointShadowMatrix[v]=D.shadow.matrix,M++}n.point[v]=V,v++}else if(D.isHemisphereLight){const V=t.get(D);V.skyColor.copy(D.color).multiplyScalar(O),V.groundColor.copy(D.groundColor).multiplyScalar(O),n.hemi[d]=V,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==p||L.pointLength!==v||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==w||L.numPointShadows!==M||L.numSpotShadows!==y||L.numSpotMaps!==U||L.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=v,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+U-T,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,L.directionalLength=p,L.pointLength=v,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=w,L.numPointShadows=M,L.numSpotShadows=y,L.numSpotMaps=U,L.numLightProbes=C,n.version=w0++)}function l(c,h){let f=0,u=0,p=0,v=0,_=0;const m=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){const M=c[d];if(M.isDirectionalLight){const y=n.directional[f];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(M.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const y=n.rectArea[v];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function lc(i){const t=new T0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function A0(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new lc(i),t.set(s,[a])):r>=o.length?(a=new lc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class C0 extends xs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class P0 extends xs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const R0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D0=`uniform sampler2D shadow_pass;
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
}`;function L0(i,t,e){let n=new Za;const s=new ct,r=new ct,o=new ye,a=new C0({depthPacking:bd}),l=new P0,c={},h=e.maxTextureSize,f={[di]:Qe,[Qe]:di,[xn]:xn},u=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:R0,fragmentShader:D0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const v=new Ge;v.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new It(v,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zc;let d=this.type;this.render=function(T,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const b=i.getRenderTarget(),S=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(hi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const O=d!==zn&&this.type===zn,I=d===zn&&this.type!==zn;for(let z=0,V=T.length;z<V;z++){const q=T[z],G=q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ut=G.getFrameExtents();if(s.multiply(ut),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,G.mapSize.y=r.y)),G.map===null||O===!0||I===!0){const _t=this.type!==zn?{minFilter:Sn,magFilter:Sn}:{};G.map!==null&&G.map.dispose(),G.map=new ui(s.x,s.y,_t),G.map.texture.name=q.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const ft=G.getViewportCount();for(let _t=0;_t<ft;_t++){const Ot=G.getViewport(_t);o.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),B.viewport(o),G.updateMatrices(q,_t),n=G.getFrustum(),y(C,L,G.camera,q,this.type)}G.isPointLightShadow!==!0&&this.type===zn&&w(G,L),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,D)};function w(T,C){const L=t.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ui(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,L,u,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,L,p,_,null)}function M(T,C,L,b){let S=null;const D=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)S=D;else if(S=L.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const B=S.uuid,O=C.uuid;let I=c[B];I===void 0&&(I={},c[B]=I);let z=I[O];z===void 0&&(z=S.clone(),I[O]=z,C.addEventListener("dispose",U)),S=z}if(S.visible=C.visible,S.wireframe=C.wireframe,b===zn?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:f[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const B=i.properties.get(S);B.light=L}return S}function y(T,C,L,b,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===zn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);const O=t.update(T),I=T.material;if(Array.isArray(I)){const z=O.groups;for(let V=0,q=z.length;V<q;V++){const G=z[V],ut=I[G.materialIndex];if(ut&&ut.visible){const ft=M(T,ut,b,S);T.onBeforeShadow(i,T,C,L,O,ft,G),i.renderBufferDirect(L,null,O,ft,T,G),T.onAfterShadow(i,T,C,L,O,ft,G)}}}else if(I.visible){const z=M(T,I,b,S);T.onBeforeShadow(i,T,C,L,O,z,null),i.renderBufferDirect(L,null,O,z,T,null),T.onAfterShadow(i,T,C,L,O,z,null)}}const B=T.children;for(let O=0,I=B.length;O<I;O++)y(B[O],C,L,b,S)}function U(T){T.target.removeEventListener("dispose",U);for(const L in c){const b=c[L],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const I0={[Yo]:qo,[Zo]:Jo,[Ko]:Qo,[cs]:jo,[qo]:Yo,[Jo]:Zo,[Qo]:Ko,[jo]:cs};function N0(i,t){function e(){let k=!1;const pt=new ye;let et=null;const lt=new ye(0,0,0,0);return{setMask:function(Tt){et!==Tt&&!k&&(i.colorMask(Tt,Tt,Tt,Tt),et=Tt)},setLocked:function(Tt){k=Tt},setClear:function(Tt,Lt,mt,Qt,ie){ie===!0&&(Tt*=Qt,Lt*=Qt,mt*=Qt),pt.set(Tt,Lt,mt,Qt),lt.equals(pt)===!1&&(i.clearColor(Tt,Lt,mt,Qt),lt.copy(pt))},reset:function(){k=!1,et=null,lt.set(-1,0,0,0)}}}function n(){let k=!1,pt=!1,et=null,lt=null,Tt=null;return{setReversed:function(Lt){if(pt!==Lt){const mt=t.get("EXT_clip_control");pt?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT);const Qt=Tt;Tt=null,this.setClear(Qt)}pt=Lt},getReversed:function(){return pt},setTest:function(Lt){Lt?Y(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(Lt){et!==Lt&&!k&&(i.depthMask(Lt),et=Lt)},setFunc:function(Lt){if(pt&&(Lt=I0[Lt]),lt!==Lt){switch(Lt){case Yo:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case cs:i.depthFunc(i.LEQUAL);break;case Ko:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case Jo:i.depthFunc(i.GREATER);break;case Qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=Lt}},setLocked:function(Lt){k=Lt},setClear:function(Lt){Tt!==Lt&&(pt&&(Lt=1-Lt),i.clearDepth(Lt),Tt=Lt)},reset:function(){k=!1,et=null,lt=null,Tt=null,pt=!1}}}function s(){let k=!1,pt=null,et=null,lt=null,Tt=null,Lt=null,mt=null,Qt=null,ie=null;return{setTest:function(Zt){k||(Zt?Y(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(Zt){pt!==Zt&&!k&&(i.stencilMask(Zt),pt=Zt)},setFunc:function(Zt,ae,ve){(et!==Zt||lt!==ae||Tt!==ve)&&(i.stencilFunc(Zt,ae,ve),et=Zt,lt=ae,Tt=ve)},setOp:function(Zt,ae,ve){(Lt!==Zt||mt!==ae||Qt!==ve)&&(i.stencilOp(Zt,ae,ve),Lt=Zt,mt=ae,Qt=ve)},setLocked:function(Zt){k=Zt},setClear:function(Zt){ie!==Zt&&(i.clearStencil(Zt),ie=Zt)},reset:function(){k=!1,pt=null,et=null,lt=null,Tt=null,Lt=null,mt=null,Qt=null,ie=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,p=[],v=null,_=!1,m=null,d=null,w=null,M=null,y=null,U=null,T=null,C=new ne(0,0,0),L=0,b=!1,S=null,D=null,B=null,O=null,I=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,q=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=q>=2);let ut=null,ft={};const _t=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),Wt=new ye().fromArray(_t),$=new ye().fromArray(Ot);function ht(k,pt,et,lt){const Tt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(k,Lt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let mt=0;mt<et;mt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(pt+mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Lt}const Et={};Et[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(cs),rt(!1),wt(fl),Y(i.CULL_FACE),P(hi);function Y(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function nt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function it(k,pt){return f[k]!==pt?(i.bindFramebuffer(k,pt),f[k]=pt,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=pt),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function st(k,pt){let et=p,lt=!1;if(k){et=u.get(pt),et===void 0&&(et=[],u.set(pt,et));const Tt=k.textures;if(et.length!==Tt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,mt=Tt.length;Lt<mt;Lt++)et[Lt]=i.COLOR_ATTACHMENT0+Lt;et.length=Tt.length,lt=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,lt=!0);lt&&i.drawBuffers(et)}function Mt(k){return v!==k?(i.useProgram(k),v=k,!0):!1}const K={[wi]:i.FUNC_ADD,[Kh]:i.FUNC_SUBTRACT,[jh]:i.FUNC_REVERSE_SUBTRACT};K[Jh]=i.MIN,K[Qh]=i.MAX;const j={[td]:i.ZERO,[ed]:i.ONE,[nd]:i.SRC_COLOR,[Xo]:i.SRC_ALPHA,[ld]:i.SRC_ALPHA_SATURATE,[od]:i.DST_COLOR,[sd]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[$o]:i.ONE_MINUS_SRC_ALPHA,[ad]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[cd]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[dd]:i.CONSTANT_ALPHA,[ud]:i.ONE_MINUS_CONSTANT_ALPHA};function P(k,pt,et,lt,Tt,Lt,mt,Qt,ie,Zt){if(k===hi){_===!0&&(nt(i.BLEND),_=!1);return}if(_===!1&&(Y(i.BLEND),_=!0),k!==Zh){if(k!==m||Zt!==b){if((d!==wi||y!==wi)&&(i.blendEquation(i.FUNC_ADD),d=wi,y=wi),Zt)switch(k){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFunc(i.ONE,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}w=null,M=null,U=null,T=null,C.set(0,0,0),L=0,m=k,b=Zt}return}Tt=Tt||pt,Lt=Lt||et,mt=mt||lt,(pt!==d||Tt!==y)&&(i.blendEquationSeparate(K[pt],K[Tt]),d=pt,y=Tt),(et!==w||lt!==M||Lt!==U||mt!==T)&&(i.blendFuncSeparate(j[et],j[lt],j[Lt],j[mt]),w=et,M=lt,U=Lt,T=mt),(Qt.equals(C)===!1||ie!==L)&&(i.blendColor(Qt.r,Qt.g,Qt.b,ie),C.copy(Qt),L=ie),m=k,b=!1}function gt(k,pt){k.side===xn?nt(i.CULL_FACE):Y(i.CULL_FACE);let et=k.side===Qe;pt&&(et=!et),rt(et),k.blending===os&&k.transparent===!1?P(hi):P(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const lt=k.stencilWrite;a.setTest(lt),lt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),$t(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(k){S!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),S=k)}function wt(k){k!==Yh?(Y(i.CULL_FACE),k!==D&&(k===fl?i.cullFace(i.BACK):k===qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),D=k}function St(k){k!==B&&(V&&i.lineWidth(k),B=k)}function $t(k,pt,et){k?(Y(i.POLYGON_OFFSET_FILL),(O!==pt||I!==et)&&(i.polygonOffset(pt,et),O=pt,I=et)):nt(i.POLYGON_OFFSET_FILL)}function Pt(k){k?Y(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function R(k){k===void 0&&(k=i.TEXTURE0+z-1),ut!==k&&(i.activeTexture(k),ut=k)}function x(k,pt,et){et===void 0&&(ut===null?et=i.TEXTURE0+z-1:et=ut);let lt=ft[et];lt===void 0&&(lt={type:void 0,texture:void 0},ft[et]=lt),(lt.type!==k||lt.texture!==pt)&&(ut!==et&&(i.activeTexture(et),ut=et),i.bindTexture(k,pt||Et[k]),lt.type=k,lt.texture=pt)}function N(){const k=ft[ut];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function F(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(k){Wt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Wt.copy(k))}function at(k){$.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),$.copy(k))}function Ht(k,pt){let et=c.get(pt);et===void 0&&(et=new WeakMap,c.set(pt,et));let lt=et.get(k);lt===void 0&&(lt=i.getUniformBlockIndex(pt,k.name),et.set(k,lt))}function Ft(k,pt){const lt=c.get(pt).get(k);l.get(pt)!==lt&&(i.uniformBlockBinding(pt,lt,k.__bindingPointIndex),l.set(pt,lt))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ut=null,ft={},f={},u=new WeakMap,p=[],v=null,_=!1,m=null,d=null,w=null,M=null,y=null,U=null,T=null,C=new ne(0,0,0),L=0,b=!1,S=null,D=null,B=null,O=null,I=null,Wt.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:nt,bindFramebuffer:it,drawBuffers:st,useProgram:Mt,setBlending:P,setMaterial:gt,setFlipSided:rt,setCullFace:wt,setLineWidth:St,setPolygonOffset:$t,setScissorTest:Pt,activeTexture:R,bindTexture:x,unbindTexture:N,compressedTexImage2D:F,compressedTexImage3D:J,texImage2D:Ct,texImage3D:kt,updateUBOMapping:Ht,uniformBlockBinding:Ft,texStorage2D:zt,texStorage3D:ot,texSubImage2D:Z,texSubImage3D:yt,compressedTexSubImage2D:dt,compressedTexSubImage3D:vt,scissor:X,viewport:at,reset:jt}}function cc(i,t,e,n){const s=U0(n);switch(e){case qc:return i*t;case Kc:return i*t;case jc:return i*t*2;case Jc:return i*t/s.components*s.byteLength;case Xa:return i*t/s.components*s.byteLength;case Qc:return i*t*2/s.components*s.byteLength;case $a:return i*t*2/s.components*s.byteLength;case Zc:return i*t*3/s.components*s.byteLength;case Mn:return i*t*4/s.components*s.byteLength;case Ya:return i*t*4/s.components*s.byteLength;case Ar:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:case aa:return Math.max(i,16)*Math.max(t,8)/4;case sa:case oa:return Math.max(i,8)*Math.max(t,8)/2;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ma:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ga:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Dr:case Ea:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*16;case th:case Aa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ca:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function U0(i){switch(i){case qn:case Xc:return{byteLength:1,components:1};case Vs:case $c:case Ys:return{byteLength:2,components:1};case Ga:case Wa:return{byteLength:2,components:4};case Pi:case Va:case Wn:return{byteLength:4,components:1};case Yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function O0(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,x){return p?new OffscreenCanvas(R,x):zr("canvas")}function _(R,x,N){let F=1;const J=Pt(R);if((J.width>N||J.height>N)&&(F=N/Math.max(J.width,J.height)),F<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Z=Math.floor(F*J.width),yt=Math.floor(F*J.height);f===void 0&&(f=v(Z,yt));const dt=x?v(Z,yt):f;return dt.width=Z,dt.height=yt,dt.getContext("2d").drawImage(R,0,0,Z,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Z+"x"+yt+")."),dt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,x,N,F,J=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=x;if(x===i.RED&&(N===i.FLOAT&&(Z=i.R32F),N===i.HALF_FLOAT&&(Z=i.R16F),N===i.UNSIGNED_BYTE&&(Z=i.R8)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.R8UI),N===i.UNSIGNED_SHORT&&(Z=i.R16UI),N===i.UNSIGNED_INT&&(Z=i.R32UI),N===i.BYTE&&(Z=i.R8I),N===i.SHORT&&(Z=i.R16I),N===i.INT&&(Z=i.R32I)),x===i.RG&&(N===i.FLOAT&&(Z=i.RG32F),N===i.HALF_FLOAT&&(Z=i.RG16F),N===i.UNSIGNED_BYTE&&(Z=i.RG8)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RG8UI),N===i.UNSIGNED_SHORT&&(Z=i.RG16UI),N===i.UNSIGNED_INT&&(Z=i.RG32UI),N===i.BYTE&&(Z=i.RG8I),N===i.SHORT&&(Z=i.RG16I),N===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),N===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),N===i.UNSIGNED_INT&&(Z=i.RGB32UI),N===i.BYTE&&(Z=i.RGB8I),N===i.SHORT&&(Z=i.RGB16I),N===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),N===i.UNSIGNED_INT&&(Z=i.RGBA32UI),N===i.BYTE&&(Z=i.RGBA8I),N===i.SHORT&&(Z=i.RGBA16I),N===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),x===i.RGBA){const yt=J?qr:de.getTransfer(F);N===i.FLOAT&&(Z=i.RGBA32F),N===i.HALF_FLOAT&&(Z=i.RGBA16F),N===i.UNSIGNED_BYTE&&(Z=yt===_e?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(R,x){let N;return R?x===null||x===Pi||x===us?N=i.DEPTH24_STENCIL8:x===Wn?N=i.DEPTH32F_STENCIL8:x===Vs&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Pi||x===us?N=i.DEPTH_COMPONENT24:x===Wn?N=i.DEPTH_COMPONENT32F:x===Vs&&(N=i.DEPTH_COMPONENT16),N}function U(R,x){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Sn&&R.minFilter!==Pn?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function T(R){const x=R.target;x.removeEventListener("dispose",T),L(x),x.isVideoTexture&&h.delete(x)}function C(R){const x=R.target;x.removeEventListener("dispose",C),S(x)}function L(R){const x=n.get(R);if(x.__webglInit===void 0)return;const N=R.source,F=u.get(N);if(F){const J=F[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(R),Object.keys(F).length===0&&u.delete(N)}n.remove(R)}function b(R){const x=n.get(R);i.deleteTexture(x.__webglTexture);const N=R.source,F=u.get(N);delete F[x.__cacheKey],o.memory.textures--}function S(R){const x=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(x.__webglFramebuffer[F]))for(let J=0;J<x.__webglFramebuffer[F].length;J++)i.deleteFramebuffer(x.__webglFramebuffer[F][J]);else i.deleteFramebuffer(x.__webglFramebuffer[F]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[F])}else{if(Array.isArray(x.__webglFramebuffer))for(let F=0;F<x.__webglFramebuffer.length;F++)i.deleteFramebuffer(x.__webglFramebuffer[F]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let F=0;F<x.__webglColorRenderbuffer.length;F++)x.__webglColorRenderbuffer[F]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[F]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const N=R.textures;for(let F=0,J=N.length;F<J;F++){const Z=n.get(N[F]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(N[F])}n.remove(R)}let D=0;function B(){D=0}function O(){const R=D;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function I(R){const x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function z(R,x){const N=n.get(R);if(R.isVideoTexture&&St(R),R.isRenderTargetTexture===!1&&R.version>0&&N.__version!==R.version){const F=R.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(N,R,x);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function V(R,x){const N=n.get(R);if(R.version>0&&N.__version!==R.version){$(N,R,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function q(R,x){const N=n.get(R);if(R.version>0&&N.__version!==R.version){$(N,R,x);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function G(R,x){const N=n.get(R);if(R.version>0&&N.__version!==R.version){ht(N,R,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}const ut={[na]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[ia]:i.MIRRORED_REPEAT},ft={[Sn]:i.NEAREST,[Md]:i.NEAREST_MIPMAP_NEAREST,[js]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[so]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},_t={[Ed]:i.NEVER,[Dd]:i.ALWAYS,[Td]:i.LESS,[nh]:i.LEQUAL,[Ad]:i.EQUAL,[Rd]:i.GEQUAL,[Cd]:i.GREATER,[Pd]:i.NOTEQUAL};function Ot(R,x){if(x.type===Wn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Pn||x.magFilter===so||x.magFilter===js||x.magFilter===Ai||x.minFilter===Pn||x.minFilter===so||x.minFilter===js||x.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ut[x.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ut[x.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ut[x.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ft[x.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ft[x.minFilter]),x.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,_t[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Sn||x.minFilter!==js&&x.minFilter!==Ai||x.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Wt(R,x){let N=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",T));const F=x.source;let J=u.get(F);J===void 0&&(J={},u.set(F,J));const Z=I(x);if(Z!==R.__cacheKey){J[Z]===void 0&&(J[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),J[Z].usedTimes++;const yt=J[R.__cacheKey];yt!==void 0&&(J[R.__cacheKey].usedTimes--,yt.usedTimes===0&&b(x)),R.__cacheKey=Z,R.__webglTexture=J[Z].texture}return N}function $(R,x,N){let F=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(F=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(F=i.TEXTURE_3D);const J=Wt(R,x),Z=x.source;e.bindTexture(F,R.__webglTexture,i.TEXTURE0+N);const yt=n.get(Z);if(Z.version!==yt.__version||J===!0){e.activeTexture(i.TEXTURE0+N);const dt=de.getPrimaries(de.workingColorSpace),vt=x.colorSpace===ci?null:de.getPrimaries(x.colorSpace),zt=x.colorSpace===ci||dt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let ot=_(x.image,!1,s.maxTextureSize);ot=$t(x,ot);const Ct=r.convert(x.format,x.colorSpace),kt=r.convert(x.type);let X=M(x.internalFormat,Ct,kt,x.colorSpace,x.isVideoTexture);Ot(F,x);let at;const Ht=x.mipmaps,Ft=x.isVideoTexture!==!0,jt=yt.__version===void 0||J===!0,k=Z.dataReady,pt=U(x,ot);if(x.isDepthTexture)X=y(x.format===fs,x.type),jt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,X,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,X,ot.width,ot.height,0,Ct,kt,null));else if(x.isDataTexture)if(Ht.length>0){Ft&&jt&&e.texStorage2D(i.TEXTURE_2D,pt,X,Ht[0].width,Ht[0].height);for(let et=0,lt=Ht.length;et<lt;et++)at=Ht[et],Ft?k&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,at.width,at.height,Ct,kt,at.data):e.texImage2D(i.TEXTURE_2D,et,X,at.width,at.height,0,Ct,kt,at.data);x.generateMipmaps=!1}else Ft?(jt&&e.texStorage2D(i.TEXTURE_2D,pt,X,ot.width,ot.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,Ct,kt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,X,ot.width,ot.height,0,Ct,kt,ot.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ft&&jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,X,Ht[0].width,Ht[0].height,ot.depth);for(let et=0,lt=Ht.length;et<lt;et++)if(at=Ht[et],x.format!==Mn)if(Ct!==null)if(Ft){if(k)if(x.layerUpdates.size>0){const Tt=cc(at.width,at.height,x.format,x.type);for(const Lt of x.layerUpdates){const mt=at.data.subarray(Lt*Tt/at.data.BYTES_PER_ELEMENT,(Lt+1)*Tt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Lt,at.width,at.height,1,Ct,mt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,at.width,at.height,ot.depth,Ct,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,X,at.width,at.height,ot.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,at.width,at.height,ot.depth,Ct,kt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,X,at.width,at.height,ot.depth,0,Ct,kt,at.data)}else{Ft&&jt&&e.texStorage2D(i.TEXTURE_2D,pt,X,Ht[0].width,Ht[0].height);for(let et=0,lt=Ht.length;et<lt;et++)at=Ht[et],x.format!==Mn?Ct!==null?Ft?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,at.width,at.height,Ct,at.data):e.compressedTexImage2D(i.TEXTURE_2D,et,X,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?k&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,at.width,at.height,Ct,kt,at.data):e.texImage2D(i.TEXTURE_2D,et,X,at.width,at.height,0,Ct,kt,at.data)}else if(x.isDataArrayTexture)if(Ft){if(jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,X,ot.width,ot.height,ot.depth),k)if(x.layerUpdates.size>0){const et=cc(ot.width,ot.height,x.format,x.type);for(const lt of x.layerUpdates){const Tt=ot.data.subarray(lt*et/ot.data.BYTES_PER_ELEMENT,(lt+1)*et/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,ot.width,ot.height,1,Ct,kt,Tt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Ct,kt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,X,ot.width,ot.height,ot.depth,0,Ct,kt,ot.data);else if(x.isData3DTexture)Ft?(jt&&e.texStorage3D(i.TEXTURE_3D,pt,X,ot.width,ot.height,ot.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Ct,kt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,X,ot.width,ot.height,ot.depth,0,Ct,kt,ot.data);else if(x.isFramebufferTexture){if(jt)if(Ft)e.texStorage2D(i.TEXTURE_2D,pt,X,ot.width,ot.height);else{let et=ot.width,lt=ot.height;for(let Tt=0;Tt<pt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,X,et,lt,0,Ct,kt,null),et>>=1,lt>>=1}}else if(Ht.length>0){if(Ft&&jt){const et=Pt(Ht[0]);e.texStorage2D(i.TEXTURE_2D,pt,X,et.width,et.height)}for(let et=0,lt=Ht.length;et<lt;et++)at=Ht[et],Ft?k&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Ct,kt,at):e.texImage2D(i.TEXTURE_2D,et,X,Ct,kt,at);x.generateMipmaps=!1}else if(Ft){if(jt){const et=Pt(ot);e.texStorage2D(i.TEXTURE_2D,pt,X,et.width,et.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,kt,ot)}else e.texImage2D(i.TEXTURE_2D,0,X,Ct,kt,ot);m(x)&&d(F),yt.__version=Z.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function ht(R,x,N){if(x.image.length!==6)return;const F=Wt(R,x),J=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+N);const Z=n.get(J);if(J.version!==Z.__version||F===!0){e.activeTexture(i.TEXTURE0+N);const yt=de.getPrimaries(de.workingColorSpace),dt=x.colorSpace===ci?null:de.getPrimaries(x.colorSpace),vt=x.colorSpace===ci||yt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const zt=x.isCompressedTexture||x.image[0].isCompressedTexture,ot=x.image[0]&&x.image[0].isDataTexture,Ct=[];for(let lt=0;lt<6;lt++)!zt&&!ot?Ct[lt]=_(x.image[lt],!0,s.maxCubemapSize):Ct[lt]=ot?x.image[lt].image:x.image[lt],Ct[lt]=$t(x,Ct[lt]);const kt=Ct[0],X=r.convert(x.format,x.colorSpace),at=r.convert(x.type),Ht=M(x.internalFormat,X,at,x.colorSpace),Ft=x.isVideoTexture!==!0,jt=Z.__version===void 0||F===!0,k=J.dataReady;let pt=U(x,kt);Ot(i.TEXTURE_CUBE_MAP,x);let et;if(zt){Ft&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Ht,kt.width,kt.height);for(let lt=0;lt<6;lt++){et=Ct[lt].mipmaps;for(let Tt=0;Tt<et.length;Tt++){const Lt=et[Tt];x.format!==Mn?X!==null?Ft?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,0,0,Lt.width,Lt.height,X,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,Ht,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,0,0,Lt.width,Lt.height,X,at,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,Ht,Lt.width,Lt.height,0,X,at,Lt.data)}}}else{if(et=x.mipmaps,Ft&&jt){et.length>0&&pt++;const lt=Pt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Ht,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(ot){Ft?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ct[lt].width,Ct[lt].height,X,at,Ct[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Ht,Ct[lt].width,Ct[lt].height,0,X,at,Ct[lt].data);for(let Tt=0;Tt<et.length;Tt++){const mt=et[Tt].image[lt].image;Ft?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,0,0,mt.width,mt.height,X,at,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,Ht,mt.width,mt.height,0,X,at,mt.data)}}else{Ft?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,X,at,Ct[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Ht,X,at,Ct[lt]);for(let Tt=0;Tt<et.length;Tt++){const Lt=et[Tt];Ft?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,0,0,X,at,Lt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,Ht,X,at,Lt.image[lt])}}}m(x)&&d(i.TEXTURE_CUBE_MAP),Z.__version=J.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function Et(R,x,N,F,J,Z){const yt=r.convert(N.format,N.colorSpace),dt=r.convert(N.type),vt=M(N.internalFormat,yt,dt,N.colorSpace),zt=n.get(x),ot=n.get(N);if(ot.__renderTarget=x,!zt.__hasExternalTextures){const Ct=Math.max(1,x.width>>Z),kt=Math.max(1,x.height>>Z);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,Z,vt,Ct,kt,x.depth,0,yt,dt,null):e.texImage2D(J,Z,vt,Ct,kt,0,yt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),wt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,J,ot.__webglTexture,0,rt(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,F,J,ot.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(R,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,R),x.depthBuffer){const F=x.depthTexture,J=F&&F.isDepthTexture?F.type:null,Z=y(x.stencilBuffer,J),yt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=rt(x);wt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,Z,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,R)}else{const F=x.textures;for(let J=0;J<F.length;J++){const Z=F[J],yt=r.convert(Z.format,Z.colorSpace),dt=r.convert(Z.type),vt=M(Z.internalFormat,yt,dt,Z.colorSpace),zt=rt(x);N&&wt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,vt,x.width,x.height):wt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,vt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,vt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(R,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const F=n.get(x.depthTexture);F.__renderTarget=x,(!F.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),z(x.depthTexture,0);const J=F.__webglTexture,Z=rt(x);if(x.depthTexture.format===as)wt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(x.depthTexture.format===fs)wt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function it(R){const x=n.get(R),N=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){const F=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),F){const J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,F.removeEventListener("dispose",J)};F.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=F}if(R.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");nt(x.__webglFramebuffer,R)}else if(N){x.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[F]),x.__webglDepthbuffer[F]===void 0)x.__webglDepthbuffer[F]=i.createRenderbuffer(),Y(x.__webglDepthbuffer[F],R,!1);else{const J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer[F];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Y(x.__webglDepthbuffer,R,!1);else{const F=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,J)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(R,x,N){const F=n.get(R);x!==void 0&&Et(F.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&it(R)}function Mt(R){const x=R.texture,N=n.get(R),F=n.get(x);R.addEventListener("dispose",C);const J=R.textures,Z=R.isWebGLCubeRenderTarget===!0,yt=J.length>1;if(yt||(F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture()),F.__version=x.version,o.memory.textures++),Z){N.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[dt]=[];for(let vt=0;vt<x.mipmaps.length;vt++)N.__webglFramebuffer[dt][vt]=i.createFramebuffer()}else N.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let dt=0;dt<x.mipmaps.length;dt++)N.__webglFramebuffer[dt]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(yt)for(let dt=0,vt=J.length;dt<vt;dt++){const zt=n.get(J[dt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&wt(R)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let dt=0;dt<J.length;dt++){const vt=J[dt];N.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[dt]);const zt=r.convert(vt.format,vt.colorSpace),ot=r.convert(vt.type),Ct=M(vt.internalFormat,zt,ot,vt.colorSpace,R.isXRRenderTarget===!0),kt=rt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Ct,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,N.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(N.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,x);for(let dt=0;dt<6;dt++)if(x.mipmaps&&x.mipmaps.length>0)for(let vt=0;vt<x.mipmaps.length;vt++)Et(N.__webglFramebuffer[dt][vt],R,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,vt);else Et(N.__webglFramebuffer[dt],R,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(x)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let dt=0,vt=J.length;dt<vt;dt++){const zt=J[dt],ot=n.get(zt);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),Ot(i.TEXTURE_2D,zt),Et(N.__webglFramebuffer,R,zt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),m(zt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(dt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,F.__webglTexture),Ot(dt,x),x.mipmaps&&x.mipmaps.length>0)for(let vt=0;vt<x.mipmaps.length;vt++)Et(N.__webglFramebuffer[vt],R,x,i.COLOR_ATTACHMENT0,dt,vt);else Et(N.__webglFramebuffer,R,x,i.COLOR_ATTACHMENT0,dt,0);m(x)&&d(dt),e.unbindTexture()}R.depthBuffer&&it(R)}function K(R){const x=R.textures;for(let N=0,F=x.length;N<F;N++){const J=x[N];if(m(J)){const Z=w(R),yt=n.get(J).__webglTexture;e.bindTexture(Z,yt),d(Z),e.unbindTexture()}}}const j=[],P=[];function gt(R){if(R.samples>0){if(wt(R)===!1){const x=R.textures,N=R.width,F=R.height;let J=i.COLOR_BUFFER_BIT;const Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(R),dt=x.length>1;if(dt)for(let vt=0;vt<x.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let vt=0;vt<x.length;vt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);const zt=n.get(x[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,N,F,0,0,N,F,J,i.NEAREST),l===!0&&(j.length=0,P.length=0,j.push(i.COLOR_ATTACHMENT0+vt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(j.push(Z),P.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let vt=0;vt<x.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);const zt=n.get(x[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const x=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function rt(R){return Math.min(s.maxSamples,R.samples)}function wt(R){const x=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function St(R){const x=o.render.frame;h.get(R)!==x&&(h.set(R,x),R.update())}function $t(R,x){const N=R.colorSpace,F=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||N!==vs&&N!==ci&&(de.getTransfer(N)===_e?(F!==Mn||J!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function Pt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=z,this.setTexture2DArray=V,this.setTexture3D=q,this.setTextureCube=G,this.rebindTextures=st,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=wt}function F0(i,t){function e(n,s=ci){let r;const o=de.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===Ga)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return i.BYTE;if(n===$c)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===Va)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Ys)return i.HALF_FLOAT;if(n===qc)return i.ALPHA;if(n===Zc)return i.RGB;if(n===Mn)return i.RGBA;if(n===Kc)return i.LUMINANCE;if(n===jc)return i.LUMINANCE_ALPHA;if(n===as)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===Jc)return i.RED;if(n===Xa)return i.RED_INTEGER;if(n===Qc)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===Ar||n===Cr||n===Pr||n===Rr)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sa||n===ra||n===oa||n===aa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===la||n===ca||n===ha)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===la||n===ca)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ha)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===da||n===ua||n===fa||n===pa||n===ma||n===ga||n===va||n===_a||n===xa||n===ya||n===Ma||n===Sa||n===ba||n===wa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===da)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ua)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ma)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ga)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===va)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_a)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ya)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ma)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ba)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dr||n===Ea||n===Ta)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dr)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===th||n===Aa||n===Ca||n===Pa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class B0 extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Kt extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const k0={type:"move"};class Io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,v=.005;c.inputState.pinching&&u>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(k0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const z0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H0=`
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

}`;class V0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new fi({vertexShader:z0,fragmentShader:H0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new It(new ys(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class G0 extends Ii{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,v=null;const _=new V0,m=e.getContextAttributes();let d=null,w=null;const M=[],y=[],U=new ct;let T=null;const C=new Je;C.viewport=new ye;const L=new Je;L.viewport=new ye;const b=[C,L],S=new B0;let D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ht=M[$];return ht===void 0&&(ht=new Io,M[$]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function($){let ht=M[$];return ht===void 0&&(ht=new Io,M[$]=ht),ht.getGripSpace()},this.getHand=function($){let ht=M[$];return ht===void 0&&(ht=new Io,M[$]=ht),ht.getHandSpace()};function O($){const ht=y.indexOf($.inputSource);if(ht===-1)return;const Et=M[ht];Et!==void 0&&(Et.update($.inputSource,$.frame,c||o),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function I(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",z);for(let $=0;$<M.length;$++){const ht=y[$];ht!==null&&(y[$]=null,M[$].disconnect(ht))}D=null,B=null,_.reset(),t.setRenderTarget(d),p=null,u=null,f=null,s=null,w=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",I),s.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){const ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new ui(p.framebufferWidth,p.framebufferHeight,{format:Mn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ht=null,Et=null,Y=null;m.depth&&(Y=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?fs:as,Et=m.stencil?us:Pi);const nt={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new ui(u.textureWidth,u.textureHeight,{format:Mn,type:qn,depthTexture:new ph(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z($){for(let ht=0;ht<$.removed.length;ht++){const Et=$.removed[ht],Y=y.indexOf(Et);Y>=0&&(y[Y]=null,M[Y].disconnect(Et))}for(let ht=0;ht<$.added.length;ht++){const Et=$.added[ht];let Y=y.indexOf(Et);if(Y===-1){for(let it=0;it<M.length;it++)if(it>=y.length){y.push(Et),Y=it;break}else if(y[it]===null){y[it]=Et,Y=it;break}if(Y===-1)break}const nt=M[Y];nt&&nt.connect(Et)}}const V=new A,q=new A;function G($,ht,Et){V.setFromMatrixPosition(ht.matrixWorld),q.setFromMatrixPosition(Et.matrixWorld);const Y=V.distanceTo(q),nt=ht.projectionMatrix.elements,it=Et.projectionMatrix.elements,st=nt[14]/(nt[10]-1),Mt=nt[14]/(nt[10]+1),K=(nt[9]+1)/nt[5],j=(nt[9]-1)/nt[5],P=(nt[8]-1)/nt[0],gt=(it[8]+1)/it[0],rt=st*P,wt=st*gt,St=Y/(-P+gt),$t=St*-P;if(ht.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX($t),$.translateZ(St),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),nt[10]===-1)$.projectionMatrix.copy(ht.projectionMatrix),$.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const Pt=st+St,R=Mt+St,x=rt-$t,N=wt+(Y-$t),F=K*Mt/R*Pt,J=j*Mt/R*Pt;$.projectionMatrix.makePerspective(x,N,F,J,Pt,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ut($,ht){ht===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ht.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ht=$.near,Et=$.far;_.texture!==null&&(_.depthNear>0&&(ht=_.depthNear),_.depthFar>0&&(Et=_.depthFar)),S.near=L.near=C.near=ht,S.far=L.far=C.far=Et,(D!==S.near||B!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),D=S.near,B=S.far),C.layers.mask=$.layers.mask|2,L.layers.mask=$.layers.mask|4,S.layers.mask=C.layers.mask|L.layers.mask;const Y=$.parent,nt=S.cameras;ut(S,Y);for(let it=0;it<nt.length;it++)ut(nt[it],Y);nt.length===2?G(S,C,L):S.projectionMatrix.copy(C.projectionMatrix),ft($,S,Y)};function ft($,ht,Et){Et===null?$.matrix.copy(ht.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(ht.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ht.projectionMatrix),$.projectionMatrixInverse.copy(ht.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=kr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let _t=null;function Ot($,ht){if(h=ht.getViewerPose(c||o),v=ht,h!==null){const Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let Y=!1;Et.length!==S.cameras.length&&(S.cameras.length=0,Y=!0);for(let it=0;it<Et.length;it++){const st=Et[it];let Mt=null;if(p!==null)Mt=p.getViewport(st);else{const j=f.getViewSubImage(u,st);Mt=j.viewport,it===0&&(t.setRenderTargetTextures(w,j.colorTexture,u.ignoreDepthValues?void 0:j.depthStencilTexture),t.setRenderTarget(w))}let K=b[it];K===void 0&&(K=new Je,K.layers.enable(it),K.viewport=new ye,b[it]=K),K.matrix.fromArray(st.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(st.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),it===0&&(S.matrix.copy(K.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Y===!0&&S.cameras.push(K)}const nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")){const it=f.getDepthInformation(Et[0]);it&&it.isValid&&it.texture&&_.init(t,it,s.renderState)}}for(let Et=0;Et<M.length;Et++){const Y=y[Et],nt=M[Et];Y!==null&&nt!==void 0&&nt.update(Y,ht,c||o)}_t&&_t($,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),v=null}const Wt=new uh;Wt.setAnimationLoop(Ot),this.setAnimationLoop=function($){_t=$},this.dispose=function(){}}}const Mi=new Dn,W0=new Me;function X0(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,ch(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,M,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),v(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,w,M):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Qe&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Qe&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const w=t.get(d),M=w.envMap,y=w.envMapRotation;M&&(m.envMap.value=M,Mi.copy(y),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),m.envMapRotation.value.setFromMatrix4(W0.makeRotationFromEuler(Mi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,w,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=M*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Qe&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const w=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $0(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){const y=M.program;n.uniformBlockBinding(w,y)}function c(w,M){let y=s[w.id];y===void 0&&(v(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));const U=M.program;n.updateUBOMapping(w,U);const T=t.render.frame;r[w.id]!==T&&(u(w),r[w.id]=T)}function h(w){const M=f();w.__bindingPointIndex=M;const y=i.createBuffer(),U=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,U,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function f(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){const M=s[w.id],y=w.uniforms,U=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,C=y.length;T<C;T++){const L=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,S=L.length;b<S;b++){const D=L[b];if(p(D,T,b,U)===!0){const B=D.__offset,O=Array.isArray(D.value)?D.value:[D.value];let I=0;for(let z=0;z<O.length;z++){const V=O[z],q=_(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,B+I,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,I),I+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,M,y,U){const T=w.value,C=M+"_"+y;if(U[C]===void 0)return typeof T=="number"||typeof T=="boolean"?U[C]=T:U[C]=T.clone(),!0;{const L=U[C];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return U[C]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function v(w){const M=w.uniforms;let y=0;const U=16;for(let C=0,L=M.length;C<L;C++){const b=Array.isArray(M[C])?M[C]:[M[C]];for(let S=0,D=b.length;S<D;S++){const B=b[S],O=Array.isArray(B.value)?B.value:[B.value];for(let I=0,z=O.length;I<z;I++){const V=O[I],q=_(V),G=y%U,ut=G%q.boundary,ft=G+ut;y+=ut,ft!==0&&U-ft<q.storage&&(y+=U-ft),B.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=q.storage}}}const T=y%U;return T>0&&(y+=U-T),w.__size=y,w.__cache={},this}function _(w){const M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){const M=w.target;M.removeEventListener("dispose",m);const y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(const w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class Y0{constructor(t={}){const{canvas:e=Nd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const v=new Uint32Array(4),_=new Int32Array(4);let m=null,d=null;const w=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=$n,this.toneMappingExposure=1;const y=this;let U=!1,T=0,C=0,L=null,b=-1,S=null;const D=new ye,B=new ye;let O=null;const I=new ne(0);let z=0,V=e.width,q=e.height,G=1,ut=null,ft=null;const _t=new ye(0,0,V,q),Ot=new ye(0,0,V,q);let Wt=!1;const $=new Za;let ht=!1,Et=!1;const Y=new Me,nt=new Me,it=new A,st=new ye,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function j(){return L===null?G:1}let P=n;function gt(E,H){return e.getContext(E,H)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ha}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),P===null){const H="webgl2";if(P=gt(H,E),P===null)throw gt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let rt,wt,St,$t,Pt,R,x,N,F,J,Z,yt,dt,vt,zt,ot,Ct,kt,X,at,Ht,Ft,jt,k;function pt(){rt=new Jp(P),rt.init(),Ft=new F0(P,rt),wt=new $p(P,rt,t,Ft),St=new N0(P,rt),wt.reverseDepthBuffer&&u&&St.buffers.depth.setReversed(!0),$t=new em(P),Pt=new x0,R=new O0(P,rt,St,Pt,wt,Ft,$t),x=new qp(y),N=new jp(y),F=new au(P),jt=new Wp(P,F),J=new Qp(P,F,$t,jt),Z=new im(P,J,F,$t),X=new nm(P,wt,R),ot=new Yp(Pt),yt=new _0(y,x,N,rt,wt,jt,ot),dt=new X0(y,Pt),vt=new M0,zt=new A0(rt),kt=new Gp(y,x,N,St,Z,p,l),Ct=new L0(y,Z,wt),k=new $0(P,$t,wt,St),at=new Xp(P,rt,$t),Ht=new tm(P,rt,$t),$t.programs=yt.programs,y.capabilities=wt,y.extensions=rt,y.properties=Pt,y.renderLists=vt,y.shadowMap=Ct,y.state=St,y.info=$t}pt();const et=new G0(y,P);this.xr=et,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=rt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=rt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(V,q,!1))},this.getSize=function(E){return E.set(V,q)},this.setSize=function(E,H,Q=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,q=H,e.width=Math.floor(E*G),e.height=Math.floor(H*G),Q===!0&&(e.style.width=E+"px",e.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(V*G,q*G).floor()},this.setDrawingBufferSize=function(E,H,Q){V=E,q=H,G=Q,e.width=Math.floor(E*Q),e.height=Math.floor(H*Q),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(_t)},this.setViewport=function(E,H,Q,tt){E.isVector4?_t.set(E.x,E.y,E.z,E.w):_t.set(E,H,Q,tt),St.viewport(D.copy(_t).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Ot)},this.setScissor=function(E,H,Q,tt){E.isVector4?Ot.set(E.x,E.y,E.z,E.w):Ot.set(E,H,Q,tt),St.scissor(B.copy(Ot).multiplyScalar(G).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(E){St.setScissorTest(Wt=E)},this.setOpaqueSort=function(E){ut=E},this.setTransparentSort=function(E){ft=E},this.getClearColor=function(E){return E.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(E=!0,H=!0,Q=!0){let tt=0;if(E){let W=!1;if(L!==null){const bt=L.texture.format;W=bt===Ya||bt===$a||bt===Xa}if(W){const bt=L.texture.type,Nt=bt===qn||bt===Pi||bt===Vs||bt===us||bt===Ga||bt===Wa,Ut=kt.getClearColor(),Gt=kt.getClearAlpha(),te=Ut.r,se=Ut.g,Xt=Ut.b;Nt?(v[0]=te,v[1]=se,v[2]=Xt,v[3]=Gt,P.clearBufferuiv(P.COLOR,0,v)):(_[0]=te,_[1]=se,_[2]=Xt,_[3]=Gt,P.clearBufferiv(P.COLOR,0,_))}else tt|=P.COLOR_BUFFER_BIT}H&&(tt|=P.DEPTH_BUFFER_BIT),Q&&(tt|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),vt.dispose(),zt.dispose(),Pt.dispose(),x.dispose(),N.dispose(),Z.dispose(),jt.dispose(),k.dispose(),yt.dispose(),et.dispose(),et.removeEventListener("sessionstart",De),et.removeEventListener("sessionend",We),Ze.stop()};function lt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const E=$t.autoReset,H=Ct.enabled,Q=Ct.autoUpdate,tt=Ct.needsUpdate,W=Ct.type;pt(),$t.autoReset=E,Ct.enabled=H,Ct.autoUpdate=Q,Ct.needsUpdate=tt,Ct.type=W}function Lt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function mt(E){const H=E.target;H.removeEventListener("dispose",mt),Qt(H)}function Qt(E){ie(E),Pt.remove(E)}function ie(E){const H=Pt.get(E).programs;H!==void 0&&(H.forEach(function(Q){yt.releaseProgram(Q)}),E.isShaderMaterial&&yt.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,Q,tt,W,bt){H===null&&(H=Mt);const Nt=W.isMesh&&W.matrixWorld.determinant()<0,Ut=Bt(E,H,Q,tt,W);St.setMaterial(tt,Nt);let Gt=Q.index,te=1;if(tt.wireframe===!0){if(Gt=J.getWireframeAttribute(Q),Gt===void 0)return;te=2}const se=Q.drawRange,Xt=Q.attributes.position;let ue=se.start*te,Se=(se.start+se.count)*te;bt!==null&&(ue=Math.max(ue,bt.start*te),Se=Math.min(Se,(bt.start+bt.count)*te)),Gt!==null?(ue=Math.max(ue,0),Se=Math.min(Se,Gt.count)):Xt!=null&&(ue=Math.max(ue,0),Se=Math.min(Se,Xt.count));const we=Se-ue;if(we<0||we===1/0)return;jt.setup(W,tt,Ut,Q,Gt);let en,pe=at;if(Gt!==null&&(en=F.get(Gt),pe=Ht,pe.setIndex(en)),W.isMesh)tt.wireframe===!0?(St.setLineWidth(tt.wireframeLinewidth*j()),pe.setMode(P.LINES)):pe.setMode(P.TRIANGLES);else if(W.isLine){let Yt=tt.linewidth;Yt===void 0&&(Yt=1),St.setLineWidth(Yt*j()),W.isLineSegments?pe.setMode(P.LINES):W.isLineLoop?pe.setMode(P.LINE_LOOP):pe.setMode(P.LINE_STRIP)}else W.isPoints?pe.setMode(P.POINTS):W.isSprite&&pe.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)pe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))pe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Yt=W._multiDrawStarts,In=W._multiDrawCounts,me=W._multiDrawCount,mn=Gt?F.get(Gt).bytesPerElement:1,Ni=Pt.get(tt).currentProgram.getUniforms();for(let rn=0;rn<me;rn++)Ni.setValue(P,"_gl_DrawID",rn),pe.render(Yt[rn]/mn,In[rn])}else if(W.isInstancedMesh)pe.renderInstances(ue,we,W.count);else if(Q.isInstancedBufferGeometry){const Yt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,In=Math.min(Q.instanceCount,Yt);pe.renderInstances(ue,we,In)}else pe.render(ue,we)};function Zt(E,H,Q){E.transparent===!0&&E.side===xn&&E.forceSinglePass===!1?(E.side=Qe,E.needsUpdate=!0,le(E,H,Q),E.side=di,E.needsUpdate=!0,le(E,H,Q),E.side=xn):le(E,H,Q)}this.compile=function(E,H,Q=null){Q===null&&(Q=E),d=zt.get(Q),d.init(H),M.push(d),Q.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),E!==Q&&E.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();const tt=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const bt=W.material;if(bt)if(Array.isArray(bt))for(let Nt=0;Nt<bt.length;Nt++){const Ut=bt[Nt];Zt(Ut,Q,W),tt.add(Ut)}else Zt(bt,Q,W),tt.add(bt)}),M.pop(),d=null,tt},this.compileAsync=function(E,H,Q=null){const tt=this.compile(E,H,Q);return new Promise(W=>{function bt(){if(tt.forEach(function(Nt){Pt.get(Nt).currentProgram.isReady()&&tt.delete(Nt)}),tt.size===0){W(E);return}setTimeout(bt,10)}rt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let ae=null;function ve(E){ae&&ae(E)}function De(){Ze.stop()}function We(){Ze.start()}const Ze=new uh;Ze.setAnimationLoop(ve),typeof self<"u"&&Ze.setContext(self),this.setAnimationLoop=function(E){ae=E,et.setAnimationLoop(E),E===null?Ze.stop():Ze.start()},et.addEventListener("sessionstart",De),et.addEventListener("sessionend",We),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(H),H=et.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,H,L),d=zt.get(E,M.length),d.init(H),M.push(d),nt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),$.setFromProjectionMatrix(nt),Et=this.localClippingEnabled,ht=ot.init(this.clippingPlanes,Et),m=vt.get(E,w.length),m.init(),w.push(m),et.enabled===!0&&et.isPresenting===!0){const bt=y.xr.getDepthSensingMesh();bt!==null&&wn(bt,H,-1/0,y.sortObjects)}wn(E,H,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ut,ft),K=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,K&&kt.addToRenderList(m,E),this.info.render.frame++,ht===!0&&ot.beginShadows();const Q=d.state.shadowsArray;Ct.render(Q,E,H),ht===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=m.opaque,W=m.transmissive;if(d.setupLights(),H.isArrayCamera){const bt=H.cameras;if(W.length>0)for(let Nt=0,Ut=bt.length;Nt<Ut;Nt++){const Gt=bt[Nt];pi(tt,W,E,Gt)}K&&kt.render(E);for(let Nt=0,Ut=bt.length;Nt<Ut;Nt++){const Gt=bt[Nt];pn(m,E,Gt,Gt.viewport)}}else W.length>0&&pi(tt,W,E,H),K&&kt.render(E),pn(m,E,H);L!==null&&(R.updateMultisampleRenderTarget(L),R.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(y,E,H),jt.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(d=M[M.length-1],ht===!0&&ot.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function wn(E,H,Q,tt){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){tt&&st.setFromMatrixPosition(E.matrixWorld).applyMatrix4(nt);const Nt=Z.update(E),Ut=E.material;Ut.visible&&m.push(E,Nt,Ut,Q,st.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){const Nt=Z.update(E),Ut=E.material;if(tt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),st.copy(E.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),st.copy(Nt.boundingSphere.center)),st.applyMatrix4(E.matrixWorld).applyMatrix4(nt)),Array.isArray(Ut)){const Gt=Nt.groups;for(let te=0,se=Gt.length;te<se;te++){const Xt=Gt[te],ue=Ut[Xt.materialIndex];ue&&ue.visible&&m.push(E,Nt,ue,Q,st.z,Xt)}}else Ut.visible&&m.push(E,Nt,Ut,Q,st.z,null)}}const bt=E.children;for(let Nt=0,Ut=bt.length;Nt<Ut;Nt++)wn(bt[Nt],H,Q,tt)}function pn(E,H,Q,tt){const W=E.opaque,bt=E.transmissive,Nt=E.transparent;d.setupLightsView(Q),ht===!0&&ot.setGlobalState(y.clippingPlanes,Q),tt&&St.viewport(D.copy(tt)),W.length>0&&Rt(W,H,Q),bt.length>0&&Rt(bt,H,Q),Nt.length>0&&Rt(Nt,H,Q),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function pi(E,H,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[tt.id]===void 0&&(d.state.transmissionRenderTarget[tt.id]=new ui(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Ys:qn,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const bt=d.state.transmissionRenderTarget[tt.id],Nt=tt.viewport||D;bt.setSize(Nt.z,Nt.w);const Ut=y.getRenderTarget();y.setRenderTarget(bt),y.getClearColor(I),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),K&&kt.render(Q);const Gt=y.toneMapping;y.toneMapping=$n;const te=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),d.setupLightsView(tt),ht===!0&&ot.setGlobalState(y.clippingPlanes,tt),Rt(E,Q,tt),R.updateMultisampleRenderTarget(bt),R.updateRenderTargetMipmap(bt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Xt=0,ue=H.length;Xt<ue;Xt++){const Se=H[Xt],we=Se.object,en=Se.geometry,pe=Se.material,Yt=Se.group;if(pe.side===xn&&we.layers.test(tt.layers)){const In=pe.side;pe.side=Qe,pe.needsUpdate=!0,ee(we,Q,tt,en,pe,Yt),pe.side=In,pe.needsUpdate=!0,se=!0}}se===!0&&(R.updateMultisampleRenderTarget(bt),R.updateRenderTargetMipmap(bt))}y.setRenderTarget(Ut),y.setClearColor(I,z),te!==void 0&&(tt.viewport=te),y.toneMapping=Gt}function Rt(E,H,Q){const tt=H.isScene===!0?H.overrideMaterial:null;for(let W=0,bt=E.length;W<bt;W++){const Nt=E[W],Ut=Nt.object,Gt=Nt.geometry,te=tt===null?Nt.material:tt,se=Nt.group;Ut.layers.test(Q.layers)&&ee(Ut,H,Q,Gt,te,se)}}function ee(E,H,Q,tt,W,bt){E.onBeforeRender(y,H,Q,tt,W,bt),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(y,H,Q,tt,E,bt),W.transparent===!0&&W.side===xn&&W.forceSinglePass===!1?(W.side=Qe,W.needsUpdate=!0,y.renderBufferDirect(Q,H,tt,W,E,bt),W.side=di,W.needsUpdate=!0,y.renderBufferDirect(Q,H,tt,W,E,bt),W.side=xn):y.renderBufferDirect(Q,H,tt,W,E,bt),E.onAfterRender(y,H,Q,tt,W,bt)}function le(E,H,Q){H.isScene!==!0&&(H=Mt);const tt=Pt.get(E),W=d.state.lights,bt=d.state.shadowsArray,Nt=W.state.version,Ut=yt.getParameters(E,W.state,bt,H,Q),Gt=yt.getProgramCacheKey(Ut);let te=tt.programs;tt.environment=E.isMeshStandardMaterial?H.environment:null,tt.fog=H.fog,tt.envMap=(E.isMeshStandardMaterial?N:x).get(E.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,te===void 0&&(E.addEventListener("dispose",mt),te=new Map,tt.programs=te);let se=te.get(Gt);if(se!==void 0){if(tt.currentProgram===se&&tt.lightsStateVersion===Nt)return be(E,Ut),se}else Ut.uniforms=yt.getUniforms(E),E.onBeforeCompile(Ut,y),se=yt.acquireProgram(Ut,Gt),te.set(Gt,se),tt.uniforms=Ut.uniforms;const Xt=tt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Xt.clippingPlanes=ot.uniform),be(E,Ut),tt.needsLights=he(E),tt.lightsStateVersion=Nt,tt.needsLights&&(Xt.ambientLightColor.value=W.state.ambient,Xt.lightProbe.value=W.state.probe,Xt.directionalLights.value=W.state.directional,Xt.directionalLightShadows.value=W.state.directionalShadow,Xt.spotLights.value=W.state.spot,Xt.spotLightShadows.value=W.state.spotShadow,Xt.rectAreaLights.value=W.state.rectArea,Xt.ltc_1.value=W.state.rectAreaLTC1,Xt.ltc_2.value=W.state.rectAreaLTC2,Xt.pointLights.value=W.state.point,Xt.pointLightShadows.value=W.state.pointShadow,Xt.hemisphereLights.value=W.state.hemi,Xt.directionalShadowMap.value=W.state.directionalShadowMap,Xt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Xt.spotShadowMap.value=W.state.spotShadowMap,Xt.spotLightMatrix.value=W.state.spotLightMatrix,Xt.spotLightMap.value=W.state.spotLightMap,Xt.pointShadowMap.value=W.state.pointShadowMap,Xt.pointShadowMatrix.value=W.state.pointShadowMatrix),tt.currentProgram=se,tt.uniformsList=null,se}function Jt(E){if(E.uniformsList===null){const H=E.currentProgram.getUniforms();E.uniformsList=Ir.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function be(E,H){const Q=Pt.get(E);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function Bt(E,H,Q,tt,W){H.isScene!==!0&&(H=Mt),R.resetTextureUnits();const bt=H.fog,Nt=tt.isMeshStandardMaterial?H.environment:null,Ut=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:vs,Gt=(tt.isMeshStandardMaterial?N:x).get(tt.envMap||Nt),te=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,se=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Xt=!!Q.morphAttributes.position,ue=!!Q.morphAttributes.normal,Se=!!Q.morphAttributes.color;let we=$n;tt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(we=y.toneMapping);const en=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,pe=en!==void 0?en.length:0,Yt=Pt.get(tt),In=d.state.lights;if(ht===!0&&(Et===!0||E!==S)){const cn=E===S&&tt.id===b;ot.setState(tt,E,cn)}let me=!1;tt.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==In.state.version||Yt.outputColorSpace!==Ut||W.isBatchedMesh&&Yt.batching===!1||!W.isBatchedMesh&&Yt.batching===!0||W.isBatchedMesh&&Yt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Yt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Yt.instancing===!1||!W.isInstancedMesh&&Yt.instancing===!0||W.isSkinnedMesh&&Yt.skinning===!1||!W.isSkinnedMesh&&Yt.skinning===!0||W.isInstancedMesh&&Yt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Yt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Yt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Yt.instancingMorph===!1&&W.morphTexture!==null||Yt.envMap!==Gt||tt.fog===!0&&Yt.fog!==bt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==ot.numPlanes||Yt.numIntersection!==ot.numIntersection)||Yt.vertexAlphas!==te||Yt.vertexTangents!==se||Yt.morphTargets!==Xt||Yt.morphNormals!==ue||Yt.morphColors!==Se||Yt.toneMapping!==we||Yt.morphTargetsCount!==pe)&&(me=!0):(me=!0,Yt.__version=tt.version);let mn=Yt.currentProgram;me===!0&&(mn=le(tt,H,W));let Ni=!1,rn=!1,bs=!1;const Ee=mn.getUniforms(),En=Yt.uniforms;if(St.useProgram(mn.program)&&(Ni=!0,rn=!0,bs=!0),tt.id!==b&&(b=tt.id,rn=!0),Ni||S!==E){St.buffers.depth.getReversed()?(Y.copy(E.projectionMatrix),Od(Y),Fd(Y),Ee.setValue(P,"projectionMatrix",Y)):Ee.setValue(P,"projectionMatrix",E.projectionMatrix),Ee.setValue(P,"viewMatrix",E.matrixWorldInverse);const Jn=Ee.map.cameraPosition;Jn!==void 0&&Jn.setValue(P,it.setFromMatrixPosition(E.matrixWorld)),wt.logarithmicDepthBuffer&&Ee.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ee.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,rn=!0,bs=!0)}if(W.isSkinnedMesh){Ee.setOptional(P,W,"bindMatrix"),Ee.setOptional(P,W,"bindMatrixInverse");const cn=W.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Ee.setValue(P,"boneTexture",cn.boneTexture,R))}W.isBatchedMesh&&(Ee.setOptional(P,W,"batchingTexture"),Ee.setValue(P,"batchingTexture",W._matricesTexture,R),Ee.setOptional(P,W,"batchingIdTexture"),Ee.setValue(P,"batchingIdTexture",W._indirectTexture,R),Ee.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&Ee.setValue(P,"batchingColorTexture",W._colorsTexture,R));const ws=Q.morphAttributes;if((ws.position!==void 0||ws.normal!==void 0||ws.color!==void 0)&&X.update(W,Q,mn),(rn||Yt.receiveShadow!==W.receiveShadow)&&(Yt.receiveShadow=W.receiveShadow,Ee.setValue(P,"receiveShadow",W.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(En.envMap.value=Gt,En.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&H.environment!==null&&(En.envMapIntensity.value=H.environmentIntensity),rn&&(Ee.setValue(P,"toneMappingExposure",y.toneMappingExposure),Yt.needsLights&&Le(En,bs),bt&&tt.fog===!0&&dt.refreshFogUniforms(En,bt),dt.refreshMaterialUniforms(En,tt,G,q,d.state.transmissionRenderTarget[E.id]),Ir.upload(P,Jt(Yt),En,R)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Ir.upload(P,Jt(Yt),En,R),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ee.setValue(P,"center",W.center),Ee.setValue(P,"modelViewMatrix",W.modelViewMatrix),Ee.setValue(P,"normalMatrix",W.normalMatrix),Ee.setValue(P,"modelMatrix",W.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const cn=tt.uniformsGroups;for(let Jn=0,Qn=cn.length;Jn<Qn;Jn++){const cl=cn[Jn];k.update(cl,mn),k.bind(cl,mn)}}return mn}function Le(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function he(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,H,Q){Pt.get(E.texture).__webglTexture=H,Pt.get(E.depthTexture).__webglTexture=Q;const tt=Pt.get(E);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=Q===void 0,tt.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,H){const Q=Pt.get(E);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,Q=0){L=E,T=H,C=Q;let tt=!0,W=null,bt=!1,Nt=!1;if(E){const Gt=Pt.get(E);if(Gt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(P.FRAMEBUFFER,null),tt=!1;else if(Gt.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Gt.__hasExternalTextures)R.rebindTextures(E,Pt.get(E.texture).__webglTexture,Pt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Xt=E.depthTexture;if(Gt.__boundDepthTexture!==Xt){if(Xt!==null&&Pt.has(Xt)&&(E.width!==Xt.image.width||E.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const te=E.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Nt=!0);const se=Pt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(se[H])?W=se[H][Q]:W=se[H],bt=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?W=Pt.get(E).__webglMultisampledFramebuffer:Array.isArray(se)?W=se[Q]:W=se,D.copy(E.viewport),B.copy(E.scissor),O=E.scissorTest}else D.copy(_t).multiplyScalar(G).floor(),B.copy(Ot).multiplyScalar(G).floor(),O=Wt;if(St.bindFramebuffer(P.FRAMEBUFFER,W)&&tt&&St.drawBuffers(E,W),St.viewport(D),St.scissor(B),St.setScissorTest(O),bt){const Gt=Pt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+H,Gt.__webglTexture,Q)}else if(Nt){const Gt=Pt.get(E.texture),te=H||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Gt.__webglTexture,Q||0,te)}b=-1},this.readRenderTargetPixels=function(E,H,Q,tt,W,bt,Nt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ut=Ut[Nt]),Ut){St.bindFramebuffer(P.FRAMEBUFFER,Ut);try{const Gt=E.texture,te=Gt.format,se=Gt.type;if(!wt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-tt&&Q>=0&&Q<=E.height-W&&P.readPixels(H,Q,tt,W,Ft.convert(te),Ft.convert(se),bt)}finally{const Gt=L!==null?Pt.get(L).__webglFramebuffer:null;St.bindFramebuffer(P.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(E,H,Q,tt,W,bt,Nt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ut=Ut[Nt]),Ut){const Gt=E.texture,te=Gt.format,se=Gt.type;if(!wt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=E.width-tt&&Q>=0&&Q<=E.height-W){St.bindFramebuffer(P.FRAMEBUFFER,Ut);const Xt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Xt),P.bufferData(P.PIXEL_PACK_BUFFER,bt.byteLength,P.STREAM_READ),P.readPixels(H,Q,tt,W,Ft.convert(te),Ft.convert(se),0);const ue=L!==null?Pt.get(L).__webglFramebuffer:null;St.bindFramebuffer(P.FRAMEBUFFER,ue);const Se=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ud(P,Se,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Xt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,bt),P.deleteBuffer(Xt),P.deleteSync(Se),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,H=null,Q=0){E.isTexture!==!0&&(Os("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1]);const tt=Math.pow(2,-Q),W=Math.floor(E.image.width*tt),bt=Math.floor(E.image.height*tt),Nt=H!==null?H.x:0,Ut=H!==null?H.y:0;R.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,Q,0,0,Nt,Ut,W,bt),St.unbindTexture()},this.copyTextureToTexture=function(E,H,Q=null,tt=null,W=0){E.isTexture!==!0&&(Os("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,E=arguments[1],H=arguments[2],W=arguments[3]||0,Q=null);let bt,Nt,Ut,Gt,te,se,Xt,ue,Se;const we=E.isCompressedTexture?E.mipmaps[W]:E.image;Q!==null?(bt=Q.max.x-Q.min.x,Nt=Q.max.y-Q.min.y,Ut=Q.isBox3?Q.max.z-Q.min.z:1,Gt=Q.min.x,te=Q.min.y,se=Q.isBox3?Q.min.z:0):(bt=we.width,Nt=we.height,Ut=we.depth||1,Gt=0,te=0,se=0),tt!==null?(Xt=tt.x,ue=tt.y,Se=tt.z):(Xt=0,ue=0,Se=0);const en=Ft.convert(H.format),pe=Ft.convert(H.type);let Yt;H.isData3DTexture?(R.setTexture3D(H,0),Yt=P.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(R.setTexture2DArray(H,0),Yt=P.TEXTURE_2D_ARRAY):(R.setTexture2D(H,0),Yt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,H.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,H.unpackAlignment);const In=P.getParameter(P.UNPACK_ROW_LENGTH),me=P.getParameter(P.UNPACK_IMAGE_HEIGHT),mn=P.getParameter(P.UNPACK_SKIP_PIXELS),Ni=P.getParameter(P.UNPACK_SKIP_ROWS),rn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,we.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,we.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Gt),P.pixelStorei(P.UNPACK_SKIP_ROWS,te),P.pixelStorei(P.UNPACK_SKIP_IMAGES,se);const bs=E.isDataArrayTexture||E.isData3DTexture,Ee=H.isDataArrayTexture||H.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const En=Pt.get(E),ws=Pt.get(H),cn=Pt.get(En.__renderTarget),Jn=Pt.get(ws.__renderTarget);St.bindFramebuffer(P.READ_FRAMEBUFFER,cn.__webglFramebuffer),St.bindFramebuffer(P.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let Qn=0;Qn<Ut;Qn++)bs&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pt.get(E).__webglTexture,W,se+Qn),E.isDepthTexture?(Ee&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pt.get(H).__webglTexture,W,Se+Qn),P.blitFramebuffer(Gt,te,bt,Nt,Xt,ue,bt,Nt,P.DEPTH_BUFFER_BIT,P.NEAREST)):Ee?P.copyTexSubImage3D(Yt,W,Xt,ue,Se+Qn,Gt,te,bt,Nt):P.copyTexSubImage2D(Yt,W,Xt,ue,Se+Qn,Gt,te,bt,Nt);St.bindFramebuffer(P.READ_FRAMEBUFFER,null),St.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ee?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Yt,W,Xt,ue,Se,bt,Nt,Ut,en,pe,we.data):H.isCompressedArrayTexture?P.compressedTexSubImage3D(Yt,W,Xt,ue,Se,bt,Nt,Ut,en,we.data):P.texSubImage3D(Yt,W,Xt,ue,Se,bt,Nt,Ut,en,pe,we):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,W,Xt,ue,bt,Nt,en,pe,we.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,W,Xt,ue,we.width,we.height,en,we.data):P.texSubImage2D(P.TEXTURE_2D,W,Xt,ue,bt,Nt,en,pe,we);P.pixelStorei(P.UNPACK_ROW_LENGTH,In),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,me),P.pixelStorei(P.UNPACK_SKIP_PIXELS,mn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ni),P.pixelStorei(P.UNPACK_SKIP_IMAGES,rn),W===0&&H.generateMipmaps&&P.generateMipmap(Yt),St.unbindTexture()},this.copyTextureToTexture3D=function(E,H,Q=null,tt=null,W=0){return E.isTexture!==!0&&(Os("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,tt=arguments[1]||null,E=arguments[2],H=arguments[3],W=arguments[4]||0),Os('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,H,Q,tt,W)},this.initRenderTarget=function(E){Pt.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),St.unbindTexture()},this.resetState=function(){T=0,C=0,L=null,St.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}class ja{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ne(t),this.near=e,this.far=n}clone(){return new ja(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class xh extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class yh extends xs{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Hr=new A,Vr=new A,hc=new Me,Ds=new ps,_r=new Zr,No=new A,dc=new A;class q0 extends Ae{constructor(t=new Ge,e=new yh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Hr.fromBufferAttribute(e,s-1),Vr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Hr.distanceTo(Vr);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(s),_r.radius+=r,t.ray.intersectsSphere(_r)===!1)return;hc.copy(s).invert(),Ds.copy(t.ray).applyMatrix4(hc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let _=p,m=v-1;_<m;_+=c){const d=h.getX(_),w=h.getX(_+1),M=xr(this,t,Ds,l,d,w);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(v-1),m=h.getX(p),d=xr(this,t,Ds,l,_,m);d&&e.push(d)}}else{const p=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let _=p,m=v-1;_<m;_+=c){const d=xr(this,t,Ds,l,_,_+1);d&&e.push(d)}if(this.isLineLoop){const _=xr(this,t,Ds,l,v-1,p);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function xr(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(Hr.fromBufferAttribute(o,s),Vr.fromBufferAttribute(o,r),e.distanceSqToSegment(Hr,Vr,No,dc)>n)return;No.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(No);if(!(l<t.near||l>t.far))return{distance:l,point:dc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const uc=new A,fc=new A;class Z0 extends q0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)uc.fromBufferAttribute(e,s),fc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uc.distanceTo(fc);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ss extends tn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ln{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ct:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new A,s=[],r=[],o=[],a=new A,l=new Me;for(let p=0;p<=t;p++){const v=p/t;s[p]=this.getTangentAt(v,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Oe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,v))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Oe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],p*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ja extends Ln{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ct){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class K0 extends Ja{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Qa(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const yr=new A,Uo=new Qa,Oo=new Qa,Fo=new Qa;class Mh extends Ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(yr.subVectors(s[0],s[1]).add(s[0]),c=yr);const f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(yr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),v<1e-4&&(v=_),m<1e-4&&(m=_),Uo.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,v,_,m),Oo.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,v,_,m),Fo.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,v,_,m)}else this.curveType==="catmullrom"&&(Uo.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Oo.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Fo.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Uo.calc(l),Oo.calc(l),Fo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function pc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function j0(i,t){const e=1-i;return e*e*t}function J0(i,t){return 2*(1-i)*i*t}function Q0(i,t){return i*i*t}function ks(i,t,e,n){return j0(i,t)+J0(i,e)+Q0(i,n)}function tg(i,t){const e=1-i;return e*e*e*t}function eg(i,t){const e=1-i;return 3*e*e*i*t}function ng(i,t){return 3*(1-i)*i*i*t}function ig(i,t){return i*i*i*t}function zs(i,t,e,n,s){return tg(i,t)+eg(i,e)+ng(i,n)+ig(i,s)}class Sh extends Ln{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sg extends Ln{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y),zs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bh extends Ln{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ji extends Ln{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wh extends Ln{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ks(t,s.x,r.x,o.x),ks(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tl extends Ln{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ks(t,s.x,r.x,o.x),ks(t,s.y,r.y,o.y),ks(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eh extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(pc(a,l.x,c.x,h.x,f.x),pc(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ct().fromArray(s))}return this}}var Gr=Object.freeze({__proto__:null,ArcCurve:K0,CatmullRomCurve3:Mh,CubicBezierCurve:Sh,CubicBezierCurve3:sg,EllipseCurve:Ja,LineCurve:bh,LineCurve3:Ji,QuadraticBezierCurve:wh,QuadraticBezierCurve3:tl,SplineCurve:Eh});class La extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Gr[s.type]().fromJSON(s))}return this}}class mc extends La{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new bh(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new wh(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Sh(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Eh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Ja(t,e,n,s,r,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class jr extends Ge{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Oe(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,f=new A,u=new ct,p=new A,v=new A,_=new A;let m=0,d=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,d=t[w+1].y-t[w].y,p.x=d*1,p.y=-m,p.z=d*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[w+1].x-t[w].x,d=t[w+1].y-t[w].y,p.x=d*1,p.y=-m,p.z=d*0,v.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(v)}for(let w=0;w<=e;w++){const M=n+w*h*s,y=Math.sin(M),U=Math.cos(M);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*y,f.y=t[T].y,f.z=t[T].x*U,o.push(f.x,f.y,f.z),u.x=w/e,u.y=T/(t.length-1),a.push(u.x,u.y);const C=l[3*T+0]*y,L=l[3*T+1],b=l[3*T+0]*U;c.push(C,L,b)}}for(let w=0;w<e;w++)for(let M=0;M<t.length-1;M++){const y=M+w*t.length,U=y,T=y+t.length,C=y+t.length+1,L=y+1;r.push(U,T,L),r.push(C,L,T)}this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("uv",new fe(a,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jr(t.points,t.segments,t.phiStart,t.phiLength)}}class Jr extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new A,h=new ct;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class bn extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],p=[];let v=0;const _=[],m=n/2;let d=0;w(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(p,2));function w(){const y=new A,U=new A;let T=0;const C=(e-t)/n;for(let L=0;L<=r;L++){const b=[],S=L/r,D=S*(e-t)+t;for(let B=0;B<=s;B++){const O=B/s,I=O*l+a,z=Math.sin(I),V=Math.cos(I);U.x=D*z,U.y=-S*n+m,U.z=D*V,f.push(U.x,U.y,U.z),y.set(z,C,V).normalize(),u.push(y.x,y.y,y.z),p.push(O,1-S),b.push(v++)}_.push(b)}for(let L=0;L<s;L++)for(let b=0;b<r;b++){const S=_[b][L],D=_[b+1][L],B=_[b+1][L+1],O=_[b][L+1];(t>0||b!==0)&&(h.push(S,D,O),T+=3),(e>0||b!==r-1)&&(h.push(D,B,O),T+=3)}c.addGroup(d,T,0),d+=T}function M(y){const U=v,T=new ct,C=new A;let L=0;const b=y===!0?t:e,S=y===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,m*S,0),u.push(0,S,0),p.push(.5,.5),v++;const D=v;for(let B=0;B<=s;B++){const I=B/s*l+a,z=Math.cos(I),V=Math.sin(I);C.x=b*V,C.y=m*S,C.z=b*z,f.push(C.x,C.y,C.z),u.push(0,S,0),T.x=z*.5+.5,T.y=V*.5*S+.5,p.push(T.x,T.y),v++}for(let B=0;B<s;B++){const O=U+B,I=D+B;y===!0?h.push(I,I+1,O):h.push(I+1,I,O),L+=3}c.addGroup(d,L,y===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qr extends bn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Qr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class el extends mc{constructor(t){super(t),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new mc().fromJSON(s))}return this}}const rg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Th(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,p;if(n&&(r=hg(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let v=e;v<s;v+=e)f=i[v],u=i[v+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Gs(r,o,e,a,l,p,0),o}};function Th(i,t,e,n,s){let r,o;if(s===Mg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=gc(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=gc(r,i[r],i[r+1],o);return o&&to(o,o.next)&&(Xs(o),o=o.next),o}function Ri(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(to(e,e.next)||Pe(e.prev,e,e.next)===0)){if(Xs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Gs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&mg(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?ag(i,n,s,r):og(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Xs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=lg(Ri(i),t,e),Gs(i,t,e,n,s,r,2)):o===2&&cg(i,t,e,n,s,r):Gs(Ri(i),t,e,n,s,r,1);break}}}function og(i){const t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c;let v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=u&&v.y>=f&&v.y<=p&&is(s,a,r,l,o,c,v.x,v.y)&&Pe(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function ag(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Pe(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,p=a<l?a<c?a:c:l<c?l:c,v=h<f?h<u?h:u:f<u?f:u,_=a>l?a>c?a:c:l>c?l:c,m=h>f?h>u?h:u:f>u?f:u,d=Ia(p,v,t,e,n),w=Ia(_,m,t,e,n);let M=i.prevZ,y=i.nextZ;for(;M&&M.z>=d&&y&&y.z<=w;){if(M.x>=p&&M.x<=_&&M.y>=v&&M.y<=m&&M!==s&&M!==o&&is(a,h,l,f,c,u,M.x,M.y)&&Pe(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=p&&y.x<=_&&y.y>=v&&y.y<=m&&y!==s&&y!==o&&is(a,h,l,f,c,u,y.x,y.y)&&Pe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=d;){if(M.x>=p&&M.x<=_&&M.y>=v&&M.y<=m&&M!==s&&M!==o&&is(a,h,l,f,c,u,M.x,M.y)&&Pe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=w;){if(y.x>=p&&y.x<=_&&y.y>=v&&y.y<=m&&y!==s&&y!==o&&is(a,h,l,f,c,u,y.x,y.y)&&Pe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function lg(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!to(s,r)&&Ah(s,n,n.next,r)&&Ws(s,r)&&Ws(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Xs(n),Xs(n.next),n=i=r),n=n.next}while(n!==i);return Ri(n)}function cg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_g(o,a)){let l=Ch(o,a);o=Ri(o,o.next),l=Ri(l,l.next),Gs(o,t,e,n,s,r,0),Gs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function hg(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Th(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(vg(c));for(s.sort(dg),r=0;r<s.length;r++)e=ug(s[r],e);return e}function dg(i,t){return i.x-t.x}function ug(i,t){const e=fg(i,t);if(!e)return t;const n=Ch(e,i);return Ri(n,n.next),Ri(e,e.next)}function fg(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&is(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Ws(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&pg(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function pg(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function mg(i,t,e,n){let s=i;do s.z===0&&(s.z=Ia(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gg(s)}function gg(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Ia(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function vg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function is(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function _g(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!xg(i,t)&&(Ws(i,t)&&Ws(t,i)&&yg(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||to(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function to(i,t){return i.x===t.x&&i.y===t.y}function Ah(i,t,e,n){const s=Sr(Pe(i,t,e)),r=Sr(Pe(i,t,n)),o=Sr(Pe(e,n,i)),a=Sr(Pe(e,n,t));return!!(s!==r&&o!==a||s===0&&Mr(i,e,t)||r===0&&Mr(i,n,t)||o===0&&Mr(e,i,n)||a===0&&Mr(e,t,n))}function Mr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sr(i){return i>0?1:i<0?-1:0}function xg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ah(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ws(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function yg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ch(i,t){const e=new Na(i.i,i.x,i.y),n=new Na(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gc(i,t,e,n){const s=new Na(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Na(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Mg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Hs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Hs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];vc(t),_c(n,t);let o=t.length;e.forEach(vc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,_c(n,e[l]);const a=rg.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function vc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _c(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class qs extends Ge{constructor(t=new el([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Sg;let M,y=!1,U,T,C,L;d&&(M=d.getSpacedPoints(h),y=!0,u=!1,U=d.computeFrenetFrames(h,!1),T=new A,C=new A,L=new A),u||(m=0,p=0,v=0,_=0);const b=a.extractPoints(c);let S=b.shape;const D=b.holes;if(!Hs.isClockWise(S)){S=S.reverse();for(let K=0,j=D.length;K<j;K++){const P=D[K];Hs.isClockWise(P)&&(D[K]=P.reverse())}}const O=Hs.triangulateShape(S,D),I=S;for(let K=0,j=D.length;K<j;K++){const P=D[K];S=S.concat(P)}function z(K,j,P){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(j,P)}const V=S.length,q=O.length;function G(K,j,P){let gt,rt,wt;const St=K.x-j.x,$t=K.y-j.y,Pt=P.x-K.x,R=P.y-K.y,x=St*St+$t*$t,N=St*R-$t*Pt;if(Math.abs(N)>Number.EPSILON){const F=Math.sqrt(x),J=Math.sqrt(Pt*Pt+R*R),Z=j.x-$t/F,yt=j.y+St/F,dt=P.x-R/J,vt=P.y+Pt/J,zt=((dt-Z)*R-(vt-yt)*Pt)/(St*R-$t*Pt);gt=Z+St*zt-K.x,rt=yt+$t*zt-K.y;const ot=gt*gt+rt*rt;if(ot<=2)return new ct(gt,rt);wt=Math.sqrt(ot/2)}else{let F=!1;St>Number.EPSILON?Pt>Number.EPSILON&&(F=!0):St<-Number.EPSILON?Pt<-Number.EPSILON&&(F=!0):Math.sign($t)===Math.sign(R)&&(F=!0),F?(gt=-$t,rt=St,wt=Math.sqrt(x)):(gt=St,rt=$t,wt=Math.sqrt(x/2))}return new ct(gt/wt,rt/wt)}const ut=[];for(let K=0,j=I.length,P=j-1,gt=K+1;K<j;K++,P++,gt++)P===j&&(P=0),gt===j&&(gt=0),ut[K]=G(I[K],I[P],I[gt]);const ft=[];let _t,Ot=ut.concat();for(let K=0,j=D.length;K<j;K++){const P=D[K];_t=[];for(let gt=0,rt=P.length,wt=rt-1,St=gt+1;gt<rt;gt++,wt++,St++)wt===rt&&(wt=0),St===rt&&(St=0),_t[gt]=G(P[gt],P[wt],P[St]);ft.push(_t),Ot=Ot.concat(_t)}for(let K=0;K<m;K++){const j=K/m,P=p*Math.cos(j*Math.PI/2),gt=v*Math.sin(j*Math.PI/2)+_;for(let rt=0,wt=I.length;rt<wt;rt++){const St=z(I[rt],ut[rt],gt);Y(St.x,St.y,-P)}for(let rt=0,wt=D.length;rt<wt;rt++){const St=D[rt];_t=ft[rt];for(let $t=0,Pt=St.length;$t<Pt;$t++){const R=z(St[$t],_t[$t],gt);Y(R.x,R.y,-P)}}}const Wt=v+_;for(let K=0;K<V;K++){const j=u?z(S[K],Ot[K],Wt):S[K];y?(C.copy(U.normals[0]).multiplyScalar(j.x),T.copy(U.binormals[0]).multiplyScalar(j.y),L.copy(M[0]).add(C).add(T),Y(L.x,L.y,L.z)):Y(j.x,j.y,0)}for(let K=1;K<=h;K++)for(let j=0;j<V;j++){const P=u?z(S[j],Ot[j],Wt):S[j];y?(C.copy(U.normals[K]).multiplyScalar(P.x),T.copy(U.binormals[K]).multiplyScalar(P.y),L.copy(M[K]).add(C).add(T),Y(L.x,L.y,L.z)):Y(P.x,P.y,f/h*K)}for(let K=m-1;K>=0;K--){const j=K/m,P=p*Math.cos(j*Math.PI/2),gt=v*Math.sin(j*Math.PI/2)+_;for(let rt=0,wt=I.length;rt<wt;rt++){const St=z(I[rt],ut[rt],gt);Y(St.x,St.y,f+P)}for(let rt=0,wt=D.length;rt<wt;rt++){const St=D[rt];_t=ft[rt];for(let $t=0,Pt=St.length;$t<Pt;$t++){const R=z(St[$t],_t[$t],gt);y?Y(R.x,R.y+M[h-1].y,M[h-1].x+P):Y(R.x,R.y,f+P)}}}$(),ht();function $(){const K=s.length/3;if(u){let j=0,P=V*j;for(let gt=0;gt<q;gt++){const rt=O[gt];nt(rt[2]+P,rt[1]+P,rt[0]+P)}j=h+m*2,P=V*j;for(let gt=0;gt<q;gt++){const rt=O[gt];nt(rt[0]+P,rt[1]+P,rt[2]+P)}}else{for(let j=0;j<q;j++){const P=O[j];nt(P[2],P[1],P[0])}for(let j=0;j<q;j++){const P=O[j];nt(P[0]+V*h,P[1]+V*h,P[2]+V*h)}}n.addGroup(K,s.length/3-K,0)}function ht(){const K=s.length/3;let j=0;Et(I,j),j+=I.length;for(let P=0,gt=D.length;P<gt;P++){const rt=D[P];Et(rt,j),j+=rt.length}n.addGroup(K,s.length/3-K,1)}function Et(K,j){let P=K.length;for(;--P>=0;){const gt=P;let rt=P-1;rt<0&&(rt=K.length-1);for(let wt=0,St=h+m*2;wt<St;wt++){const $t=V*wt,Pt=V*(wt+1),R=j+gt+$t,x=j+rt+$t,N=j+rt+Pt,F=j+gt+Pt;it(R,x,N,F)}}}function Y(K,j,P){l.push(K),l.push(j),l.push(P)}function nt(K,j,P){st(K),st(j),st(P);const gt=s.length/3,rt=w.generateTopUV(n,s,gt-3,gt-2,gt-1);Mt(rt[0]),Mt(rt[1]),Mt(rt[2])}function it(K,j,P,gt){st(K),st(j),st(gt),st(j),st(P),st(gt);const rt=s.length/3,wt=w.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);Mt(wt[0]),Mt(wt[1]),Mt(wt[3]),Mt(wt[1]),Mt(wt[2]),Mt(wt[3])}function st(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Mt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return bg(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Gr[s.type]().fromJSON(s)),new qs(n,t.options)}}const Sg={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,o),new ct(a,l),new ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],v=t[s*3+2],_=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ct(o,1-l),new ct(c,1-f),new ct(u,1-v),new ct(_,1-d)]:[new ct(a,1-l),new ct(h,1-f),new ct(p,1-v),new ct(m,1-d)]}};function bg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ci extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new A,u=new A,p=[],v=[],_=[],m=[];for(let d=0;d<=n;d++){const w=[],M=d/n;let y=0;d===0&&o===0?y=.5/e:d===n&&l===Math.PI&&(y=-.5/e);for(let U=0;U<=e;U++){const T=U/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+M*a),v.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(T+y,1-M),w.push(c++)}h.push(w)}for(let d=0;d<n;d++)for(let w=0;w<e;w++){const M=h[d][w+1],y=h[d][w],U=h[d+1][w],T=h[d+1][w+1];(d!==0||o>0)&&p.push(M,y,T),(d!==n-1||l<Math.PI)&&p.push(y,U,T)}this.setIndex(p),this.setAttribute("position",new fe(v,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ci(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $s extends Ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new A,f=new A,u=new A;for(let p=0;p<=n;p++)for(let v=0;v<=s;v++){const _=v/s*r,m=p/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(v/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let v=1;v<=s;v++){const _=(s+1)*p+v-1,m=(s+1)*(p-1)+v-1,d=(s+1)*(p-1)+v,w=(s+1)*p+v;o.push(_,m,w),o.push(m,d,w)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Wr extends Ge{constructor(t=new tl(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new A,l=new A,c=new ct;let h=new A;const f=[],u=[],p=[],v=[];_(),this.setIndex(v),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(p,2));function _(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),w(),d()}function m(M){h=t.getPointAt(M/e,h);const y=o.normals[M],U=o.binormals[M];for(let T=0;T<=s;T++){const C=T/s*Math.PI*2,L=Math.sin(C),b=-Math.cos(C);l.x=b*y.x+L*U.x,l.y=b*y.y+L*U.y,l.z=b*y.z+L*U.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){const U=(s+1)*(M-1)+(y-1),T=(s+1)*M+(y-1),C=(s+1)*M+y,L=(s+1)*(M-1)+y;v.push(U,T,L),v.push(T,C,L)}}function w(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)c.x=M/e,c.y=y/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Wr(new Gr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class qt extends xs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class nl extends qt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class eo extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class wg extends eo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Bo=new Me,xc=new A,yc=new A;class il{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Za,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;xc.setFromMatrixPosition(t.matrixWorld),e.position.copy(xc),yc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yc),e.updateMatrixWorld(),Bo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Eg extends il{constructor(){super(new Je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=kr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Tg extends eo{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Eg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Mc=new Me,Ls=new A,ko=new A;class Ag extends il{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ls.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ls),ko.copy(n.position),ko.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ko),n.updateMatrixWorld(),s.makeTranslation(-Ls.x,-Ls.y,-Ls.z),Mc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mc)}}class Ph extends eo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ag}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Cg extends il{constructor(){super(new fh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zo extends eo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Cg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Sc=new Me;class Pg{constructor(t,e,n=0,s=1/0){this.ray=new ps(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new qa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sc),this}intersectObject(t,e=!0,n=[]){return Ua(t,this,n,e),n.sort(bc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ua(t[s],this,n,e);return n.sort(bc),n}}function bc(i,t){return i.distance-t.distance}function Ua(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Ua(r[o],t,e,!0)}}class wc{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Oe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ec extends Z0{constructor(t=10,e=10,n=4473924,s=8947848){n=new ne(n),s=new ne(s);const r=e/2,o=t/e,a=t/2,l=[],c=[];for(let u=0,p=0,v=-a;u<=e;u++,v+=o){l.push(-a,0,v,a,0,v),l.push(v,0,-a,v,0,a);const _=u===r?n:s;_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3}const h=new Ge;h.setAttribute("position",new fe(l,3)),h.setAttribute("color",new fe(c,3));const f=new yh({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Rg extends Ii{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ha}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ha);const Tc={type:"change"},sl={type:"start"},Rh={type:"end"},br=new ps,Ac=new li,Dg=Math.cos(70*Id.DEG2RAD),Ue=new A,sn=2*Math.PI,xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ho=1e-6;class Lg extends Rg{constructor(t,e=null){super(t,e),this.state=xe.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:rs.ROTATE,MIDDLE:rs.DOLLY,RIGHT:rs.PAN},this.touches={ONE:es.ROTATE,TWO:es.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new Zn,this._lastTargetPosition=new A,this._quat=new Zn().setFromUnitVectors(t.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wc,this._sphericalDelta=new wc,this._scale=1,this._panOffset=new A,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new A,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ng.bind(this),this._onPointerDown=Ig.bind(this),this._onPointerUp=Ug.bind(this),this._onContextMenu=Vg.bind(this),this._onMouseWheel=Bg.bind(this),this._onKeyDown=kg.bind(this),this._onTouchStart=zg.bind(this),this._onTouchMove=Hg.bind(this),this._onMouseDown=Og.bind(this),this._onMouseMove=Fg.bind(this),this._interceptControlDown=Gg.bind(this),this._interceptControlUp=Wg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Tc),this.update(),this.state=xe.NONE}update(t=null){const e=this.object.position;Ue.copy(e).sub(this.target),Ue.applyQuaternion(this._quat),this._spherical.setFromVector3(Ue),this.autoRotate&&this.state===xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=sn:n>Math.PI&&(n-=sn),s<-Math.PI?s+=sn:s>Math.PI&&(s-=sn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ue.setFromSpherical(this._spherical),Ue.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ue),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Ue.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ue.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(br.origin.copy(this.object.position),br.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(br.direction))<Dg?this.object.lookAt(this.target):(Ac.setFromNormalAndCoplanarPoint(this.object.up,this.target),br.intersectPlane(Ac,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ho||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ho||this._lastTargetPosition.distanceToSquared(this.target)>Ho?(this.dispatchEvent(Tc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?sn/60*this.autoRotateSpeed*t:sn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ue.setFromMatrixColumn(e,0),Ue.multiplyScalar(-t),this._panOffset.add(Ue)}_panUp(t,e){this.screenSpacePanning===!0?Ue.setFromMatrixColumn(e,1):(Ue.setFromMatrixColumn(e,0),Ue.crossVectors(this.object.up,Ue)),Ue.multiplyScalar(t),this._panOffset.add(Ue)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ue.copy(s).sub(this.target);let r=Ue.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Ig(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Ng(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ug(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Rh),this.state=xe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Og(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case rs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=xe.DOLLY;break;case rs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}break;case rs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(sl)}function Fg(i){switch(this.state){case xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Bg(i){this.enabled===!1||this.enableZoom===!1||this.state!==xe.NONE||(i.preventDefault(),this.dispatchEvent(sl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Rh))}function kg(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function zg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case es.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=xe.TOUCH_ROTATE;break;case es.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=xe.TOUCH_PAN;break;default:this.state=xe.NONE}break;case 2:switch(this.touches.TWO){case es.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=xe.TOUCH_DOLLY_PAN;break;case es.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=xe.TOUCH_DOLLY_ROTATE;break;default:this.state=xe.NONE}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(sl)}function Hg(i){switch(this._trackPointer(i),this.state){case xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=xe.NONE}}function Vg(i){this.enabled!==!1&&i.preventDefault()}function Gg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Wg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Xg extends xh{constructor(){super();const t=new fn;t.deleteAttribute("uv");const e=new qt({side:Qe}),n=new qt,s=new Ph(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new It(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new It(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new It(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new It(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new It(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new It(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const f=new It(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);const u=new It(t,Zi(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const p=new It(t,Zi(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const v=new It(t,Zi(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const _=new It(t,Zi(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new It(t,Zi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const d=new It(t,Zi(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Zi(i){const t=new jn;return t.color.setScalar(i),t}const Is=new A;function dn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Is.copy(t),Is[n]=0,Is.normalize();const c=.5*o/(o+a),h=1-Is.angleTo(i)/l;return Math.sign(Is[e])===1?h*c:a/(o+a)+c+c*(1-h)}class qe extends fn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new A,l=new A,c=new A(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,v=new A,_=.5/s;for(let m=0,d=0;m<h.length;m+=3,d+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/p)){case 0:v.set(1,0,0),u[d+0]=dn(v,l,"z","y",r,n),u[d+1]=1-dn(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),u[d+0]=1-dn(v,l,"z","y",r,n),u[d+1]=1-dn(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),u[d+0]=1-dn(v,l,"x","z",r,t),u[d+1]=dn(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),u[d+0]=1-dn(v,l,"x","z",r,t),u[d+1]=1-dn(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),u[d+0]=1-dn(v,l,"x","y",r,t),u[d+1]=1-dn(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),u[d+0]=dn(v,l,"x","y",r,t),u[d+1]=1-dn(v,l,"y","x",r,e);break}}}function $g(){const i=document.createElement("canvas");i.width=1472,i.height=1024;const t=i.getContext("2d");t.fillStyle="#317660",t.fillRect(0,0,i.width,i.height);const e=36,n=46,s=32,r=(i.width-e*2)/n,o=(i.height-e*2)/s;t.strokeStyle="rgba(235, 245, 240, 0.22)",t.lineWidth=1;for(let l=0;l<=n;l++){const c=e+l*r;t.beginPath(),t.moveTo(c,e),t.lineTo(c,i.height-e),t.stroke()}for(let l=0;l<=s;l++){const c=e+l*o;t.beginPath(),t.moveTo(e,c),t.lineTo(i.width-e,c),t.stroke()}t.strokeStyle="rgba(245, 250, 248, 0.45)",t.lineWidth=2;for(let l=0;l<=n;l+=5){const c=e+l*r;t.beginPath(),t.moveTo(c,e),t.lineTo(c,i.height-e),t.stroke()}for(let l=0;l<=s;l+=5){const c=e+l*o;t.beginPath(),t.moveTo(e,c),t.lineTo(i.width-e,c),t.stroke()}t.strokeStyle="rgba(255, 255, 255, 0.65)",t.lineWidth=3,t.strokeRect(e,e,i.width-e*2,i.height-e*2),t.fillStyle="rgba(245, 252, 248, 0.85)",t.font='bold 20px "Oswald", sans-serif',t.textAlign="center",t.textBaseline="middle";for(let l=5;l<=40;l+=5)t.fillText(String(l),e+l*r,i.height-e/2);t.font='bold 16px "JetBrains Mono", monospace',t.textAlign="left",t.fillText("HAKIMI · NIGHT VISION MAT · CM",e+8,e-16);const a=new Ss(i);return a.colorSpace=ze,a.anisotropy=8,a}function Yg(){const i=document.createElement("canvas");i.width=256,i.height=128;const t=i.getContext("2d"),e=new Ss(i);e.colorSpace=ze;let n="";function s(r="happy",o=!1){const a=`${r}:${o?1:0}`;if(a===n)return;n=a;const l=t.createRadialGradient(128,64,16,128,64,140);l.addColorStop(0,"#0c182c"),l.addColorStop(1,"#060c17"),t.fillStyle=l,t.fillRect(0,0,256,128),t.fillStyle="rgba(120, 235, 255, 0.04)";for(let h=0;h<128;h+=3)t.fillRect(0,h,256,1);t.strokeStyle="#7ef9ff",t.fillStyle="#7ef9ff",t.lineCap="round",t.lineJoin="round",t.shadowColor="#3de8ff",t.shadowBlur=10;const c=o&&r!=="sleep"&&r!=="alert"?"blink":r;if(c==="blink")t.lineWidth=8,t.beginPath(),t.moveTo(46,58),t.lineTo(96,58),t.moveTo(160,58),t.lineTo(210,58),t.stroke(),t.lineWidth=5,t.beginPath(),t.arc(128,86,14,.15*Math.PI,.85*Math.PI),t.stroke();else if(c==="mambo"){const h=(f,u,p)=>{t.beginPath(),t.moveTo(f,u+p*.35),t.bezierCurveTo(f-p,u-p*.3,f-p*.5,u-p,f,u-p*.35),t.bezierCurveTo(f+p*.5,u-p,f+p,u-p*.3,f,u+p*.35),t.fill()};t.fillStyle="#ff7eb6",t.shadowColor="#ff5ea3",h(72,54,24),h(184,54,24),t.fillStyle="rgba(255, 126, 182, 0.45)",t.shadowBlur=0,t.beginPath(),t.ellipse(42,82,13,6,0,0,Math.PI*2),t.ellipse(214,82,13,6,0,0,Math.PI*2),t.fill(),t.strokeStyle="#7ef9ff",t.shadowColor="#3de8ff",t.shadowBlur=8,t.lineWidth=5,t.beginPath(),t.arc(120,88,9,0,Math.PI),t.arc(138,88,9,0,Math.PI),t.stroke()}else c==="pet"?(t.lineWidth=8,t.beginPath(),t.moveTo(52,40),t.lineTo(86,56),t.lineTo(52,72),t.moveTo(204,40),t.lineTo(170,56),t.lineTo(204,72),t.stroke(),t.fillStyle="rgba(255, 126, 182, 0.72)",t.shadowBlur=0,t.beginPath(),t.ellipse(44,84,14,7,0,0,Math.PI*2),t.ellipse(212,84,14,7,0,0,Math.PI*2),t.fill(),t.lineWidth=5,t.shadowBlur=8,t.beginPath(),t.arc(128,84,16,.1*Math.PI,.9*Math.PI),t.stroke()):c==="alert"?(t.lineWidth=7,t.strokeStyle="#ffd166",t.shadowColor="#ffb703",t.beginPath(),t.arc(72,54,22,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(184,54,22,0,Math.PI*2),t.stroke(),t.fillStyle="#ffd166",t.beginPath(),t.arc(72,54,8,0,Math.PI*2),t.arc(184,54,8,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.shadowBlur=0,t.beginPath(),t.arc(68,49,3,0,Math.PI*2),t.arc(180,49,3,0,Math.PI*2),t.fill(),t.strokeStyle="#ffd166",t.beginPath(),t.arc(128,94,8,0,Math.PI*2),t.stroke()):c==="sleep"?(t.lineWidth=6,t.beginPath(),t.arc(72,56,18,.1*Math.PI,.9*Math.PI),t.stroke(),t.beginPath(),t.arc(184,56,18,.1*Math.PI,.9*Math.PI),t.stroke(),t.shadowBlur=0,t.font='bold 24px "JetBrains Mono", monospace',t.fillText("Zzz",194,30)):(t.lineWidth=8,t.beginPath(),t.arc(72,62,22,1.12*Math.PI,1.88*Math.PI),t.stroke(),t.beginPath(),t.arc(184,62,22,1.12*Math.PI,1.88*Math.PI),t.stroke(),t.fillStyle="rgba(255, 130, 175, 0.42)",t.shadowBlur=0,t.beginPath(),t.ellipse(44,82,13,6,0,0,Math.PI*2),t.ellipse(212,82,13,6,0,0,Math.PI*2),t.fill(),t.strokeStyle="#7ef9ff",t.shadowColor="#3de8ff",t.shadowBlur=8,t.lineWidth=5,t.beginPath(),t.arc(120,86,8,.05*Math.PI,.95*Math.PI),t.arc(136,86,8,.05*Math.PI,.95*Math.PI),t.stroke());t.shadowBlur=0,e.needsUpdate=!0}return s("happy",!1),{canvas:i,texture:e,draw:s}}function Zs(i="esp32"){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),n=(r,o,a=5)=>{e.fillStyle="#e6bd53",e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.fill(),e.fillStyle="#1b2028",e.beginPath(),e.arc(r,o,a*.42,0,Math.PI*2),e.fill()};if(i==="esp32"){e.fillStyle="#1d232f",e.fillRect(0,0,512,256),e.strokeStyle="rgba(95, 112, 138, 0.35)",e.lineWidth=2;for(let r=0;r<15;r++){const o=46+r*28;n(o,18,6),n(o,238,6)}e.strokeStyle="#e5b84b",e.lineWidth=4,e.beginPath(),e.moveTo(46,60),e.lineTo(46,196),e.lineTo(66,196),e.lineTo(66,80),e.lineTo(86,80),e.lineTo(86,196),e.stroke(),e.fillStyle="#dbe4f0",e.font='bold 15px "JetBrains Mono", monospace',e.fillText("ESP32-DEVKIT V1",112,62),e.font='bold 11px "JetBrains Mono", monospace',e.fillStyle="#ffd166",e.fillText("VIN  GND  IO25  IO26  IO27  EN",112,40),e.fillStyle="#7ef9ff",e.fillText("3V3  GND  IO22  IO21  IO19  IO18  IO4  IO2",112,214)}else if(i==="pca9685"){e.fillStyle="#143c70",e.fillRect(0,0,512,256);for(const[r,o]of[[20,20],[492,20],[20,236],[492,236]])n(r,o,10);e.strokeStyle="rgba(255,255,255,0.22)",e.lineWidth=2,e.strokeRect(10,10,492,236),e.fillStyle="#ffffff",e.font='bold 18px "JetBrains Mono", monospace',e.fillText("PCA9685 16-CH 12-BIT PWM",110,224),e.font='13px "JetBrains Mono", monospace',e.fillText("V+  GND",22,165),e.fillText("PWM  V+  GND",380,145)}else if(i==="hcsr04"){e.fillStyle="#165a9c",e.fillRect(0,0,512,256);for(const[r,o]of[[22,22],[490,22],[22,234],[490,234]])n(r,o,9);e.fillStyle="#ffffff",e.font='bold 20px "JetBrains Mono", monospace',e.fillText("HC-SR04",214,34),e.font='14px "JetBrains Mono", monospace',e.fillText("VCC  TRIG  ECHO  GND",168,236)}else i==="buck"?(e.fillStyle="#1a5a92",e.fillRect(0,0,512,256),n(24,24,9),n(488,232,9),e.fillStyle="#ffffff",e.font='bold 18px "JetBrains Mono", monospace',e.fillText("LM2596 BUCK · REF.",142,34),e.font='14px "JetBrains Mono", monospace',e.fillText("IN+  IN-",24,230),e.fillText("OUT+ OUT-",390,230)):(e.fillStyle="#b93232",e.fillRect(0,0,512,256),e.strokeStyle="#e5b84b",e.lineWidth=6,e.beginPath(),e.arc(256,128,72,0,Math.PI*2),e.stroke(),e.fillStyle="#ffffff",e.font='bold 18px "JetBrains Mono", monospace',e.fillText("TTP223 TOUCH",188,236));const s=new Ss(t);return s.colorSpace=ze,s.anisotropy=4,s}function qg(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#2563d4",t.fillRect(0,0,256,256);const e=t.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,255,255,0.05)"),e.addColorStop(.35,"rgba(255,255,255,0.22)"),e.addColorStop(.7,"rgba(0,0,0,0.12)"),e.addColorStop(1,"rgba(0,0,0,0.04)"),t.fillStyle=e,t.fillRect(0,0,256,256),t.fillStyle="#13203a",t.fillRect(0,28,256,36),t.fillStyle="#ffffff",t.font='bold 18px "JetBrains Mono", monospace',t.fillText("18650 3.7V 2600mAh",24,52),t.font='bold 15px "Roboto Condensed", sans-serif',t.fillText("LI-ION · PROTECTED",58,138);const n=new Ss(i);return n.colorSpace=ze,n}function Zg(){const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d");t.fillStyle="#1f2633",t.fillRect(0,0,128,128),t.fillStyle="#8b95a5";for(let n=12;n<120;n+=12)for(let s=12;s<120;s+=12)Math.hypot(s-64,n-64)<52&&(t.beginPath(),t.arc(s,n,2.5,0,Math.PI*2),t.fill());t.strokeStyle="#c8d0dc",t.lineWidth=6,t.beginPath(),t.arc(64,64,58,0,Math.PI*2),t.stroke();const e=new Ss(i);return e.colorSpace=ze,e}function Kg(i,t,e){const n=[],s=new Me;function r(o){var a;if(!(o===t||!o.visible||(a=o.userData)!=null&&a.isCone)){if(o.isMesh&&o.geometry){o.geometry.boundingBox||o.geometry.computeBoundingBox();const l=o.geometry.boundingBox.clone(),c=l.getSize(new A);if(Math.min(c.x,c.y,c.z)>.009){const h=s.multiplyMatrices(e,o.matrixWorld).clone(),f=new A().setFromMatrixScale(h);l.min.add(new A(-.051/f.x,-.051/f.y,-.051/f.z)),l.max.add(new A(.051/f.x,.051/f.y,.051/f.z));const u=l.clone().applyMatrix4(h);u.local=l,u.inverse=h.invert(),u.meshId=o.uuid,n.push(u)}}o.children.forEach(r)}}return r(i),n}function jg(i){const e=new A(-9,-10,-11),n=new A(9,8,12),s=Math.ceil((n.x-e.x)/.32)+1,r=Math.ceil((n.y-e.y)/.32)+1,o=Math.ceil((n.z-e.z)/.32)+1,a=s*r*o,l=new Uint8Array(a),c=(b,S,D)=>(D*r+S)*s+b,h=(b,S)=>Math.max(0,Math.min(S-1,b)),f=b=>[h(Math.round((b.x-e.x)/.32),s),h(Math.round((b.y-e.y)/.32),r),h(Math.round((b.z-e.z)/.32),o)],u=b=>[b%s,Math.floor(b/s)%r,Math.floor(b/(s*r))],p=(b,S,D)=>new A(e.x+b*.32,e.y+S*.32,e.z+D*.32);for(const b of i){const S=f(b.min.clone().addScalar(-.14400000000000002)),D=f(b.max.clone().addScalar(.32*.45));for(let B=S[2];B<=D[2];B++)for(let O=S[1];O<=D[1];O++)for(let I=S[0];I<=D[0];I++)b.distanceToPoint(p(I,O,B))<.32*.38&&(l[c(I,O,B)]=1)}const v=new ps,_=new A,m=new A,d=new A,w=new A,M=new A,y=new ps,U=new A;function T(b,S,D=null){const B=m.subVectors(S,b).length();return B<1e-7?!0:(v.set(b,m.normalize()),!i.some(O=>{if(!O.containsPoint(b)&&!O.containsPoint(S)&&(!v.intersectBox(O,_)||_.distanceTo(b)>B+1e-4)||D&&Array.isArray(D)&&D.some(I=>I.id===O.meshId&&Math.min(b.distanceTo(I.point),S.distanceTo(I.point))<.1))return!1;if(O.local){d.copy(b).applyMatrix4(O.inverse),w.copy(S).applyMatrix4(O.inverse);const I=M.subVectors(w,d).length();return I<1e-9?O.local.containsPoint(d):(y.set(d,M.normalize()),O.local.containsPoint(d)||O.local.containsPoint(w)||!!(y.intersectBox(O.local,U)&&U.distanceTo(d)<=I+1e-4))}return O.containsPoint(b)||O.containsPoint(S)||!!(v.intersectBox(O,_)&&_.distanceTo(b)<=B+1e-4)}))}function C(b){const[S,D,B]=f(b);let O=-1,I=1/0;for(let z=0;z<=3;z++){for(let V=-z;V<=z;V++)for(let q=-z;q<=z;q++)for(let G=-z;G<=z;G++){const ut=S+G,ft=D+q,_t=B+V;if(ut<0||ut>=s||ft<0||ft>=r||_t<0||_t>=o)continue;const Ot=c(ut,ft,_t);if(l[Ot])continue;const Wt=p(ut,ft,_t),$=Wt.distanceToSquared(b);$<I&&T(b,Wt)&&(I=$,O=Ot)}if(O>=0)return O}return-1}function L(b,S,D=null,B=!1){const O=C(b),I=C(S);if(O<0||I<0)return null;const z=new Float32Array(a);z.fill(1/0),z[O]=0;const V=new Int32Array(a);V.fill(-1);const[q,G,ut]=u(I),ft=(j,P,gt)=>Math.abs(j-q)+Math.abs(P-G)+Math.abs(gt-ut),_t=[];function Ot(j){let P=_t.length;for(_t.push(j);P;){let gt=P-1>>1;if(_t[gt][0]<=j[0])break;_t[P]=_t[gt],P=gt}_t[P]=j}function Wt(){const j=_t[0],P=_t.pop();if(_t.length){let gt=0;for(;gt*2+1<_t.length;){let rt=gt*2+1;if(rt+1<_t.length&&_t[rt+1][0]<_t[rt][0]&&rt++,_t[rt][0]>=P[0])break;_t[gt]=_t[rt],gt=rt}_t[gt]=P}return j}const[$,ht,Et]=u(O);Ot([ft($,ht,Et),O,0]);const Y=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];let nt=0,it=!1;for(;_t.length&&nt++<42e3;){const[,j,P]=Wt();if(P>z[j])continue;if(j===I){it=!0;break}const[gt,rt,wt]=u(j);for(const[St,$t,Pt]of Y){const R=gt+St,x=rt+$t,N=wt+Pt;if(R<0||R>=s||x<0||x>=r||N<0||N>=o)continue;const F=c(R,x,N);if(l[F])continue;const J=D&&D(p(R,x,N));if(B&&J&&F!==I)continue;const Z=P+1+(J?12:0);Z>=z[F]||(z[F]=Z,V[F]=j,Ot([Z+ft(R,x,N),F,Z]))}}if(!it)return null;const st=[S];for(let j=I;j>=0&&(st.push(p(...u(j))),j!==O);j=V[j]);st.push(b),st.reverse();function Mt(j,P){if(!D)return!0;const gt=Math.max(1,Math.ceil(j.distanceTo(P)/.09)),rt=new A;for(let wt=1;wt<gt;wt++)if(D(rt.copy(j).lerp(P,wt/gt)))return!1;return!0}const K=[st[0]];for(let j=0;j<st.length-1;){let P=st.length-1;for(;P>j+1&&(!T(st[j],st[P])||!Mt(st[j],st[P]));)P--;K.push(st[P]),j=P}return K.slice(1).every((j,P)=>T(K[P],j))?K:null}return{clear:T,plan:L}}const At={cream:new qt({color:16052192,roughness:.36,metalness:.04}),creamWarm:new qt({color:15459537,roughness:.42,metalness:.04}),amber:new qt({color:16171079,roughness:.32,metalness:.06}),amberDeep:new qt({color:14918955,roughness:.35,metalness:.08}),navy:new qt({color:1981020,roughness:.4,metalness:.12}),servoBlue:new qt({color:1590136,roughness:.32,metalness:.08}),brass:new qt({color:13936196,roughness:.25,metalness:.85}),gold:new qt({color:15253076,roughness:.22,metalness:.9}),silver:new qt({color:14015459,roughness:.22,metalness:.88}),darkSteel:new qt({color:3883597,roughness:.35,metalness:.72}),darkPlastic:new qt({color:2106671,roughness:.55,metalness:.1}),rubber:new qt({color:1777188,roughness:.82,metalness:.02}),greenTerm:new qt({color:2071160,roughness:.38,metalness:.05}),whiteHorn:new qt({color:16250350,roughness:.3,metalness:.02})};function Vt(i,t,e,n,s,r=3){const o=new It(new qe(i,t,e,r,n),s.clone());return o.castShadow=!0,o.receiveShadow=!0,o}function ge(i,t,e,n,s){const r=new It(new bn(i,t,e,n),s.clone());return r.castShadow=!0,r.receiveShadow=!0,r}function Di(i=.16){const t=new Kt,e=ge(i,i,i*.65,12,At.silver);t.add(e);const n=Vt(i*1.15,i*.22,i*.22,.02,At.darkSteel,1);n.position.y=i*.3;const s=Vt(i*.22,i*.22,i*1.15,.02,At.darkSteel,1);return s.position.y=i*.3,t.add(n,s),t}function Cn(i,t=.22,e=2106671,n=.42){var a;const s=new Kt,r=Vt(i*t,.2,t,.03,new qt({color:e,roughness:.5}),1);r.position.y=.1,s.add(r);const o=new fn(.055,n,.055);for(let l=0;l<i;l++){const c=new It(o,At.gold.clone());c.position.set((l-(i-1)/2)*t,.1+n/2,0),c.castShadow=!0,s.add(c);const h=new Ae;h.position.set(c.position.x,.1+n,0),s.add(h),((a=s.userData).pins||(a.pins=[])).push({anchor:h,axis:new A(0,1,0),plug:!0,contact:c})}return s}function Ye(i,t,e=[0,1,0],n=13937237){const s=new A(...e).normalize(),r=ge(.075,.075,.24,10,new qt({color:n,metalness:.55,roughness:.35}));r.quaternion.setFromUnitVectors(new A(0,1,0),s),r.position.set(...t).addScaledVector(s,.12),i.add(r);const o=new Ae;return o.position.set(...t).addScaledVector(s,.24),i.add(o),{anchor:o,axis:s,plug:!1,contact:r}}function Li(i,t){return Object.fromEntries(t.map((e,n)=>[e,i.userData.pins[n]]))}function Oa(i=.34,t=.78){const e=new Kt,n=ge(i,i,t,18,At.darkPlastic);n.position.y=t/2;const s=ge(i*.88,i*.88,.04,18,At.silver);s.position.y=t+.01;const r=Vt(i*.3,t*.92,.06,.01,At.whiteHorn,1);return r.position.set(0,t/2,i*.96),e.add(n,s,r),e}function Dh(i,t){const e=t/2,n=new el;return n.absarc(0,0,e,0,Math.PI,!1),n.lineTo(-e,-i),n.absarc(0,-i,e,Math.PI,Math.PI*2,!1),n.lineTo(e,0),n}function Jg(){const i=new Kt,t=Vt(8.2,.34,13.8,.14,At.cream,3);i.add(t);const e=Vt(4.8,.06,8.6,.06,At.creamWarm,2);e.position.y=.16,i.add(e);const n=[];for(const h of[-1,1]){const f=Vt(.42,.48,12.6,.14,At.amber,2);f.position.set(h*4.05,.1,0),f.userData.baseX=h*4.05,f.userData.side=h,i.add(f),n.push(f)}const s=[[-3.4,5.6],[3.4,5.6],[-3.4,1.5],[3.4,1.5],[-3.4,-2.5],[3.4,-2.5],[-3.4,-5.8],[3.4,-5.8]],r=[],o=[];for(const[h,f]of s){const u=ge(.22,.22,1.8,6,At.brass);u.position.set(h,1.05,f),u.userData.baseY=1.05;const p=Di(.16);p.position.set(h,1.98,f),p.userData.baseY=1.98,i.add(u,p),r.push(u),o.push(p)}const a=new Kt;a.position.set(0,.55,-6.75);const l=Vt(.62,1.3,.62,.22,At.cream,2);l.position.set(0,.55,-.25),l.rotation.x=-.38;const c=Vt(.72,1.15,.72,.28,At.amber,2);return c.position.set(0,1.48,-.72),c.rotation.x=-.62,a.add(l,c),i.add(a),{group:i,tailPivot:a,rails:n,standoffs:r,screws:o}}function Qg(){const i=new Kt,t=Vt(7.8,2.35,11.4,.95,At.cream,4);t.position.set(0,2.55,-.45),i.add(t);const e=Vt(2.2,.22,9.4,.1,At.amber,2);e.position.set(0,3.68,-.5),i.add(e);for(const r of[-1,1]){const o=Vt(.55,1.35,8.8,.25,At.creamWarm,3);o.position.set(r*3.85,2.05,-.4),i.add(o);for(let a=0;a<3;a++){const l=Vt(.14,.55,.34,.05,At.navy,1);l.position.set(r*4.12,2.1,1.6-a*.9),l.rotation.x=.25,i.add(l)}}const n=ge(.42,.42,.08,16,At.amberDeep);n.position.set(0,3.79,-3.2),i.add(n);for(const[r,o]of[[-.45,-3.72],[-.16,-3.88],[.16,-3.88],[.45,-3.72]]){const a=ge(.14,.14,.08,12,At.amberDeep);a.position.set(r,3.79,o),i.add(a)}const s=Vt(5.6,.7,1.2,.3,At.navy,3);return s.position.set(0,2.05,5.25),i.add(s),i}function Cc(i=0){const t=new Kt,e=Vt(1.22,2.22,2.26,.12,At.servoBlue,2);t.add(e);const n=Vt(1.26,.24,3.24,.06,At.servoBlue,2);n.position.y=.56,t.add(n);for(const h of[-1.42,1.42]){const f=Di(.12);f.position.set(0,.7,h),t.add(f)}const s=ge(.56,.58,.48,20,At.servoBlue);s.position.set(0,1.28,.45);const r=ge(.28,.28,.48,14,At.servoBlue);r.position.set(0,1.28,-.15),t.add(s,r);const o=ge(.22,.22,.28,16,At.brass);o.position.set(0,1.62,.45);const a=Vt(.45,.16,1.4,.07,At.whiteHorn,2);a.position.set(0,1.72,.15);const l=Di(.11);return l.position.set(0,1.82,.45),t.add(o,a,l),[4861467,14034984,16219904].forEach((h,f)=>{var v;const u=ge(.033,.033,.83,8,new qt({color:h,roughness:.5}));u.userData.isServoLead=!0,u.rotation.x=Math.PI/2,u.position.set((f-1)*.12+i*.39,-.75,-1.49),t.add(u);const p=new Ae;p.position.set((f-1)*.12+i*.39,-.75,-1.905),t.add(p),((v=t.userData).pins||(v.pins=[])).push({anchor:p,axis:new A(0,0,-1),plug:!1,contact:u})}),t}function tv(i){const t=new Kt,e=Dh(Gn,1.38),n=new qs(e,{depth:.44,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2,curveSegments:14});n.rotateY(Math.PI/2),n.translate(-.22,0,0);const s=new It(n,At.cream.clone());s.castShadow=!0,s.receiveShadow=!0,t.add(s);const r=Vt(.08,Gn*.56,.44,.04,At.amber,2);r.position.set(i*.25,-Gn*.5,0),t.add(r);const o=ge(.24,.24,.86,12,At.brass);o.rotation.z=Math.PI/2,o.position.set(0,0,0),t.add(o);const a=ge(.24,.24,1.48,12,At.brass);return a.rotation.z=Math.PI/2,a.position.set(i*.08,-Gn,0),t.add(a),t}function ev(i){const t=new Kt,e=Bs-.96,n=Dh(e,.86),s=new qs(n,{depth:.38,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2,curveSegments:14});s.rotateY(Math.PI/2),s.translate(-.19,0,0);const r=new It(s,At.navy.clone());r.castShadow=!0,r.receiveShadow=!0,t.add(r);const o=Vt(.94,.74,1.38,.26,At.rubber,3);o.position.set(0,-Bs+.37,.14),t.add(o);const a=Vt(.58,.22,.3,.08,At.amber,2);a.position.set(0,-Bs+.25,.74),t.add(a);const l=Di(.15);return l.rotation.z=i>0?-Math.PI/2:Math.PI/2,l.position.set(i*.28,0,0),t.add(l),t}const nv=i=>-1.24+i*.88,Vo=.18;function iv(){var h;const i=new Kt,t=Vt(4.8,.2,2.6,.06,new qt({map:Zs("pca9685"),roughness:.42}),2);i.add(t);const e=[];for(const[f,u]of[[-2.15,-1.05],[2.15,-1.05],[-2.15,1.05],[2.15,1.05]]){const p=Di(.13);p.position.set(f,.14,u),p.userData.baseY=.14,i.add(p),e.push(p)}const n=Vt(.82,.68,1.16,.08,At.greenTerm,2);n.position.set(-1.68,.44,-.73),i.add(n);for(const f of[-.28,.28]){const u=Di(.14);u.position.set(-1.68,.79,f-.73),i.add(u)}const s=Oa(.32,.75);s.position.set(-.72,.1,-.67),i.add(s);const r=Vt(.75,.14,.55,.02,At.darkPlastic,1);r.position.set(.25,.16,-.35),i.add(r);const o=[];for(let f=0;f<4;f++){const u=new Kt,p=nv(f),v=Cn(4,Vo,16171079,.36);v.position.set(p,.1,.45);const _=Cn(4,Vo,13187899,.36);_.position.set(p,.1,.68);const m=Cn(4,Vo,2106671,.36);m.position.set(p,.1,.91),u.add(v,_,m),i.add(u),o.push(u);for(let d=0;d<4;d++){const w=f*4+d;((h=i.userData).servoPorts||(h.servoPorts=[]))[w]=[v.userData.pins[d],_.userData.pins[d],m.userData.pins[d]]}}const a=Cn(6,.18,2106671,.38);a.rotation.y=Math.PI/2,a.position.set(2.25,.1,0),i.add(a);const l=Cn(6,.18,2106671,.38);l.rotation.y=Math.PI/2,l.position.set(-2.28,.1,.5),i.add(l);const c=["GND","OE","SCL","SDA","VCC","V+"];return i.userData.ports={...Li(a,c),...Object.fromEntries(Object.entries(Li(l,c)).map(([f,u])=>["pass_"+f,u])),powerPlus:Ye(i,[-2.09,.43,-1.01],[-1,0,0],12953946),powerMinus:Ye(i,[-2.09,.43,-.45],[-1,0,0],12953946)},{group:i,screws:e,headerBanks:o}}function sv(){const i=new Kt,t=Vt(5.4,.22,2.8,.07,new qt({map:Zs("esp32"),roughness:.42}),2);i.add(t);const e=Vt(1.75,.34,1.75,.06,At.silver,2);e.position.set(.9,.28,0),i.add(e);const n=Vt(.5,.12,.5,.02,At.darkPlastic,1);n.position.set(-1.35,.16,.2);const s=Vt(.55,.16,.42,.02,At.darkPlastic,1);s.position.set(-.6,.18,-.55),i.add(n,s);for(const l of[-.75,.75]){const c=Vt(.36,.16,.28,.03,At.silver,1);c.position.set(-2.15,.18,l),i.add(c)}const r=Vt(.7,.34,.84,.07,At.silver,2);r.position.set(-2.5,.26,0);const o=Cn(15,.26,2106671,.4);o.position.set(0,.11,-1.18);const a=Cn(15,.26,2106671,.4);return a.position.set(0,.11,1.18),i.add(r,o,a),i.userData.ports={...Li(o,["VIN","GND","13","12","14","27","26","25","33","32","35","34","VN","VP","EN"]),...Li(a,["3V3","GND2","15","2","4","16","17","5","18","19","21","RX0","TX0","22","23"])},i}function rv(){const i=new Kt,t=Vt(6.4,3.8,1.8,.55,At.cream,4);i.add(t);const e=Vt(5.2,1.55,.75,.35,At.creamWarm,3);e.position.set(0,-1.05,.65),i.add(e);const n=new el;n.moveTo(-.55,0),n.quadraticCurveTo(-.7,1.35,0,1.95),n.quadraticCurveTo(.7,1.35,.55,0),n.closePath();const s=new qs(n,{depth:.5,bevelEnabled:!0,bevelThickness:.14,bevelSize:.14,bevelSegments:3}),r=new Kt,o=new It(s,At.cream.clone());o.castShadow=!0;const a=Vt(.55,1.15,.16,.15,At.amber,2);a.position.set(0,.9,.54),r.add(o,a),r.position.set(2.55,1.6,-.25),r.rotation.z=-.24;const l=new Kt,c=new It(s,At.cream.clone());c.castShadow=!0;const h=Vt(.55,1.15,.16,.15,At.amber,2);h.position.set(0,.9,.54),l.add(c,h),l.position.set(-2.55,1.6,-.25),l.rotation.z=.24,i.add(r,l);const f=Yg(),u=Vt(4.5,2.35,.3,.14,At.darkPlastic,2);u.position.set(0,.45,.85);const p=new It(new ys(3.95,1.98),new jn({map:f.texture}));p.position.set(0,.45,1.01);const v=Vt(4.3,2.25,.15,.04,At.servoBlue,1);v.position.set(0,.45,-.82);const _=Cn(4,.2,2106671,.34);_.rotation.x=-Math.PI/2,_.position.set(0,-.58,-.92),i.add(u,p,v,_),i.userData.ports=Li(_,["VCC","GND","SCL","SDA"]);for(const[m,d]of[[-1.9,1.35],[1.9,1.35],[-1.9,-.45],[1.9,-.45]]){const w=Di(.11);w.rotation.x=Math.PI/2,w.position.set(m,d,1),i.add(w)}return{group:i,earL:r,earR:l,oledFace:f,oledScreen:p}}function ov(){const i=new Kt,t=Vt(4.4,1.5,.22,.05,new qt({map:Zs("hcsr04"),roughness:.42}),2);i.add(t);const e=Zg();for(const l of[-1,1]){const c=ge(.58,.58,.95,24,At.silver);c.rotation.x=Math.PI/2,c.position.set(l*1.25,0,.48);const h=new It(new Jr(.49,20),new jn({map:e}));h.position.set(l*1.25,0,.96),i.add(c,h)}const n=Vt(.75,.28,.22,.1,At.silver,2);n.position.set(0,.48,.18),i.add(n);const s=Cn(4,.22,2106671,.36);s.rotation.x=Math.PI,s.position.set(0,-.76,.02),i.add(s),i.userData.ports=Li(s,["VCC","Trig","Echo","GND"]);const r=new Qr(4.2,22,24,1,!0);r.translate(0,-11,0),r.rotateX(-Math.PI/2);const o=new jn({color:15297357,transparent:!0,opacity:.22,side:xn,depthWrite:!1}),a=new It(r,o);return a.position.set(0,0,.95),a.userData.isCone=!0,a.visible=!1,i.add(a),{group:i,beamCone:a}}function av(){const i=new Kt,t=Vt(1.6,.2,1.6,.06,new qt({map:Zs("ttp223"),roughness:.4}),2),e=ge(.55,.55,.06,20,At.gold);e.position.y=.11;const n=Vt(.28,.1,.2,.02,At.darkPlastic,1);n.position.set(0,.12,.55);const s=Cn(3,.2,2106671,.3);return s.rotation.x=-Math.PI/2,s.position.set(0,0,-.78),i.add(t,e,n,s),i.userData.ports=Li(s,["VCC","SIG","GND"]),i}function lv(){const i=new Kt,t=new Kt;t.position.set(-2.45,.32,.31),t.userData.basePos=t.position.clone();const e=ge(.66,.66,.92,24,At.darkPlastic);e.position.set(0,.68,0);const n=ge(.52,.52,.04,20,At.darkSteel);n.position.set(0,1.15,0);const s=ge(.13,.13,.06,12,At.rubber);s.position.set(0,1.16,0),t.add(e,n,s),t.userData.ports={plus:Ye(t,[-.32,.26,.54],[0,0,1]),minus:Ye(t,[.32,.26,.54],[0,0,1])};const r=new Kt;r.position.set(3.44,.27,2.84),r.userData.basePos=r.position.clone();const o=new qt({color:14690344,emissive:0,emissiveIntensity:0,roughness:.18,metalness:.05}),a=new It(new Ci(.42,18,18),o);a.position.set(0,.8,0);const l=ge(.46,.46,.26,18,o);l.position.set(0,.54,0);const c=ge(.48,.52,.25,16,At.darkPlastic);c.position.set(0,.35,0);const h=Vt(.22,.22,.65,.08,new qt({color:14600348,roughness:.5}),2);h.position.set(-.76,.35,-.5);const f=Vt(.24,.24,.07,.02,new qt({color:13183530}),1);f.position.set(-.76,.35,-.65);const u=Vt(.24,.24,.07,.02,new qt({color:13183530}),1);u.position.set(-.76,.35,-.52);const p=Vt(.24,.24,.07,.02,new qt({color:7028251}),1);return p.position.set(-.76,.35,-.39),r.add(a,l,c,h,f,u,p),r.userData.ports={resIn:Ye(r,[-.76,.35,-.825],[0,0,-1]),resOut:Ye(r,[-.76,.35,-.175],[0,0,1]),anode:Ye(r,[-.25,.35,.38],[0,0,1]),cathode:Ye(r,[.25,.35,.38],[0,0,1])},i.add(t,r),{group:i,ledMat:o,buzzerSub:t,ledSub:r}}function cv(){const i=new Kt,t=Vt(4.35,1.55,7.25,.18,At.darkPlastic,3);t.position.set(0,2.52,-3.6),t.userData.baseY=2.52;const e=ge(.14,.14,.26,12,new qt({color:14034984,roughness:.35}));e.position.set(-1.5,-.52,3.6);const n=ge(.14,.14,.26,12,At.darkPlastic);n.position.set(-1.1,-.52,3.6),t.add(e,n),t.userData.ports={plus:Ye(t,[-1.5,-.52,3.65],[0,0,1],14034984),minus:Ye(t,[-1.1,-.52,3.65],[0,0,1],2106671)},i.add(t);const s=new qt({map:qg(),roughness:.28,metalness:.12}),r=[];for(const U of[-1.02,1.02]){const T=new Kt,C=ge(.9,.9,6.5,22,s);C.rotation.x=Math.PI/2;const L=ge(.45,.45,.14,16,At.silver);L.rotation.x=Math.PI/2,L.position.set(0,0,3.28);const b=ge(.84,.84,.08,18,At.whiteHorn);b.rotation.x=Math.PI/2,b.position.set(0,0,3.24),T.add(C,L,b),T.position.set(U,2.84,-3.6),T.userData.baseY=2.84,i.add(T),r.push(T)}const o=new Kt,a=Vt(2.5,.18,1.8,.05,new qt({map:Zs("buck"),roughness:.42}),2),l=Vt(.82,.56,.82,.08,At.darkSteel,2);l.position.set(.1,.36,.15);const c=Vt(.48,.48,.36,.04,At.servoBlue,1);c.position.set(-.68,.32,-.45);const h=ge(.11,.11,.1,12,At.brass);h.position.set(-.68,.58,-.45);const f=Oa(.24,.55);f.position.set(.82,.09,-.48);const u=Oa(.24,.55);u.position.set(.82,.09,.48),o.add(a,l,c,h,f,u);const p=Vt(.46,.15,1.78,.04,At.greenTerm,1);p.position.set(1.34,.02,0),o.add(p),o.userData.ports={inPlus:Ye(o,[-1.16,.16,-.6],[0,1,0]),inMinus:Ye(o,[-1.16,.16,.6],[0,1,0])};for(const[U,T]of[["outPlus",-.72],["outPlusEsp",-.43],["outPlusAux",-.14],["outMinus",.14],["outMinusEsp",.43],["outMinusAux",.72]])o.userData.ports[U]=Ye(o,[1.37,.14,T],[0,1,0],U.includes("Plus")?14034984:2106671);o.position.set(-2.45,.36,-4.6),o.userData.baseY=.36,i.add(o);const v=new Kt;v.position.set(-3.75,.44,-1.8),v.userData.baseY=.44;const _=Vt(.82,.52,1.42,.08,At.darkPlastic,2),m=Vt(.42,.35,.45,.06,At.silver,1);m.position.set(0,.34,.18),v.add(_,m),v.userData.ports={in:Ye(v,[0,.05,.72],[0,0,1]),out:Ye(v,[0,.05,-.72],[0,0,-1])};const d=new Kt,w=Vt(1.42,.15,3.2,.05,At.greenTerm,2);d.add(w),d.position.set(2.28,.39,-.8),i.add(d);const M=["5V_IN","5V_A","5V_B","GND_IN","GND_A","GND_B","GND_C","GND_D","GND_E","3V3_IN","3V3_A","3V3_B","ECHO_IN","ECHO_OUT","TRIG_IN","TRIG_OUT","BUZ_IN","BUZ_OUT"];d.userData.ports={};for(let U=0;U<M.length;U++){const T=U<9?-1:1,C=(U%9-4)*.34;d.userData.ports[M[U]]=Ye(d,[T*.62,.1,C],[0,1,0])}for(const U of[.5,.86]){const T=Vt(.42,.14,.16,.04,At.cream,1);T.position.set(0,.15,U),d.add(T)}const y=Vt(.36,.22,.38,.04,At.darkPlastic,1);return y.position.set(0,.19,1.24),d.add(y),i.userData.aux=d,i.add(v),{group:i,holder:t,cells:r,buckGroup:o,swGroup:v,swKnob:m}}function hv(i,t){const e=new Kt,n={},s=[],r={power:14034984,ground:2106671,scl:16032353,sda:2792847,signal:3835647,pwm:16219904},o=new Me;function a(Y){return Y.anchor.updateWorldMatrix(!0,!1),Y.anchor.getWorldPosition(new A).applyMatrix4(o)}function l(Y,nt,it=.68){const st=Y.axis.clone().transformDirection(Y.anchor.matrixWorld).transformDirection(o);return nt.clone().addScaledVector(st,it)}function c(Y,nt,it,st,Mt={}){if(!nt||!it)throw Error("Missing electrical terminal: "+Y);let K=n[Y];K||(K=new Kt,K.userData.wireId=Y,n[Y]=K,e.add(K));const j=new It(new Ge,new qt({color:st,roughness:.5}));j.userData.routeStatus="pending",j.userData.wireId=Y,j.userData.isWireTube=!0,j.userData.fullDrawCount=0,K.add(j);const P=[nt,it].map((gt,rt)=>{var St;if(!gt.plug)return null;const wt=Vt(.12,.18,.12,.02,At.darkPlastic,1);return wt.userData.plugRole=rt?"end":"start",wt.userData.terminalMeshId=(St=gt.contact)==null?void 0:St.uuid,K.add(wt),wt});s.push({wid:Y,from:nt,to:it,mesh:j,plugs:P,opts:Mt,last:null})}const{esp:h,pca:f,servos:u,holder:p,buck:v,sw:_,aux:m,oled:d,us:w,touch:M,buzzer:y,led:U}=i,T=(Y,nt,it,st,Mt)=>c(Y,nt,it,r[st]??st,Mt),C="wire_power",L="wire_i2c_driver",b="wire_i2c_oled";T(C,p.plus,_.in,"power",{lane:-4.7,height:2.5}),T(C,_.out,v.inPlus,"power",{lane:-4.8,height:1.05,finished:!0}),T(C,p.minus,v.inMinus,"ground",{lane:-4.5,height:2.4}),T(C,v.outPlus,f.powerPlus,"power",{lane:-3.05,height:1.8,finishedHeight:1,finished:!0}),T(C,v.outMinus,f.powerMinus,"ground",{lane:-3.16,height:1.95,finishedHeight:1,finished:!0}),T(C,v.outPlusEsp,h.VIN,"power",{lane:-1.7,height:3.7}),T(C,v.outMinusEsp,h.GND,"ground",{lane:-1.52,height:3.85}),T(C,v.outPlusAux,m["5V_IN"],"power",{lane:-3,height:4.25,finishedHeight:1,finished:!0}),T(C,v.outMinusAux,m.GND_IN,"ground",{lane:-3.1,height:4.4,finishedHeight:1,finished:!0}),T(C,h["3V3"],m["3V3_IN"],"power",{lane:2,height:3.6}),T(L,m["3V3_A"],f.VCC,"power",{lane:2.85,height:2,finishedHeight:1,finished:!0}),T(L,m.GND_A,f.GND,"ground",{lane:2.99,height:2.14,finishedHeight:1,finished:!0}),T(L,h[22],f.SCL,"scl",{lane:2,height:3.5}),T(L,h[21],f.SDA,"sda",{lane:2.17,height:3.65});for(const[Y,[nt,it]]of[["VCC","power"],["GND","ground"],["SCL","scl"],["SDA","sda"]].entries())T(b,f["pass_"+nt],d[nt],it,{lane:-2.95-Y*.17,height:2.5+Y*.15,head:!0});u.forEach(({pins:Y,side:nt,rear:it,channel:st,joint:Mt},K)=>{const j="wire_servos";for(let P=0;P<3;P++)T(j,f.servoPorts[st][P],Y[2-P],["pwm","power",4861467][P],{servo:!0,side:nt,rear:it,joint:Mt,channel:st,k:P,finished:!1})}),T("wire_us",m["5V_A"],w.VCC,"power",{head:!0,lane:3.3,height:2.45}),T("wire_us",h[18],m.TRIG_IN,"signal",{lane:2,height:3.4}),T("wire_us",m.TRIG_OUT,w.Trig,"signal",{head:!0,lane:3.48,height:2.6}),T("wire_us",w.Echo,m.ECHO_IN,16171079,{head:!0,lane:3.65,height:2.75}),T("wire_us",m.ECHO_OUT,h[19],16171079,{lane:2.2,height:3.55}),T("wire_us",m.GND_B,w.GND,"ground",{head:!0,lane:3.8,height:2.9}),T("wire_touch",m["3V3_B"],M.VCC,"power",{head:!0,lane:3,height:4.5}),T("wire_touch",h[4],M.SIG,"signal",{head:!0,lane:2.8,height:4.65}),T("wire_touch",m.GND_C,M.GND,"ground",{head:!0,lane:3.2,height:4.8}),T("wire_buzzer",h[25],m.BUZ_IN,"signal",{lane:-2,height:3.9}),T("wire_buzzer",m["5V_B"],y.plus,"power",{lane:1.8,height:1.7,finishedHeight:1,finished:!0}),T("wire_buzzer",m.BUZ_OUT,y.minus,"ground",{lane:1.7,height:1.9,finishedHeight:.95,finished:!0}),T("wire_led",h[2],U.resIn,16171079,{lane:3.2,height:3.8}),T("wire_led",U.resOut,U.anode,16171079,{short:!0,finished:!0}),T("wire_led",m.GND_D,U.cathode,"ground",{lane:3.4,height:2.1,finishedHeight:.95,finished:!0});function S(Y,nt,it,st,Mt,K=0){const j=[Y,it];if(Mt.short)j.push(new A(it.x,Math.max(it.y,st.y)+.24,it.z),new A(st.x,Math.max(it.y,st.y)+.24,st.z));else if(Mt.servo){const P=Mt.side*(4.65+Mt.joint*.22+Mt.k*.12+K*.32),gt=1.12+Mt.channel*.07+Mt.k*.11+Math.abs(K)*.3,rt=it.z+.32+Mt.channel*.03+Mt.k*.05;j.push(new A(it.x,gt,it.z),new A(it.x,gt,rt),new A(P,gt,rt),new A(P,gt,st.z),new A(P,st.y,st.z),new A(st.x,st.y,st.z))}else{const P=(Mt.lane??3)+K,gt=Math.max(((q?Mt.finishedHeight??Mt.height:Mt.height)??2.6)+Math.abs(K)*.55,it.y,st.y);j.push(new A(it.x,gt,it.z),new A(P,gt,it.z),new A(P,gt,st.z),new A(st.x,gt,st.z))}return j.push(st,nt),j.filter((P,gt)=>gt===0||P.distanceToSquared(j[gt-1])>1e-4)}function D(Y){let nt=Y[0];const it=new La;for(let st=1;st<Y.length-1;st++){const Mt=Y[st-1],K=Y[st],j=Y[st+1],P=Math.min(.18,Mt.distanceTo(K)*.31,j.distanceTo(K)*.31),gt=K.clone().lerp(Mt,P/Mt.distanceTo(K)),rt=K.clone().lerp(j,P/K.distanceTo(j));it.add(new Ji(nt,gt)),it.add(new tl(gt,K,rt)),nt=rt}return it.add(new Ji(nt,Y.at(-1))),it}function B(Y){return Y.filter((nt,it,st)=>!it||nt.distanceToSquared(st[it-1])>1e-6)}function O(Y){return Y.slice(1).reduce((nt,it,st)=>nt+it.distanceTo(Y[st]),0)}function I(Y,nt,it,st,Mt){const K=Y.getSpacedPoints(Math.min(700,Math.max(50,Math.ceil(Y.getLength()*34))));return K.slice(1).every((j,P)=>{const gt=K[P];return nt.clear(gt,j,Mt)})}function z(Y){const nt=new La;for(let it=1;it<Y.length;it++)nt.add(new Ji(Y[it-1],Y[it]));return nt}function V(Y,nt,it,st){const Mt=[];for(const K of[.16,.22,.36,.53,.74,1,1.25,1.55]){const j=l(Y,nt,K);it.clear(nt,j,st)&&Mt.push(j)}return Mt}let q=!1;function G(Y){if(q!==Y){q=Y;for(const nt of s){const it=!Y||nt.opts.finished;nt.mesh.visible=!!(it&&nt.curve),nt.plugs.forEach(st=>{st&&(st.visible=!!(it&&nt.curve))}),nt.layoutKey=null}}}const ut=Y=>n[Y.wid].visible&&(!q||Y.opts.finished);function ft(){for(const Y of s)Y.opts.servo&&Y.to.contact&&(Y.to.contact.visible=!q||!!(ut(Y)&&Y.mesh.visible))}function _t(Y=!1,nt="base"){var Pt,R;if(t.updateWorldMatrix(!0,!0),o.copy(e.matrixWorld).invert(),!Object.entries(n).filter(([,x])=>x.visible).map(([x])=>x).join("|")&&!Y)return;const st=[];for(const x of s){if(!Y&&!ut(x))continue;const N=a(x.from),F=a(x.to);!Y&&x.last&&x.curve&&x.layoutKey===nt&&N.distanceToSquared(x.last[0])<4e-6&&F.distanceToSquared(x.last[1])<4e-6||st.push({w:x,a:N,b:F})}if(!st.length)return;for(const x of s)x.opts.servo&&x.to.contact&&ut(x)&&(x.to.contact.visible=!0);const Mt=jg(Kg(t,e,o)),K=.14,j=.095,P=new Map,gt=x=>[Math.floor(x.x/K),Math.floor(x.y/K),Math.floor(x.z/K)],rt=(x,N,F)=>(x+256)*1048576+(N+256)*1024+F+256;function wt(x,N,F){const J=Math.max(2,Math.ceil(x.getLength()/.032));for(const Z of x.getSpacedPoints(J)){const yt=rt(...gt(Z));P.has(yt)||P.set(yt,[]),P.get(yt).push({p:Z,a:N,b:F})}}function St(x,N,F,J=!1){if(!J&&(x.distanceToSquared(N)<.12**2||x.distanceToSquared(F)<.12**2))return!1;const[Z,yt,dt]=gt(x);for(let vt=-1;vt<=1;vt++)for(let zt=-1;zt<=1;zt++)for(let ot=-1;ot<=1;ot++)for(const Ct of P.get(rt(Z+vt,yt+zt,dt+ot))||[]){if(x.distanceToSquared(Ct.p)>=(J?.07:j)**2)continue;if(![N,F].some(X=>(X.distanceToSquared(Ct.a)<.045**2||X.distanceToSquared(Ct.b)<.045**2)&&x.distanceToSquared(X)<.24**2))return!0}return!1}for(const x of s){if(x.wid!=="wire_i2c_driver"&&!(x.opts.servo&&x.opts.channel===6)||!ut(x))continue;const N=a(x.from),F=a(x.to);wt(new Ji(N,l(x.from,N,.24)),N,F),wt(new Ji(F,l(x.to,F,.24)),N,F)}const $t=new Set(st.map(x=>x.w));for(const x of s)ut(x)&&!$t.has(x)&&x.last&&x.curve&&x.layoutKey===nt&&wt(x.curve,...x.last);for(const{w:x,a:N,b:F}of st){let jt=function(mt){let Qt=0,ie=0,Zt=0;for(let ae=1;ae<mt.length;ae++){const ve=mt[ae-1].distanceTo(mt[ae]),De=Math.max(1,Math.ceil(ve/.075));Qt+=ve;for(let We=1;We<=De;We++)kt(Ft.copy(mt[ae-1]).lerp(mt[ae],We/De))&&(ie+=ve/De);for(let We=1;We<=De;We++)at(Ft.copy(mt[ae-1]).lerp(mt[ae],We/De))&&(Zt+=ve/De)}return Qt+ie*30+Zt*22},k=function(mt,Qt,ie){const Zt=jt(mt);if(Zt>=ot)return;let ae=D(mt);I(ae,Mt,N,F,J)||(ae=z(mt)),I(ae,Mt,N,F,J)&&(dt=mt,vt=Qt,zt=ie,ot=Zt,Ct=ae)};const J=[{id:(Pt=x.from.contact)==null?void 0:Pt.uuid,point:N},{id:(R=x.to.contact)==null?void 0:R.uuid,point:F}],Z=V(x.from,N,Mt,J),yt=V(x.to,F,Mt,J);let dt=null,vt,zt,ot=1/0,Ct=null;const kt=mt=>St(mt,N,F),X=mt=>St(mt,N,F,!0),at=mt=>Math.abs(mt.x)>5.65||mt.y>Math.max(2.45,N.y+.55,F.y+.55)||mt.z<Math.min(N.z,F.z)-1.1||mt.z>Math.max(N.z,F.z)+1.1,Ht=mt=>at(mt)||kt(mt),Ft=new A;for(const mt of Z.slice(0,3))for(const Qt of yt.slice(0,3))for(const ie of[0,.18,-.18,.36,-.36,.58,-.58,.85,-.85]){const Zt=B(S(N,F,mt,Qt,x.opts,ie)),ae=Zt.slice(1,-1);ae.slice(1).every((ve,De)=>Mt.clear(ae[De],ve))&&k(Zt,mt,Qt)}for(const mt of Z.slice(0,2))for(const Qt of yt.slice(0,2)){const ie=Mt.plan(mt,Qt,Ht,!0);if(ie&&k(B([N,...ie,F]),mt,Qt),dt&&ot<O(dt)+.2)break}if(!dt)for(const mt of Z.slice(0,3))for(const Qt of yt.slice(0,3)){const ie=Mt.plan(mt,Qt,Ht,!1);ie&&k(B([N,...ie,F]),mt,Qt)}let pt=Ct;if(pt&&pt.getSpacedPoints(Math.ceil(pt.getLength()/.035)).some(X)){let Qt=function(Zt){return Zt.reduce((ae,ve)=>ae+Number(X(ve)),0)},mt=pt.getSpacedPoints(Math.ceil(pt.getLength()/.05));for(let Zt=0;Zt<12;Zt++){let ae=mt.findIndex((wn,pn)=>pn>2&&pn<mt.length-3&&X(wn));if(ae<0)break;let ve=ae;for(;ve+1<mt.length-2&&X(mt[ve+1]);)ve++;let De=null,We=Qt(mt),Ze=1/0;for(const wn of[5,8,12])for(const pn of[.12,.2,.3,.42])for(const pi of[new A(0,1,0),new A(0,-1,0),new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1)]){const Rt=Math.max(1,ae-wn),ee=Math.min(mt.length-2,ve+wn),le=mt.slice();for(let Bt=Rt;Bt<=ee;Bt++){const Le=Bt<ae?(Bt-Rt)/Math.max(1,ae-Rt):Bt>ve?(ee-Bt)/Math.max(1,ee-ve):1;le[Bt]=mt[Bt].clone().addScaledVector(pi,pn*Math.sin(Le*Math.PI/2)**2)}if(le.slice(Rt,ee+1).some(Bt=>Bt.y>Math.max(2.75,N.y+.85,F.y+.85)))continue;const Jt=Qt(le);if(Jt>=We||!le.slice(Rt,ee+2).every((Bt,Le)=>Mt.clear(le[Rt+Le-1],Bt,J)))continue;const be=Jt*100+pn;be<Ze&&(De=le,We=Jt,Ze=be)}if(!De)break;mt=De}const ie=z(mt);I(ie,Mt,N,F,J)&&(pt=ie)}if(x.last=[N,F],x.layoutKey=nt,x.mesh.userData.routeStatus=pt?"clear":"unroutable",x.mesh.userData.terminals=J.map(mt=>({id:mt.id,point:mt.point.clone()})),x.mesh.visible=!!pt,x.plugs.forEach(mt=>{mt&&(mt.visible=!!pt)}),x.curve=pt,!pt)continue;wt(pt,N,F);const et=new Wr(pt,Math.min(600,Math.max(40,Math.ceil(pt.getLength()*28))),x.opts.servo?.023:.031,7,!1),lt=x.mesh.geometry,Tt=x.mesh.userData.fullDrawCount,Lt=Tt?Math.min(1,lt.drawRange.count/Tt):1;lt.dispose(),x.mesh.geometry=et,x.mesh.userData.fullDrawCount=et.index.count,et.setDrawRange(0,Math.floor(et.index.count*Lt/6)*6),[N,F].forEach((mt,Qt)=>{const ie=x.plugs[Qt];if(ie){const Zt=(Qt?zt:vt).clone().sub(mt).normalize();ie.position.copy(mt).addScaledVector(Zt,-.065),ie.quaternion.setFromUnitVectors(new A(0,1,0),Zt)}})}ft()}const Ot=new Kt,Wt=[16032353,2792847,14034984,3835647,16171079,10182117,15087942,2106671],$=.36,ht=6.6;Wt.forEach((Y,nt)=>{const it=(nt-(Wt.length-1)/2)*$,st=Math.sin(nt*.85)*.14,Mt=new Mh([new A(-ht/2,.08,it),new A(-ht*.18,.08,it+st),new A(ht*.18,.08,it-st),new A(ht/2,.08,it)]),K=new It(new Wr(Mt,20,.065,8,!1),new qt({color:Y,roughness:.45}));K.castShadow=!0,Ot.add(K)});const Et=Wt.length*$+.12;for(const Y of[-ht/2,ht/2]){const nt=Vt(.54,.28,Et,.05,At.darkPlastic,1);nt.position.set(Y,.14,0),Ot.add(nt);for(let it=0;it<Wt.length;it++){const st=(it-(Wt.length-1)/2)*$,Mt=Vt(.24,.05,.05,.01,At.gold,1);Mt.position.set(Y+(Y<0?-.34:.34),.14,st),Ot.add(Mt)}}return Ot.visible=!1,e.add(Ot),{wiresGroup:e,wireGroups:n,matHarness:Ot,syncWires:_t,setFinishedMode:G,syncServoLeads:ft}}function dv(){const i=new Kt,t=Vt(1.65,.32,.92,.08,At.navy,2);t.position.set(0,-.46,0);const e=Vt(1.88,1.05,.88,.18,At.darkSteel,3);e.position.set(0,.08,0);const n=Vt(1.72,.14,.72,.05,At.amber,2);n.position.set(0,.62,0);const s=Vt(1.7,.88,.12,.03,At.servoBlue,1);s.position.set(0,.06,-.48);const r=Vt(.95,.18,.18,.02,At.darkPlastic,1);r.position.set(0,-.22,-.52);const o=ge(.47,.51,.42,28,At.darkPlastic);o.rotation.x=Math.PI/2,o.position.set(0,.08,.54);const a=ge(.43,.43,.07,28,At.gold);a.rotation.x=Math.PI/2,a.position.set(0,.08,.74);const l=ge(.36,.39,.18,28,At.darkSteel);l.rotation.x=Math.PI/2,l.position.set(0,.08,.78);const c=new qt({color:730432,emissive:671074,emissiveIntensity:.45,roughness:.08,metalness:.92}),h=new It(new Ci(.31,24,16,0,Math.PI*2,0,Math.PI*.42),c);h.rotation.x=Math.PI/2,h.position.set(0,.08,.74);const f=new It(new Jr(.08,16),new jn({color:9684477,transparent:!0,opacity:.65}));f.position.set(.11,.19,.98);const u=new qt({color:4132888,emissive:16723532,emissiveIntensity:.55,roughness:.2,metalness:.1}),p=[[-.64,.28],[.64,.28],[-.64,-.14],[.64,-.14]];for(const[M,y]of p){const U=ge(.11,.12,.08,14,At.darkPlastic);U.rotation.x=Math.PI/2,U.position.set(M,y,.45);const T=new It(new Ci(.08,12,12),u);T.position.set(M,y,.48),i.add(U,T)}const v=new qt({color:16171079,emissive:16171079,emissiveIntensity:.8,roughness:.18,metalness:.1}),_=new It(new Ci(.095,12,12),v);_.position.set(.62,.69,.16);const m=new Qr(5.6,18,32,1,!0);m.translate(0,-9,0),m.rotateX(-Math.PI/2);const d=new jn({color:16633954,transparent:!0,opacity:.16,side:xn,depthWrite:!1}),w=new It(m,d);return w.position.set(0,.08,.96),w.userData.isCone=!0,w.visible=!1,i.add(t,e,n,s,r,o,a,l,h,f,_,w),{group:i,fovCone:w,statusLedMat:v,irMat:u}}const gs=i=>Math.max(0,Math.min(1,i)),oi=i=>1-Math.pow(1-gs(i),3),Pc=i=>{const t=gs(i);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},kn=i=>{const t=gs(i),e=1.70158;return 1+(e+1)*Math.pow(t-1,3)+e*Math.pow(t-1,2)},Te=(i,t,e)=>gs((i-t)/Math.max(1e-4,e-t));function un(i,t,e){return i+(t-i)*e}const Hn=.16;function ai(i,t=Hn){i.updateMatrixWorld(!0);const e=new Kn,n=new Kn;if(i.traverse(s=>{var r;!s.isMesh||!s.visible||(r=s.userData)!=null&&r.isCone||(s.geometry.boundingBox||s.geometry.computeBoundingBox(),n.copy(s.geometry.boundingBox).applyMatrix4(s.matrixWorld),e.union(n))}),!e.isEmpty()){const s=t-e.min.y;return i.position.y+=s,i.updateMatrixWorld(!0),s}return 0}function uv(){const i=new Kt,t=new Kt;t.position.set(0,je,0),i.add(t);const e={},{group:n,tailPivot:s,rails:r,standoffs:o,screws:a}=Jg();n.userData={partId:"chassis",step:2,assembledPos:new A(0,0,0),matPos:new A(-14.8,0,-3.5),explodeOffset:new A(0,0,0)},t.add(n),e.chassis=n;const l=new Kt,c=[{key:"fl",x:4.35,z:4.8,side:1},{key:"fr",x:-4.35,z:4.8,side:-1},{key:"rl",x:4.35,z:-4.8,side:1},{key:"rr",x:-4.35,z:-4.8,side:-1}],h=[],f=[];for(const X of c){const at=Cc(X.side);at.rotation.z=X.side>0?-Math.PI/2:Math.PI/2;const Ht=X.x-X.side*.65;at.position.set(Ht,-.15,X.z),at.userData.baseX=Ht,at.userData.basePos=at.position.clone(),at.userData.baseRot=at.rotation.clone(),at.userData.side=X.side,l.add(at),h.push(at),f.push({pins:at.userData.pins,side:X.side,rear:X.z<0,channel:c.indexOf(X)*2,joint:0})}l.userData={partId:"servos_hip",step:2,assembledPos:new A(0,0,0),matPos:new A(-3.2,0,.4),explodeOffset:new A(0,0,0)},t.add(l),e.servos_hip=l;const u=new Kt,p={};for(const X of c){const at=new Kt,Ht=X.x+X.side*.45;at.position.set(Ht,-.15,X.z),at.userData.baseX=Ht,at.userData.basePos=at.position.clone(),at.userData.baseRot=at.rotation.clone(),at.userData.side=X.side;const Ft=new Kt,jt=tv(X.side);Ft.add(jt);const k=Cc(X.side);k.scale.setScalar(.76),k.rotation.z=X.side>0?-Math.PI/2:Math.PI/2,k.position.set(-X.side*.88,-Gn,0),Ft.add(k),f.push({pins:k.userData.pins,side:X.side,rear:X.z<0,channel:c.indexOf(X)*2+1,joint:1});const pt=new Kt,et=X.side*.62;pt.position.set(et,-Gn,0),pt.userData.baseX=et,pt.userData.side=X.side;const lt=ev(X.side);pt.add(lt),Ft.add(pt),at.add(Ft),u.add(at),p[X.key]={hipPivot:at,thighGroup:Ft,shinGroup:pt}}u.userData={partId:"legs",step:2,assembledPos:new A(0,0,0),matPos:new A(-3.2,0,9.5),explodeOffset:new A(0,0,0)},t.add(u),e.legs=u;const{group:v,screws:_,headerBanks:m}=iv();v.position.set(0,.48,3.2),v.userData={...v.userData,partId:"driver",step:3,assembledPos:new A(0,.48,3.2),matPos:new A(6.5,0,-9.8),explodeOffset:new A(0,4.5,2.5)},t.add(v),e.driver=v;const d=new Kt,w=sv();d.add(w),d.rotation.y=Math.PI/2,d.position.set(0,.74,-.95),d.userData={partId:"controller",step:3,assembledPos:new A(0,.74,-.95),matPos:new A(15.5,0,-9.5),explodeOffset:new A(0,7.6,0)},t.add(d),e.controller=d;const M=new Kt;M.position.set(0,1.45,6.4);const{group:y,earL:U,earR:T,oledFace:C,oledScreen:L}=rv();y.userData={...y.userData,partId:"oled",step:4,assembledPos:new A(0,0,0),matPos:new A(15.5,0,-.5),explodeOffset:new A(0,2,6)},M.add(y),e.oled=y;const{group:b,beamCone:S}=ov();b.position.set(0,-1.05,.95),b.userData={...b.userData,partId:"ultrasonic",step:4,assembledPos:new A(0,-1.05,.95),matPos:new A(15.5,0,8.8),explodeOffset:new A(0,-.5,9.2)},M.add(b),e.ultrasonic=b;const D=av();D.position.set(0,1.96,-.38),D.userData={...D.userData,partId:"touch",step:4,assembledPos:new A(0,1.96,-.38),matPos:new A(6.5,0,9.8),explodeOffset:new A(-3,8,4)},M.add(D),e.touch=D;const{group:B,fovCone:O,statusLedMat:I,irMat:z}=dv();B.position.set(0,2.38,.38),B.userData={partId:"camera",step:4,assembledPos:new A(0,2.38,.38),matPos:new A(6.5,0,-2.5),explodeOffset:new A(2.5,6,8)};const V=new Ae;V.position.set(0,.08,1.05),B.add(V),M.add(B),e.camera=B;const q=new qt({color:6758436,roughness:.38}),G=new It(new Ci(.29,16,12),q);G.position.set(2.4,-1.34,1.02),G.scale.setScalar(1.25),G.visible=!1;const ut=new Ph(16721700,0,4.2);ut.position.copy(G.position),ut.position.z+=.43;const ft=new Kt;ft.position.set(2.5,2.4,1.45),ft.rotation.y=.65;for(const X of[.66,1.02,1.39]){const at=new jn({color:16764772,transparent:!0,depthWrite:!1}),Ht=new It(new $s(X,.065,6,22,.95),at);Ht.rotation.z=.5,ft.add(Ht)}ft.visible=!1,M.add(G,ut,ft),t.add(M);const{group:_t,ledMat:Ot,buzzerSub:Wt,ledSub:$}=lv();_t.userData={partId:"audio_led",step:4,assembledPos:new A(0,0,0),matPos:new A(6.5,0,3.8),explodeOffset:new A(4.5,3.5,2.5)},t.add(_t),e.audio_led=_t;const{group:ht,holder:Et,cells:Y,buckGroup:nt,swGroup:it,swKnob:st}=cv();Et.userData.basePos=Et.position.clone(),Y.forEach(X=>X.userData.basePos=X.position.clone()),nt.userData.basePos=nt.position.clone(),it.userData.basePos=it.position.clone(),ht.userData={...ht.userData,partId:"power",step:3,assembledPos:new A(0,0,0),matPos:new A(-3.2,0,-8.2),explodeOffset:new A(0,10,-4)},t.add(ht),e.power=ht;const{wiresGroup:Mt,wireGroups:K,matHarness:j,syncWires:P,setFinishedMode:gt,syncServoLeads:rt}=hv({esp:w.userData.ports,pca:{...v.userData.ports,servoPorts:v.userData.servoPorts},servos:f,holder:Et.userData.ports,buck:nt.userData.ports,sw:it.userData.ports,aux:ht.userData.aux.userData.ports,oled:y.userData.ports,us:b.userData.ports,touch:D.userData.ports,buzzer:Wt.userData.ports,led:$.userData.ports},t);Mt.userData={partId:"wires",step:3,assembledPos:new A(0,0,0),matPos:new A(-14.8,0,9.5),explodeOffset:new A(0,2.2,0)},t.add(Mt),e.wires=Mt;const wt=Qg();wt.userData={partId:"shell",step:4,isShell:!0,assembledPos:new A(0,0,0),matPos:new A(0,0,0),explodeOffset:new A(0,14,-.5)},t.add(wt),e.shell=wt,i.traverse(X=>{X.isMesh&&X.material&&(X.userData.origMat={opacity:X.material.opacity??1,transparent:!!X.material.transparent,emissive:X.material.emissive?X.material.emissive.clone():null,emissiveIntensity:X.material.emissiveIntensity??0})});let St=0,$t="",Pt="base",R=!0;function x(X=.016){St+=X,!(!R&&St<.22)&&(St=0,R=!1,P(!1,Pt))}let N=0;const F={bodyY:je,bodyPitch:0,bodyRoll:0,bodyYaw:0,tailWag:0,headPitch:0,headYaw:0,earWiggle:0,joints:{fl:{hipRad:0,kneeRad:0},fr:{hipRad:0,kneeRad:0},rl:{hipRad:0,kneeRad:0},rr:{hipRad:0,kneeRad:0}}};function J(X,at=!1){Ot.emissive.setHex(X?16722474:0),Ot.emissiveIntensity=X?2:0,G.visible=at,q.color.setHex(X?16729152:6758436),q.emissive.setHex(X?16720158:0),q.emissiveIntensity=X?2.6:0,ut.intensity=at&&X?7:0}function Z(X,at){ft.visible=X,X&&ft.children.forEach((Ht,Ft)=>{Ht.material.opacity=.34+.6*(.5+Math.sin(at/74-Ft*.74)*.5)})}function yt(X,at=120){if(S.visible=X,X){const Ht=Math.max(4,Math.min(28,at*.42));S.scale.set(Ht/22,Ht/22,Ht/22)}}function dt(X,at=!1,Ht=!1){O.visible=X,O.material.color.setHex(at?3126159:16633954),O.material.opacity=Ht?.035:at?.2:.14,I.color.setHex(at?3126159:16171079),I.emissive.setHex(at?3126159:16171079),I.emissiveIntensity=at?1.8:.85,z.emissiveIntensity=X||at?1.35:.45}let vt=null;function zt(X){X?(vt={fov:O.visible,beam:S.visible},O.visible=!1,S.visible=!1):vt&&(O.visible=vt.fov,S.visible=vt.beam,vt=null)}function ot(X,at=.016,Ht=!1){const Ft=Ht?1:1-Math.exp(-12*Math.max(.001,at));F.bodyY=un(F.bodyY,X.bodyY,Ft),F.bodyPitch=un(F.bodyPitch,X.bodyPitch,Ft),F.bodyRoll=un(F.bodyRoll,X.bodyRoll,Ft),F.bodyYaw=un(F.bodyYaw,X.bodyYaw,Ft),F.tailWag=un(F.tailWag,X.tailWag,Ft),F.headPitch=un(F.headPitch,X.headPitch,Ft),F.headYaw=un(F.headYaw,X.headYaw,Ft),F.earWiggle=un(F.earWiggle,X.earWiggle,Ft),t.position.y=F.bodyY,t.rotation.set(F.bodyPitch,F.bodyYaw,F.bodyRoll),s.rotation.z=F.tailWag,M.rotation.set(F.headPitch,F.headYaw,0),U.rotation.z=-.24-F.earWiggle,T.rotation.z=.24+F.earWiggle;for(const[pt,et]of Object.entries(X.joints)){const lt=p[pt],Tt=F.joints[pt];!lt||!Tt||(Tt.hipRad=un(Tt.hipRad,et.hipRad,Ft),Tt.kneeRad=un(Tt.kneeRad,et.kneeRad,Ft),lt.thighGroup.rotation.x=Tt.hipRad,lt.shinGroup.rotation.x=Tt.kneeRad)}i.updateMatrixWorld(!0);const jt=new A;let k=1/0;for(const pt of Object.values(p))jt.set(0,-4.6,.14),pt.shinGroup.localToWorld(jt),jt.y<k&&(k=jt.y),jt.set(0,-Gn-.55,0),pt.thighGroup.localToWorld(jt),jt.y<k&&(k=jt.y);jt.set(0,-.95,0),t.localToWorld(jt),jt.y<k&&(k=jt.y),Number.isFinite(k)&&k<.02&&(t.position.y+=.02-k)}function Ct(){n.rotation.set(0,0,0),r.forEach(X=>X.position.x=X.userData.baseX),o.forEach(X=>X.position.y=X.userData.baseY),a.forEach(X=>{X.position.y=X.userData.baseY,X.rotation.y=0}),h.forEach(X=>{X.position.copy(X.userData.basePos),X.rotation.copy(X.userData.baseRot)});for(const X of Object.values(p))X.hipPivot.position.copy(X.hipPivot.userData.basePos),X.hipPivot.rotation.copy(X.hipPivot.userData.baseRot),X.shinGroup.position.x=X.shinGroup.userData.baseX;v.rotation.set(0,0,0),_.forEach(X=>{X.position.y=X.userData.baseY,X.rotation.y=0}),d.rotation.set(0,Math.PI/2,0),Et.position.copy(Et.userData.basePos),Y.forEach(X=>X.position.copy(X.userData.basePos)),nt.position.copy(nt.userData.basePos),it.position.copy(it.userData.basePos),st.position.z=.18,Wt.position.copy(Wt.userData.basePos),$.position.copy($.userData.basePos);for(const X of Object.values(K))X.visible=!0,X.traverse(at=>{at.userData.isWireTube&&at.geometry&&at.geometry.setDrawRange(0,1/0),at.userData.plugRole&&at.scale.setScalar(1)});j.visible=!1}function kt({stepNum:X,isMatLayout:at,separated:Ht=!1,explodeAmt:Ft,highlightPartId:jt,highlightWireId:k,animPhase:pt,isPlaying:et=!1,shellXray:lt=!1,isArena:Tt=!1,dt:Lt=.016}){const mt=at,Qt=1-Math.exp(-8.5*Math.max(.001,Lt));if(N=un(N,Ft,Qt),Ft===0&&N<.001&&(N=0),Ct(),mt){t.position.set(0,0,0),t.rotation.set(0,0,0),M.position.set(0,0,0),M.rotation.set(0,0,0),s.rotation.set(0,0,0);for(const Rt of Object.values(p))Rt.thighGroup.rotation.set(0,0,0),Rt.shinGroup.rotation.set(0,0,0)}else M.position.set(0,1.45,6.4);for(const[Rt,ee]of Object.entries(e)){const le=ee.userData;if(mt)ee.visible=!le.isShell,ee.position.copy(le.matPos);else{ee.visible=le.step<=X;const Jt=le.assembledPos.clone().addScaledVector(le.explodeOffset,N);ee.position.copy(Jt)}}if(!mt&&N>.001){const Rt=N;for(let ee=0;ee<h.length;ee++){const le=h[ee],Jt=c[ee];le.position.x+=Jt.side*3*Rt,le.position.z+=Math.sign(Jt.z)*1.4*Rt;const be=p[Jt.key];be.hipPivot.position.x+=Jt.side*7*Rt,be.hipPivot.position.z+=Math.sign(Jt.z)*1.4*Rt,be.hipPivot.position.y+=1*Rt,be.shinGroup.position.x+=Jt.side*2.8*Rt}M.rotation.set(0,0,0),t.rotation.set(0,0,0),t.position.set(0,je,0)}if(mt){d.rotation.set(0,0,0);for(const Jt of Object.values(K))Jt.visible=!1;j.visible=!0;const Rt=[[-2.2,0,-1.9],[1.8,0,-1.9],[-2.2,0,1.9],[1.8,0,1.9]];h.forEach((Jt,be)=>{const[Bt,Le,he]=Rt[be];Jt.position.set(Bt,Le,he),Jt.rotation.set(0,0,-Math.PI/2)}),["fl","fr","rl","rr"].forEach((Jt,be)=>{const Bt=p[Jt];Bt.hipPivot.position.set(-4.2,0,-3+be*2),Bt.hipPivot.rotation.set(0,0,Math.PI/2),Bt.thighGroup.rotation.set(0,0,0),Bt.shinGroup.rotation.set(-.32,0,0)}),Et.position.set(1.4,.775,0),Y[0].position.set(.38,1.095,0),Y[1].position.set(2.42,1.095,0),nt.position.set(-2.5,.09,-1.2),it.position.set(-2.5,.26,1.4),Wt.position.set(-1.1,0,0),$.position.set(1.1,0,0),i.updateMatrixWorld(!0);for(const Jt of["chassis","wires","driver","camera","touch","controller","oled","ultrasonic"])ai(e[Jt],Hn);h.forEach(Jt=>ai(Jt,Hn)),Object.values(p).forEach(Jt=>ai(Jt.hipPivot,Hn));const le=ai(Et,Hn);Y.forEach(Jt=>{Jt.position.y+=le}),ai(nt,Hn),ai(it,Hn),ai(Wt,Hn),ai($,Hn)}let ie=-1,Zt=null,ae=null,ve=null;if(!mt&&!Ht&&(et||pt<.999)){const Rt=gs(pt);if(X===2){const ee=oi(Te(Rt,0,.22));n.position.y+=(1-ee)*2.8,r.forEach(he=>{he.position.x=he.userData.baseX+he.userData.side*(1-ee)*1.6});const le=Te(Rt,.16,.42);o.forEach((he,E)=>{const H=kn(Te(le,E*.05,E*.05+.45));he.position.y=he.userData.baseY+(1-H)*2.2}),a.forEach((he,E)=>{const H=oi(Te(le,E*.05+.12,E*.05+.55));he.position.y=he.userData.baseY+(1-H)*2.4,he.rotation.y=(1-H)*Math.PI*2});const Jt=Te(Rt,.36,.62);h.forEach((he,E)=>{const H=kn(Te(Jt,E*.12,E*.12+.5));he.position.x=he.userData.baseX+he.userData.side*(1-H)*2.4});const be=Te(Rt,.56,.82),Bt=Te(Rt,.72,.96);Object.values(p).forEach((he,E)=>{const H=kn(Te(be,E*.12,E*.12+.52));he.hipPivot.position.x=he.hipPivot.userData.baseX+he.hipPivot.userData.side*(1-H)*2.5;const Q=kn(Te(Bt,E*.12,E*.12+.52));he.shinGroup.position.x=he.shinGroup.userData.baseX+he.shinGroup.userData.side*(1-Q)*2});const Le=Te(Rt,.88,1);Le>0&&(ve={flex:Math.sin(Le*Math.PI*2)*.12}),ie=Rt<.38?0:Rt<.65?1:2}else if(X===3){const ee=oi(Te(Rt,0,.25));v.position.y+=(1-ee)*2.8,v.rotation.x=(1-ee)*.18;const le=kn(Te(Rt,.18,.44));d.position.y+=(1-le)*3;const Jt=oi(Te(Rt,.34,.56));Et.position.y=Et.userData.baseY+(1-Jt)*2.5,Y.forEach((E,H)=>{const Q=kn(Te(Rt,.42+H*.08,.62+H*.08));E.position.y=E.userData.baseY+(1-Q)*2.2});const be=oi(Te(Rt,.48,.68));nt.position.y=nt.userData.baseY+(1-be)*2;const Bt=Pc(Te(Rt,.64,.78));st.position.z=un(-.22,.18,Bt);const Le=Te(Rt,.78,1),he=["wire_power","wire_i2c_driver","wire_servos"];if(Le>0){const E=1/he.length,H=Math.min(he.length-1,Math.floor(Le/E));Zt=he[H],he.forEach((Q,tt)=>{const W=K[Q];if(!W)return;const bt=gs((Le-tt*E)/E),Nt=Pc(bt);W.traverse(Ut=>{if(Ut.userData.isWireTube&&Ut.geometry){const Gt=Math.floor(Ut.userData.fullDrawCount*Nt/48)*48;Ut.geometry.setDrawRange(0,Gt)}Ut.userData.plugRole==="start"?Ut.scale.setScalar(bt>.02?Math.min(1,bt*6):.001):Ut.userData.plugRole==="end"&&Ut.scale.setScalar(bt>.82?Math.min(1,(bt-.82)*6):.001)})})}ie=Rt<.28?0:Rt<.56?1:2}else if(X===4){const ee=kn(Te(Rt,0,.28));y.position.z+=(1-ee)*2.8,U.rotation.z=-.24-Math.sin(ee*Math.PI)*.2,T.rotation.z=.24+Math.sin(ee*Math.PI)*.2;const le=kn(Te(Rt,.22,.44));b.position.z+=(1-le)*2.4;const Jt=oi(Te(Rt,.36,.54));D.position.y+=(1-Jt)*2.2;const be=kn(Te(Rt,.46,.72));B.position.y+=(1-be)*3,B.position.z+=(1-be)*1.4;const Bt=oi(Te(Rt,.68,.9));wt.position.y+=(1-Bt)*4.2;const Le=oi(Te(Rt,.6,.85));_t.position.y+=(1-Le)*1.8,Rt>.72&&(ae=!0);const he=Te(Rt,.76,1);he>0&&(ve={headYaw:Math.sin(he*Math.PI*2)*.34,tailWag:Math.sin(he*Math.PI*5)*.45}),ie=Rt<.45?0:Rt<.72?1:2}}if(!mt&&X===3&&k){const Rt={wire_i2c_oled:"oled",wire_us:"ultrasonic",wire_touch:"touch",wire_buzzer:"audio_led",wire_led:"audio_led"}[k];Rt&&e[Rt]&&(e[Rt].visible=!0)}const De=k||Zt,We=!!jt,Ze=!!De;for(const[Rt,ee]of Object.entries(e)){if(Rt==="wires"&&Ze)continue;const le=We&&Rt===jt,Jt=We&&!le,be=ee.userData.isShell&&lt;ee.traverse(Bt=>{if(!Bt.isMesh||!Bt.userData.origMat||Bt===S||Bt===O||Bt===L)return;const Le=Bt.userData.origMat;be?(Bt.material.transparent=!0,Bt.material.opacity=.24,Bt.material.depthWrite=!1,Bt.material.emissive&&(Bt.material.emissiveIntensity=0)):Jt?(Bt.material.transparent=!0,Bt.material.opacity=.22,Bt.material.depthWrite=!0,Bt.material.emissive&&(Bt.material.emissiveIntensity=0)):(Bt.material.transparent=Le.transparent,Bt.material.opacity=Le.opacity,Bt.material.depthWrite=!0,Bt.material.depthTest=!0,Bt.renderOrder=0,Bt.material.emissive&&(Bt.material.emissive.copy(le?new ne(16633954):Le.emissive),Bt.material.emissiveIntensity=le?.35:Le.emissiveIntensity))})}if(X===3&&(et||pt<.999)&&pt<.4){const Rt=Math.min(3,Math.floor(pt/.4*4));m.forEach((ee,le)=>{ee.traverse(Jt=>{Jt.isMesh&&Jt.material&&Jt.material.emissive&&(Jt.material.emissive.setHex(le===Rt?16633954:0),Jt.material.emissiveIntensity=le===Rt?.5:0)})})}gt(X>=4&&!mt);const wn=new Set(["wire_i2c_oled","wire_us","wire_touch","wire_buzzer","wire_led"]);for(const[Rt,ee]of Object.entries(K)){if(mt||N>0||Ht||X<3){ee.visible=!1;continue}if(X>=4){ee.visible=pt>=.999&&["wire_power","wire_led","wire_buzzer","wire_i2c_driver"].includes(Rt);continue}const le=!Ze||Rt===De,Jt=!wn.has(Rt)||De===Rt,be=pt>=.78;ee.visible=Jt&&be&&(!k||Rt===k),ee.visible&&ee.traverse(Bt=>{!Bt.isMesh||!Bt.userData.origMat||(Bt.material.depthTest=!0,Bt.material.depthWrite=!0,Bt.renderOrder=0,Bt.material.transparent=!le,Bt.material.opacity=le?1:.14,Bt.material.emissive&&(Bt.material.emissive.copy(Ze&&Rt===De?Bt.material.color:new ne(0)),Bt.material.emissiveIntensity=Ze&&Rt===De?.26:0))})}rt();const pn=Object.entries(e).filter(([Rt,ee])=>Rt!=="wires"&&ee.visible).map(([Rt])=>Rt).join("|"),pi=Object.entries(K).filter(([,Rt])=>Rt.visible).map(([Rt])=>Rt).join("|");return(pn!==Pt||pi!==$t)&&(Pt=pn,$t=pi,R=!0),{activeTaskIndex:ie,activeAutoWireId:Zt,stepSelfTestLed:ae,stepSelfTestPose:ve}}return{root:i,bodyRoot:t,partGroups:e,cameraGroup:B,fpvAnchor:V,oledFace:C,setLedState:J,setBuzzerFeedback:Z,setBeamVisible:yt,setFovVisible:dt,setConesTemporaryHidden:zt,applyPose:ot,applyBuildState:kt,syncWires:x}}const bi=55,Fa=[{kind:"bottle",x:-4.2,z:22,r:2.2,h:10.6,color:"#58b4d1",label:"瓶子"},{kind:"cup",x:3.85,z:19.75,r:2.8,h:5.8,rot:-1.05,color:"#f4f1ea",label:"杯子"},{kind:"bottle",x:-20,z:38,r:2.2,h:11.3,color:"#58b4d1",label:"瓶子"},{kind:"bottle_wine",x:-17,z:19,r:1.9,h:11.4,color:"#2b6e44",label:"酒瓶"},{kind:"cup",x:17,z:29,r:2.7,h:5.6,rot:.6,color:"#f4f1ea",label:"杯子"},{kind:"chair",x:-34,z:23,w:8.5,d:8.5,h:12.6,rot:.35,color:"#c48a4e",label:"椅子"},{kind:"table",x:34,z:35,w:15,d:10,h:8.4,rot:-.25,color:"#b8834b",label:"餐桌"},{kind:"chair",x:36,z:18,w:8.5,d:8.5,h:12.6,rot:-.6,color:"#c48a4e",label:"椅子"},{kind:"bottle_wine",x:-29,z:-9,r:2,h:12,color:"#75401f",label:"琥珀瓶"},{kind:"cup",x:-16,z:-16,r:2.7,h:5.6,rot:1.25,color:"#f4f1ea",label:"杯子"},{kind:"car",x:25,z:-9,w:7.4,d:14.5,h:5.6,rot:-.9,color:"#c83430",label:"汽车"},{kind:"chair",x:-35,z:-32,w:8.5,d:8.5,h:12.6,rot:1.15,color:"#c48a4e",label:"椅子"},{kind:"table",x:-13,z:-38,w:15,d:10,h:8.4,rot:.15,color:"#b8834b",label:"餐桌"},{kind:"car",x:12,z:-32,w:7.4,d:14.5,h:5.6,rot:.43,color:"#c83430",label:"汽车"}];function fv(){const i=document.createElement("canvas");i.width=256,i.height=96;const t=i.getContext("2d");t.fillStyle="#f8f6ee",t.fillRect(0,0,256,96),t.fillStyle="#1e3a5c",t.fillRect(0,0,256,16),t.fillRect(0,80,256,16),t.fillStyle="#3b82b6",t.fillRect(16,30,120,12),t.fillStyle="#8cb4d0",t.fillRect(16,50,88,7),t.fillRect(16,62,68,7),t.fillStyle="#e6b843",t.beginPath(),t.arc(204,48,18,0,Math.PI*2),t.fill();const e=new Ss(i);return e.colorSpace=ze,e}function Rc(i,t,e,n=!1){const s=new Kt,r=new nl({color:e,roughness:.14,metalness:.06,transparent:!0,opacity:n?.92:.78,clearcoat:.9,clearcoatRoughness:.12}),o=n?[new ct(0,0),new ct(i,0),new ct(i*1.02,t*.56),new ct(i*.92,t*.64),new ct(i*.42,t*.74),new ct(i*.34,t*.94),new ct(i*.38,t*.96),new ct(i*.34,t),new ct(0,t)]:[new ct(0,0),new ct(i*.96,0),new ct(i,t*.08),new ct(i,t*.58),new ct(i*.94,t*.66),new ct(i*.55,t*.78),new ct(i*.34,t*.85),new ct(i*.34,t*.95),new ct(0,t*.95)],a=new It(new jr(o,32),r);if(a.castShadow=!0,a.receiveShadow=!0,s.add(a),!n){const f=new qt({color:3907010,roughness:.25,transparent:!0,opacity:.52}),u=new It(new bn(i*.88,i*.88,t*.52,24),f);u.position.y=t*.265,s.add(u)}const l=new qt({map:fv(),roughness:.68,metalness:0}),c=new It(new bn(i+.05,i+.05,t*.24,28,1,!0),l);c.position.y=n?t*.3:t*.36,s.add(c);const h=new It(new bn(i*.39,i*.39,t*.095,24),new qt({color:n?6035995:1454676,roughness:.36}));return h.position.y=n?t*.96:t*.955,h.castShadow=!0,s.add(h),s}function Lh(i,t){const e=new Kt,n=new nl({color:16250093,roughness:.18,metalness:.04,clearcoat:.8,clearcoatRoughness:.15}),s=new It(new bn(i*1.48,i*1,.42,32),n);s.position.y=.21,s.castShadow=!0,s.receiveShadow=!0,e.add(s);const r=[new ct(0,.38),new ct(i*.82,.38),new ct(i*.96,t*.55),new ct(i,t),new ct(i*.88,t),new ct(i*.84,t*.55),new ct(i*.72,.72),new ct(0,.72)],o=new It(new jr(r,32),n);o.castShadow=!0,o.receiveShadow=!0,e.add(o);const a=new It(new bn(i*.86,i*.86,.18,28),new qt({color:3875090,roughness:.18}));a.position.y=t-.55,e.add(a);const l=new It(new $s(i*.99,.09,10,32),new qt({color:1981020,roughness:.35}));l.rotation.x=Math.PI/2,l.position.y=t-.1,e.add(l);const c=new It(new $s(t*.3,.34,14,28,Math.PI*1.15),n);return c.rotation.z=-Math.PI*.57,c.position.set(i*.92,t*.54,0),c.castShadow=!0,e.add(c),e}function pv(){const i=new Kt,t=new qt({color:13143376,roughness:.52}),e=new qt({color:10184756,roughness:.58}),n=6,s=6.4,r=6;for(const[c,h]of[[-2.7,-2.5],[2.7,-2.5],[-2.7,2.5],[2.7,2.5]]){const f=new It(new qe(.68,n,.68,2,.1),e);f.position.set(c,n/2,h),f.castShadow=!0,f.receiveShadow=!0,i.add(f)}for(const c of[-2.5,2.5]){const h=new It(new qe(5.2,.38,.38,1,.06),e);h.position.set(0,1.9,c),i.add(h)}const o=new It(new qe(s,.58,r,2,.14),t);o.position.y=n+.25,o.castShadow=!0,o.receiveShadow=!0,i.add(o);for(const c of[-2.7,2.7]){const h=new It(new qe(.66,6.4,.66,2,.1),t);h.position.set(c,n+3.5,-2.6),h.castShadow=!0,i.add(h)}const a=new It(new qe(6.2,.9,.62,2,.14),t);a.position.set(0,n+6.4,-2.6),a.castShadow=!0,i.add(a);const l=new It(new qe(5.2,.5,.44,1,.08),e);l.position.set(0,n+2.1,-2.6),i.add(l);for(const c of[-1.4,0,1.4]){const h=new It(new qe(.45,4.1,.34,1,.06),t);h.position.set(c,n+4.2,-2.6),h.castShadow=!0,i.add(h)}return i}function mv(){const i=new Kt,t=new nl({color:13381164,roughness:.24,metalness:.42,clearcoat:.95,clearcoatRoughness:.12}),e=new qt({color:1451062,roughness:.08,metalness:.85}),n=new qt({color:1448223,roughness:.85}),s=new qt({color:14278888,roughness:.22,metalness:.88}),r=new It(new qe(6.8,2.2,13.8,3,.55),t);r.position.y=2.05,r.castShadow=!0,r.receiveShadow=!0,i.add(r);const o=new It(new qe(5.8,2.1,6.8,3,.6),t);o.position.set(0,3.85,-.5),o.castShadow=!0,i.add(o);const a=new It(new fn(5.1,1.65,.2),e);a.position.set(0,3.7,2.9),a.rotation.x=-.35;const l=new It(new fn(5,1.55,.2),e);l.position.set(0,3.65,-3.9),l.rotation.x=.38,i.add(a,l);for(const u of[-1,1]){const p=new It(new fn(.16,1.35,5.2),e);p.position.set(u*2.86,3.85,-.5),i.add(p)}for(const[u,p]of[[-3.35,4.1],[3.35,4.1],[-3.35,-4.1],[3.35,-4.1]]){const v=new It(new bn(1.42,1.42,.95,24),n);v.rotation.z=Math.PI/2,v.position.set(u,1.42,p),v.castShadow=!0;const _=new It(new bn(.86,.86,1,18),s);_.rotation.z=Math.PI/2,_.position.set(u,1.42,p),i.add(v,_)}const c=new qt({color:16775388,emissive:16770206,emissiveIntensity:1.8});for(const u of[-2.2,2.2]){const p=new It(new qe(1.25,.6,.26,1,.1),c);p.position.set(u,2.15,6.86),i.add(p)}const h=new It(new qe(2.6,.72,.2,1,.08),n);h.position.set(0,1.72,6.86),i.add(h);const f=new qt({color:16726832,emissive:16722464,emissiveIntensity:1.2});for(const u of[-2.3,2.3]){const p=new It(new qe(1.2,.52,.22,1,.08),f);p.position.set(u,2.25,-6.86),i.add(p)}return i}function gv(){const i=new Kt,t=new qt({color:12749394,roughness:.56}),e=new qt({color:9396274,roughness:.6}),n=7.4;for(const[o,a]of[[-6.2,-4],[6.2,-4],[-6.2,4],[6.2,4]]){const l=new It(new qe(.85,n,.85,2,.12),e);l.position.set(o,n/2,a),l.castShadow=!0,l.receiveShadow=!0,i.add(l)}const s=new It(new qe(14.8,.85,9.8,2,.2),t);s.position.y=n+.4,s.castShadow=!0,s.receiveShadow=!0,i.add(s);const r=Lh(1.5,3.2);return r.position.set(-2.5,n+.82,.8),r.rotation.y=.5,i.add(r),i}function vv(i){let t;if(i.kind==="bottle")t=Rc(i.r,i.h,i.color,!1);else if(i.kind==="bottle_wine")t=Rc(i.r,i.h,i.color,!0);else if(i.kind==="cup")t=Lh(i.r,i.h);else if(i.kind==="chair")t=pv();else if(i.kind==="car")t=mv();else if(i.kind==="table")t=gv();else{t=new Kt;const e=new It(new qe(i.w||6,i.h||6,i.d||6,3,.5),new qt({color:i.color||"#d49a5a",roughness:.58}));e.position.y=(i.h||6)/2,t.add(e)}return t.rotation.y=i.rot||0,t.position.set(i.x,0,i.z),t}const Nr=new Uint8ClampedArray(256);for(let i=0;i<256;i++)Nr[i]=Math.min(255,Math.round(Math.pow(i/255,1/2.2)*255));function _v(i,t){const e=new xh,n=new ne(16184296),s=new ne(329745);e.background=n.clone(),e.fog=new ja(16184296,85,190);const r=new Je(40,1,.5,400);r.position.set(16,15,22);const o=640,a=400,l=new Je(50,o/a,.35,150),c=new ui(o,a),h=new Uint8Array(o*a*4);let f=null;const u=new Y0({antialias:!0,powerPreference:"high-performance"});u.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),u.shadowMap.enabled=!0,u.shadowMap.type=Hc,u.toneMapping=Gc,u.toneMappingExposure=1.05,i.appendChild(u.domElement);const p=new Ra(u);e.environment=p.fromScene(new Xg,.04).texture,e.environmentIntensity=.62;const v=new Lg(r,u.domElement);v.enableDamping=!0,v.dampingFactor=.08,v.maxPolarAngle=Math.PI/2-.04,v.minDistance=8,v.maxDistance=95,v.target.set(0,3.2,0);const _={active:!1,pos:new A,target:new A};v.addEventListener("start",()=>{_.active=!1});const m=new wg(16776693,14209214,.9);e.add(m);const d=new zo(16775402,1.45);d.position.set(22,38,24),d.castShadow=!0,d.shadow.mapSize.set(2048,2048),d.shadow.camera.near=5,d.shadow.camera.far=120,d.shadow.camera.left=-45,d.shadow.camera.right=45,d.shadow.camera.top=45,d.shadow.camera.bottom=-45,d.shadow.bias=-5e-4,e.add(d);const w=new zo(15660543,.42);w.position.set(-20,18,-18),e.add(w);const M=new zo(10207487,0);M.position.set(-18,22,32),e.add(M);const y=new Tg(16773590,0,58,Math.PI/3.4,.65,1.15);y.castShadow=!1;const U=new Ae;e.add(y,U),y.target=U;const T=new ys(320,320),C=new qt({color:16052452,roughness:.92,metalness:0}),L=new It(T,C);L.rotation.x=-Math.PI/2,L.receiveShadow=!0,e.add(L);const b=new Ec(240,48,14736075,15328470);b.position.y=.01,e.add(b);const S=new Ec(240,48,2504788,1582394);S.position.y=.012,S.visible=!1,e.add(S);const D=new It(new fn(46,.16,32),new qt({map:$g(),roughness:.78}));D.position.set(0,.08,0),D.receiveShadow=!0,e.add(D);const B=new Kt,O=[];for(const N of Fa){const F=vv(N);B.add(F),F.traverse(J=>{J.isMesh&&O.push(J)})}B.visible=!1,e.add(B);const I=uv();e.add(I.root);let z=!1,V=!1;function q(){V&&z?(e.background.copy(s),e.fog.color.copy(s),m.color.setHex(5929384),m.groundColor.setHex(593432),m.intensity=.07,d.intensity=.04,w.intensity=.02,M.intensity=.09,e.environmentIntensity=.05,C.color.setHex(791070),b.visible=!1,S.visible=!0,y.intensity=3.8,u.toneMappingExposure=1.35):(e.background.copy(n),e.fog.color.copy(n),m.color.setHex(16776693),m.groundColor.setHex(14209214),m.intensity=.9,d.intensity=1.45,w.intensity=.42,M.intensity=0,e.environmentIntensity=.62,C.color.setHex(16052452),b.visible=!0,S.visible=!1,y.intensity=0,u.toneMappingExposure=1.05)}function G(N){z=!!N,q()}function ut(N){N.updateMatrixWorld(!0);const F=new Kn,J=new Kn;return N.traverse(Z=>{var yt;!Z.isMesh||!Z.visible||(yt=Z.userData)!=null&&yt.isCone||(Z.geometry.boundingBox||Z.geometry.computeBoundingBox(),J.copy(Z.geometry.boundingBox).applyMatrix4(Z.matrixWorld),F.union(J))}),F}const ft=new Map;function _t(N,F,J){if(!t)return;if(!F){t.innerHTML="",ft.clear();return}const Z=i.clientWidth,yt=i.clientHeight;if(Z===0||yt===0)return;const dt=new A;for(const vt of N){const zt=I.partGroups[vt.id];if(!zt)continue;if(!zt.visible){const Ht=ft.get(vt.id);Ht&&(Ht.style.display="none");continue}let ot=ft.get(vt.id);ot||(ot=document.createElement("button"),ot.type="button",ot.className="mat-label",ot.textContent=vt.matLabel,ot.dataset.partId=vt.id,t.appendChild(ot),ft.set(vt.id,ot));const Ct=ut(zt);Ct.isEmpty()?(zt.getWorldPosition(dt),dt.y+=1.4):(Ct.getCenter(dt),dt.y=Ct.max.y+.55),dt.project(r);const kt=(dt.x*.5+.5)*Z,X=(-dt.y*.5+.5)*yt,at=dt.z<1&&kt>28&&kt<Z-28&&X>26&&X<yt-24;ot.style.display=at?"block":"none",ot.style.left=`${kt}px`,ot.style.top=`${X}px`,ot.classList.toggle("is-active",J===vt.id)}}function Ot(N){V=!!N,v.enabled=!0,D.visible=!N,B.visible=N,N||(r.fov!==40&&(r.fov=40,r.updateProjectionMatrix()),I.root.position.set(0,0,0),I.root.rotation.set(0,0,0)),q()}const Wt={parts:{pos:[0,39,27],target:[0,.4,0]},chassis:{pos:[15.5,11.5,18],target:[0,3.6,.2]},electronics:{pos:[13,14.5,13.5],target:[0,5.2,.6]},vision:{pos:[14.5,11.8,22.5],target:[0,6.2,8.2]},deploy:{pos:[15.5,12.2,23.5],target:[0,5.8,7.2]}};function $(N,F=null,J=null,Z=!1){let yt,dt;if(F&&I.partGroups[F]){const vt=ut(I.partGroups[F]),zt=new A;vt.isEmpty()?I.partGroups[F].getWorldPosition(zt):vt.getCenter(zt),yt=zt,dt=new A(zt.x+11,zt.y+8,zt.z+13)}else if(N==="separated")yt=J==="chassis"?new A(0,4,0):new A(0,10,1.5),dt=J==="chassis"?new A(30,24,34):new A(39,33,45);else if(N==="mat")yt=new A(0,.4,0),dt=new A(0,39,27);else if(N==="arena"){const vt=I.root.position.x,zt=I.root.position.z;yt=new A(vt,4.2,zt+10),dt=new A(vt+22,17,zt-15)}else J&&Wt[J]?(yt=new A(...Wt[J].target),dt=new A(...Wt[J].pos)):(yt=new A(0,4.2,.5),dt=new A(16,14,19));Z?(_.active=!1,v.target.copy(yt),r.position.copy(dt)):(_.target.copy(yt),_.pos.copy(dt),_.active=!0)}const ht=new A,Et=new A,Y=new Zn,nt=new A,it=new A;function st(N,F=!1){if(!N){v.enabled=!0,r.fov!==40&&(r.fov=40,r.updateProjectionMatrix()),F&&$("arena");return}_.active=!1,v.enabled=!1,r.fov!==58&&(r.fov=58,r.updateProjectionMatrix()),I.root.updateMatrixWorld(!0),I.fpvAnchor.getWorldPosition(Et),I.cameraGroup.getWorldQuaternion(Y),nt.set(0,0,1).applyQuaternion(Y),it.set(1,0,0).applyQuaternion(Y),ht.copy(Et).addScaledVector(nt,-7.2),ht.y+=4.5,Et.addScaledVector(nt,23),Et.y-=4.6,r.position.lerp(ht,F?1:.12),v.target.lerp(Et,F?1:.16)}const Mt=new A,K=new Zn,j=new A,P=new A;function gt(){I.root.updateMatrixWorld(!0),I.fpvAnchor.getWorldPosition(Mt),I.cameraGroup.getWorldQuaternion(K),j.set(0,-.14,1).applyQuaternion(K).normalize(),P.copy(Mt).addScaledVector(j,18),y.position.copy(Mt),U.position.copy(P),l.position.copy(Mt),l.lookAt(P)}function rt(N){if(!N)return;gt();const F=u.getRenderTarget(),J=u.toneMapping;I.setConesTemporaryHidden(!0),u.toneMapping=$n,u.setRenderTarget(c),u.render(e,l),u.readRenderTargetPixels(c,0,0,o,a,h),u.setRenderTarget(F),u.toneMapping=J,I.setConesTemporaryHidden(!1),N.width!==o&&(N.width=o),N.height!==a&&(N.height=a);const Z=N.getContext("2d");f||(f=Z.createImageData(o,a));const yt=f.data;for(let dt=0;dt<a;dt++){const vt=(a-1-dt)*o*4,zt=dt*o*4;for(let ot=0;ot<o*4;ot+=4){const Ct=vt+ot,kt=zt+ot;yt[kt]=Nr[h[Ct]],yt[kt+1]=Nr[h[Ct+1]],yt[kt+2]=Nr[h[Ct+2]],yt[kt+3]=255}}Z.putImageData(f,0,0)}const wt=new Pg;function St(N=0){const F=I.root.rotation.y+N,J=new A(Math.sin(F),0,Math.cos(F)).normalize(),Z=new A(I.root.position.x+J.x*7.2,4.5,I.root.position.z+J.z*7.2);wt.set(Z,J),wt.far=140;const yt=wt.intersectObjects(O,!1);let dt=140;if(yt.length>0&&(dt=Math.min(dt,yt[0].distance)),Math.abs(J.x)>1e-4){const vt=((J.x>0?bi:-bi)-Z.x)/J.x;vt>0&&(dt=Math.min(dt,vt))}if(Math.abs(J.z)>1e-4){const vt=((J.z>0?bi:-bi)-Z.z)/J.z;vt>0&&(dt=Math.min(dt,vt))}return Math.max(2,dt)}function $t(N,F){if(Math.abs(N)>bi-8||Math.abs(F)>bi-8)return!0;const J=6.8;for(const Z of Fa){const yt=Z.r?Z.r:Math.max(Z.w,Z.d)*.46;if(Math.hypot(N-Z.x,F-Z.z)<J+yt)return!0}return!1}function Pt(){const N=i.clientWidth,F=i.clientHeight;N<=0||F<=0||(r.aspect=N/F,r.updateProjectionMatrix(),u.setSize(N,F,!1))}new ResizeObserver(Pt).observe(i),Pt();function x(N=.016){if(_.active){const F=1-Math.exp(-6.5*Math.max(.001,N));r.position.lerp(_.pos,F),v.target.lerp(_.target,F),r.position.distanceTo(_.pos)<.08&&v.target.distanceTo(_.target)<.08&&(_.active=!1)}gt(),v.update(),u.render(e,r)}return{scene:e,camera:r,controls:v,dog:I,setMode:Ot,setNightMode:G,frameCamera:$,updateChaseCamera:st,renderFpvToCanvas:rt,measureDistanceCm:St,checkCollision:$t,syncMatLabels:_t,render:x}}function xv(i,{dogX:t,dogZ:e,dogYaw:n,obstacles:s,arenaHalfSize:r}){if(!i)return;const o=i.getContext("2d"),a=i.width,l=i.height;o.clearRect(0,0,a,l),o.fillStyle="#f8f5ea",o.fillRect(0,0,a,l),o.strokeStyle="#e4dfd1",o.lineWidth=1;const c=a/8;for(let p=1;p<8;p++)o.beginPath(),o.moveTo(p*c,0),o.lineTo(p*c,l),o.stroke(),o.beginPath(),o.moveTo(0,p*c),o.lineTo(a,p*c),o.stroke();const h=p=>(p+r)/(r*2)*a;for(const p of s){const v=h(p.x),_=h(p.z);if(o.fillStyle=p.color||"#d59f63",p.kind==="cylinder"){const m=p.r/(r*2)*a;o.beginPath(),o.arc(v,_,Math.max(4,m),0,Math.PI*2),o.fill()}else{const m=p.w/(r*2)*a,d=p.d/(r*2)*l;o.save(),o.translate(v,_),o.rotate(-(p.rot||0)),o.fillRect(-m/2,-d/2,m,d),o.restore()}}const f=h(t),u=h(e);o.save(),o.translate(f,u),o.rotate(-n),o.fillStyle="rgba(235, 112, 82, 0.22)",o.beginPath(),o.moveTo(0,4),o.lineTo(-10,26),o.lineTo(10,26),o.closePath(),o.fill(),o.fillStyle="#1e3a5c",o.beginPath(),o.roundRect(-6,-8,12,16,3),o.fill(),o.fillStyle="#fdd062",o.beginPath(),o.arc(0,6,4,0,Math.PI*2),o.fill(),o.restore()}let Ki=null;function yv(){if(!Ki&&typeof window<"u"){const i=window.AudioContext||window.webkitAudioContext;i&&(Ki=new i)}return Ki&&Ki.state==="suspended"&&Ki.resume().catch(()=>{}),Ki}function Xr(i=880,t=.09,e="sine",n=.08){const s=yv();if(!s)return;const r=s.currentTime,o=s.createOscillator(),a=s.createGain();o.type=e,o.frequency.setValueAtTime(i,r),a.gain.setValueAtTime(n,r),a.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(a),a.connect(s.destination),o.start(r),o.stop(r+t+.02)}function $r(i=!0){i&&(Xr(980,.07,"triangle",.07),setTimeout(()=>Xr(1320,.09,"triangle",.07),75))}function Ih(i=!0,t=.11){i&&Xr(620,t,"square",.05)}function Nh(i=!0){if(!i)return;[659,784,987,1318].forEach((e,n)=>{setTimeout(()=>Xr(e,.08,"triangle",.065),n*95)})}const Uh="hakimi_vision_state_v3";function Mv(){try{return JSON.parse(localStorage.getItem(Uh)||"{}")}catch{return{}}}const Ns=Mv(),g={stepIdx:0,activeView:"platform",workbenchHash:"#detection",arenaTab:"vision",lang:Ns.lang==="en"?"en":"zh",partDetailId:null,hoveredPartId:null,hoveredWireId:null,isPlaying:!1,playSpeed:1,animPhase:1,exploded:!1,shellXray:!1,showFov:!0,nightMode:Ns.nightMode??!0,settingsOpen:!1,flowModalOpen:!1,selectedFlowId:"way_clear",deploy:{status:"idle",models:Object.fromEntries(ts.map(i=>[i.file,{state:"pending",sizeMB:null}])),logs:[]},vision:{mode:"auto",view:"raw",live:!0,running:!1,boxes:[],hasEnhanced:!1,enhancing:!1,summaryText:"",progressText:"",provider:"",lastElapsedMs:0,lastModeLabel:"",lastTargetLabel:"—",lastLuma:null,lastEnhancedLuma:null,lastEnhancedRescued:0},simConfig:{target:"sim",buzzerAudio:Ns.buzzerAudio??!0,showBeam:Ns.showBeam??!1,chaseCam:Ns.chaseCam??!1},drive:{mode:"manual",speedPct:70,pitchDeg:0,action:"stand",ledOn:!1,buzzerUntil:0,patStartedAt:-1/0,mood:"happy",gaitLabel:"STAND",frontDistCm:null,keys:{up:!1,down:!1,left:!1,right:!1},dpad:{throttle:0,turn:0},serialLines:[]}};function Vn(){try{localStorage.setItem(Uh,JSON.stringify({lang:g.lang,buzzerAudio:g.simConfig.buzzerAudio,showBeam:g.simConfig.showBeam,showFov:g.showFov,nightMode:g.nightMode,chaseCam:g.simConfig.chaseCam}))}catch{}}function ln(i){return String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")}function Re(){var i;return((i=ss[g.stepIdx])==null?void 0:i.id)||"parts"}function Oh(){const i=window.location.hash||"#parts",t=ss.findIndex(e=>e.hash===i);g.stepIdx=t>=0?t:0,g.partDetailId=null,g.hoveredPartId=null,g.hoveredWireId=null,g.isPlaying=!1,g.animPhase=1,g.exploded=!1}function Fh(){return g.drive.serialLines.map(i=>`<div class="${i.level==="warn"?"serial-line--warn":i.level==="ok"?"serial-line--ok":""}">[${i.ts}] ${ln(i.msg)}</div>`).join("")}function Bh(){return g.deploy.logs.length===0?`<div>${g.lang==="zh"?"可选检查：确认模型文件能否访问，无需先检查即可使用功能。":"Optional: check model file availability. Inference loads models on demand."}</div>`:g.deploy.logs.map(i=>`<div class="${i.level==="warn"?"serial-line--warn":i.level==="ok"?"serial-line--ok":""}">[${i.ts}] ${ln(i.msg)}</div>`).join("")}function Ce(i,t=""){const n=new Date().toTimeString().slice(0,8);g.drive.serialLines.push({ts:n,msg:i,level:t}),g.drive.serialLines.length>60&&g.drive.serialLines.shift();const s=document.getElementById("serial-log");s&&(s.innerHTML=Fh(),s.scrollTop=s.scrollHeight)}function ji(i,t=""){const n=new Date().toTimeString().slice(0,8);g.deploy.logs.push({ts:n,msg:i,level:t}),g.deploy.logs.length>40&&g.deploy.logs.shift();const s=document.getElementById("deploy-log");s&&(s.innerHTML=Bh(),s.scrollTop=s.scrollHeight)}const Sv="modulepreload",bv=function(i,t){return new URL(i,t).href},Dc={},wv=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let o=function(h){return Promise.all(h.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=o(e.map(h=>{if(h=bv(h,n),h in Dc)return;Dc[h]=!0;const f=h.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(!!n)for(let _=a.length-1;_>=0;_--){const m=a[_];if(m.href===h&&(!f||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const v=document.createElement("link");if(v.rel=f?"stylesheet":Sv,f||(v.as="script"),v.crossOrigin="",v.href=h,c&&v.setAttribute("nonce",c),document.head.appendChild(v),f)return new Promise((_,m)=>{v.addEventListener("load",_),v.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})},Ba=["自行车","船","瓶子","公交车","汽车","猫","椅子","杯子","狗","摩托车","人","餐桌"],He=256,Lc=.85;function Ur(i){return new URL(i,window.location.href).href}const Ev={B:"B_original_finetuned.onnx",C:"best_unet.onnx + C_mixed_finetuned.onnx"},rl=document.createElement("canvas");rl.width=32;rl.height=32;const Ic=rl.getContext("2d",{willReadFrequently:!0});function ka(i){Ic.drawImage(i,0,0,32,32);const t=Ic.getImageData(0,0,32,32).data;let e=0;for(let n=0;n<t.length;n+=4)e+=.2126*t[n]+.7152*t[n+1]+.0722*t[n+2];return e/(1024*255)}function Tv(){if(typeof Worker!="function"||typeof OffscreenCanvas!="function"||typeof createImageBitmap!="function")return null;let i;try{i=new Worker(Ur("./workbench/detection-live-worker.js?v=hakimi-5"),{type:"module"})}catch{return null}let t=0,e=null,n=!1,s=!1,r=null;function o(l){l&&(l.timer&&clearTimeout(l.timer),l.capTimer&&clearTimeout(l.capTimer))}function a(l,c,h=!1){if(h&&!n&&(n=!0,i.terminate()),!e)return;const f=e;e=null,o(f),l?f.reject(l):f.resolve(c)}return i.onmessage=({data:l})=>{var c,h;if((e==null?void 0:e.id)===l.id){if(l.progress){(c=e.resetTimer)==null||c.call(e),(h=e.onProgress)==null||h.call(e,l.progress);return}a(l.error?new Error(l.error):null,l.result)}},i.onerror=l=>{l.preventDefault(),r=new Error(l.message||"后台检测线程不可用"),a(r,null,!0)},i.onmessageerror=()=>{r=new Error("后台检测结果读取失败"),a(r,null,!0)},{async run(l,c="auto",h=.8,f=null){if(r)throw r;if(n||e||s)return null;s=!0;const u=performance.now();try{const p=ka(l),v=await createImageBitmap(l);if(n||r)throw v.close(),r||new DOMException("已停止检测","AbortError");const _=++t,m=await new Promise((C,L)=>{const b={id:_,onProgress:f,resolve:C,reject:L,timer:null,capTimer:setTimeout(()=>{r=new Error("后台检测超时，请重试"),a(r,null,!0)},24e4),resetTimer(){b.timer&&clearTimeout(b.timer),b.timer=setTimeout(()=>{r=new Error("后台检测无响应，请重试"),a(r,null,!0)},45e3)}};b.resetTimer(),e=b;try{i.postMessage({id:_,bitmap:v,requested:c},[v])}catch(S){v.close(),a(S)}}),d=Math.round(performance.now()-u),M=(m.fused||m.raw||[]).filter(C=>C.score>=h),y=M.filter(C=>C.source==="enhanced").length,U=m.model||c,T=Ev[U]||"ONNX";return{boxes:M,elapsedMs:d,provider:String(m.provider||"wasm").toUpperCase(),modelUsed:U,modeLabel:T,luma:p,reason:m.reason||null,enhancedRescued:y}}finally{s=!1}},close(){n||(n=!0,i.terminate(),a(new DOMException("已停止检测","AbortError")))}}}let wr=null;async function Av(){return wr||(wr=(async()=>{const i=Ur("./workbench/vendor/"),t=await import(Ur("./workbench/asset-loader.js?v=hakimi-5")),e=await wv(()=>import(`${i}ort.all.min.mjs`),[],import.meta.url);await t.prepareOrtRuntime(e,i);const n=await t.loadModelBytes("nightvision_live.onnx",Ur("./workbench/"),"实时增强模型"),s=["webgpu","webgl","wasm"];let r=null,o="wasm";for(const a of s){if(a==="webgpu")try{if(!navigator.gpu||!await navigator.gpu.requestAdapter())continue}catch{continue}try{r=await e.InferenceSession.create(n,{executionProviders:[a]}),o=a;break}catch{}}if(!r)throw new Error("无法初始化增强推理会话");return{ort:e,session:r,provider:o}})().catch(i=>{throw wr=null,i})),wr}const ol=document.createElement("canvas");ol.width=He;ol.height=He;const Nc=ol.getContext("2d",{willReadFrequently:!0}),Us=new Float32Array(3*He*He);function Uc(i){const t=new Uint16Array(i),e=new Uint16Array(i),n=new Float32Array(i);for(let s=0;s<i;s++){const r=Math.max(0,Math.min(He-1,(s+.5)*He/i-.5));t[s]=Math.floor(r),e[s]=Math.min(He-1,t[s]+1),n[s]=r-t[s]}return{start:t,end:e,frac:n}}async function Cv(i,t){const{ort:e,session:n}=await Av(),s=ka(i),r=He*He;Nc.drawImage(i,0,0,He,He);const o=Nc.getImageData(0,0,He,He).data;for(let M=0,y=0;M<r;M++,y+=4)Us[M]=o[y]/255,Us[r+M]=o[y+1]/255,Us[2*r+M]=o[y+2]/255;const a=new e.Tensor("float32",Us,[1,3,He,He]);let l,c;try{l=await n.run({photo:a});const M=l.enhanced||l[n.outputNames[0]];c=Float32Array.from(await M.getData())}finally{a.dispose(),l&&Object.values(l).forEach(M=>M.dispose())}const h=new Float32Array(3*r);for(let M=0;M<h.length;M++)h[M]=(c[M]-Us[M])*255;const f=i.width,u=i.height;t.width!==f&&(t.width=f),t.height!==u&&(t.height=u);const p=t.getContext("2d",{willReadFrequently:!0});p.drawImage(i,0,0);const v=p.getImageData(0,0,f,u),_=v.data,m=Uc(f),d=Uc(u);for(let M=0;M<u;M++){const y=d.start[M]*He,U=d.end[M]*He,T=d.frac[M];for(let C=0;C<f;C++){const L=m.start[C],b=m.end[C],S=m.frac[C],D=(M*f+C)*4;for(let B=0;B<3;B++){const O=B*r+y,I=B*r+U,z=h[O+L]*(1-S)+h[O+b]*S,V=h[I+L]*(1-S)+h[I+b]*S,q=_[D+B],G=Math.max(0,Math.min(255,q+z*(1-T)+V*T));_[D+B]=Math.round((1-Lc)*q+Lc*G)}}}p.putImageData(v,0,0);const w=ka(t);return{rawLuma:s,enhancedLuma:w}}const Oc=["#e7c85b","#65dbd4","#c7a8ff","#f6a06a","#79c5ff","#f6a6cb","#9de47c","#e5d5a0","#adbbff","#f08f81","#68dfbf","#9bd3ec"];function Pv(i,t,e,n){const s=i.width,r=i.height,o=i.getContext("2d");if(o.clearRect(0,0,s,r),!t||t.length===0)return;const a=s/e,l=r/n,c=Math.max(12,Math.round(s/32));o.font=`700 ${c}px "Microsoft YaHei UI", system-ui, sans-serif`,o.lineWidth=Math.max(2,Math.round(s/240));for(const h of[...t].reverse()){const f=h.x1*a,u=h.y1*l,p=Math.max(6,(h.x2-h.x1)*a),v=Math.max(6,(h.y2-h.y1)*l),_=Oc[h.cls%Oc.length];o.strokeStyle=_,o.strokeRect(f,u,p,v);const m=`${Ba[h.cls]} ${Math.round(h.score*100)}%`,d=Math.min(s,o.measureText(m).width+12),w=c+8,M=Math.max(0,Math.min(f,s-d)),y=Math.max(0,u-w);o.fillStyle=_,o.fillRect(M,y,d,w),o.fillStyle="#0e1932",o.fillText(m,M+6,y+c+2,d-8)}}function Rv({workbench:i}){let t=null,e=null,n="",s=!1,r=!1,o=!1,a=0,l=0,c="",h="",f="",u=null,p=0;function v(I,z){let V=I-z;for(;V>Math.PI;)V-=Math.PI*2;for(;V<-Math.PI;)V+=Math.PI*2;return V}function _(){const I=i.dog.root.position;return{step:Re(),night:g.nightMode?1:0,mode:g.vision.mode,x:I.x,z:I.z,yaw:i.dog.root.rotation.y,pitch:g.drive.pitchDeg}}function m(I,z){return!I||I.step!==z.step||I.night!==z.night||I.mode!==z.mode||Math.abs(I.pitch-z.pitch)>2||Math.hypot(z.x-I.x,z.z-I.z)>2.2||Math.abs(v(z.yaw,I.yaw))>.14}function d(){const I=i.dog.root.position,z=i.dog.root.rotation.y;return[Re(),g.nightMode?1:0,g.vision.mode,Math.round(I.x*10),Math.round(I.z*10),Math.round(z*20),Math.round(g.drive.pitchDeg)].join("|")}function w(){const I=document.getElementById("fpv-overlay");if(!I)return;const z=I.getContext("2d");z&&z.clearRect(0,0,I.width,I.height)}function M(I=!0){l++,h="",f="",u=null,I&&(g.vision.boxes=[],g.vision.hasEnhanced=!1,g.vision.lastTargetLabel="—",w(),T())}function y(){return t||(t=Tv()),t}function U(){e&&(clearTimeout(e),e=null),M(!0)}function T(){const I=Re()==="arena"&&g.activeView!=="workbench",z=document.getElementById("fpv-card");if(!z||(z.style.display=I?"block":"none",!I))return;const V=document.getElementById("fpv-title-txt"),q=z.querySelector(".fpv-live-dot"),G=document.getElementById("fpv-tab-raw"),ut=document.getElementById("fpv-tab-enh"),ft=document.getElementById("fpv-canvas"),_t=document.getElementById("fpv-enhanced"),Ot=document.getElementById("fpv-status"),Wt=document.getElementById("btn-fpv-quick-detect"),$=document.getElementById("btn-detect-fpv"),ht=document.getElementById("vision-summary"),Et=document.getElementById("hud-target"),Y=g.vision.view==="enhanced"&&g.vision.hasEnhanced&&f===d();V&&(V.textContent=xt(g.lang,"fpvTitle")),q&&q.classList.toggle("is-paused",!g.vision.live),G&&(G.textContent=xt(g.lang,"fpvRaw"),G.classList.toggle("is-active",g.vision.view==="raw")),ut&&(ut.textContent=xt(g.lang,"fpvEnhanced"),ut.disabled=!1,ut.classList.toggle("is-active",g.vision.view==="enhanced")),ft&&_t&&(ft.hidden=Y,_t.hidden=!Y),Wt&&(Wt.disabled=!1,Wt.textContent=g.vision.live?xt(g.lang,"fpvQuickDetect"):xt(g.lang,"fpvQuickResume")),$&&($.textContent=s?g.lang==="zh"?"检测中…":"Detecting…":xt(g.lang,"singleDetectBtn"),$.disabled=s);const nt=g.vision.provider?`${g.vision.provider} · ${g.vision.lastElapsedMs}ms`:"",it=g.vision.lastLuma!==null?g.vision.lastEnhancedLuma!==null&&g.vision.view==="enhanced"?g.lang==="zh"?`亮度 ${g.vision.lastLuma.toFixed(2)} → ${g.vision.lastEnhancedLuma.toFixed(2)}`:`Luma ${g.vision.lastLuma.toFixed(2)} → ${g.vision.lastEnhancedLuma.toFixed(2)}`:g.lang==="zh"?`亮度 ${g.vision.lastLuma.toFixed(2)}`:`Luma ${g.vision.lastLuma.toFixed(2)}`:"";Ot&&(Ot.textContent=g.vision.running&&g.vision.progressText?g.vision.progressText:g.vision.summaryText?`${it?it+" · ":""}${nt?nt+" · ":""}${g.vision.summaryText}`:g.vision.running?g.lang==="zh"?"正在检测当前视野…":"Detecting current view…":g.lang==="zh"?"实时检测已暂停":"Live paused"),ht&&(g.vision.running&&g.vision.progressText&&!g.vision.summaryText?ht.innerHTML=`<div class="vision-summary__body">${ln(g.vision.progressText)}</div>`:g.vision.running&&g.vision.progressText&&g.vision.progressText.includes("下载")?ht.innerHTML=`<div class="vision-summary__body">${ln(g.vision.progressText)}</div>`:g.vision.summaryText?ht.innerHTML=`
          <div class="vision-summary__top">
            <span>${ln(g.vision.lastModeLabel||"ONNX")}</span>
            ${nt?`<span class="vision-summary__badge">${ln(nt)}</span>`:""}
          </div>
          <div class="vision-summary__body">${ln(g.vision.summaryText)}${it?` · ${ln(it)}`:""}</div>
        `:g.vision.running&&(ht.innerHTML=`<div class="vision-summary__body">${g.lang==="zh"?"正在后台 Web Worker 中初始化 WebGPU / WASM 模型（不卡顿 3D 画面）…":"Initializing WebGPU / WASM model in background Worker…"}</div>`)),Et&&(Et.textContent=g.vision.lastTargetLabel)}function C(I=!1){if(Re()!=="arena"||g.activeView==="workbench"||g.vision.view!=="enhanced")return;const z=d();if(!I&&f===z&&g.vision.hasEnhanced)return;if(r){o=!0;return}const V=document.getElementById("fpv-canvas"),q=document.getElementById("fpv-enhanced");if(!V||!q)return;const G=l,ut=z;r=!0,o=!1,i.renderFpvToCanvas(V),Cv(V,q).then(ft=>{if(G!==l||Re()!=="arena"||g.activeView==="workbench"){o=!0;return}f=ut,ft&&(g.vision.lastLuma=ft.rawLuma,g.vision.lastEnhancedLuma=ft.enhancedLuma),g.vision.hasEnhanced||(g.vision.hasEnhanced=!0,Ce(`FPV live U-Net enhancement active (${ft?`${ft.rawLuma.toFixed(2)} -> ${ft.enhancedLuma.toFixed(2)}`:"ready"})`,"ok")),T()}).catch(ft=>{g.vision.view="raw",Ce(`Enhance error: ${(ft==null?void 0:ft.message)||ft}`,"warn"),T()}).finally(()=>{r=!1,o&&Re()==="arena"&&g.activeView!=="workbench"&&g.vision.view==="enhanced"&&(o=!1,C(!0))})}function L(I=80){e&&(clearTimeout(e),e=null),!(Re()!=="arena"||g.activeView==="workbench"||!g.vision.live&&!s)&&(e=setTimeout(()=>{e=null,Re()==="arena"&&g.activeView!=="workbench"&&!g.vision.running&&(s?D(!1):g.vision.live&&(d()!==h?D(!0):L(1200)))},I))}function b(){L(30)}function S(){Re()!=="arena"||g.activeView==="workbench"||(s=!0,h="",T(),Ce("Manual single-frame detect queued…"),g.vision.running||(e&&(clearTimeout(e),e=null),D(!1)))}async function D(I=!1){if(g.vision.running||Re()!=="arena"||g.activeView==="workbench")return;const z=document.getElementById("fpv-canvas"),V=document.getElementById("fpv-overlay");if(!z||!V)return;const q=y();if(!q){s=!1,g.vision.summaryText="当前浏览器不支持后台 Web Worker 检测",T();return}const G=s||!I;s=!1;const ut=l,ft=d(),_t=_();i.renderFpvToCanvas(z),g.vision.running=!0,(G||!g.vision.summaryText)&&T();let Ot=!1,Wt=!1;try{const $=await q.run(z,g.vision.mode,.8,ht=>{g.vision.progressText=ht,T()});if(!$)return;if(g.vision.progressText="",ut!==l||Re()!=="arena"||g.activeView==="workbench"){Ot=!0;return}if(h=ft,u=_t,g.vision.boxes=$.boxes,g.vision.lastElapsedMs=$.elapsedMs,g.vision.provider=$.provider,g.vision.lastModeLabel=$.modelUsed==="C"?g.lang==="zh"?"高精度 · 双路融合":"Precision · dual-branch fusion":g.lang==="zh"?"快速 · 原图检测":"Fast · raw detection",g.vision.lastLuma=$.luma,g.vision.lastEnhancedRescued=$.enhancedRescued||0,Pv(V,$.boxes,z.width,z.height),$.boxes.length>0){const ht=new Map;for(const st of $.boxes){const Mt=Ba[st.cls];ht.set(Mt,(ht.get(Mt)||0)+1)}const Et=$.boxes[0],Y=`${Ba[Et.cls]} ${Math.round(Et.score*100)}%`,nt=[...ht.entries()].map(([st,Mt])=>`${st}×${Mt}`).join(" "),it=g.vision.lastEnhancedRescued>0?g.lang==="zh"?`（含增强路 ${g.vision.lastEnhancedRescued} 个）`:` (${g.vision.lastEnhancedRescued} enhanced)`:"";g.vision.summaryText=`检出 ${$.boxes.length} 个：${nt}${it}`,g.vision.lastTargetLabel=Y,(G||n!==`${$.provider}:${$.modelUsed}:${Y}`)&&(Ce(`FPV [${$.modeLabel} · ${$.provider}] ${Y} (${$.elapsedMs}ms)`,"ok"),n=`${$.provider}:${$.modelUsed}:${Y}`)}else g.vision.summaryText=g.lang==="zh"?"当前视野未检出目标":"No detections",g.vision.lastTargetLabel=g.lang==="zh"?"无":"None",G&&Ce(`FPV [${$.modeLabel} · ${$.provider}] no detections (${$.elapsedMs}ms)`,"warn")}catch($){($==null?void 0:$.name)!=="AbortError"&&(Wt=!0,g.vision.summaryText=($==null?void 0:$.message)||"后台推理失败",g.vision.lastTargetLabel="ERR",Ce(`FPV worker error: ${($==null?void 0:$.message)||$}`,"warn"),t&&(t.close(),t=null))}finally{g.vision.progressText="",g.vision.running=!1,T(),Re()==="arena"&&g.activeView!=="workbench"&&(s||g.vision.live)&&L(Wt?4e3:s||Ot?25:1200)}}function B(){const I=g.vision.view==="enhanced"&&g.vision.hasEnhanced&&f===d(),z=document.getElementById(I?"fpv-enhanced":"fpv-canvas"),V=document.getElementById("fpv-overlay");if(!z)return;const q=document.createElement("canvas");q.width=z.width,q.height=z.height;const G=q.getContext("2d");G.drawImage(z,0,0),V&&G.drawImage(V,0,0);const ut=document.createElement("a");ut.href=q.toDataURL("image/png"),ut.download=`hakimi-fpv-${g.nightMode?"night":"day"}.png`,ut.click(),Ce("Saved FPV snapshot PNG","ok")}function O(I){const z=d(),V=_();if(z!==c){c=z,m(u,V)?(l++,u=V,h="",f="",g.vision.boxes=[],g.vision.hasEnhanced=!1,w(),p=.14,T()):(f="",p=.25);const G=document.getElementById("fpv-canvas");G&&i.renderFpvToCanvas(G)}else if(a+=I,a>=.055){a=0;const q=document.getElementById("fpv-canvas");q&&i.renderFpvToCanvas(q)}p>0?(p-=I,p<=0&&(p=0,g.vision.view==="enhanced"&&C(!0),g.vision.live&&!g.vision.running&&L(15))):g.vision.view==="enhanced"&&f!==z&&!r&&C(!1)}return{updateFpvCardState:T,scheduleEnhancedRefresh:C,triggerLiveLoop:b,stopLiveLoop:U,requestManualDetect:S,saveFpvSnapshot:B,invalidateScene:M,tickFpv:O,isRunning:()=>g.vision.running}}const Qi=150,Or=44,Dv=[["capture","route"],["route","fast","快速","Fast"],["route","precision","高精度","Precision"],["fast","display"],["precision","display"],["mode","manual","手动","Manual"],["mode","measure","自动","Auto"],["measure","way_clear"],["way_clear","drive_on","是","Yes"],["way_clear","stop_beep","否","No"],["stop_beep","stuck_check"],["stuck_check","back_off","是","Yes"],["stuck_check","look_around","否","No"],["back_off","look_around"],["look_around","room_to_turn"],["room_to_turn","back_again","否","No"],["room_to_turn","pick_clear_side","是","Yes"]],Fc=i=>[i.x+Qi/2,i.y+Or/2];function Lv(i){const t=i.filter((n,s)=>!s||Math.hypot(n[0]-i[s-1][0],n[1]-i[s-1][1])>.01);let e=`M${t[0].join(" ")}`;for(let n=1;n<t.length-1;n++){const s=t[n-1],r=t[n],o=t[n+1],a=Math.hypot(r[0]-s[0],r[1]-s[1]),l=Math.hypot(o[0]-r[0],o[1]-r[1]),c=Math.min(8,a/2,l/2),h=[r[0]+(s[0]-r[0])*c/a,r[1]+(s[1]-r[1])*c/a],f=[r[0]+(o[0]-r[0])*c/l,r[1]+(o[1]-r[1])*c/l];e+=` L${h.join(" ")} Q${r.join(" ")} ${f.join(" ")}`}return e+` L${t.at(-1).join(" ")}`}function Iv(i,t,e="zh",n=!1){const s=e==="zh",r=Object.fromEntries(Fr.map(u=>[u.id,u])),o={same_way:"pick_clear_side",do_turn:"pick_clear_side"}[i]||i,a=new Set(["route","mode","way_clear","stuck_check"]),l=new Set,c=Dv.map(([u,p,v,_])=>{const m=r[u],d=r[p],[w,M]=Fc(m),[y,U]=Fc(d);let T,C,L;if(u==="look_around"&&p==="room_to_turn")T=[[w,m.y+Or],[w,353],[y,353],[y,d.y]];else if(Math.abs(w-y)<1)T=[[w,m.y+Or],[y,d.y]];else if(y<w)T=[[m.x,M],[d.x+Qi,U]],C=(m.x+d.x+Qi)/2,L=M-9;else{const S=m.x+Qi,D=d.x,B=S+(D-S)*.4;T=[[S,M],[B,M],[B,U],[D,U]],a.has(u)&&l.add(`${B},${M}`),C=B+(D-B)/2,L=U-9}const b=v?`<text x="${C}" y="${L}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#58687d">${s?v:_}</text>`:"";return`<path d="${Lv(T)}" fill="none" stroke="#8b99a9" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" marker-end="url(#flow-arrow)"/>${b}`}).join(""),h=Fr.map(u=>{const p=u.id===t,v=u.id===o,_=u.type==="start"?"#1e3a5c":u.type==="decision"?"#ffda7d":v?"#e0f5e9":"#fffdf5",m=p?"#18253d":v?"#1f9a78":"#c4bba5";return`<g data-flow-id="${u.id}" class="flow-node ${v?"is-active":""}" style="cursor:${n?"default":"pointer"}"><rect x="${u.x}" y="${u.y}" width="${Qi}" height="${Or}" rx="${u.type==="start"?22:9}" fill="${_}" stroke="${m}" stroke-width="${p||v?3:1.5}"/><text x="${u.x+Qi/2}" y="${u.y+27}" text-anchor="middle" font-size="13" font-weight="600" fill="${u.type==="start"?"white":"#18253d"}">${s?u.labelZh:u.labelEn}</text></g>`}).join(""),f=[...l].map(u=>{const[p,v]=u.split(",");return`<circle cx="${p}" cy="${v}" r="2.5" fill="#8b99a9"/>`}).join("");return`<svg viewBox="0 0 1278 452" class="flow-svg" xmlns="http://www.w3.org/2000/svg" aria-label="${s?"视觉与自主巡航流程":"Vision and motion flow"}"><defs><marker id="flow-arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#8b99a9"/></marker></defs><text x="24" y="20" fill="#1e3a5c" font-size="15" font-weight="700">${s?"视觉感知（独立运行）":"Vision (independent)"}</text><path d="M24 174H1254" stroke="#cfc7b2" stroke-dasharray="5 5"/><text x="24" y="201" fill="#1e3a5c" font-size="15" font-weight="700">${s?"运动控制":"Motion control"}</text>${c}${f}${h}<text x="24" y="443" fill="#536275" font-size="13">${s?"前进、后退或转向结束后重新测距；目标检测结果目前不参与避障控制。":"Measure again after moving or turning; detections do not control avoidance."}</text></svg>`}async function Nv({onUpdate:i}){if(g.deploy.status==="running")return;g.deploy.status="running",g.deploy.logs=[],g.showFov=!0,Vn(),ji("Checking access to published model files…");for(const e of ts)g.deploy.models[e.file]={state:"checking",sizeMB:null};i();let t=0;for(const e of ts){g.deploy.models[e.file]={state:"checking",sizeMB:null},i();const n=`./workbench/model/${e.file}`;try{let s=await fetch(n,{method:"HEAD"}).catch(()=>null),r=s!=null&&s.ok?Number(s.headers.get("content-length")||0):0;if(!s||!s.ok){s=await fetch(n,{headers:{Range:"bytes=0-0"}});const o=s.headers.get("content-range")||"",a=/\/(\d+)$/.exec(o);r=Number(a?a[1]:s.headers.get("content-length")||0)}if(s.ok){const o=r>0?(r/1048576).toFixed(1):null;g.deploy.models[e.file]={state:"ready",sizeMB:o},t++,ji(`OK  ${e.file}${o?` (${o} MB)`:""}`,"ok")}else g.deploy.models[e.file]={state:"missing",sizeMB:null},ji(`ERR ${e.file} -> HTTP ${s.status}`,"warn")}catch(s){g.deploy.models[e.file]={state:"missing",sizeMB:null},ji(`ERR ${e.file} -> ${(s==null?void 0:s.message)||"network error"}`,"warn")}await new Promise(s=>setTimeout(s,200)),i()}g.deploy.status="done",t===ts.length?(ji("All 4 ONNX files are accessible. Models load when used.","ok"),$r(g.simConfig.buzzerAudio)):ji(`Accessible: ${t}/${ts.length} model files.`,"warn"),i(!0)}function Uv({workbench:i,autoController:t,vision:e,goToStep:n,openPlatform:s,openWorkbench:r}){function o(){const m=document.getElementById("lesson-card");if(!m||Re()!=="arena")return;const d=g.drive,w=g.vision;m.querySelectorAll("[data-vmode]").forEach(L=>{L.classList.toggle("is-active",L.dataset.vmode===w.mode)});const M=document.getElementById("btn-toggle-live");M&&(M.textContent=w.live?xt(g.lang,"liveOnBtn"):xt(g.lang,"liveOffBtn")),m.querySelectorAll("[data-mode]").forEach(L=>{L.classList.toggle("is-active",L.dataset.mode===d.mode)}),m.querySelectorAll("[data-pet-act]").forEach(L=>{L.classList.toggle("is-active",L.dataset.petAct===d.action)});const y=document.getElementById("tgl-led");y&&(y.classList.toggle("is-on",d.ledOn),y.setAttribute("aria-pressed",String(d.ledOn)));const U=document.getElementById("tgl-buzzer");U&&(U.textContent=xt(g.lang,g.simConfig.buzzerAudio?"buzzerPreview":"buzzerMuted"));const T=document.getElementById("hud-mode");T&&(T.textContent=Tr(d.mode,g.lang));const C=document.getElementById("hud-gait");C&&(C.textContent=Wo(d.gaitLabel,g.lang)),e.updateFpvCardState()}function a(){const m=document.getElementById("topbar"),d=g.activeView!=="workbench";m.innerHTML=`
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
        <button type="button" class="${d?"is-active":""}" id="nav-tab-platform">${xt(g.lang,"navPlatform")}</button>
        <button type="button" class="${d?"":"is-active"}" id="nav-tab-workbench">${xt(g.lang,"navWorkbench")}</button>
      </nav>
      <div class="topbar__right">
        <button type="button" class="icon-pill" id="btn-lang">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>
          </svg>
          <span>${g.lang==="zh"?"中文":"EN"}</span>
        </button>
        <button type="button" class="icon-pill icon-pill--sq" id="btn-settings" title="${xt(g.lang,"settingsTitle")}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.2.64.78 1.08 1.45 1.09H21a2 2 0 1 1 0 4h-.09c-.67.01-1.25.45-1.51 1z"/>
          </svg>
        </button>
      </div>
    `,document.getElementById("brand-home").onclick=w=>{w.preventDefault(),s()},document.getElementById("nav-tab-platform").onclick=()=>s(),document.getElementById("nav-tab-workbench").onclick=()=>r("#detection"),document.getElementById("btn-lang").onclick=()=>{g.lang=g.lang==="zh"?"en":"zh",Vn(),_()},document.getElementById("btn-settings").onclick=()=>{g.settingsOpen=!0,v()}}function l(){g.exploded=!g.exploded,g.isPlaying=!1,g.animPhase=1,g.hoveredWireId=null,i.frameCamera(g.exploded?"separated":"bench",null,Re()),c()}function c(){const m=Re(),d=m==="arena",w=m==="deploy",M=document.getElementById("bench-card"),y=document.getElementById("bench-top-left"),U=document.getElementById("bench-tools"),T=document.getElementById("minimap-wrap");if(M&&(M.classList.toggle("is-night",d&&g.nightMode),M.classList.toggle("is-chase",d&&g.simConfig.chaseCam)),i.setNightMode(d&&g.nightMode),d)y.innerHTML=`
        <div class="bench__title-row">
          <div class="badge-circle">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <circle cx="12" cy="12" r="9"/><path d="M12 3v4M3 12h4M21 12h-4M12 21v-4"/>
            </svg>
          </div>
          <div class="bench__heading">${g.nightMode?xt(g.lang,"arenaTitle"):xt(g.lang,"arenaTitleDay")}</div>
          <div class="night-pill-toggle">
            <button type="button" class="night-pill-btn ${g.nightMode?"is-active":""}" id="btn-mode-night">🌙 ${xt(g.lang,"nightModeBtn")}</button>
            <button type="button" class="night-pill-btn ${g.nightMode?"":"is-active"}" id="btn-mode-day">☀ ${xt(g.lang,"dayModeBtn")}</button>
          </div>
        </div>
        <div class="hud-row">
          <div class="hud__item"><div class="hud__k">${xt(g.lang,"hudDistance")}</div><div class="hud__v" id="hud-dist">${g.drive.frontDistCm===null?"—":g.drive.frontDistCm.toFixed(1)+" cm"}</div></div>
          <div class="hud__item"><div class="hud__k">${xt(g.lang,"hudGait")}</div><div class="hud__v" id="hud-gait">${Wo(g.drive.gaitLabel,g.lang)}</div></div>
          <div class="hud__item"><div class="hud__k">${xt(g.lang,"hudMode")}</div><div class="hud__v" id="hud-mode">${Tr(g.drive.mode,g.lang)}</div></div>
          <div class="hud__item"><div class="hud__k">${xt(g.lang,"hudTarget")}</div><div class="hud__v" id="hud-target">${ln(g.vision.lastTargetLabel)}</div></div>
        </div>
      `,U.innerHTML=`
        <button type="button" class="tool ${g.nightMode?"is-active":""}" id="tool-night" title="${xt(g.lang,"nightTitle")}">
          ${g.nightMode?"🌙":"☀"}
        </button>
        <button type="button" class="tool ${g.simConfig.chaseCam?"is-active":""}" id="tool-chase" aria-pressed="${g.simConfig.chaseCam}" title="${xt(g.lang,"chaseTitle")}">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>
          </svg>
        </button>
        <button type="button" class="tool" id="tool-flow" title="${xt(g.lang,"flowTitle")}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h6v9M6 9v6h9"/>
          </svg>
        </button>
      `,document.getElementById("btn-mode-night").onclick=()=>{g.nightMode=!0,Vn(),e.invalidateScene(!0),c(),g.vision.live&&e.triggerLiveLoop()},document.getElementById("btn-mode-day").onclick=()=>{g.nightMode=!1,Vn(),e.invalidateScene(!0),c(),g.vision.live&&e.triggerLiveLoop()},document.getElementById("tool-night").onclick=()=>{g.nightMode=!g.nightMode,Vn(),e.invalidateScene(!0),c(),g.vision.live&&e.triggerLiveLoop()},document.getElementById("tool-chase").onclick=()=>{g.simConfig.chaseCam=!g.simConfig.chaseCam,i.updateChaseCamera(g.simConfig.chaseCam,!0),Vn(),c()},document.getElementById("tool-flow").onclick=()=>{g.flowModalOpen=!0,v()},T.style.display="block";else{y.innerHTML=`
        <div class="bench__title-row">
          <div class="badge-circle">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              ${w?'<path d="M4 9V5h4M16 5h4v4M20 15v4h-4M8 19H4v-4"/><circle cx="12" cy="12" r="3"/>':'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'}
            </svg>
          </div>
          <div class="bench__heading">${g.exploded?g.lang==="zh"?"爆炸视图":"EXPLODED VIEW":w?xt(g.lang,"deployTitle"):xt(g.lang,"workbenchTitle")}</div>
          ${w&&g.deploy.status==="done"&&Object.values(g.deploy.models).every(b=>b.state==="ready")?`<div class="pill--status"><span class="status-dot"></span><span>${g.lang==="zh"?"模型文件可访问":"Files Accessible"}</span></div>`:""}
        </div>
      `;const C=g.stepIdx>=1&&g.stepIdx<=3,L=g.stepIdx>=1;U.innerHTML=`
        ${C?`<button type="button" class="tool tool--primary" id="tool-play" title="${xt(g.lang,"playTitle")}">
                ${g.isPlaying?'<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>':'<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>'}
               </button>
               <button type="button" class="tool" id="tool-speed" title="${xt(g.lang,"speedTitle")}">${g.playSpeed}×</button>`:""}
        ${L?`<button type="button" class="tool ${g.exploded?"is-active":""}" id="tool-explode" title="${xt(g.lang,"explodeTitle")}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
               </button>`:""}
      `,C&&(document.getElementById("tool-play").onclick=()=>{g.exploded&&(g.exploded=!1,i.frameCamera("bench",null,m)),g.isPlaying=!g.isPlaying,g.isPlaying&&g.animPhase>=1&&(g.animPhase=0),c()},document.getElementById("tool-speed").onclick=()=>{g.playSpeed=g.playSpeed===1?2:g.playSpeed===2?.5:1,c()}),L&&(document.getElementById("tool-explode").onclick=()=>{l()}),T.style.display="none"}e.updateFpvCardState()}function h(){const m=hl(g.lang),d=document.getElementById("timeline"),w=m.map((U,T)=>{const C=T<g.stepIdx||U.id==="deploy"&&g.deploy.status==="done";return`
          <button type="button" class="stepcard ${T===g.stepIdx?"is-active":""} ${C?"is-done":""}" data-step-idx="${T}">
            <div class="stepcard__icon">${Hh(U.id)}</div>
            <div class="stepcard__meta">
              <span class="stepcard__num">${C&&T!==g.stepIdx?"✓ ":""}${U.num}</span>
              <span class="stepcard__name">${U.short}</span>
            </div>
          </button>
        `}).join(""),M='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><path d="m10 5 7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';d.innerHTML=`
      <button type="button" class="nav-arrow nav-arrow--prev" id="tl-prev" aria-label="${xt(g.lang,"timelinePrev")}" title="${xt(g.lang,"timelinePrev")}" ${g.stepIdx===0?"disabled":""}>${M}</button>
      <div class="timeline-track" id="tl-track">${w}</div>
      <button type="button" class="nav-arrow" id="tl-next" aria-label="${xt(g.lang,"timelineNext")}" title="${xt(g.lang,"timelineNext")}" ${g.stepIdx===m.length-1?"disabled":""}>${M}</button>
    `,d.querySelectorAll("[data-step-idx]").forEach(U=>{U.onclick=()=>n(Number(U.dataset.stepIdx))}),document.getElementById("tl-prev").onclick=()=>n(g.stepIdx-1),document.getElementById("tl-next").onclick=()=>n(g.stepIdx+1);const y=d.querySelector(".stepcard.is-active");y&&y.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}function f(){const m=g.drive,d=g.vision,w=`
      <div class="arena-tabs" role="tablist">
        <button type="button" class="arena-tab ${g.arenaTab==="vision"?"is-active":""}" data-arena-tab="vision" role="tab" aria-selected="${g.arenaTab==="vision"}">${xt(g.lang,"arenaTabVision")}</button>
        <button type="button" class="arena-tab ${g.arenaTab==="control"?"is-active":""}" data-arena-tab="control" role="tab" aria-selected="${g.arenaTab==="control"}">${xt(g.lang,"arenaTabControl")}</button>
      </div>
    `;return g.arenaTab==="control"?`
        ${w}
        <div class="section-bar" style="margin-top:10px;"><span class="section-bar__title">${xt(g.lang,"driveHeading")}</span></div>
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
              <div class="slider-row__head"><span>${xt(g.lang,"speedLabel")}</span><span id="val-speed">${m.speedPct}%</span></div>
              <input type="range" min="20" max="100" value="${m.speedPct}" class="slider" id="rng-speed" />
            </div>
            <div>
              <div style="font-size:12.5px;font-weight:600;margin-bottom:4px;">${xt(g.lang,"modeLabel")}</div>
              <div class="seg" style="width:100%;justify-content:space-between;">
                <button type="button" class="seg__btn ${m.mode==="manual"?"is-active":""}" data-mode="manual" style="flex:1;justify-content:center;">${xt(g.lang,"modeManual")}</button>
                <button type="button" class="seg__btn ${m.mode==="auto"?"is-active":""}" data-mode="auto" style="flex:1;justify-content:center;">${xt(g.lang,"modeAuto")}</button>
                <button type="button" class="seg__btn ${m.mode==="stop"?"is-active":""}" data-mode="stop" style="flex:1;justify-content:center;">${xt(g.lang,"modeStop")}</button>
              </div>
            </div>
          </div>
        </div>

        <div class="section-bar"><span class="section-bar__title">${xt(g.lang,"petActionsHeading")}</span></div>
        <div class="pet-actions">
          ${[["stand","actStand"],["sit","actSit"],["wave","actWave"],["mambo","actMambo"],["stretch","actStretch"],["sleep","actSleep"]].map(([M,y])=>`<button type="button" class="pet-btn ${m.action===M?"is-active":""}" data-pet-act="${M}">${xt(g.lang,y)}</button>`).join("")}
          <button type="button" class="pet-btn" id="btn-head-pat">🐾 ${xt(g.lang,"actPet")}</button>
        </div>

        <div class="section-bar"><span class="section-bar__title">${xt(g.lang,"actuatorsHeading")}</span></div>
        <div class="actuators-row">
          <div class="switch-tile">
            <span>${xt(g.lang,"ledLabel")}</span>
            <button type="button" class="toggle ${m.ledOn?"is-on":""}" id="tgl-led" aria-label="${xt(g.lang,"ledLabel")}" aria-pressed="${m.ledOn}"></button>
          </div>
          <div class="switch-tile">
            <span>${xt(g.lang,"buzzerLabel")}</span>
            <button type="button" class="pet-btn" id="tgl-buzzer">${xt(g.lang,g.simConfig.buzzerAudio?"buzzerPreview":"buzzerMuted")}</button>
          </div>
        </div>
        <div class="slider-row" style="margin-top:10px;">
          <div class="slider-row__head"><span>${xt(g.lang,"pitchLabel")}</span><span id="val-pitch">${m.pitchDeg}°</span></div>
          <input type="range" min="-18" max="18" value="${m.pitchDeg}" class="slider" id="rng-pitch" />
        </div>

        <div class="kbd-strip">
          <span><span class="kbd">WASD</span> 移动</span>
          <span><span class="kbd">Space</span> 急停</span>
          <span><span class="kbd">N</span> 夜/昼</span>
          <span><span class="kbd">V</span> 视锥</span>
          <span><span class="kbd">C</span> 跟随</span>
        </div>
      `:`
      ${w}
      <div class="section-bar" style="margin-top:10px;"><span class="section-bar__title">${xt(g.lang,"visionHeading")}</span></div>
      <div class="vision-panel">
        <div class="seg" style="width:100%;">
          <button type="button" class="seg__btn ${d.mode==="auto"?"is-active":""}" data-vmode="auto" style="flex:1;justify-content:center;">${xt(g.lang,"detectModeAuto")}</button>
          <button type="button" class="seg__btn ${d.mode==="B"?"is-active":""}" data-vmode="B" style="flex:1;justify-content:center;">${xt(g.lang,"detectModeFast")}</button>
          <button type="button" class="seg__btn ${d.mode==="C"?"is-active":""}" data-vmode="C" style="flex:1;justify-content:center;">${xt(g.lang,"detectModePrecision")}</button>
        </div>
        <div class="vision-model-note">
          ${g.lang==="zh"?`
            <div><strong>自动</strong><span>亮度低于 0.20 使用高精度；明亮时优先快速，结果不可靠则在后续帧切换。</span></div>
            <div><strong>快速</strong><span>原图直接检测，速度优先。</span></div>
            <div><strong>高精度</strong><span>原图 + 75% 增强图分别检测，融合结果。</span></div>
            <small>显示置信度 ≥ 80% · 亮度范围 0–1</small>`:`
            <div><strong>Auto</strong><span>Precision below 0.20 brightness; fast in bright scenes, with fallback on subsequent frames.</span></div>
            <div><strong>Fast</strong><span>Detection on raw frames.</span></div>
            <div><strong>Precision</strong><span>Detect raw and 75% enhanced frames, then fuse.</span></div>
            <small>Display confidence ≥ 80% · Brightness 0–1</small>`}
        </div>
        <div class="vision-btn-row">
          <button type="button" class="btn-primary" id="btn-toggle-live">
            ${d.live?xt(g.lang,"liveOnBtn"):xt(g.lang,"liveOffBtn")}
          </button>
          <button type="button" class="pet-btn" id="btn-detect-fpv">${xt(g.lang,"singleDetectBtn")}</button>
          <button type="button" class="pet-btn" id="btn-save-fpv">${xt(g.lang,"saveFpvBtn")}</button>
        </div>
        <div class="vision-summary" id="vision-summary">
          ${d.summaryText?`<strong>${ln(d.lastModeLabel||"ONNX")}</strong>${d.provider?` · <strong>${ln(d.provider)} · ${d.lastElapsedMs}ms</strong>`:""} · ${ln(d.summaryText)}`:g.lang==="zh"?"进入仿真后自动在后台 Web Worker（WebGPU 优先）连续实时检测，不卡顿 3D 画面。":"Continuous off-thread Worker detection (WebGPU-first) runs automatically in #arena."}
        </div>
        <button type="button" class="btn-deploy-wb" data-open-wb="#detection" style="width:100%;">${xt(g.lang,"openVisionBtn")}</button>
      </div>

      <div class="section-bar">
        <span class="section-bar__title">${xt(g.lang,"serialHeading")}</span>
        <button type="button" class="term-btn" id="btn-clear-serial" style="background:#edeae0;color:var(--ink);">${xt(g.lang,"clearBtn")}</button>
      </div>
      <div class="terminal">
        <div class="serial-log" id="serial-log">${Fh()}</div>
      </div>
    `}function u(){var D;const m=kc(g.lang),d=hl(g.lang),w=d[g.stepIdx],M=document.getElementById("lesson-card"),y=g.partDetailId?`part:${g.partDetailId}`:w.id==="arena"?`step:arena:${g.arenaTab}`:`step:${w.id}`,U=M.dataset.viewKey===y&&((D=M.querySelector(".lesson__body"))==null?void 0:D.scrollTop)||0;if(g.partDetailId){const B=m.find(O=>O.id===g.partDetailId);if(B){const O=d[B.step-1]||w;M.dataset.viewKey=y,M.innerHTML=`
          <div class="lesson__body">
            <div class="partview__top">
              <button type="button" class="pill-back" id="btn-part-back">${xt(g.lang,"backToStep",{n:w.num,short:w.short})}</button>
              <span class="kbd">${xt(g.lang,"escBadge")}</span>
            </div>
            <div class="lesson__kicker">${B.category}</div>
            <h2 class="lesson__title">${B.name}</h2>
            <p class="lesson__intro" style="margin-top:10px;">${B.desc}</p>
            <div class="section-bar"><span class="section-bar__title">${xt(g.lang,"specsHeading")}</span></div>
            <div class="tile-list">
              ${B.specs.map(I=>`<div class="spec-row"><span class="spec-row__k">${I.k}</span><span class="spec-row__v">${I.v}</span></div>`).join("")}
            </div>
            ${w.id==="parts"?`<div class="note-box">${xt(g.lang,"fittedInStep",{n:O.num,short:O.short})}</div>`:""}
          </div>
        `,document.getElementById("btn-part-back").onclick=()=>{g.partDetailId=null,g.hoveredPartId=null,i.frameCamera(w.id==="parts"?"mat":g.exploded?"separated":"bench",null,w.id),u()};return}}let T="";if(w.id==="parts")T=`
        <p class="lesson__intro">${w.intro}</p>
        <div class="section-bar">
          <span class="section-bar__title">${xt(g.lang,"partsHeading")}</span>
          <span class="section-bar__count">${m.length} 项</span>
        </div>
        <div class="tile-list">
          ${m.map(B=>`
              <button type="button" class="need-chip" data-part-open="${B.id}" data-part-hover="${B.id}">
                <span class="qty-pill">${B.qty}</span>
                <span class="bom-row__name">${B.name}</span>
              </button>`).join("")}
        </div>
        ${w.note?`<div class="note-box">${w.note}</div>`:""}
      `;else if(w.id==="arena")T=f();else if(w.id==="deploy"){const B=g.lang==="zh",O=g.deploy.status==="running",I=g.deploy.status==="done";T=`
        <p class="lesson__intro">${w.intro}</p>
        <div class="deploy-actions-bar">
          <button type="button" class="btn-primary" id="btn-run-deploy" ${O?"disabled":""}>
            ${O?xt(g.lang,"deployingBtn"):I?xt(g.lang,"deployedBtn"):xt(g.lang,"deployBtn")}
          </button>
          <button type="button" class="btn-deploy-wb ${I?"is-ready":""}" data-open-wb="#detection">${xt(g.lang,"enterWorkbench")}</button>
        </div>

        <div class="section-bar"><span class="section-bar__title">${xt(g.lang,"deployFeaturesHeading")}</span></div>
        <div class="feature-grid">
          ${Vh.map(z=>`
            <a href="./workbench/${z.hash}" data-open-wb="${z.hash}" class="feature-card">
              <div class="feature-card__body">
                <div class="feature-card__head">
                  <span class="feature-card__title">${B?z.titleZh:z.titleEn}</span>
                  <span class="feature-card__badge">${B?z.badgeZh:z.badgeEn}</span>
                </div>
                <div class="feature-card__desc">${B?z.descZh:z.descEn}</div>
              </div>
              <span class="feature-card__arrow">→</span>
            </a>`).join("")}
        </div>

        <div class="section-bar"><span class="section-bar__title">${xt(g.lang,"deployModelsHeading")}</span></div>
        <div class="tile-list">
          ${ts.map(z=>{const V=g.deploy.models[z.file]||{state:"pending",sizeMB:null},q=V.state==="checking"?"is-checking":V.state==="ready"?"is-ready":V.state==="missing"?"is-missing":"",G=V.state==="checking"?xt(g.lang,"modelChecking"):V.state==="ready"?V.sizeMB?`${xt(g.lang,"modelReady")} · ${V.sizeMB} MB`:xt(g.lang,"modelReady"):V.state==="missing"?xt(g.lang,"modelMissing"):xt(g.lang,"modelPending");return`
              <div class="model-row">
                <div class="model-row__meta">
                  <div class="model-row__file">${z.file}</div>
                  <div class="model-row__desc">${B?`${z.roleZh} · ${z.descZh}`:`${z.roleEn} · ${z.descEn}`}</div>
                </div>
                <span class="model-status ${q}">${G}</span>
              </div>`}).join("")}
        </div>

        <div class="section-bar"><span class="section-bar__title">${xt(g.lang,"deployLogHeading")}</span></div>
        <div class="terminal">
          <div class="serial-log" id="deploy-log">${Bh()}</div>
        </div>
      `}else{const B=(w.need||[]).map(O=>m.find(I=>I.id===O)).filter(Boolean);T=`
        <p class="lesson__intro">${w.intro}</p>
        <div class="section-bar"><span class="section-bar__title">${xt(g.lang,"modulesHeading")}</span></div>
        <div class="tile-list">
          ${B.map(O=>`
              <button type="button" class="need-chip" data-part-open="${O.id}" data-part-hover="${O.id}">
                <span class="qty-pill">${O.qty}</span>
                <span class="bom-row__name">${O.name}</span>
              </button>`).join("")}
        </div>
        ${w.pins?`
          <div class="section-bar">
            <span class="section-bar__title">${xt(g.lang,"pinMapHeading")}</span>
          </div>
          <div class="tile-list">
            ${w.pins.map(O=>`
                <button type="button" class="pin-row" data-wire-hover="${O.id}" aria-pressed="false">
                  <span class="pin-row__label">${O.label}</span>
                  <span class="pin-badge">${O.pin}</span>
                </button>`).join("")}
          </div>`:""}
        ${w.highlights?`
          <div class="section-bar"><span class="section-bar__title">${xt(g.lang,"highlightsHeading")}</span></div>
          <div class="highlight-list">
            ${w.highlights.map((O,I)=>`
                <div class="highlight-row">
                  <span class="highlight-dot">${I+1}</span>
                  <span>${O}</span>
                </div>`).join("")}
          </div>`:""}
        ${w.note?`<div class="note-box">${w.note}</div>`:""}
      `}const C=d[g.stepIdx+1];M.dataset.viewKey=y,M.innerHTML=`
      <div class="lesson__head">
        <div class="badge-circle badge-circle--lg">${w.num}</div>
        <div>
          <div class="lesson__kicker">${w.kicker}</div>
          <h1 class="lesson__title">${w.title}</h1>
        </div>
      </div>
      <div class="lesson__body">${T}</div>
      <div class="lesson__foot">
        <button type="button" class="btn-ghost" id="btn-prev-step" ${g.stepIdx===0?"disabled":""}>${xt(g.lang,"backBtn")}</button>
        ${C?`<button type="button" class="btn-primary" id="btn-next-step">${xt(g.lang,"nextPrefix")}${C.short} →</button>`:`<button type="button" class="btn-primary" data-open-wb="#detection">${xt(g.lang,"enterWorkbench")}</button>`}
      </div>
    `;const L=M.querySelector(".lesson__body");L&&U>0&&(L.scrollTop=U);const b=document.getElementById("serial-log");b&&(b.scrollTop=b.scrollHeight);const S=document.getElementById("deploy-log");S&&(S.scrollTop=S.scrollHeight),p(w),w.id==="arena"&&e.updateFpvCardState()}function p(m){const d=document.getElementById("lesson-card");d.querySelectorAll("[data-open-wb]").forEach(C=>{C.onclick=L=>{L.preventDefault(),r(C.dataset.openWb||"#detection")}}),d.querySelectorAll("[data-part-open]").forEach(C=>{C.onclick=()=>{g.partDetailId=C.dataset.partOpen,g.hoveredPartId=C.dataset.partOpen,i.frameCamera("bench",g.partDetailId),u()}}),d.querySelectorAll("[data-part-hover]").forEach(C=>{C.onmouseenter=()=>{g.hoveredPartId=C.dataset.partHover},C.onmouseleave=()=>{g.partDetailId||(g.hoveredPartId=null)}});let w=null;const M=[...d.querySelectorAll("[data-wire-hover]")];function y(C){C&&g.exploded&&(g.exploded=!1,i.frameCamera("bench",null,m.id),c()),C&&(g.isPlaying||g.animPhase<1)&&(g.isPlaying=!1,g.animPhase=1,c()),g.hoveredWireId=C,M.forEach(L=>L.setAttribute("aria-pressed",String(L.dataset.wireHover===C)))}M.forEach(C=>{C.onmouseenter=()=>y(C.dataset.wireHover),C.onmouseleave=()=>y(w),C.onclick=()=>{w=w===C.dataset.wireHover?null:C.dataset.wireHover,y(w)},C.onfocus=()=>y(C.dataset.wireHover),C.onblur=()=>y(w)});const U=document.getElementById("btn-run-deploy");if(U&&(U.onclick=()=>Nv({onUpdate:C=>{C&&(c(),h()),u()}})),m.id==="arena"){d.querySelectorAll("[data-arena-tab]").forEach(q=>{q.onclick=()=>{const G=q.dataset.arenaTab;g.arenaTab!==G&&(g.arenaTab=G,u())}}),d.querySelectorAll("[data-vmode]").forEach(q=>{q.onclick=()=>{g.vision.mode=q.dataset.vmode,e.invalidateScene(!0),g.vision.mode==="C"?(g.vision.view="enhanced",e.scheduleEnhancedRefresh(!0)):g.vision.mode==="B"&&(g.vision.view="raw"),Ce(`FPV mode -> ${g.vision.mode}`),o(),g.vision.live&&e.triggerLiveLoop()}});const C=document.getElementById("btn-toggle-live");C&&(C.onclick=()=>{g.vision.live=!g.vision.live,Ce(`Live FPV detection -> ${g.vision.live?"ON":"PAUSED"}`),o(),g.vision.live?e.triggerLiveLoop():e.stopLiveLoop()});const L=document.getElementById("btn-detect-fpv");L&&(L.onclick=()=>e.requestManualDetect());const b=document.getElementById("btn-save-fpv");b&&(b.onclick=()=>e.saveFpvSnapshot());const S=(q,G)=>{if(q==="stop"){g.drive.mode="stop",g.drive.dpad={throttle:0,turn:0},Ce("EMERGENCY STOP"),o();return}G&&(g.drive.mode="manual"),g.drive.dpad=G?{throttle:q==="up"?1:q==="down"?-1:0,turn:q==="left"?1:q==="right"?-1:0}:{throttle:0,turn:0}};d.querySelectorAll("[data-dpad]").forEach(q=>{const G=q.dataset.dpad;q.onpointerdown=ut=>{ut.preventDefault(),S(G,!0)},q.onpointerup=()=>S(G,!1),q.onpointerleave=()=>S(G,!1),q.onpointercancel=()=>S(G,!1)});const D=document.getElementById("rng-speed");D&&(D.oninput=()=>{g.drive.speedPct=Number(D.value),document.getElementById("val-speed").textContent=`${g.drive.speedPct}%`});const B=document.getElementById("rng-pitch");B&&(B.oninput=()=>{g.drive.pitchDeg=Number(B.value),document.getElementById("val-pitch").textContent=`${g.drive.pitchDeg}°`}),d.querySelectorAll("[data-mode]").forEach(q=>{q.onclick=()=>{g.drive.mode=q.dataset.mode,g.drive.mode==="auto"?(t.reset(),Ce("Mode -> AUTO (Obstacle avoider active)","ok")):Ce(`Mode -> ${Tr(g.drive.mode,g.lang)}`),o()}}),d.querySelectorAll("[data-pet-act]").forEach(q=>{q.onclick=()=>{const G=q.dataset.petAct;g.drive.mode="manual",g.drive.action=G,g.drive.mood=G==="mambo"?"mambo":G==="sleep"?"sleep":"happy",G==="mambo"?Nh(g.simConfig.buzzerAudio):$r(g.simConfig.buzzerAudio),Ce(`Pet Action -> ${G.toUpperCase()}`,"ok"),o()}});const O=document.getElementById("btn-head-pat");O&&(O.onclick=()=>{g.drive.patStartedAt=performance.now(),$r(g.simConfig.buzzerAudio),Ce("Head touch · ears perk and tail wag","ok"),o()});const I=document.getElementById("tgl-led");I&&(I.onclick=()=>{g.drive.ledOn=!g.drive.ledOn,Ce(`Collar LED: ${g.drive.ledOn?"ON":"OFF"}`),o()});const z=document.getElementById("tgl-buzzer");z&&(z.onclick=()=>{g.drive.buzzerUntil=performance.now()+850,Ih(g.simConfig.buzzerAudio,.52),Ce(g.simConfig.buzzerAudio?"Buzzer preview":"Buzzer preview · visual only"),o()});const V=document.getElementById("btn-clear-serial");V&&(V.onclick=()=>{g.drive.serialLines=[];const q=document.getElementById("serial-log");q&&(q.innerHTML="")})}document.getElementById("btn-prev-step").onclick=()=>n(g.stepIdx-1);const T=document.getElementById("btn-next-step");T&&(T.onclick=()=>n(g.stepIdx+1))}function v(){const m=document.getElementById("modal-root");if(!g.settingsOpen&&!g.flowModalOpen){m.innerHTML="";return}if(g.settingsOpen)m.innerHTML=`
        <div class="modal-backdrop" id="modal-bg">
          <div class="modal-card">
            <div class="modal-head">
              <div class="modal-title">${xt(g.lang,"settingsTitle")}</div>
              <button type="button" class="icon-pill icon-pill--sq" id="btn-close-modal">✕</button>
            </div>
            <div class="section-bar"><span class="section-bar__title">${xt(g.lang,"connectLabel")}</span></div>
            <div class="seg" style="width:100%;">
              <button type="button" class="seg__btn ${g.simConfig.target==="sim"?"is-active":""}" data-target="sim" style="flex:1;justify-content:center;">${xt(g.lang,"simPill")}</button>
              <button type="button" class="seg__btn ${g.simConfig.target==="real"?"is-active":""}" data-target="real" style="flex:1;justify-content:center;">${xt(g.lang,"realPill")}</button>
            </div>
            <p style="font-size:13px;color:var(--muted);margin:8px 0 12px;">
              ${g.simConfig.target==="sim"?xt(g.lang,"connectSimDesc"):xt(g.lang,"connectRealDesc")}
            </p>
            <div class="section-bar"><span class="section-bar__title">${xt(g.lang,"displaySoundHeading")}</span></div>
            <div class="tile-list">
              <div class="switch-tile"><span>${xt(g.lang,"optNight")}</span><button type="button" class="toggle ${g.nightMode?"is-on":""}" id="set-night"></button></div>
              <div class="switch-tile"><span>${xt(g.lang,"optBuzzer")}</span><button type="button" class="toggle ${g.simConfig.buzzerAudio?"is-on":""}" id="set-buzzer"></button></div>
              <div class="switch-tile"><span>${xt(g.lang,"optBeam")}</span><button type="button" class="toggle ${g.simConfig.showBeam?"is-on":""}" id="set-beam"></button></div>
              <div class="switch-tile"><span>${xt(g.lang,"optChase")}</span><button type="button" class="toggle ${g.simConfig.chaseCam?"is-on":""}" id="set-chase"></button></div>
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:16px;">
              <button type="button" class="btn-ghost" id="btn-reset-sim">${xt(g.lang,"resetSimBtn")}</button>
              <button type="button" class="btn-primary" id="btn-apply-settings">${xt(g.lang,"applyBtn")}</button>
            </div>
          </div>
        </div>
      `,m.querySelectorAll("[data-target]").forEach(d=>{d.onclick=()=>{g.simConfig.target=d.dataset.target,v()}}),document.getElementById("set-night").onclick=()=>{g.nightMode=!g.nightMode,v()},document.getElementById("set-buzzer").onclick=()=>{g.simConfig.buzzerAudio=!g.simConfig.buzzerAudio,v()},document.getElementById("set-beam").onclick=()=>{g.simConfig.showBeam=!g.simConfig.showBeam,v()},document.getElementById("set-chase").onclick=()=>{g.simConfig.chaseCam=!g.simConfig.chaseCam,v()},document.getElementById("btn-reset-sim").onclick=()=>{i.dog.root.position.set(0,0,0),i.dog.root.rotation.set(0,0,0),t.reset(),Ce("Simulation pose reset to origin"),g.settingsOpen=!1,v()},document.getElementById("btn-close-modal").onclick=document.getElementById("btn-apply-settings").onclick=()=>{Vn(),g.settingsOpen=!1,v(),c()},document.getElementById("modal-bg").onclick=d=>{d.target.id==="modal-bg"&&(g.settingsOpen=!1,v())};else if(g.flowModalOpen){const d=Fr.find(y=>y.id===g.selectedFlowId)||Fr[1],w=g.drive.mode==="auto"?t.activeNode:null,M=g.lang==="zh";m.innerHTML=`
        <div class="modal-backdrop" id="modal-bg">
          <div class="modal-card modal-card--wide">
            <div class="modal-head">
              <div>
                <span class="modal-title">${xt(g.lang,"flowModalTitle")}</span>
                <span style="margin-left:10px;font-size:13px;color:var(--muted);">${xt(g.lang,"flowModalSub")}</span>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <span style="font-size:12.5px;color:var(--muted);">${xt(g.lang,"flowPickHint")}</span>
                <button type="button" class="icon-pill icon-pill--sq" id="btn-close-modal">✕</button>
              </div>
            </div>
            <div class="flow-svg-box" id="flow-modal-svg">${Iv(w,g.selectedFlowId,g.lang,!1)}</div>
            <div class="flow-detail-grid">
              <div class="card" style="padding:12px 14px;">
                <span class="qty-pill" style="background:var(--yellow);color:var(--yellow-ink);">${d.type.toUpperCase()}</span>
                <h3 style="margin:8px 0 6px;color:var(--ink);">${M?d.labelZh:d.labelEn}</h3>
                <p style="margin:0;font-size:13.5px;color:var(--ink-soft);">${M?d.descZh:d.descEn}</p>
              </div>
              <div class="terminal">
                <div class="terminal__bar"><span>${xt(g.lang,"flowCodeCaption")}</span></div>
                <pre class="terminal__pre"><code>${ln(d.code)}</code></pre>
              </div>
            </div>
          </div>
        </div>
      `,m.querySelectorAll("[data-flow-id]").forEach(y=>{y.onclick=()=>{g.selectedFlowId=y.dataset.flowId,v()}}),document.getElementById("btn-close-modal").onclick=()=>{g.flowModalOpen=!1,v()},document.getElementById("modal-bg").onclick=y=>{y.target.id==="modal-bg"&&(g.flowModalOpen=!1,v())}}}function _(){a(),c(),h(),u(),v()}return{renderTopbar:a,renderBenchOverlays:c,renderTimeline:h,renderLessonCard:u,renderModals:v,renderAll:_,syncArenaControlsDom:o,toggleSeparated:l}}Oh();const Ov=document.getElementById("app");Ov.innerHTML=`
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
`;const ce=_v(document.getElementById("canvas-wrap"),document.getElementById("label-layer")),kh=new $h,Ne=Rv({workbench:ce});let Ve;function Fv(){g.activeView="platform";const i=document.getElementById("platform-workspace"),t=document.getElementById("workbench-pane");i&&(i.hidden=!1),t&&(t.hidden=!0),Ve.renderTopbar(),Ne.updateFpvCardState(),Re()==="arena"&&g.vision.live&&(Ne.invalidateScene(!0),Ne.triggerLiveLoop())}function Bv(i="#detection"){g.activeView="workbench",g.workbenchHash=i,Ne.stopLiveLoop();const t=document.getElementById("platform-workspace"),e=document.getElementById("workbench-pane"),n=document.getElementById("workbench-frame");if(t&&(t.hidden=!0),e&&(e.hidden=!1),n)if(!n.dataset.loaded)n.src=`./workbench/?embed=1${i}`,n.dataset.loaded="1";else try{n.contentWindow&&n.contentWindow.location.hash!==i&&(n.contentWindow.location.hash=i)}catch{n.src=`./workbench/?embed=1${i}`}Ve.renderTopbar()}function za(i,t=!0){g.activeView==="workbench"&&(g.activeView="platform",document.getElementById("platform-workspace").hidden=!1,document.getElementById("workbench-pane").hidden=!0);const e=Math.max(0,Math.min(ss.length-1,i));g.stepIdx=e,g.partDetailId=null,g.hoveredPartId=null,g.hoveredWireId=null,g.exploded=!1;const n=ss[e].id,s=e>=1&&e<=3;t&&s?(g.isPlaying=!0,g.animPhase=0):(g.isPlaying=!1,g.animPhase=1),n!=="arena"?Ne.stopLiveLoop():Ne.invalidateScene(!0),t&&n==="arena"&&(g.drive.mode="manual",g.drive.action="stand",g.drive.mood="happy",$r(g.simConfig.buzzerAudio));const r=ss[e].hash;window.location.hash!==r&&(window.location.hash=r);const o=n==="arena",a=n==="parts";ce.setMode(o),ce.frameCamera(a?"mat":o?"arena":"bench",null,n,!1),Ve.renderAll(),o&&g.vision.live&&Ne.triggerLiveLoop()}Ve=Uv({workbench:ce,autoController:kh,vision:Ne,goToStep:za,openPlatform:Fv,openWorkbench:Bv});Ce("Hakimi Vision 3D Simulator ready","ok");Ce("Simulated motion control · Inference: Browser ONNX");Ce("Virtual camera and scene lighting ready","ok");document.getElementById("fpv-tab-raw").onclick=()=>{g.vision.view="raw",Ne.updateFpvCardState()};document.getElementById("fpv-tab-enh").onclick=()=>{g.vision.view="enhanced",Ne.updateFpvCardState(),Ne.scheduleEnhancedRefresh(!0)};document.getElementById("btn-fpv-quick-detect").onclick=()=>{g.vision.live=!g.vision.live,Ce(`Live FPV detection -> ${g.vision.live?"ON":"PAUSED"}`),Ve.syncArenaControlsDom(),g.vision.live?Ne.triggerLiveLoop():Ne.stopLiveLoop()};window.addEventListener("hashchange",()=>{if(window.location.hash===ss[g.stepIdx].hash)return;const i=g.stepIdx;Oh(),i!==g.stepIdx&&g.stepIdx>=1&&g.stepIdx<=3&&(g.isPlaying=!0,g.animPhase=0);const t=Re();t!=="arena"?Ne.stopLiveLoop():Ne.invalidateScene(!0);const e=t==="arena",n=t==="parts";ce.setMode(e),ce.frameCamera(n?"mat":e?"arena":"bench",null,t,!1),Ve.renderAll(),e&&g.vision.live&&Ne.triggerLiveLoop()});window.addEventListener("keydown",i=>{if(g.activeView==="workbench"||i.target.tagName==="INPUT"||i.target.tagName==="TEXTAREA")return;const t=i.key.toLowerCase();if(i.key==="Escape"){if(g.settingsOpen||g.flowModalOpen){g.settingsOpen=!1,g.flowModalOpen=!1,Ve.renderModals();return}if(g.partDetailId){g.partDetailId=null,g.hoveredPartId=null,ce.frameCamera(Re()==="parts"?"mat":g.exploded?"separated":"bench",null,Re()),Ve.renderLessonCard();return}}if(Re()!=="arena"){i.key==="ArrowRight"?za(g.stepIdx+1):i.key==="ArrowLeft"?za(g.stepIdx-1):t==="e"&&g.stepIdx>=1&&Ve.toggleSeparated();return}t==="n"?(g.nightMode=!g.nightMode,Vn(),Ne.invalidateScene(!0),Ve.renderBenchOverlays(),g.vision.live&&Ne.triggerLiveLoop()):t==="w"||i.key==="ArrowUp"?(g.drive.mode="manual",g.drive.keys.up=!0):t==="s"||i.key==="ArrowDown"?(g.drive.mode="manual",g.drive.keys.down=!0):t==="a"||i.key==="ArrowLeft"?(g.drive.mode="manual",g.drive.keys.left=!0):t==="d"||i.key==="ArrowRight"?(g.drive.mode="manual",g.drive.keys.right=!0):i.code==="Space"?(i.preventDefault(),g.drive.mode="stop",Ce("EMERGENCY STOP"),Ve.syncArenaControlsDom()):t==="l"?(g.drive.ledOn=!g.drive.ledOn,Ve.syncArenaControlsDom()):t==="m"?(g.drive.mode="manual",g.drive.action="mambo",g.drive.mood="mambo",Nh(g.simConfig.buzzerAudio),Ce("Pet Action -> MAMBO!","ok"),Ve.syncArenaControlsDom()):t==="c"&&(g.simConfig.chaseCam=!g.simConfig.chaseCam,ce.updateChaseCamera(g.simConfig.chaseCam,!0),Vn(),Ve.renderBenchOverlays())});window.addEventListener("keyup",i=>{const t=i.key.toLowerCase();(t==="w"||i.key==="ArrowUp")&&(g.drive.keys.up=!1),(t==="s"||i.key==="ArrowDown")&&(g.drive.keys.down=!1),(t==="a"||i.key==="ArrowLeft")&&(g.drive.keys.left=!1),(t==="d"||i.key==="ArrowRight")&&(g.drive.keys.right=!1)});function kv(){g.drive.dpad={throttle:0,turn:0},g.drive.keys={up:!1,down:!1,left:!1,right:!1}}window.addEventListener("pointerup",()=>{g.drive.dpad={throttle:0,turn:0}});window.addEventListener("blur",kv);document.getElementById("label-layer").addEventListener("click",i=>{const t=i.target.closest("[data-part-id]");t&&(g.partDetailId=t.dataset.partId,g.hoveredPartId=t.dataset.partId,Ve.renderLessonCard())});const al=Re(),ll=al==="arena",zv=al==="parts";ce.setMode(ll);ce.frameCamera(zv?"mat":ll?"arena":"bench",null,al,!0);Ve.renderAll();ll&&g.vision.live&&Ne.triggerLiveLoop();let Bc=performance.now(),Er=0,Go=0;const Hv=Fa.map(i=>({kind:i.r?"cylinder":"box",x:i.x,z:i.z,w:i.w||4,d:i.d||4,r:i.r||4,rot:i.rot||0,color:i.color||"#d49a5a"}));function zh(i){var f,u;requestAnimationFrame(zh);const t=Math.min(.05,(i-Bc)/1e3);if(Bc=i,g.activeView==="workbench")return;Er+=t;const e=Re(),n=e==="arena",s=e==="deploy",r=e==="parts";if(g.isPlaying){const p=e==="electronics"?3.8:2.8;g.animPhase+=t/p*g.playSpeed,g.animPhase>=1&&(g.animPhase=1,g.isPlaying=!1,Ve.renderBenchOverlays())}else g.animPhase=1;const o=document.getElementById("bench-progress"),a=document.getElementById("bench-progress-fill");o&&a&&(o.classList.toggle("is-visible",g.isPlaying),a.style.width=`${Math.round(g.animPhase*100)}%`);const l=Math.min(4,g.stepIdx+1),c=ce.dog.applyBuildState({stepNum:l,isMatLayout:r,separated:g.exploded&&!n&&!r,explodeAmt:g.exploded&&!n&&!r?1:0,highlightPartId:g.hoveredPartId,highlightWireId:g.hoveredWireId,animPhase:Math.min(1,g.animPhase),isPlaying:g.isPlaying,shellXray:!n&&g.shellXray,isArena:n,dt:t}),h=document.getElementById("lesson-card");if(h&&h.querySelectorAll(".pin-row").forEach(v=>{v.classList.toggle("is-animating",g.isPlaying&&v.dataset.wireHover===c.activeAutoWireId)}),!r&&!g.exploded){let p=0,v=0,_=0,m="stand",d="happy",w=!1;if(n){const L=ce.measureDistanceCm(0),b=ce.measureDistanceCm(Math.PI/4),S=ce.measureDistanceCm(-Math.PI/4);if(g.drive.frontDistCm=L,g.drive.mode==="auto"){const D=kh.step(t,{frontDistCm:L,leftDistCm:b,rightDistCm:S});p=D.throttle,v=D.turn,_=D.headYawDeg,m=D.action,d=D.mood,w=D.ledAlert||g.drive.ledOn,D.beep&&(g.drive.buzzerUntil=performance.now()+420,Ih(g.simConfig.buzzerAudio),Ce(D.statusText,"warn"))}else g.drive.mode==="manual"?(p=(g.drive.keys.up?1:0)-(g.drive.keys.down?1:0)+g.drive.dpad.throttle,v=(g.drive.keys.left?1:0)-(g.drive.keys.right?1:0)+g.drive.dpad.turn,p=Math.max(-1,Math.min(1,p)),v=Math.max(-1,Math.min(1,v)),m=g.drive.action,d=g.drive.mood,w=g.drive.ledOn):(m="stand",d="alert",w=!0);if(Math.abs(v)>.02&&(ce.dog.root.rotation.y+=v*t*2.1*(.5+g.drive.speedPct/100)),Math.abs(p)>.02){const D=p*t*14*(.4+g.drive.speedPct/120),B=ce.dog.root.rotation.y,O=ce.dog.root.position.x+Math.sin(B)*D,I=ce.dog.root.position.z+Math.cos(B)*D;ce.checkCollision(O,I)||(ce.dog.root.position.x=O,ce.dog.root.position.z=I)}ce.dog.setBeamVisible(g.simConfig.showBeam,L),xv(document.getElementById("minimap-canvas"),{dogX:ce.dog.root.position.x,dogZ:ce.dog.root.position.z,dogYaw:ce.dog.root.rotation.y,obstacles:Hv,arenaHalfSize:bi})}else ce.dog.setBeamVisible(!1),s&&(_=Math.sin(Er*.9)*18);ce.dog.setFovVisible(g.stepIdx>=3,!0,n&&g.simConfig.chaseCam);const M=Xh({action:m,time:e==="electronics"?0:Er,moveThrottle:p,moveTurn:v,speedPct:g.drive.speedPct,pitchDeg:n?g.drive.pitchDeg:0,headYawDeg:_});if(!n&&c.stepSelfTestPose&&(typeof c.stepSelfTestPose.headYaw=="number"&&(M.headYaw=c.stepSelfTestPose.headYaw),typeof c.stepSelfTestPose.tailWag=="number"&&(M.tailWag=c.stepSelfTestPose.tailWag),typeof c.stepSelfTestPose.flex=="number"))for(const L of["fl","fr","rl","rr"])M.joints[L].hipRad+=c.stepSelfTestPose.flex,M.joints[L].kneeRad-=c.stepSelfTestPose.flex*1.4;const y=performance.now(),U=(y-g.drive.patStartedAt)/1250,T=n&&U<1;if(T){const L=Math.sin(U*Math.PI);M.headPitch-=.29*L,M.headYaw+=.14*L,M.earWiggle+=Math.sin(U*Math.PI*4)*.25*L,M.tailWag+=Math.sin(U*Math.PI*9)*.68*L}ce.dog.applyPose(M,t,e==="electronics"),n&&ce.updateChaseCamera(g.simConfig.chaseCam),(u=(f=ce.dog).syncWires)==null||u.call(f,t),ce.dog.setLedState(!!c.stepSelfTestLed||w,n),ce.dog.setBuzzerFeedback(n&&y<g.drive.buzzerUntil,y),g.drive.gaitLabel=M.gaitLabel,g.drive.mood=d;const C=T?U<.15:Er%4.2>4.02;if(ce.dog.oledFace.draw(T?"pet":d,C),n&&Ne.tickFpv(t),Go+=t,n&&Go>.1){Go=0;const L=document.getElementById("hud-dist"),b=document.getElementById("hud-gait"),S=document.getElementById("hud-mode"),D=document.getElementById("hud-target");L&&(L.textContent=`${g.drive.frontDistCm.toFixed(1)} cm`,L.classList.toggle("is-alert",g.drive.frontDistCm<24)),b&&(b.textContent=Wo(g.drive.gaitLabel,g.lang)),S&&(S.textContent=Tr(g.drive.mode,g.lang)),D&&(D.textContent=g.vision.lastTargetLabel)}}else ce.dog.setBeamVisible(!1),ce.dog.setFovVisible(!1,!1),ce.dog.oledFace.draw("happy",!1);ce.render(t),ce.syncMatLabels(kc(g.lang),r&&!g.partDetailId,g.hoveredPartId)}requestAnimationFrame(zh);
