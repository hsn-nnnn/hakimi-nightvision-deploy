(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const io={zh:{brand:"哈基米视觉平台",subtitlePrefix:"夜间视觉系统",subtitleText:"载体仿真 · 浏览器推理 · 工作台",switchWorkbench:"哈基米工作台 →",navPlatform:"载体与仿真",navHardware:"硬件载体",navDeploy:"算法部署",navArena:"3D 仿真",timelinePrev:"上一阶段",timelineNext:"下一阶段",flowCodeCaption:"仿真逻辑 · 伪代码",navWorkbench:"哈基米工作台",arenaTabVision:"视觉检测",arenaTabControl:"机械狗操控",workbenchTitle:"3D 硬件装配台",arenaTitle:"3D 夜间仿真竞技场",arenaTitleDay:"3D 桌面仿真竞技场",deployTitle:"夜间视觉 · 算法部署台",simPill:"3D 仿真器",realPill:"硬件接口设想",playTitle:"播放 / 暂停装配动画",speedTitle:"切换播放速度",explodeTitle:"爆炸视图 / 复原 (E)",xrayTitle:"外壳透视 X-Ray (X)",fovTitle:"视觉视锥体 (V)",chaseTitle:"跟随视角 (C)",nightTitle:"切换夜间 / 白天光照 (N)",flowTitle:"打开自主决策流程图",backBtn:"← 上一步",nextPrefix:"下一步：",enterWorkbench:"进入哈基米工作台 →",backToStep:"← 返回第 {n} 步 · {short}",escBadge:"Esc",specsHeading:"核心参数",fittedInStep:"集成于第 {n} 步 · {short}",modulesHeading:"包含模块",highlightsHeading:"架构说明",pinMapHeading:"ESP32 总线与引脚映射",flowMiniTitle:"决策流程图",flowAutoOff:"自动巡航未开启",flowModalTitle:"机械狗自主决策逻辑",flowModalSub:"视觉感知与测距避障并行",flowPickHint:"点击节点查看逻辑说明",hudDistance:"前方距离",hudGait:"当前步态",hudMode:"运行模式",hudTarget:"识别目标",driveHeading:"运动控制",speedLabel:"速度",modeLabel:"模式",modeManual:"手动",modeAuto:"自动",modeStop:"急停",nightModeBtn:"夜间",dayModeBtn:"白天",visionHeading:"夜间视觉检测联动",detectModeFast:"快速",detectModeAuto:"自动",detectModePrecision:"高精度",liveOnBtn:"实时检测: 运行中",liveOffBtn:"开启实时检测",singleDetectBtn:"单帧检测",saveFpvBtn:"保存 PNG",fpvTitle:"哈基米第一视角",fpvRaw:"原图",fpvEnhanced:"增强",fpvQuickDetect:"暂停实时",fpvQuickResume:"开启实时",petActionsHeading:"哈基米 互动动作",actStand:"站立",actSit:"坐下",actWave:"招手",actMambo:"曼波舞",actStretch:"伸懒腰",actSleep:"趴下睡觉",actPet:"摸头杀",openVisionBtn:"进入哈基米工作台（完整功能） →",actuatorsHeading:"外设与姿态",ledLabel:"项圈 LED",buzzerLabel:"蜂鸣器",buzzerPreview:"试听",buzzerMuted:"看提示",pitchLabel:"俯仰角",serialHeading:"视觉与仿真日志",clearBtn:"清空",settingsTitle:"仿真与显示设置",connectLabel:"仿真目标",connectSimDesc:"纯软件模式：在 3D 桌面夜间场景中实时取景并调用本地 ONNX 模型推理，无需任何硬件。",connectRealDesc:"实物接口为概念预留。当前演示的运动、传感器与控制逻辑都在浏览器内运行。",displaySoundHeading:"显示与音效",optBuzzer:"通过浏览器扬声器播放蜂鸣器提示音",optBeam:"显示模拟超声波探测范围",optFov:"显示头部夜间视觉摄像头视锥",optNight:"3D 仿真默认启用夜间暗光环境",optChase:"3D 相机自动跟随机械狗移动",resetSimBtn:"重置仿真位置",applyBtn:"应用设置",stepLabel:"阶段 {n} / 6",partsHeading:"全车硬件模块",deployFeaturesHeading:"哈基米工作台能力",deployModelsHeading:"本地 ONNX 模型清单",deployLogHeading:"模型检查日志",deployBtn:"检查模型文件",deployingBtn:"正在检查…",deployedBtn:"重新检查",modelPending:"待校验",modelChecking:"校验中…",modelReady:"可访问",modelMissing:"未找到"},en:{brand:"HAKIMI VISION",subtitlePrefix:"NIGHT VISION SYSTEM",subtitleText:"Simulated carrier · Browser inference · Workbench",switchWorkbench:"Workbench →",navPlatform:"Robot & 3D Sim",navHardware:"Hardware",navDeploy:"Deploy",navArena:"3D Arena",timelinePrev:"Previous stage",timelineNext:"Next stage",flowCodeCaption:"Browser simulation · Pseudocode",navWorkbench:"Workbench",arenaTabVision:"Vision",arenaTabControl:"Controls",workbenchTitle:"3D ASSEMBLY BENCH",arenaTitle:"3D NIGHT ARENA",arenaTitleDay:"3D TEST ARENA",deployTitle:"VISION DEPLOYMENT",simPill:"3D Simulator",realPill:"Future hardware interface",playTitle:"Play / Pause assembly animation",speedTitle:"Playback speed",explodeTitle:"Separate / reassemble modules (E)",xrayTitle:"Shell X-Ray (X)",fovTitle:"Camera FOV cone (V)",chaseTitle:"Chase view (C)",nightTitle:"Toggle Night / Day lighting (N)",flowTitle:"Open autonomous decision flowchart",backBtn:"← Back",nextPrefix:"Next: ",enterWorkbench:"Open Hakimi Workbench →",backToStep:"← Back to step {n} · {short}",escBadge:"Esc",specsHeading:"SPECS",fittedInStep:"Integrated in step {n} · {short}",modulesHeading:"MODULES",highlightsHeading:"HIGHLIGHTS",pinMapHeading:"ESP32 BUS & PIN MAP",flowMiniTitle:"PROGRAM FLOW",flowAutoOff:"Auto is off",flowModalTitle:"HOW THE PET DECIDES",flowModalSub:"Obstacle avoider & pet state machine",flowPickHint:"Pick a box to see its code",hudDistance:"DISTANCE",hudGait:"GAIT",hudMode:"MODE",hudTarget:"DETECTED",driveHeading:"DRIVE",speedLabel:"Speed",modeLabel:"Mode",modeManual:"Manual",modeAuto:"Auto",modeStop:"Stop",nightModeBtn:"Night",dayModeBtn:"Day",visionHeading:"NIGHT VISION DETECTION",detectModeFast:"Fast",detectModeAuto:"Auto",detectModePrecision:"Precision",liveOnBtn:"Live: Running",liveOffBtn:"Start Live",singleDetectBtn:"Detect Once",saveFpvBtn:"Save PNG",fpvTitle:"Hakimi FPV Camera",fpvRaw:"Raw",fpvEnhanced:"Enhanced",fpvQuickDetect:"Pause Live",fpvQuickResume:"Resume Live",petActionsHeading:"HAKIMI PET ACTIONS",actStand:"Stand",actSit:"Sit",actWave:"Wave",actMambo:"Mambo",actStretch:"Stretch",actSleep:"Sleep",actPet:"Head Pat",openVisionBtn:"Open Hakimi Workbench (Full) →",actuatorsHeading:"ACTUATORS & POSTURE",ledLabel:"Collar LED",buzzerLabel:"Buzzer",buzzerPreview:"Play",buzzerMuted:"Show",pitchLabel:"Pitch",serialHeading:"VISION & SIMULATION LOG",clearBtn:"Clear",settingsTitle:"SETTINGS",connectLabel:"SIMULATION TARGET",connectSimDesc:"Software-only mode: real-time 3D night FPV capture with local ONNX inference, no hardware required.",connectRealDesc:"Hardware integration is a concept. Motion, sensors, and control currently run in the browser.",displaySoundHeading:"DISPLAY & SOUND",optBuzzer:"Play the buzzer through the speakers",optBeam:"Show the simulated ultrasonic sensing range",optFov:"Show the night vision camera FOV cone",optNight:"Use night lighting by default in 3D arena",optChase:"Camera follows the robot dog",resetSimBtn:"Reset simulation",applyBtn:"Apply",stepLabel:"STAGE {n} OF 6",partsHeading:"HARDWARE MODULES",deployFeaturesHeading:"WORKBENCH CAPABILITIES",deployModelsHeading:"LOCAL ONNX MODELS",deployLogHeading:"MODEL CHECK LOG",deployBtn:"Check Model Files",deployingBtn:"Checking…",deployedBtn:"Check Again",modelPending:"Pending",modelChecking:"Checking…",modelReady:"Accessible",modelMissing:"Missing"}};function xe(i,e,t={}){let s=(io[i]||io.zh)[e]??io.zh[e]??e;for(const[r,o]of Object.entries(t))s=s.replaceAll(`{${r}}`,String(o));return s}function Xo(i,e){return e==="zh"&&{STAND:"站立",TURN:"转向",TROT:"小跑",SIT:"坐下",WAVE:"招手",MAMBO:"曼波舞",STRETCH:"伸懒腰",SLEEP:"趴睡"}[i]||i}function Tr(i,e){return e==="zh"?{manual:"手动",auto:"自动巡航",stop:"急停"}[i]||i:i.toUpperCase()}function Hh(i){const e={parts:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="3" y="6" width="30" height="24" rx="3" fill="#317660"/><path d="M9 12h18M9 18h18M9 24h18" stroke="#9ad4bf" stroke-width="1.2"/><rect x="7" y="10" width="7" height="5" rx="1" fill="#f6c047"/><rect x="17" y="10" width="9" height="5" rx="1" fill="#1e3a5c"/><circle cx="22" cy="22" r="3" fill="#e5e7eb"/></svg>',chassis:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="7" y="11" width="22" height="10" rx="3" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.6"/><rect x="6" y="13" width="24" height="2.4" rx="1" fill="#f6c047"/><path d="M11 21l-2.5 7M15 21l1.5 7M21 21l-1.5 7M25 21l2.5 7" stroke="#1e3a5c" stroke-width="2.2" stroke-linecap="round"/></svg>',controller:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="9" width="28" height="18" rx="2.5" fill="#1d232f"/><rect x="16" y="12" width="11" height="12" rx="1.5" fill="#c8d0dc"/><path d="M7 13v10h3v-7h3v7" fill="none" stroke="#e8be54" stroke-width="1.5"/><path d="M7 10h22M7 26h22" stroke="#e8be54" stroke-width="2" stroke-dasharray="2 2"/></svg>',electronics:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="9" width="28" height="18" rx="2.5" fill="#1d232f"/><rect x="16" y="12" width="11" height="12" rx="1.5" fill="#c8d0dc"/><path d="M7 13v10h3v-7h3v7" fill="none" stroke="#e8be54" stroke-width="1.5"/><path d="M7 10h22M7 26h22" stroke="#e8be54" stroke-width="2" stroke-dasharray="2 2"/></svg>',vision:'<svg viewBox="0 0 36 36" width="28" height="28"><path d="M9 12l3-5 4 4h4l4-4 3 5v13a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3z" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.5"/><rect x="11.5" y="14" width="13" height="8" rx="1.5" fill="#09111e"/><path d="M13.5 18a2 2 0 0 1 2.8 0M19.7 18a2 2 0 0 1 2.8 0" stroke="#fdd062" stroke-width="1.6" stroke-linecap="round"/><circle cx="18" cy="10" r="3.4" fill="#1e3a5c" stroke="#fdd062" stroke-width="1.2"/><circle cx="18" cy="10" r="1.4" fill="#38bdf8"/></svg>',arena:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="8" y="13" width="20" height="10" rx="4" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.5"/><rect x="12" y="12" width="12" height="3" rx="1.5" fill="#f6c047"/><path d="M12 23l-2 6M24 23l2 6M14 13l-1-5 4 3M22 13l1-5-4 3" stroke="#1e3a5c" stroke-width="2.2" stroke-linecap="round"/><circle cx="18" cy="10" r="1.7" fill="#1f9a78"/></svg>',deploy:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="6" width="28" height="24" rx="4" fill="#13203a"/><path d="M9 13V9h4M23 9h4v4M27 23v4h-4M13 27H9v-4" fill="none" stroke="#fdd062" stroke-width="2" stroke-linecap="round"/><rect x="13" y="13" width="10" height="10" rx="2" fill="none" stroke="#6ee7b7" stroke-width="1.8"/><circle cx="18" cy="18" r="2.2" fill="#fdd062"/></svg>'};return e[i]||e.chassis}function kc(i="zh"){const e=i==="zh";return[{id:"camera",qty:"1×",step:4,category:e?"夜间视觉核心":"NIGHT VISION",name:e?"夜间广角视觉摄像头模组（IR 补光）":"Wide-angle night vision camera (IR ring)",matLabel:e?"夜间视觉摄像头":"Night vision cam",desc:e?"3D 概念中，额头安装广角相机和四颗补光灯。真实近红外补光需要选用能响应相应波长的相机。当前仿真由虚拟相机取景，工作台支持本机摄像头或上传素材。":"The concept shows a wide-angle camera with four illuminators. Real near-IR needs a compatible sensor and optics. The simulation uses a virtual camera, and the Workbench accepts local camera input or files.",specs:[{k:e?"光学镜头":"OPTICS",v:e?"广角镜头，具体型号待选":"Wide-angle lens, model to be selected"},{k:e?"辅助照明":"ILLUMINATION",v:e?"4× 补光灯（概念造型）":"4× illuminators (concept)"},{k:e?"推理后端":"PIPELINE",v:e?"U-Net 低光增强 + YOLO 双路检测":"U-Net + two-pass YOLO fusion"}]},{id:"chassis",qty:"1×",step:2,category:e?"结构件":"STRUCTURE",name:e?"机身底板与铜柱框架（参考设计）":"Chassis deck and brass standoffs (reference design)",matLabel:e?"机身底板与铜柱":"Chassis & standoffs",desc:e?"3D 模型演示底板、八根铜柱以及髋关节和电控模块的位置。":"The model shows the deck, eight standoffs, and mounting locations for the hip joints and electronics.",specs:[{k:e?"仿真底板尺寸（长 × 宽 × 厚）":"SIMULATED DECK (L × W × T)",v:"138 × 82 × 3.4 mm"},{k:e?"候选材料":"MATERIAL OPTIONS",v:e?"PLA+ 或亚克力，待结构验证":"PLA+ or acrylic, pending structural checks"},{k:e?"铜柱规格":"STANDOFFS",v:e?"仿真 8 根，高 18 mm":"8 standoffs, 18 mm tall in the model"}]},{id:"servos_hip",qty:"4×",step:2,category:e?"执行器":"ACTUATORS",name:e?"MG90S 金属齿舵机（髋关节 ×4）":"MG90S metal-gear servos (4× hip)",matLabel:e?"4× 髋关节舵机":"4× hip MG90S",desc:e?"负责四条腿前后摆动的高扭矩金属齿舵机，对称安装于底板四角。":"Metal-gear 9g servos driving fore-aft hip swing at all four corners.",specs:[{k:e?"工作电压":"VOLTAGE",v:"4.8 V (TowerPro)"},{k:e?"堵转扭矩":"TORQUE",v:"1.8 kgf·cm @ 4.8 V"},{k:e?"供电核算":"CURRENT BUDGET",v:e?"按实际批次和负载测量":"Measure for actual units and loads"}]},{id:"legs",qty:"4套",step:2,category:e?"连杆机构":"LINKAGE",name:e?"2-DOF 四足连杆 + 4× 膝舵机 + 防滑脚垫":"4× 2-DOF leg links + knee servos + paws",matLabel:e?"4× 腿部连杆与膝舵机":"4× leg links & knees",desc:e?"2-DOF 平面连杆腿（大腿 42 mm、小腿 46 mm），采用肘式向后构型搭配硅胶脚垫。连杆长度为仿真参数。":"Planar 2-DOF legs (42 mm thigh, 46 mm shin) with silicone paw pads. Link lengths are simulation parameters.",specs:[{k:e?"连杆长度":"LINK LENGTHS",v:"L1 = 42 mm · L2 = 46 mm"},{k:e?"仿真摆动幅度":"SIMULATED SWING",v:"±24 mm"},{k:e?"自由度":"DOF",v:"8-DOF (2 per leg)"}]},{id:"driver",qty:"1×",step:3,category:e?"核心电路":"ELECTRONICS",name:e?"PCA9685 16 路 I2C 舵机驱动板":"PCA9685 16-ch I2C PWM servo driver",matLabel:"PCA9685 驱动板",desc:e?"主控通过 I²C 配置 PCA9685。芯片能输出 16 路 12 位 PWM，频率共用，各路脉宽可调。设计用其中 8 路，频率按舵机规格设定。":"The MCU configures a shared PWM frequency over I²C. Each of the 16 outputs has independent 12-bit pulse control. Eight outputs are assigned to the servos.",specs:[{k:e?"I2C 地址":"I2C ADDRESS",v:"0x40 (default)"},{k:e?"舵机供电 (V+)":"SERVO RAIL",v:e?"外部供电，按舵机规格选压":"External supply sized for the servos"},{k:e?"逻辑供电 (VCC)":"LOGIC SUPPLY",v:"3.3 V"},{k:e?"通道分配":"CHANNELS",v:"CH0–CH7"}]},{id:"controller",qty:"1×",step:3,category:e?"无线主控":"WIRELESS MCU",name:e?"ESP32 DevKit V1（Wi-Fi / BLE 控制端）":"ESP32 DevKit V1 (Wi-Fi / BLE)",matLabel:"ESP32-WROOM-32",desc:e?"硬件设想中，ESP32 负责步态控制、外设和 Wi‑Fi 通信。当前视觉算法在浏览器运行，实体相机及视频传输链路待选型。":"The proposed ESP32 handles motion, peripherals, and Wi-Fi communication. ONNX inference runs in the browser. Hardware camera and streaming interfaces are TBD.",specs:[{k:"MCU",v:"ESP32-WROOM-32 (up to 240 MHz, dual-core)"},{k:"WIRELESS",v:"Wi-Fi 802.11 b/g/n + BLE"},{k:"I2C",v:"GPIO22 (SCL) · GPIO21 (SDA)"},{k:e?"视觉算力位置":"CV INFERENCE",v:e?"上位机 / 浏览器 ONNX":"Host / Browser ONNX"}]},{id:"power",qty:"1套",step:3,category:e?"电源管理":"POWER",name:e?"2S 电池组与稳压供电（参考设计）":"2S battery and regulated supplies (reference design)",matLabel:e?"电池盒与 5V 降压":"Battery & 5V buck",desc:e?"电池包需要与电芯规格匹配的 2S 保护和充电方案。舵机电源与主控电源分支供电并共地。稳压器选型需要核算同时起动、堵转电流、发热和低电量时的压差。":"Use pack protection and charging matched to the cells. Servo and controller supply branches share ground. Size regulators for concurrent start/stall current, heat, and low-battery voltage headroom.",specs:[{k:e?"输入":"INPUT",v:e?"典型 2S 为 7.4 V 标称、8.4 V 满充（以电芯规格为准）":"Typical 2S: 7.4 V nominal, 8.4 V charged; check cell specs"},{k:e?"输出":"OUTPUT",v:e?"按开发板与舵机规格选定，容量待核算":"Check board and servo ratings; current budget TBD"}]},{id:"wires",qty:"1束",step:3,category:e?"线束":"WIRING",name:e?"I2C 共享总线与传感器排线束":"Shared I2C bus & sensor harness",matLabel:e?"总线与信号排线":"Signal harness",desc:e?"OLED 与 PCA9685 并联共用 I2C 总线，传感器与电源独立分色走线。":"Color-coded harness linking the shared I2C bus, sensors, and regulated 5 V rail.",specs:[{k:e?"线规":"GAUGE",v:e?"电源线按电流、压降和接头额定值选定":"Size power wiring for current, voltage drop, and connector ratings"}]},{id:"oled",qty:"1×",step:4,category:e?"交互屏幕":"DISPLAY",name:e?"0.96 寸 SSD1306 OLED 表情屏":'0.96" SSD1306 OLED faceplate',matLabel:e?'0.96" OLED 表情屏':'0.96" OLED face',desc:e?"128×64 OLED 屏幕与 PCA9685 共用 I2C 总线，实时显示眨眼、开心、警觉等表情状态。":"128×64 I2C OLED rendering live blinking, happy, alert, and sleep faces.",specs:[{k:e?"分辨率":"RESOLUTION",v:"128 × 64 px"},{k:e?"I2C 地址":"I2C ADDRESS",v:e?"0x3C 或 0x3D，视模块配置":"0x3C or 0x3D, depending on module"}]},{id:"ultrasonic",qty:"1×",step:4,category:e?"环境测距":"SENSOR",name:e?"HC-SR04 超声波测距模块":"HC-SR04 ultrasonic sensor",matLabel:e?"HC-SR04 超声波":"HC-SR04 nose",desc:e?"常见 5 V 版 HC-SR04 通过测量回波脉宽估算距离。接 ESP32 前需转换 Echo 电平。浏览器用射线求交模拟前方距离。":"The common 5 V HC-SR04 estimates distance from echo pulse width. Shift Echo to 3.3 V logic before connecting to an ESP32. The browser simulates distance with a raycast.",specs:[{k:e?"模块标称测距范围":"MODULE SPECIFIED RANGE",v:"2 – 400 cm"}]},{id:"touch",qty:"1×",step:4,category:e?"人机交互":"INTERACTION",name:e?"TTP223 头顶电容触摸模块":"TTP223 capacitive touch pad",matLabel:e?"TTP223 触摸传感器":"TTP223 touch",desc:e?"用于感知摸头互动，触发开心表情、摇尾等反馈；不参与视觉识别或避障。实物触摸电路尚未接入，仿真可通过「摸头杀」按钮体验。":"Detects a pat for expression and tail-wag feedback, not vision or avoidance. The physical circuit is not connected; the simulation offers a Pet action.",specs:[{k:e?"信号":"OUTPUT",v:e?"3.3 V 供电，选直接高有效模式":"3.3 V supply, configure direct active-high mode"}]},{id:"audio_led",qty:"1组",step:4,category:e?"声光反馈":"FEEDBACK",name:e?"有源蜂鸣器 + 项圈状态 LED":"Active buzzer + collar LED",matLabel:e?"蜂鸣器与项圈 LED":"Buzzer & LED",desc:e?"用于开机提示音、避障警报与状态灯指示。":"Provides startup chimes, obstacle alerts, and visual status.",specs:[{k:e?"蜂鸣器":"BUZZER",v:e?"按器件额定电压供电，GPIO 经驱动控制":"Supply per buzzer rating; GPIO controls a driver"}]}]}const ss=[{id:"parts",num:"01",hash:"#parts"},{id:"chassis",num:"02",hash:"#chassis"},{id:"electronics",num:"03",hash:"#electronics"},{id:"vision",num:"04",hash:"#vision"},{id:"deploy",num:"05",hash:"#deploy"},{id:"arena",num:"06",hash:"#arena"}],Vh=[{id:"detection",hash:"#detection",badgeZh:"物体识别",badgeEn:"Detection",titleZh:"目标检测",titleEn:"Object Detection",descZh:"支持照片、视频与摄像头实时检测，内置亮度自动路由与双路融合策略。",descEn:"Photo, video, and live camera detection with adaptive routing and dual-branch fusion."},{id:"scan",hash:"#scan",badgeZh:"OCR 导出",badgeEn:"OCR",titleZh:"文字扫描",titleEn:"Text Scan",descZh:"支持原图/增强图识别、框选旋转与 TXT / 可编辑 Word 文档导出。",descEn:"Text recognition with optional low-light pre-enhancement, crop/rotate, and TXT/DOCX export."},{id:"photo",hash:"#photo",badgeZh:"离线增强",badgeEn:"Offline",titleZh:"照片增强",titleEn:"Photo Enhance",descZh:"暗光照片一键提亮，支持强度调节、场景模式、局部框选增强与前后对比导出。",descEn:"Low-light enhancement with strength slider, scene modes, region selection, and before/after compare."},{id:"video",hash:"#video",badgeZh:"逐帧处理",badgeEn:"Frame-by-frame",titleZh:"视频增强",titleEn:"Video Enhance",descZh:"逐帧提亮暗光视频，处理完成后支持同步对比播放与保存导出。",descEn:"Frame-by-frame dark video enhancement with synchronized playback comparison and export."},{id:"camera",hash:"#camera",badgeZh:"实时取景",badgeEn:"Live",titleZh:"实时取景",titleEn:"Live Camera",descZh:"实时低光取景增强，支持增强画面拍照与录像保存。",descEn:"Real-time low-light viewfinder enhancement with photo capture and video recording."}],es=[{file:"B_original_finetuned.onnx",roleZh:"快速目标检测模型",roleEn:"Fast Detector",descZh:"原图微调 YOLO 检测器 · 640×640",descEn:"Original-image fine-tuned YOLO · 640×640"},{file:"C_mixed_finetuned.onnx",roleZh:"高精度目标检测模型",roleEn:"Precision Detector",descZh:"增强混合微调 YOLO 检测器 · 640×640",descEn:"Mixed-enhanced fine-tuned YOLO · 640×640"},{file:"best_unet.onnx",roleZh:"静态低光增强网络",roleEn:"Photo / Detection Enhancer",descZh:"轻量化 U-Net 校正场 · 256×256",descEn:"Lightweight U-Net correction field · 256×256"},{file:"nightvision_live.onnx",roleZh:"实时取景增强网络",roleEn:"Live Stream Enhancer",descZh:"面向视频与摄像头的实时低光增强权重",descEn:"Live enhancement weights for video & camera"}];function hl(i="zh"){const e=i==="zh";return[{id:"parts",num:"01",hash:"#parts",short:e?"零件总览":"Parts",kicker:e?"硬件清单 · 阶段 1 / 6":"HARDWARE · STAGE 1 OF 6",title:e?"概念载体硬件总览":"HARDWARE OVERVIEW",intro:e?"绿色切割垫上平铺展示了哈基米夜间视觉载体的全部 12 个核心模块。悬停列表或点击 3D 标签即可定位查看参数。":"All 12 modules of the Hakimi night vision quadruped laid out on the cutting mat. Hover a row or click any 3D label to inspect specs.",note:e?"提示：无需逐项勾选或准备工具，本页用于快速了解硬件组成；点击右侧「下一步：机身四足」即可预览整机装配动画。":"No checklist required — hover or click any module to inspect specs, then proceed to assembly."},{id:"chassis",num:"02",hash:"#chassis",short:e?"机身四足":"Chassis",kicker:e?"硬件载体 · 阶段 2 / 6":"HARDWARE · STAGE 2 OF 6",title:e?"四足载体结构与舵机":"QUADRUPED CHASSIS & LEGS",intro:e?"模拟一个 8 自由度四足载体。每条腿有髋、膝两个主动关节，头、耳和尾部动作另作动画展示。":"A simulated quadruped has two actuated joints per leg, at hip and knee. Head, ear, and tail animations are separate.",need:["chassis","servos_hip","legs"],highlights:e?["仿真设定大腿 42 mm、小腿 46 mm。程序用平面两连杆逆运动学从目标足点求髋、膝角。","每条腿采用向后弯曲的关节构型，小跑时两组对角腿交替摆动。实体稳定性还需要实测。","播放可查看装配过程；爆炸视图沿装配轴线拉开零件，保留相对位置和朝向。"]:["The simulated thigh and shin are 42 mm and 46 mm. Planar two-link inverse kinematics computes the joint angles from a target foot position.","The knees use the backward-bending configuration. Diagonal leg pairs alternate at the trot. Real stability requires physical tests.","Use Play or Exploded view on the toolbar to inspect the mechanical assembly."]},{id:"electronics",num:"03",hash:"#electronics",short:e?"电控供电":"Electronics",kicker:e?"硬件载体 · 阶段 3 / 6":"HARDWARE · STAGE 3 OF 6",title:e?"ESP32 无线主控、驱动与供电":"ESP32, DRIVER & POWER",intro:e?"参考电控方案使用搭载 ESP32-WROOM-32 的开发板控制步态和外设，并通过 I²C 配置舵机驱动板。":"The reference design uses a board with ESP32-WROOM-32 for motion and I/O and configures the servo driver over I²C.",need:["driver","controller","power","wires"],pins:[{id:"wire_power",label:e?"2S 电池经保护和稳压，舵机与主控分支供电并共地":"Protected 2S pack, regulated servo and MCU branches, common ground",pin:"V+ / VIN / GND"},{id:"wire_i2c_driver",label:e?"PCA9685 逻辑 VCC 用 3.3 V，SCL 和 SDA 上拉到 3.3 V":"PCA9685 logic VCC and SCL/SDA pull-ups use 3.3 V",pin:"SCL GPIO22 · SDA GPIO21"},{id:"wire_i2c_oled",label:e?"选用兼容 3.3 V 逻辑的 OLED 与 PCA9685 并联共用 I²C":"Use a 3.3 V logic-compatible OLED on the shared I²C bus",pin:"VCC / GND / SCL / SDA"},{id:"wire_servos",label:e?"四条腿的髋、膝舵机分别接 PWM，V+ 来自外部舵机电源":"Hip and knee servo signals use PWM; V+ comes from the servo supply",pin:"CH0–CH7 · PWM / V+ / GND"},{id:"wire_us",label:e?"HC-SR04 经接口板转换 Trig / Echo 逻辑电平，再接 ESP32":"Level-shift the 5 V HC-SR04 Echo to 3.3 V logic before connecting the MCU",pin:"Trig GPIO18 · Echo GPIO19"},{id:"wire_touch",label:e?"TTP223 参考接法为 3.3 V 供电，输出送 GPIO4":"TTP223 reference wiring uses a 3.3 V supply and GPIO4 input",pin:"3V3 / GPIO4 / GND"},{id:"wire_buzzer",label:e?"GPIO25 经接口板低侧驱动控制 5 V 有源蜂鸣器":"GPIO25 controls a driver; supply the buzzer at its rated voltage",pin:"GPIO25 → driver"},{id:"wire_led",label:e?"项圈 LED 串联限流电阻。若沿用 GPIO2，需核对其启动电平":"Use a series resistor on the LED and verify boot strapping if using GPIO2",pin:"GPIO2 → R → LED"}],note:e?"悬停或点击接线条目，高亮对应引脚之间的走线。绿色接口板表示供电分配、电平转换和蜂鸣器驱动；实物需核对板型、保护电路及供电容量。":"Hover or click a wiring row to highlight its conceptual route. Head peripheral routes can be previewed before mounting. Real assembly requires the specific board pinout, regulator sizing, level shifting, drivers, and protection."},{id:"vision",num:"04",hash:"#vision",short:e?"头部视觉":"Vision",kicker:e?"感知系统 · 阶段 4 / 6":"PERCEPTION · STAGE 4 OF 6",title:e?"夜间视觉摄像头与头部感知":"NIGHT VISION CAMERA & HEAD",intro:e?"头部概念设计包含相机、补光灯、OLED 表情屏和超声波传感器。完成头部装配后保留少量外露接线，完整走线可在电控供电阶段查看。":"The concept shows a camera, illuminators, an OLED faceplate and an ultrasonic sensor. After mounting the head, a few exposed cables remain visible. Inspect the full harness in the electronics stage.",need:["camera","oled","ultrasonic","touch","audio_led"],highlights:e?["3D 画面由虚拟相机生成。工作台可在浏览器内对照片、视频和本机摄像头画面进行增强和检测。","摄像头前方的视锥始终显示，用于表示虚拟相机的观察方向和范围。","超声波模块用于测距。暗光增强和目标检测由浏览器处理相机画面。"]:["The simulation generates a virtual camera feed. The Workbench processes photos, videos and local camera frames in the browser.","The camera FOV remains visible to indicate its viewing direction and range.","Ultrasonic sensing measures distance. The browser enhances frames and runs object detection."]},{id:"deploy",num:"05",hash:"#deploy",short:e?"算法部署":"Deploy",kicker:e?"视觉算法 · 阶段 5 / 6":"DEPLOYMENT · STAGE 5 OF 6",title:e?"夜间视觉模型与功能":"NIGHT VISION MODELS & FEATURES",intro:e?"视觉模型已随网页发布，使用时自动加载。可选的模型文件检查用于确认 4 个 ONNX 文件是否可访问；无需先检查即可进入仿真或工作台。":"Models load on demand. The optional check verifies access to four ONNX files; the arena and workbench do not require it."},{id:"arena",num:"06",hash:"#arena",short:e?"3D 仿真":"3D Arena",kicker:e?"夜间仿真 · 阶段 6 / 6":"NIGHT SIM · STAGE 6 OF 6",title:e?"夜间桌面仿真与第一视角检测":"NIGHT ARENA & FPV DETECTION",intro:e?"模拟哈基米在暗光桌面漫游：开启头灯照亮前方目标，右下角实时输出狗头第一视角（FPV）画面，可直接调用本地 ONNX 夜间目标检测与低光增强算法。":"Explore a dark desk with the head lamp on, watch Hakimi’s live FPV camera, and run the deployed local ONNX night object detection & enhancement directly on the feed."}]}const Gh=[{id:"measure",labelZh:"超声波测距",labelEn:"Measure distance",type:"start",x:40,y:78,descZh:"浏览器用射线求交模拟前方距离。实物 HC-SR04 则用至少 10 µs 的 Trig 高电平触发，并用回波往返时间估算距离。",descEn:"The browser uses a raycast. A physical HC-SR04 is triggered by a high pulse of at least 10 µs and estimates distance from echo round-trip time.",code:"const frontDistCm = scene.raycastDistance(0);"},{id:"way_clear",labelZh:"前方畅通?",labelEn:"Way clear?",type:"decision",x:175,y:78,descZh:"仿真中，前方距离至少 24 cm 且未判定卡住时，进入前进状态。",descEn:"Clear means no obstacle closer than 24 cm (STOP_CM) and not stuck.",code:`if (d >= STOP_CM && !stuck) {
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
Gait_Turn(dir, 650);`}],mi=(i,e,t,n,s,r,o,a,l)=>({id:i,labelZh:e,labelEn:t,type:n,x:s,y:r,descZh:o,descEn:a,code:l}),En=(i,e,t)=>({...Gh.find(n=>n.id===i),x:e,y:t}),Fr=[mi("capture","虚拟相机取景","FPV capture","start",24,69,"虚拟狗头相机生成当前场景画面，送入独立视觉检测流程。","Virtual head camera captures current scene for independent inference.","workbench.renderFpvToCanvas(rawCanvas);"),mi("route","检测模式选择","Detection mode","decision",240,69,"手动选快速或高精度；自动模式根据亮度和近期检测结果选择路线。","Select fast or precision manually, or use brightness and recent detection results in auto mode.","client.run(rawCanvas, state.vision.mode, 0.8);"),mi("fast","原图快速检测","Fast raw detection","action",480,30,"原图送入微调 YOLO，快速输出候选框。","Raw image goes to the fine-tuned YOLO detector.","detect(rawFrame);"),mi("precision","增强 + 双路融合","Enhance + fuse","action",480,108,"U-Net 增强后，同一高精度检测器分别检测原图和增强图，逐类融合结果。","Enhance with U-Net, detect raw and enhanced frames, and merge boxes by class.","fuse(detect(raw), detect(enhanced));"),mi("display","显示类别与置信度","Display detections","action",740,69,"显示检测框、类别、置信度和耗时；识别结果只用于视觉展示，不直接控制行走。","Display boxes, classes and scores. Detections are presented separately from motion control.","drawFpvBoxes(overlayCanvas, result.boxes);"),mi("mode","运动模式选择","Motion mode","decision",24,276,"手动模式由方向控制，急停保持停止，自动巡航使用模拟测距。","Manual control, emergency stop, or autonomous raycast-based cruising.",'if (mode === "auto") autoController.step(dt, distances);'),mi("manual","手动控制 / 急停","Manual / stop","action",240,207,"方向键控制移动，急停时停止步态。","Direction input drives movement; emergency stop halts movement.",'if (mode === "stop") action = "stand";'),En("measure",240,276),En("way_clear",456,276),En("drive_on",672,207),En("stop_beep",672,276),En("stuck_check",888,276),En("back_off",1104,207),En("look_around",1104,276),En("room_to_turn",888,384),En("back_again",672,384),En("pick_clear_side",1104,384)],Gn=4.2,ks=4.6,Ts=1.2,so=Gn+ks-.15,Kt=6.2;function Wh(i,e,t=-1,n=Gn,s=ks){let r=i,o=e,a=Math.hypot(r,o);if(a<1e-5)r=-Ts,o=0,a=Ts;else if(a<Ts){const p=Ts/a;r*=p,o*=p,a=Ts}else if(a>so){const p=so/a;r*=p,o*=p,a=so}const l=Math.max(-1,Math.min(1,(a*a-n*n-s*s)/(2*n*s))),c=t*Math.acos(l),h=Math.atan2(-o,-r),u=Math.atan2(s*Math.sin(c),n+s*Math.cos(c));return{hipRad:h-u,kneeRad:c}}const dl=["fl","fr","rl","rr"],Ks={fl:{y:-Kt,z:.4},fr:{y:-Kt,z:.4},rl:{y:-Kt,z:-.4},rr:{y:-Kt,z:-.4}};function ul(i,e,t){return i+(e-i)*t}function Xh({action:i="stand",time:e=0,moveThrottle:t=0,moveTurn:n=0,speedPct:s=70,pitchDeg:r=0,headYawDeg:o=0}={}){const a=.45+s/100*1.15,l={fl:{...Ks.fl},fr:{...Ks.fr},rl:{...Ks.rl},rr:{...Ks.rr}};let c=Kt;const h=r*Math.PI/180;let u=h,f=0,p=0,v=0,_=Math.sin(e*4.5)*.25,m=0,d=o*Math.PI/180,w="STAND";if((Math.abs(t)>.05||Math.abs(n)>.05)&&i!=="sleep"){w=Math.abs(n)>Math.abs(t)?"TURN":"TROT";const C=e*8.5*a,L=2*t,b=1.6*n,S=1.65,D={fl:0,rr:0,fr:Math.PI,rl:Math.PI};for(const B of dl){const I=L+(B==="fl"||B==="rl"?b:-b),z=Math.max(-2.4,Math.min(2.4,I)),V=C+D[B],q=Math.sin(V),G=Math.max(0,Math.cos(V));l[B].z+=q*z,l[B].y+=G*S}c=Kt+Math.sin(C*2)*.22,f=Math.sin(C)*.045,_=Math.sin(e*12)*.55,v=Math.sin(C*2)*.1}else if(i==="sit")w="SIT",l.fl={y:-6.4,z:.7},l.fr={y:-6.4,z:.7},l.rl={y:-3.9,z:.8},l.rr={y:-3.9,z:.8},c=5.45,u-=.24,m=.16,_=Math.sin(e*6)*.45;else if(i==="wave")w="WAVE",l.fl={y:-6.2,z:.4},l.rl={y:-4.1,z:.7},l.rr={y:-4.1,z:.7},l.fr={y:-2.2+Math.sin(e*8.5)*.75,z:4.3},c=5.5,u-=.2,f=-.06,m=.14,v=Math.sin(e*8.5)*.16,_=Math.sin(e*9)*.65;else if(i==="mambo"){w="MAMBO";const C=e*9,L=Math.abs(Math.sin(C)),b=Math.sin(C*.5);l.fl={y:-Kt+Math.max(0,Math.sin(C))*1.2,z:.65*Math.cos(C)},l.fr={y:-Kt+Math.max(0,-Math.sin(C))*1.2,z:-.65*Math.cos(C)},l.rl={y:-Kt+Math.max(0,-Math.sin(C))*.95,z:-.4},l.rr={y:-Kt+Math.max(0,Math.sin(C))*.95,z:-.4},c=Kt-.35+L*.7,f=b*.12,u+=Math.sin(C)*.08,p=b*.12,v=Math.sin(C*2)*.28,_=Math.sin(C*1.5)*.85}else i==="stretch"?(w="STRETCH",l.fl={y:-3.2,z:2.9},l.fr={y:-3.2,z:2.9},l.rl={y:-6.5,z:-1.1},l.rr={y:-6.5,z:-1.1},c=5.1,u+=.26,m=-.18,_=Math.sin(e*3.5)*.35):i==="sleep"?(w="SLEEP",l.fl={y:-2.9,z:1.4},l.fr={y:-2.9,z:1.4},l.rl={y:-2.9,z:-.9},l.rr={y:-2.9,z:-.9},c=2.95+Math.sin(e*1.8)*.06,m=-.12,_=Math.sin(e*1.2)*.08):(c=Kt+Math.sin(e*2.2)*.12,v=Math.sin(e*1.7)*.05);const x=-.15,N={fl:4.8,fr:4.8,rl:-4.8,rr:-4.8},T={};for(const C of dl){let L=l[C].y,b=l[C].z;if(Math.abs(h)>1e-4){const S=N[C],D=x+L,B=S+b,O=Math.cos(h),I=Math.sin(h),z=x*O-S*I,V=x*I+S*O,q=D-z,G=B-V;L=q*O+G*I,b=-q*I+G*O}T[C]=Wh(L,b,-1)}return{joints:T,targets:l,bodyY:c,bodyPitch:u,bodyRoll:f,bodyYaw:p,earWiggle:v,tailWag:_,headPitch:m,headYaw:d,gaitLabel:w}}class $h{constructor(){this.reset()}reset(){this.state="MEASURE",this.timer=0,this.activeNode="measure",this.scanRightCm=120,this.scanLeftCm=120,this.turnDir=1,this.justTurned=!1,this.lastDist=100,this.stuckFrames=0,this.headYawDeg=0,this.action="stand",this.throttle=0,this.turn=0,this.ledAlert=!1,this.beep=!1,this.mood="happy",this.statusText="Measuring distance"}step(e,{frontDistCm:t,leftDistCm:n,rightDistCm:s}){this.timer+=e,this.beep=!1;const r=24,o=22;switch(this.state){case"MEASURE":{this.headYawDeg=0,this.activeNode="way_clear",t>=r&&this.stuckFrames<45?(this.state="TROT_ON",this.timer=0,this.throttle=.9,this.turn=0,this.justTurned=!1,this.ledAlert=!1,this.mood="happy",this.activeNode="drive_on",this.statusText=`Path clear (${t.toFixed(1)} cm) · Trotting`):(this.state="ALERT_STOP",this.timer=0,this.throttle=0,this.turn=0,this.ledAlert=!0,this.beep=!0,this.mood="alert",this.activeNode="stop_beep",this.statusText=`Obstacle at ${t.toFixed(1)} cm · Stop & alert`);break}case"TROT_ON":{this.headYawDeg=0,this.throttle=.9,this.turn=0,this.action="stand",this.activeNode="drive_on",this.mood="happy",Math.abs(t-this.lastDist)<.04?this.stuckFrames++:this.stuckFrames=0,this.lastDist=t,(t<r||this.stuckFrames>=45)&&(this.state="ALERT_STOP",this.timer=0,this.throttle=0,this.ledAlert=!0,this.beep=!0,this.mood="alert",this.activeNode="stop_beep",this.statusText=this.stuckFrames>=45?"Stuck detected · Backing off":`Obstacle at ${t.toFixed(1)} cm`);break}case"ALERT_STOP":{this.throttle=0,this.turn=0,this.activeNode=this.timer<.25?"stop_beep":"stuck_check",this.timer>=.45&&(this.stuckFrames>=45?(this.state="BACK_OFF",this.timer=0,this.stuckFrames=0,this.activeNode="back_off"):(this.state="LOOK_RIGHT",this.timer=0,this.activeNode="look_around"));break}case"BACK_OFF":{this.throttle=-.75,this.turn=0,this.headYawDeg=0,this.activeNode="back_off",this.statusText="Backing up safely",this.timer>=.65&&(this.throttle=0,this.state="LOOK_RIGHT",this.timer=0);break}case"LOOK_RIGHT":{this.throttle=0,this.headYawDeg=ul(0,-45,Math.min(1,this.timer/.35)),this.activeNode="look_around",this.statusText="Scanning right side...",this.timer>=.45&&(this.scanRightCm=s,this.state="LOOK_LEFT",this.timer=0);break}case"LOOK_LEFT":{this.throttle=0,this.headYawDeg=ul(-45,45,Math.min(1,this.timer/.45)),this.activeNode="look_around",this.statusText="Scanning left side...",this.timer>=.55&&(this.scanLeftCm=n,this.headYawDeg=0,this.state="DECIDE_TURN",this.timer=0,this.activeNode="room_to_turn");break}case"DECIDE_TURN":{this.activeNode="room_to_turn",Math.max(this.scanLeftCm,this.scanRightCm)<o?(this.state="BACK_OFF",this.timer=0,this.activeNode="back_again",this.statusText="Too tight · Backing up"):(this.justTurned?this.activeNode="same_way":(this.turnDir=this.scanLeftCm>=this.scanRightCm?1:-1,this.activeNode="pick_clear_side"),this.justTurned=!0,this.state="TURN",this.timer=0,this.statusText=`Left ${this.scanLeftCm.toFixed(0)} cm · Right ${this.scanRightCm.toFixed(0)} cm`);break}case"TURN":{this.throttle=0,this.turn=this.turnDir*.9,this.activeNode="do_turn",this.ledAlert=!1,this.mood="happy",this.timer>=.65&&(this.turn=0,this.state="MEASURE",this.timer=0);break}}return{action:this.action,throttle:this.throttle,turn:this.turn,headYawDeg:this.headYawDeg,ledAlert:this.ledAlert,beep:this.beep,mood:this.mood,activeNode:this.activeNode,statusText:this.statusText,scanLeftCm:this.scanLeftCm,scanRightCm:this.scanRightCm}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Va="170",rs={ROTATE:0,DOLLY:1,PAN:2},ts={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yh=0,fl=1,qh=2,zc=1,Hc=2,zn=3,di=0,Jt=1,fn=2,hi=0,os=1,pl=2,ml=3,gl=4,Zh=5,wi=100,Kh=101,jh=102,Jh=103,Qh=104,ed=200,td=201,nd=202,id=203,$o=204,Yo=205,sd=206,rd=207,od=208,ad=209,ld=210,cd=211,hd=212,dd=213,ud=214,qo=0,Zo=1,Ko=2,cs=3,jo=4,Jo=5,Qo=6,ea=7,Vc=0,fd=1,pd=2,$n=0,md=1,gd=2,vd=3,Gc=4,_d=5,xd=6,yd=7,Wc=300,hs=301,ds=302,ta=303,na=304,Yr=306,ia=1e3,Ti=1001,sa=1002,Sn=1003,Md=1004,js=1005,Cn=1006,ro=1007,Ai=1008,qn=1009,Xc=1010,$c=1011,Gs=1012,Ga=1013,Pi=1014,Wn=1015,qs=1016,Wa=1017,Xa=1018,us=1020,Yc=35902,qc=1021,Zc=1022,Mn=1023,Kc=1024,jc=1025,as=1026,fs=1027,Jc=1028,$a=1029,Qc=1030,Ya=1031,qa=1033,Ar=33776,Cr=33777,Pr=33778,Rr=33779,ra=35840,oa=35841,aa=35842,la=35843,ca=36196,ha=37492,da=37496,ua=37808,fa=37809,pa=37810,ma=37811,ga=37812,va=37813,_a=37814,xa=37815,ya=37816,Ma=37817,Sa=37818,ba=37819,wa=37820,Ea=37821,Dr=36492,Ta=36494,Aa=36495,eh=36283,Ca=36284,Pa=36285,Ra=36286,Sd=3200,bd=3201,th=0,wd=1,ci="",zt="srgb",vs="srgb-linear",qr="linear",_t="srgb",Ui=7680,vl=519,Ed=512,Td=513,Ad=514,nh=515,Cd=516,Pd=517,Rd=518,Dd=519,_l=35044,xl="300 es",Xn=2e3,Br=2001;class Ii{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lr=Math.PI/180,kr=180/Math.PI;function _s(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function Ot(i,e,t){return Math.max(e,Math.min(t,i))}function Ld(i,e){return(i%e+e)%e}function oo(i,e,t){return(1-t)*i+t*e}function As(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Id={DEG2RAD:Lr};class ce{constructor(e=0,t=0){ce.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class rt{constructor(e,t,n,s,r,o,a,l,c){rt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],v=n[8],_=s[0],m=s[3],d=s[6],w=s[1],M=s[4],x=s[7],N=s[2],T=s[5],C=s[8];return r[0]=o*_+a*w+l*N,r[3]=o*m+a*M+l*T,r[6]=o*d+a*x+l*C,r[1]=c*_+h*w+u*N,r[4]=c*m+h*M+u*T,r[7]=c*d+h*x+u*C,r[2]=f*_+p*w+v*N,r[5]=f*m+p*M+v*T,r[8]=f*d+p*x+v*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,v=t*u+n*f+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ao.makeScale(e,t)),this}rotate(e){return this.premultiply(ao.makeRotation(-e)),this}translate(e,t){return this.premultiply(ao.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ao=new rt;function ih(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nd(){const i=zr("canvas");return i.style.display="block",i}const yl={};function Fs(i){i in yl||(yl[i]=!0,console.warn(i))}function Ud(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Od(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Fd(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const dt={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===_t&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(i.r=ls(i.r),i.g=ls(i.g),i.b=ls(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ci?qr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ml=[.64,.33,.3,.6,.15,.06],Sl=[.2126,.7152,.0722],bl=[.3127,.329],wl=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),El=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);dt.define({[vs]:{primaries:Ml,whitePoint:bl,transfer:qr,toXYZ:wl,fromXYZ:El,luminanceCoefficients:Sl,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:Ml,whitePoint:bl,transfer:_t,toXYZ:wl,fromXYZ:El,luminanceCoefficients:Sl,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}});let Oi;class Bd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Oi===void 0&&(Oi=zr("canvas")),Oi.width=e.width,Oi.height=e.height;const n=Oi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Oi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=zr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yn(t[n]/255)*255):t[n]=Yn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kd=0;class sh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lo(s[o].image)):r.push(lo(s[o]))}else r=lo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function lo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zd=0;class Qt extends Ii{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,n=Ti,s=Ti,r=Cn,o=Ai,a=Mn,l=qn,c=Qt.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=_s(),this.name="",this.source=new sh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ia:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ia:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Wc;Qt.DEFAULT_ANISOTROPY=1;class yt{constructor(e=0,t=0,n=0,s=1){yt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],v=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,x=(p+1)/2,N=(d+1)/2,T=(h+f)/4,C=(u+_)/4,L=(v+m)/4;return M>x&&M>N?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=C/n):x>N?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=L/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=C/r,s=L/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-v)*(m-v)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-v)/w,this.y=(u-_)/w,this.z=(f-h)/w,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hd extends Ii{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Qt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new sh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends Hd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class rh extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vd extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],p=r[o+1],v=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=v,e[t+3]=_;return}if(u!==_||l!==f||c!==p||h!==v){let m=1-a;const d=l*f+c*p+h*v+u*_,w=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){const N=Math.sqrt(M),T=Math.atan2(N,d*w);m=Math.sin(m*T)/N,a=Math.sin(a*T)/N}const x=a*w;if(l=l*m+f*x,c=c*m+p*x,h=h*m+v*x,u=u*m+_*x,m===1-a){const N=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=N,c*=N,h*=N,u*=N}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],v=r[o+3];return e[t]=a*v+h*u+l*p-c*f,e[t+1]=l*v+h*f+c*u-a*p,e[t+2]=c*v+h*p+a*f-l*u,e[t+3]=h*v-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*v,this._y=c*p*u-f*h*v,this._z=c*h*v+f*p*u,this._w=c*h*u-f*p*v;break;case"YXZ":this._x=f*h*u+c*p*v,this._y=c*p*u-f*h*v,this._z=c*h*v-f*p*u,this._w=c*h*u+f*p*v;break;case"ZXY":this._x=f*h*u-c*p*v,this._y=c*p*u+f*h*v,this._z=c*h*v+f*p*u,this._w=c*h*u-f*p*v;break;case"ZYX":this._x=f*h*u-c*p*v,this._y=c*p*u+f*h*v,this._z=c*h*v-f*p*u,this._w=c*h*u+f*p*v;break;case"YZX":this._x=f*h*u+c*p*v,this._y=c*p*u+f*h*v,this._z=c*h*v-f*p*u,this._w=c*h*u-f*p*v;break;case"XZY":this._x=f*h*u-c*p*v,this._y=c*p*u-f*h*v,this._z=c*h*v+f*p*u,this._w=c*h*u+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(e=0,t=0,n=0){A.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return co.copy(this).projectOnVector(e),this.sub(co)}reflect(e){return this.sub(co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const co=new A,Tl=new Zn;class Kn{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Js.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(e.matrixWorld),this.union(Js)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cs),Qs.subVectors(this.max,Cs),Fi.subVectors(e.a,Cs),Bi.subVectors(e.b,Cs),ki.subVectors(e.c,Cs),ei.subVectors(Bi,Fi),ti.subVectors(ki,Bi),gi.subVectors(Fi,ki);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-gi.z,gi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,gi.z,0,-gi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-gi.y,gi.x,0];return!ho(t,Fi,Bi,ki,Qs)||(t=[1,0,0,0,1,0,0,0,1],!ho(t,Fi,Bi,ki,Qs))?!1:(er.crossVectors(ei,ti),t=[er.x,er.y,er.z],ho(t,Fi,Bi,ki,Qs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Nn=[new A,new A,new A,new A,new A,new A,new A,new A],vn=new A,Js=new Kn,Fi=new A,Bi=new A,ki=new A,ei=new A,ti=new A,gi=new A,Cs=new A,Qs=new A,er=new A,vi=new A;function ho(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vi.fromArray(i,r);const a=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=e.dot(vi),c=t.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Gd=new Kn,Ps=new A,uo=new A;class Zr{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Gd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ps.subVectors(e,this.center);const t=Ps.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ps,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ps.copy(e.center).add(uo)),this.expandByPoint(Ps.copy(e.center).sub(uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Un=new A,fo=new A,tr=new A,ni=new A,po=new A,nr=new A,mo=new A;class ps{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fo.copy(e).add(t).multiplyScalar(.5),tr.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(fo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(tr),a=ni.dot(this.direction),l=-ni.dot(tr),c=ni.lengthSq(),h=Math.abs(1-o*o);let u,f,p,v;if(h>0)if(u=o*l-a,f=o*a-l,v=r*h,u>=0)if(f>=-v)if(f<=v){const _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-v?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=v?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fo).addScaledVector(tr,f),p}intersectSphere(e,t){Un.subVectors(e.center,this.origin);const n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,s,r){po.subVectors(t,e),nr.subVectors(n,e),mo.crossVectors(po,nr);let o=this.direction.dot(mo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ni.subVectors(this.origin,e);const l=a*this.direction.dot(nr.crossVectors(ni,nr));if(l<0)return null;const c=a*this.direction.dot(po.cross(ni));if(c<0||l+c>o)return null;const h=-a*ni.dot(mo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mt{constructor(e,t,n,s,r,o,a,l,c,h,u,f,p,v,_,m){Mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,p,v,_,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,p,v,_,m){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=v,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/zi.setFromMatrixColumn(e,0).length(),r=1/zi.setFromMatrixColumn(e,1).length(),o=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,p=o*u,v=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+v*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=v+p*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*h,p=l*u,v=c*h,_=c*u;t[0]=f+_*a,t[4]=v*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-v,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*h,p=l*u,v=c*h,_=c*u;t[0]=f-_*a,t[4]=-o*u,t[8]=v+p*a,t[1]=p+v*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*h,p=o*u,v=a*h,_=a*u;t[0]=l*h,t[4]=v*c-p,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=p*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*c,v=a*l,_=a*c;t[0]=l*h,t[4]=_-f*u,t[8]=v*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+v,t[10]=f-_*u}else if(e.order==="XZY"){const f=o*l,p=o*c,v=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=o*h,t[9]=p*u-v,t[2]=v*u-p,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wd,e,Xd)}lookAt(e,t,n){const s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ii.crossVectors(n,rn),ii.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ii.crossVectors(n,rn)),ii.normalize(),ir.crossVectors(rn,ii),s[0]=ii.x,s[4]=ir.x,s[8]=rn.x,s[1]=ii.y,s[5]=ir.y,s[9]=rn.y,s[2]=ii.z,s[6]=ir.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],v=n[2],_=n[6],m=n[10],d=n[14],w=n[3],M=n[7],x=n[11],N=n[15],T=s[0],C=s[4],L=s[8],b=s[12],S=s[1],D=s[5],B=s[9],O=s[13],I=s[2],z=s[6],V=s[10],q=s[14],G=s[3],ue=s[7],fe=s[11],_e=s[15];return r[0]=o*T+a*S+l*I+c*G,r[4]=o*C+a*D+l*z+c*ue,r[8]=o*L+a*B+l*V+c*fe,r[12]=o*b+a*O+l*q+c*_e,r[1]=h*T+u*S+f*I+p*G,r[5]=h*C+u*D+f*z+p*ue,r[9]=h*L+u*B+f*V+p*fe,r[13]=h*b+u*O+f*q+p*_e,r[2]=v*T+_*S+m*I+d*G,r[6]=v*C+_*D+m*z+d*ue,r[10]=v*L+_*B+m*V+d*fe,r[14]=v*b+_*O+m*q+d*_e,r[3]=w*T+M*S+x*I+N*G,r[7]=w*C+M*D+x*z+N*ue,r[11]=w*L+M*B+x*V+N*fe,r[15]=w*b+M*O+x*q+N*_e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],v=e[3],_=e[7],m=e[11],d=e[15];return v*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*p-n*l*p)+_*(+t*l*p-t*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+d*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],v=e[12],_=e[13],m=e[14],d=e[15],w=u*m*c-_*f*c+_*l*p-a*m*p-u*l*d+a*f*d,M=v*f*c-h*m*c-v*l*p+o*m*p+h*l*d-o*f*d,x=h*_*c-v*u*c+v*a*p-o*_*p-h*a*d+o*u*d,N=v*u*l-h*_*l-v*a*f+o*_*f+h*a*m-o*u*m,T=t*w+n*M+s*x+r*N;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=w*C,e[1]=(_*f*r-u*m*r-_*s*p+n*m*p+u*s*d-n*f*d)*C,e[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*d+n*l*d)*C,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*p-n*l*p)*C,e[4]=M*C,e[5]=(h*m*r-v*f*r+v*s*p-t*m*p-h*s*d+t*f*d)*C,e[6]=(v*l*r-o*m*r-v*s*c+t*m*c+o*s*d-t*l*d)*C,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*p+t*l*p)*C,e[8]=x*C,e[9]=(v*u*r-h*_*r-v*n*p+t*_*p+h*n*d-t*u*d)*C,e[10]=(o*_*r-v*a*r+v*n*c-t*_*c-o*n*d+t*a*d)*C,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*C,e[12]=N*C,e[13]=(h*_*s-v*u*s+v*n*f-t*_*f-h*n*m+t*u*m)*C,e[14]=(v*a*s-o*_*s-v*n*l+t*_*l+o*n*m-t*a*m)*C,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*C,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,v=r*u,_=o*h,m=o*u,d=a*u,w=l*c,M=l*h,x=l*u,N=n.x,T=n.y,C=n.z;return s[0]=(1-(_+d))*N,s[1]=(p+x)*N,s[2]=(v-M)*N,s[3]=0,s[4]=(p-x)*T,s[5]=(1-(f+d))*T,s[6]=(m+w)*T,s[7]=0,s[8]=(v+M)*C,s[9]=(m-w)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=zi.set(s[0],s[1],s[2]).length();const o=zi.set(s[4],s[5],s[6]).length(),a=zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],_n.copy(this);const c=1/r,h=1/o,u=1/a;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,t.setFromRotationMatrix(_n),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Xn){const l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let p,v;if(a===Xn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Br)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Xn){const l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,p=(n+s)*h;let v,_;if(a===Xn)v=(o+r)*u,_=-2*u;else if(a===Br)v=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const zi=new A,_n=new Mt,Wd=new A(0,0,0),Xd=new A(1,1,1),ii=new A,ir=new A,rn=new A,Al=new Mt,Cl=new Zn;class Rn{constructor(e=0,t=0,n=0,s=Rn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Al.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Al,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rn.DEFAULT_ORDER="XYZ";class Za{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $d=0;const Pl=new A,Hi=new Zn,On=new Mt,sr=new A,Rs=new A,Yd=new A,qd=new Zn,Rl=new A(1,0,0),Dl=new A(0,1,0),Ll=new A(0,0,1),Il={type:"added"},Zd={type:"removed"},Vi={type:"childadded",child:null},go={type:"childremoved",child:null};class At extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new A,t=new Rn,n=new Zn,s=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new rt}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.premultiply(Hi),this}rotateX(e){return this.rotateOnAxis(Rl,e)}rotateY(e){return this.rotateOnAxis(Dl,e)}rotateZ(e){return this.rotateOnAxis(Ll,e)}translateOnAxis(e,t){return Pl.copy(e).applyQuaternion(this.quaternion),this.position.add(Pl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rl,e)}translateY(e){return this.translateOnAxis(Dl,e)}translateZ(e){return this.translateOnAxis(Ll,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sr.copy(e):sr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Rs,sr,this.up):On.lookAt(sr,Rs,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(On),this.quaternion.premultiply(Hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Il),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zd),go.child=e,this.dispatchEvent(go),go.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Il),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,e,Yd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}At.DEFAULT_UP=new A(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new A,Fn=new A,vo=new A,Bn=new A,Gi=new A,Wi=new A,Nl=new A,_o=new A,xo=new A,yo=new A,Mo=new yt,So=new yt,bo=new yt;class yn{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xn.subVectors(e,t),s.cross(xn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xn.subVectors(s,t),Fn.subVectors(n,t),vo.subVectors(e,t);const o=xn.dot(xn),a=xn.dot(Fn),l=xn.dot(vo),c=Fn.dot(Fn),h=Fn.dot(vo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(c*l-a*h)*f,v=(o*h-a*l)*f;return r.set(1-p-v,v,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(o,Bn.y),l.addScaledVector(a,Bn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Mo.setScalar(0),So.setScalar(0),bo.setScalar(0),Mo.fromBufferAttribute(e,t),So.fromBufferAttribute(e,n),bo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Mo,r.x),o.addScaledVector(So,r.y),o.addScaledVector(bo,r.z),o}static isFrontFacing(e,t,n,s){return xn.subVectors(n,t),Fn.subVectors(e,t),xn.cross(Fn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),xn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return yn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Gi.subVectors(s,n),Wi.subVectors(r,n),_o.subVectors(e,n);const l=Gi.dot(_o),c=Wi.dot(_o);if(l<=0&&c<=0)return t.copy(n);xo.subVectors(e,s);const h=Gi.dot(xo),u=Wi.dot(xo);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Gi,o);yo.subVectors(e,r);const p=Gi.dot(yo),v=Wi.dot(yo);if(v>=0&&p<=v)return t.copy(r);const _=p*c-l*v;if(_<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(n).addScaledVector(Wi,a);const m=h*v-p*u;if(m<=0&&u-h>=0&&p-v>=0)return Nl.subVectors(r,s),a=(u-h)/(u-h+(p-v)),t.copy(s).addScaledVector(Nl,a);const d=1/(m+_+f);return o=_*d,a=f*d,t.copy(n).addScaledVector(Gi,o).addScaledVector(Wi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},rr={h:0,s:0,l:0};function wo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Ld(e,1),t=Ot(t,0,1),n=Ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=wo(o,r,e+1/3),this.g=wo(o,r,e),this.b=wo(o,r,e-1/3)}return dt.toWorkingColorSpace(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){const n=oh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return dt.fromWorkingColorSpace($t.copy(this),e),Math.round(Ot($t.r*255,0,255))*65536+Math.round(Ot($t.g*255,0,255))*256+Math.round(Ot($t.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace($t.copy(this),t);const n=$t.r,s=$t.g,r=$t.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=zt){dt.fromWorkingColorSpace($t.copy(this),e);const t=$t.r,n=$t.g,s=$t.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(rr);const n=oo(si.h,rr.h,t),s=oo(si.s,rr.s,t),r=oo(si.l,rr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new nt;nt.NAMES=oh;let Kd=0;class xs extends Ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=_s(),this.name="",this.blending=os,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=Yo,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$o&&(n.blendSrc=this.blendSrc),this.blendDst!==Yo&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class jn extends xs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const It=new A,or=new ce;class Pn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_l,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyMatrix3(e),this.setXY(t,or.x,or.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=As(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=As(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=As(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=As(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=As(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_l&&(e.usage=this.usage),e}}class ah extends Pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class lh extends Pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ft extends Pn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let jd=0;const cn=new Mt,Eo=new At,Xi=new A,on=new Kn,Ds=new Kn,kt=new A;class Ht extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ih(e)?lh:ah)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return Eo.lookAt(e),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ds.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(on.min,Ds.min),on.expandByPoint(kt),kt.addVectors(on.max,Ds.max),on.expandByPoint(kt)):(on.expandByPoint(Ds.min),on.expandByPoint(Ds.max))}on.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(kt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)kt.fromBufferAttribute(a,c),l&&(Xi.fromBufferAttribute(e,c),kt.add(Xi)),s=Math.max(s,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new A,l[L]=new A;const c=new A,h=new A,u=new A,f=new ce,p=new ce,v=new ce,_=new A,m=new A;function d(L,b,S){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,b),v.fromBufferAttribute(r,S),h.sub(c),u.sub(c),p.sub(f),v.sub(f);const D=1/(p.x*v.y-v.x*p.y);isFinite(D)&&(_.copy(h).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(D),a[L].add(_),a[b].add(_),a[S].add(_),l[L].add(m),l[b].add(m),l[S].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let L=0,b=w.length;L<b;++L){const S=w[L],D=S.start,B=S.count;for(let O=D,I=D+B;O<I;O+=3)d(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const M=new A,x=new A,N=new A,T=new A;function C(L){N.fromBufferAttribute(s,L),T.copy(N);const b=a[L];M.copy(b),M.sub(N.multiplyScalar(N.dot(b))).normalize(),x.crossVectors(T,b);const D=x.dot(l[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,D)}for(let L=0,b=w.length;L<b;++L){const S=w[L],D=S.start,B=S.count;for(let O=D,I=D+B;O<I;O+=3)C(e.getX(O+0)),C(e.getX(O+1)),C(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let f=0,p=e.count;f<p;f+=3){const v=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let p=0,v=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let d=0;d<h;d++)f[v++]=c[p++]}return new Pn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ht,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ul=new Mt,_i=new ps,ar=new Zr,Ol=new A,lr=new A,cr=new A,hr=new A,To=new A,dr=new A,Fl=new A,ur=new A;class Ne extends At{constructor(e=new Ht,t=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){dr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(To.fromBufferAttribute(u,e),o?dr.addScaledVector(To,h):dr.addScaledVector(To.sub(t),h))}t.add(dr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(ar.containsPoint(_i.origin)===!1&&(_i.intersectSphere(ar,Ol)===null||_i.origin.distanceToSquared(Ol)>(e.far-e.near)**2))&&(Ul.copy(r).invert(),_i.copy(e.ray).applyMatrix4(Ul),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,_=f.length;v<_;v++){const m=f[v],d=o[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=w,N=M;x<N;x+=3){const T=a.getX(x),C=a.getX(x+1),L=a.getX(x+2);s=fr(this,d,e,n,c,h,u,T,C,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const v=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=v,d=_;m<d;m+=3){const w=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);s=fr(this,o,e,n,c,h,u,w,M,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,_=f.length;v<_;v++){const m=f[v],d=o[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=w,N=M;x<N;x+=3){const T=x,C=x+1,L=x+2;s=fr(this,d,e,n,c,h,u,T,C,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const v=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=v,d=_;m<d;m+=3){const w=m,M=m+1,x=m+2;s=fr(this,o,e,n,c,h,u,w,M,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Jd(i,e,t,n,s,r,o,a){let l;if(e.side===Jt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===di,a),l===null)return null;ur.copy(a),ur.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ur);return c<t.near||c>t.far?null:{distance:c,point:ur.clone(),object:i}}function fr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,lr),i.getVertexPosition(l,cr),i.getVertexPosition(c,hr);const h=Jd(i,e,t,n,lr,cr,hr,Fl);if(h){const u=new A;yn.getBarycoord(Fl,lr,cr,hr,u),s&&(h.uv=yn.getInterpolatedAttribute(s,a,l,c,u,new ce)),r&&(h.uv1=yn.getInterpolatedAttribute(r,a,l,c,u,new ce)),o&&(h.normal=yn.getInterpolatedAttribute(o,a,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new A,materialIndex:0};yn.getNormal(lr,cr,hr,f.normal),h.face=f,h.barycoord=u}return h}class Dn extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,p=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,s,o,2),v("x","z","y",1,-1,e,n,-t,s,o,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function v(_,m,d,w,M,x,N,T,C,L,b){const S=x/C,D=N/L,B=x/2,O=N/2,I=T/2,z=C+1,V=L+1;let q=0,G=0;const ue=new A;for(let fe=0;fe<V;fe++){const _e=fe*D-O;for(let Oe=0;Oe<z;Oe++){const We=Oe*S-B;ue[_]=We*w,ue[m]=_e*M,ue[d]=I,c.push(ue.x,ue.y,ue.z),ue[_]=0,ue[m]=0,ue[d]=T>0?1:-1,h.push(ue.x,ue.y,ue.z),u.push(Oe/C),u.push(1-fe/L),q+=1}}for(let fe=0;fe<L;fe++)for(let _e=0;_e<C;_e++){const Oe=f+_e+z*fe,We=f+_e+z*(fe+1),$=f+(_e+1)+z*(fe+1),he=f+(_e+1)+z*fe;l.push(Oe,We,he),l.push(We,$,he),G+=6}a.addGroup(p,G,b),p+=G,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ms(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Zt(i){const e={};for(let t=0;t<i.length;t++){const n=ms(i[t]);for(const s in n)e[s]=n[s]}return e}function Qd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ch(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const eu={clone:ms,merge:Zt};var tu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends xs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tu,this.fragmentShader=nu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=Qd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class hh extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Xn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new A,Bl=new ce,kl=new ce;class jt extends hh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,Bl,kl),t.subVectors(kl,Bl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const $i=-90,Yi=1;class iu extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new jt($i,Yi,e,t);s.layers=this.layers,this.add(s);const r=new jt($i,Yi,e,t);r.layers=this.layers,this.add(r);const o=new jt($i,Yi,e,t);o.layers=this.layers,this.add(o);const a=new jt($i,Yi,e,t);a.layers=this.layers,this.add(a);const l=new jt($i,Yi,e,t);l.layers=this.layers,this.add(l);const c=new jt($i,Yi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class dh extends Qt{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:hs,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class su extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new dh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dn(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:hi});r.uniforms.tEquirect.value=t;const o=new Ne(s,r),a=t.minFilter;return t.minFilter===Ai&&(t.minFilter=Cn),new iu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const Ao=new A,ru=new A,ou=new rt;class li{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ao.subVectors(n,t).cross(ru.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ao),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ou.getNormalMatrix(e),s=this.coplanarPoint(Ao).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new Zr,pr=new A;class Ka{constructor(e=new li,t=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],v=s[9],_=s[10],m=s[11],d=s[12],w=s[13],M=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,m-p,x-d).normalize(),n[1].setComponents(l+r,f+c,m+p,x+d).normalize(),n[2].setComponents(l+o,f+h,m+v,x+w).normalize(),n[3].setComponents(l-o,f-h,m-v,x-w).normalize(),n[4].setComponents(l-a,f-u,m-_,x-M).normalize(),t===Xn)n[5].setComponents(l+a,f+u,m+_,x+M).normalize();else if(t===Br)n[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(pr.x=s.normal.x>0?e.max.x:e.min.x,pr.y=s.normal.y>0?e.max.y:e.min.y,pr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function uh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function au(i){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<u.length;p++){const v=u[f],_=u[p];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,v=u.length;p<v;p++){const _=u[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class ys extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,p=[],v=[],_=[],m=[];for(let d=0;d<h;d++){const w=d*f-o;for(let M=0;M<c;M++){const x=M*u-r;v.push(x,-w,0),_.push(0,0,1),m.push(M/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<a;w++){const M=w+c*d,x=w+c*(d+1),N=w+1+c*(d+1),T=w+1+c*d;p.push(M,x,T),p.push(x,N,T)}this.setIndex(p),this.setAttribute("position",new ft(v,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ys(e.width,e.height,e.widthSegments,e.heightSegments)}}var lu=`#ifdef USE_ALPHAHASH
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
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,tf=`ToonMaterial material;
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
#endif`,ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tp=`#ifndef saturate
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
}`,ot={alphahash_fragment:lu,alphahash_pars_fragment:cu,alphamap_fragment:hu,alphamap_pars_fragment:du,alphatest_fragment:uu,alphatest_pars_fragment:fu,aomap_fragment:pu,aomap_pars_fragment:mu,batching_pars_vertex:gu,batching_vertex:vu,begin_vertex:_u,beginnormal_vertex:xu,bsdfs:yu,iridescence_fragment:Mu,bumpmap_pars_fragment:Su,clipping_planes_fragment:bu,clipping_planes_pars_fragment:wu,clipping_planes_pars_vertex:Eu,clipping_planes_vertex:Tu,color_fragment:Au,color_pars_fragment:Cu,color_pars_vertex:Pu,color_vertex:Ru,common:Du,cube_uv_reflection_fragment:Lu,defaultnormal_vertex:Iu,displacementmap_pars_vertex:Nu,displacementmap_vertex:Uu,emissivemap_fragment:Ou,emissivemap_pars_fragment:Fu,colorspace_fragment:Bu,colorspace_pars_fragment:ku,envmap_fragment:zu,envmap_common_pars_fragment:Hu,envmap_pars_fragment:Vu,envmap_pars_vertex:Gu,envmap_physical_pars_fragment:ef,envmap_vertex:Wu,fog_vertex:Xu,fog_pars_vertex:$u,fog_fragment:Yu,fog_pars_fragment:qu,gradientmap_pars_fragment:Zu,lightmap_pars_fragment:Ku,lights_lambert_fragment:ju,lights_lambert_pars_fragment:Ju,lights_pars_begin:Qu,lights_toon_fragment:tf,lights_toon_pars_fragment:nf,lights_phong_fragment:sf,lights_phong_pars_fragment:rf,lights_physical_fragment:of,lights_physical_pars_fragment:af,lights_fragment_begin:lf,lights_fragment_maps:cf,lights_fragment_end:hf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:uf,logdepthbuf_pars_vertex:ff,logdepthbuf_vertex:pf,map_fragment:mf,map_pars_fragment:gf,map_particle_fragment:vf,map_particle_pars_fragment:_f,metalnessmap_fragment:xf,metalnessmap_pars_fragment:yf,morphinstance_vertex:Mf,morphcolor_vertex:Sf,morphnormal_vertex:bf,morphtarget_pars_vertex:wf,morphtarget_vertex:Ef,normal_fragment_begin:Tf,normal_fragment_maps:Af,normal_pars_fragment:Cf,normal_pars_vertex:Pf,normal_vertex:Rf,normalmap_pars_fragment:Df,clearcoat_normal_fragment_begin:Lf,clearcoat_normal_fragment_maps:If,clearcoat_pars_fragment:Nf,iridescence_pars_fragment:Uf,opaque_fragment:Of,packing:Ff,premultiplied_alpha_fragment:Bf,project_vertex:kf,dithering_fragment:zf,dithering_pars_fragment:Hf,roughnessmap_fragment:Vf,roughnessmap_pars_fragment:Gf,shadowmap_pars_fragment:Wf,shadowmap_pars_vertex:Xf,shadowmap_vertex:$f,shadowmask_pars_fragment:Yf,skinbase_vertex:qf,skinning_pars_vertex:Zf,skinning_vertex:Kf,skinnormal_vertex:jf,specularmap_fragment:Jf,specularmap_pars_fragment:Qf,tonemapping_fragment:ep,tonemapping_pars_fragment:tp,transmission_fragment:np,transmission_pars_fragment:ip,uv_pars_fragment:sp,uv_pars_vertex:rp,uv_vertex:op,worldpos_vertex:ap,background_vert:lp,background_frag:cp,backgroundCube_vert:hp,backgroundCube_frag:dp,cube_vert:up,cube_frag:fp,depth_vert:pp,depth_frag:mp,distanceRGBA_vert:gp,distanceRGBA_frag:vp,equirect_vert:_p,equirect_frag:xp,linedashed_vert:yp,linedashed_frag:Mp,meshbasic_vert:Sp,meshbasic_frag:bp,meshlambert_vert:wp,meshlambert_frag:Ep,meshmatcap_vert:Tp,meshmatcap_frag:Ap,meshnormal_vert:Cp,meshnormal_frag:Pp,meshphong_vert:Rp,meshphong_frag:Dp,meshphysical_vert:Lp,meshphysical_frag:Ip,meshtoon_vert:Np,meshtoon_frag:Up,points_vert:Op,points_frag:Fp,shadow_vert:Bp,shadow_frag:kp,sprite_vert:zp,sprite_frag:Hp},De={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Tn={basic:{uniforms:Zt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Zt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new nt(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Zt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Zt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Zt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new nt(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Zt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Zt([De.points,De.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Zt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Zt([De.common,De.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Zt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Zt([De.sprite,De.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:Zt([De.common,De.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:Zt([De.lights,De.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Tn.physical={uniforms:Zt([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const mr={r:0,b:0,g:0},yi=new Rn,Vp=new Mt;function Gp(i,e,t,n,s,r,o){const a=new nt(0);let l=r===!0?0:1,c,h,u=null,f=0,p=null;function v(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function _(w){let M=!1;const x=v(w);x===null?d(a,l):x&&x.isColor&&(d(x,1),M=!0);const N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,M){const x=v(M);x&&(x.isCubeTexture||x.mapping===Yr)?(h===void 0&&(h=new Ne(new Dn(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:ms(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),yi.copy(M.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vp.makeRotationFromEuler(yi)),h.material.toneMapped=dt.getTransfer(x.colorSpace)!==_t,(u!==x||f!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ne(new ys(2,2),new fi({name:"BackgroundMaterial",uniforms:ms(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=dt.getTransfer(x.colorSpace)!==_t,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function d(w,M){w.getRGB(mr,ch(i)),n.buffers.color.setClear(mr.r,mr.g,mr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),l=M,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,d(a,l)},render:_,addToRenderList:m}}function Wp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(S,D,B,O,I){let z=!1;const V=u(O,B,D);r!==V&&(r=V,c(r.object)),z=p(S,O,B,I),z&&v(S,O,B,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,x(S,D,B,O),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,D,B){const O=B.wireframe===!0;let I=n[S.id];I===void 0&&(I={},n[S.id]=I);let z=I[D.id];z===void 0&&(z={},I[D.id]=z);let V=z[O];return V===void 0&&(V=f(l()),z[O]=V),V}function f(S){const D=[],B=[],O=[];for(let I=0;I<t;I++)D[I]=0,B[I]=0,O[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:O,object:S,attributes:{},index:null}}function p(S,D,B,O){const I=r.attributes,z=D.attributes;let V=0;const q=B.getAttributes();for(const G in q)if(q[G].location>=0){const fe=I[G];let _e=z[G];if(_e===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(_e=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(_e=S.instanceColor)),fe===void 0||fe.attribute!==_e||_e&&fe.data!==_e.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function v(S,D,B,O){const I={},z=D.attributes;let V=0;const q=B.getAttributes();for(const G in q)if(q[G].location>=0){let fe=z[G];fe===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor));const _e={};_e.attribute=fe,fe&&fe.data&&(_e.data=fe.data),I[G]=_e,V++}r.attributes=I,r.attributesNum=V,r.index=O}function _(){const S=r.newAttributes;for(let D=0,B=S.length;D<B;D++)S[D]=0}function m(S){d(S,0)}function d(S,D){const B=r.newAttributes,O=r.enabledAttributes,I=r.attributeDivisors;B[S]=1,O[S]===0&&(i.enableVertexAttribArray(S),O[S]=1),I[S]!==D&&(i.vertexAttribDivisor(S,D),I[S]=D)}function w(){const S=r.newAttributes,D=r.enabledAttributes;for(let B=0,O=D.length;B<O;B++)D[B]!==S[B]&&(i.disableVertexAttribArray(B),D[B]=0)}function M(S,D,B,O,I,z,V){V===!0?i.vertexAttribIPointer(S,D,B,I,z):i.vertexAttribPointer(S,D,B,O,I,z)}function x(S,D,B,O){_();const I=O.attributes,z=B.getAttributes(),V=D.defaultAttributeValues;for(const q in z){const G=z[q];if(G.location>=0){let ue=I[q];if(ue===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor)),ue!==void 0){const fe=ue.normalized,_e=ue.itemSize,Oe=e.get(ue);if(Oe===void 0)continue;const We=Oe.buffer,$=Oe.type,he=Oe.bytesPerElement,Ee=$===i.INT||$===i.UNSIGNED_INT||ue.gpuType===Ga;if(ue.isInterleavedBufferAttribute){const Y=ue.data,ne=Y.stride,ie=ue.offset;if(Y.isInstancedInterleavedBuffer){for(let se=0;se<G.locationSize;se++)d(G.location+se,Y.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let se=0;se<G.locationSize;se++)m(G.location+se);i.bindBuffer(i.ARRAY_BUFFER,We);for(let se=0;se<G.locationSize;se++)M(G.location+se,_e/G.locationSize,$,fe,ne*he,(ie+_e/G.locationSize*se)*he,Ee)}else{if(ue.isInstancedBufferAttribute){for(let Y=0;Y<G.locationSize;Y++)d(G.location+Y,ue.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Y=0;Y<G.locationSize;Y++)m(G.location+Y);i.bindBuffer(i.ARRAY_BUFFER,We);for(let Y=0;Y<G.locationSize;Y++)M(G.location+Y,_e/G.locationSize,$,fe,_e*he,_e/G.locationSize*Y*he,Ee)}}else if(V!==void 0){const fe=V[q];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(G.location,fe);break;case 3:i.vertexAttrib3fv(G.location,fe);break;case 4:i.vertexAttrib4fv(G.location,fe);break;default:i.vertexAttrib1fv(G.location,fe)}}}}w()}function N(){L();for(const S in n){const D=n[S];for(const B in D){const O=D[B];for(const I in O)h(O[I].object),delete O[I];delete D[B]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;const D=n[S.id];for(const B in D){const O=D[B];for(const I in O)h(O[I].object),delete O[I];delete D[B]}delete n[S.id]}function C(S){for(const D in n){const B=n[D];if(B[S.id]===void 0)continue;const O=B[S.id];for(const I in O)h(O[I].object),delete O[I];delete B[S.id]}}function L(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:N,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function Xp(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)o(c[v],h[v],f[v]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let v=0;for(let _=0;_<u;_++)v+=h[_]*f[_];t.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $p(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Mn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const L=C===qs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==qn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Wn&&!L)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=v>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:N,maxSamples:T}}function Yp(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new li,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){const v=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{const w=r?0:n,M=w*4;let x=d.clippingState||null;l.value=x,x=h(v,f,M,p);for(let N=0;N!==M;++N)x[N]=t[N];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,v){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,v!==!0||m===null){const d=p+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,x=p;M!==_;++M,x+=4)o.copy(u[M]).applyMatrix4(w,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function qp(i){let e=new WeakMap;function t(o,a){return a===ta?o.mapping=hs:a===na&&(o.mapping=ds),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ta||a===na)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new su(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class fh extends hh{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ns=4,zl=[.125,.215,.35,.446,.526,.582],Ei=20,Co=new fh,Hl=new nt;let Po=null,Ro=0,Do=0,Lo=!1;const Si=(1+Math.sqrt(5))/2,qi=1/Si,Vl=[new A(-Si,qi,0),new A(Si,qi,0),new A(-qi,0,Si),new A(qi,0,Si),new A(0,Si,-qi),new A(0,Si,qi),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class Da{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Po=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Po,Ro,Do),this._renderer.xr.enabled=Lo,e.scissorTest=!1,gr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hs||e.mapping===ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Po=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Do=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:qs,format:Mn,colorSpace:vs,depthBuffer:!1},s=Gl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zp(r)),this._blurMaterial=Kp(r,e,t)}return s}_compileMaterial(e){const t=new Ne(this._lodPlanes[0],e);this._renderer.compile(t,Co)}_sceneToCubeUV(e,t,n,s){const a=new jt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Hl),h.toneMapping=$n,h.autoClear=!1;const p=new jn({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),v=new Ne(new Dn,p);let _=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(Hl),_=!0);for(let d=0;d<6;d++){const w=d%3;w===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):w===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const M=this._cubeSize;gr(s,w*M,d>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(v,a),h.render(e,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===hs||e.mapping===ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;gr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Co)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Vl[(s-r-1)%Vl.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ne(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ei-1),_=r/v,m=isFinite(r)?1+Math.floor(h*_):Ei;m>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);const d=[];let w=0;for(let C=0;C<Ei;++C){const L=C/_,b=Math.exp(-L*L/2);d.push(b),C===0?w+=b:C<m&&(w+=2*b)}for(let C=0;C<d.length;C++)d[C]=d[C]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=v,f.mipInt.value=M-n;const x=this._sizeLods[s],N=3*x*(s>M-ns?s-M+ns:0),T=4*(this._cubeSize-x);gr(t,N,T,3*x,2*x),l.setRenderTarget(t),l.render(u,Co)}}function Zp(i){const e=[],t=[],n=[];let s=i;const r=i-ns+1+zl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ns?l=zl[o-i+ns-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,v=6,_=3,m=2,d=1,w=new Float32Array(_*v*p),M=new Float32Array(m*v*p),x=new Float32Array(d*v*p);for(let T=0;T<p;T++){const C=T%3*2/3-1,L=T>2?0:-1,b=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];w.set(b,_*v*T),M.set(f,m*v*T);const S=[T,T,T,T,T,T];x.set(S,d*v*T)}const N=new Ht;N.setAttribute("position",new Pn(w,_)),N.setAttribute("uv",new Pn(M,m)),N.setAttribute("faceIndex",new Pn(x,d)),e.push(N),s>ns&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Gl(i,e,t){const n=new ui(i,e,t);return n.texture.mapping=Yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Kp(i,e,t){const n=new Float32Array(Ei),s=new A(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ja(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Wl(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ja(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Xl(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function ja(){return`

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
	`}function jp(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ta||l===na,h=l===hs||l===ds;if(c||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Da(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Da(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Jp(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Fs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qp(i,e,t,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const v in f.attributes)e.remove(f.attributes[v]);for(const v in f.morphAttributes){const _=f.morphAttributes[v];for(let m=0,d=_.length;m<d;m++)e.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const v in f)e.update(f[v],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const v in p){const _=p[v];for(let m=0,d=_.length;m<d;m++)e.update(_[m],i.ARRAY_BUFFER)}}function c(u){const f=[],p=u.index,v=u.attributes.position;let _=0;if(p!==null){const w=p.array;_=p.version;for(let M=0,x=w.length;M<x;M+=3){const N=w[M+0],T=w[M+1],C=w[M+2];f.push(N,T,T,C,C,N)}}else if(v!==void 0){const w=v.array;_=v.version;for(let M=0,x=w.length/3-1;M<x;M+=3){const N=M+0,T=M+1,C=M+2;f.push(N,T,T,C,C,N)}}else return;const m=new(ih(f)?lh:ah)(f,1);m.version=_;const d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function em(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function c(f,p,v){v!==0&&(i.drawElementsInstanced(n,p,r,f*o,v),t.update(p,n,v))}function h(f,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,v);let m=0;for(let d=0;d<v;d++)m+=p[d];t.update(m,n,1)}function u(f,p,v,_){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,v);let d=0;for(let w=0;w<v;w++)d+=p[w]*_[w];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function tm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function nm(i,e,t){const n=new WeakMap,s=new yt;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let b=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),v===!0&&(M=2),_===!0&&(M=3);let x=a.attributes.position.count*M,N=1;x>e.maxTextureSize&&(N=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const T=new Float32Array(x*N*4*u),C=new rh(T,x,N,u);C.type=Wn,C.needsUpdate=!0;const L=M*4;for(let S=0;S<u;S++){const D=m[S],B=d[S],O=w[S],I=x*N*4*S;for(let z=0;z<D.count;z++){const V=z*L;p===!0&&(s.fromBufferAttribute(D,z),T[I+V+0]=s.x,T[I+V+1]=s.y,T[I+V+2]=s.z,T[I+V+3]=0),v===!0&&(s.fromBufferAttribute(B,z),T[I+V+4]=s.x,T[I+V+5]=s.y,T[I+V+6]=s.z,T[I+V+7]=0),_===!0&&(s.fromBufferAttribute(O,z),T[I+V+8]=s.x,T[I+V+9]=s.y,T[I+V+10]=s.z,T[I+V+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new ce(x,N)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function im(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class ph extends Qt{constructor(e,t,n,s,r,o,a,l,c,h=as){if(h!==as&&h!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===as&&(n=Pi),n===void 0&&h===fs&&(n=us),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const mh=new Qt,$l=new ph(1,1),gh=new rh,vh=new Vd,_h=new dh,Yl=[],ql=[],Zl=new Float32Array(16),Kl=new Float32Array(9),jl=new Float32Array(4);function Ms(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Yl[s];if(r===void 0&&(r=new Float32Array(s),Yl[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kr(i,e){let t=ql[e];t===void 0&&(t=new Int32Array(e),ql[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function sm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function rm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function om(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function am(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function lm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;jl.set(n),i.uniformMatrix2fv(this.addr,!1,jl),Bt(t,n)}}function cm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;Kl.set(n),i.uniformMatrix3fv(this.addr,!1,Kl),Bt(t,n)}}function hm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,n))return;Zl.set(n),i.uniformMatrix4fv(this.addr,!1,Zl),Bt(t,n)}}function dm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function um(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function fm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function pm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function mm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function gm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function vm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function _m(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function xm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($l.compareFunction=nh,r=$l):r=mh,t.setTexture2D(e||r,s)}function ym(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vh,s)}function Mm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||_h,s)}function Sm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gh,s)}function bm(i){switch(i){case 5126:return sm;case 35664:return rm;case 35665:return om;case 35666:return am;case 35674:return lm;case 35675:return cm;case 35676:return hm;case 5124:case 35670:return dm;case 35667:case 35671:return um;case 35668:case 35672:return fm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return gm;case 36295:return vm;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return Mm;case 36289:case 36303:case 36311:case 36292:return Sm}}function wm(i,e){i.uniform1fv(this.addr,e)}function Em(i,e){const t=Ms(e,this.size,2);i.uniform2fv(this.addr,t)}function Tm(i,e){const t=Ms(e,this.size,3);i.uniform3fv(this.addr,t)}function Am(i,e){const t=Ms(e,this.size,4);i.uniform4fv(this.addr,t)}function Cm(i,e){const t=Ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Pm(i,e){const t=Ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Rm(i,e){const t=Ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dm(i,e){i.uniform1iv(this.addr,e)}function Lm(i,e){i.uniform2iv(this.addr,e)}function Im(i,e){i.uniform3iv(this.addr,e)}function Nm(i,e){i.uniform4iv(this.addr,e)}function Um(i,e){i.uniform1uiv(this.addr,e)}function Om(i,e){i.uniform2uiv(this.addr,e)}function Fm(i,e){i.uniform3uiv(this.addr,e)}function Bm(i,e){i.uniform4uiv(this.addr,e)}function km(i,e,t){const n=this.cache,s=e.length,r=Kr(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||mh,r[o])}function zm(i,e,t){const n=this.cache,s=e.length,r=Kr(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||vh,r[o])}function Hm(i,e,t){const n=this.cache,s=e.length,r=Kr(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||_h,r[o])}function Vm(i,e,t){const n=this.cache,s=e.length,r=Kr(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||gh,r[o])}function Gm(i){switch(i){case 5126:return wm;case 35664:return Em;case 35665:return Tm;case 35666:return Am;case 35674:return Cm;case 35675:return Pm;case 35676:return Rm;case 5124:case 35670:return Dm;case 35667:case 35671:return Lm;case 35668:case 35672:return Im;case 35669:case 35673:return Nm;case 5125:return Um;case 36294:return Om;case 36295:return Fm;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Vm}}class Wm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bm(t.type)}}class Xm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gm(t.type)}}class $m{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Io=/(\w+)(\])?(\[|\.)?/g;function Jl(i,e){i.seq.push(e),i.map[e.id]=e}function Ym(i,e,t){const n=i.name,s=n.length;for(Io.lastIndex=0;;){const r=Io.exec(n),o=Io.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jl(t,c===void 0?new Wm(a,i,e):new Xm(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new $m(a),Jl(t,u)),t=u}}}class Ir{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ym(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Ql(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const qm=37297;let Zm=0;function Km(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const ec=new rt;function jm(i){dt._getMatrix(ec,dt.workingColorSpace,i);const e=`mat3( ${ec.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case qr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function tc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Km(i.getShaderSource(e),o)}else return s}function Jm(i,e){const t=jm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qm(i,e){let t;switch(e){case md:t="Linear";break;case gd:t="Reinhard";break;case vd:t="Cineon";break;case Gc:t="ACESFilmic";break;case xd:t="AgX";break;case yd:t="Neutral";break;case _d:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const vr=new A;function e0(){dt.getLuminanceCoefficients(vr);const i=vr.x.toFixed(4),e=vr.y.toFixed(4),t=vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function n0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function i0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Bs(i){return i!==""}function nc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ic(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const s0=/^[ \t]*#include +<([\w\d./]+)>/gm;function La(i){return i.replace(s0,o0)}const r0=new Map;function o0(i,e){let t=ot[e];if(t===void 0){const n=r0.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return La(t)}const a0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sc(i){return i.replace(a0,l0)}function l0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rc(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function c0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(e="SHADOWMAP_TYPE_VSM"),e}function h0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hs:case ds:e="ENVMAP_TYPE_CUBE";break;case Yr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function d0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ds:e="ENVMAP_MODE_REFRACTION";break}return e}function u0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vc:e="ENVMAP_BLENDING_MULTIPLY";break;case fd:e="ENVMAP_BLENDING_MIX";break;case pd:e="ENVMAP_BLENDING_ADD";break}return e}function f0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function p0(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=c0(t),c=h0(t),h=d0(t),u=u0(t),f=f0(t),p=t0(t),v=n0(r),_=s.createProgram();let m,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Bs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Bs).join(`
`),d.length>0&&(d+=`
`)):(m=[rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),d=[rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?ot.tonemapping_pars_fragment:"",t.toneMapping!==$n?Qm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Jm("linearToOutputTexel",t.outputColorSpace),e0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bs).join(`
`)),o=La(o),o=nc(o,t),o=ic(o,t),a=La(a),a=nc(a,t),a=ic(a,t),o=sc(o),a=sc(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const M=w+m+o,x=w+d+a,N=Ql(s,s.VERTEX_SHADER,M),T=Ql(s,s.FRAGMENT_SHADER,x);s.attachShader(_,N),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(D){if(i.debug.checkShaderErrors){const B=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(N).trim(),I=s.getShaderInfoLog(T).trim();let z=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,N,T);else{const q=tc(s,N,"vertex"),G=tc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+B+`
`+q+`
`+G)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||I==="")&&(V=!1);V&&(D.diagnostics={runnable:z,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:I,prefix:d}})}s.deleteShader(N),s.deleteShader(T),L=new Ir(s,_),b=i0(s,_)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,qm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=N,this.fragmentShader=T,this}let m0=0;class g0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new v0(e),t.set(e,n)),n}}class v0{constructor(e){this.id=m0++,this.code=e,this.usedTimes=0}}function _0(i,e,t,n,s,r,o){const a=new Za,l=new g0,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,D,B,O){const I=B.fog,z=O.geometry,V=b.isMeshStandardMaterial?B.environment:null,q=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),G=q&&q.mapping===Yr?q.image.height:null,ue=v[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const fe=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,_e=fe!==void 0?fe.length:0;let Oe=0;z.morphAttributes.position!==void 0&&(Oe=1),z.morphAttributes.normal!==void 0&&(Oe=2),z.morphAttributes.color!==void 0&&(Oe=3);let We,$,he,Ee;if(ue){const Ze=Tn[ue];We=Ze.vertexShader,$=Ze.fragmentShader}else We=b.vertexShader,$=b.fragmentShader,l.update(b),he=l.getVertexShaderID(b),Ee=l.getFragmentShaderID(b);const Y=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),ie=O.isInstancedMesh===!0,se=O.isBatchedMesh===!0,Me=!!b.map,K=!!b.matcap,J=!!q,P=!!b.aoMap,ge=!!b.lightMap,re=!!b.bumpMap,we=!!b.normalMap,Se=!!b.displacementMap,$e=!!b.emissiveMap,Pe=!!b.metalnessMap,R=!!b.roughnessMap,y=b.anisotropy>0,U=b.clearcoat>0,F=b.dispersion>0,j=b.iridescence>0,Z=b.sheen>0,ye=b.transmission>0,de=y&&!!b.anisotropyMap,ve=U&&!!b.clearcoatMap,ze=U&&!!b.clearcoatNormalMap,oe=U&&!!b.clearcoatRoughnessMap,Ce=j&&!!b.iridescenceMap,ke=j&&!!b.iridescenceThicknessMap,X=Z&&!!b.sheenColorMap,ae=Z&&!!b.sheenRoughnessMap,He=!!b.specularMap,Fe=!!b.specularColorMap,je=!!b.specularIntensityMap,k=ye&&!!b.transmissionMap,pe=ye&&!!b.thicknessMap,te=!!b.gradientMap,le=!!b.alphaMap,Te=b.alphaTest>0,Le=!!b.alphaHash,me=!!b.extensions;let Qe=$n;b.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Qe=i.toneMapping);const it={shaderID:ue,shaderType:b.type,shaderName:b.name,vertexShader:We,fragmentShader:$,defines:b.defines,customVertexShaderID:he,customFragmentShaderID:Ee,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:se,batchingColor:se&&O._colorsTexture!==null,instancing:ie,instancingColor:ie&&O.instanceColor!==null,instancingMorph:ie&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:vs,alphaToCoverage:!!b.alphaToCoverage,map:Me,matcap:K,envMap:J,envMapMode:J&&q.mapping,envMapCubeUVHeight:G,aoMap:P,lightMap:ge,bumpMap:re,normalMap:we,displacementMap:f&&Se,emissiveMap:$e,normalMapObjectSpace:we&&b.normalMapType===wd,normalMapTangentSpace:we&&b.normalMapType===th,metalnessMap:Pe,roughnessMap:R,anisotropy:y,anisotropyMap:de,clearcoat:U,clearcoatMap:ve,clearcoatNormalMap:ze,clearcoatRoughnessMap:oe,dispersion:F,iridescence:j,iridescenceMap:Ce,iridescenceThicknessMap:ke,sheen:Z,sheenColorMap:X,sheenRoughnessMap:ae,specularMap:He,specularColorMap:Fe,specularIntensityMap:je,transmission:ye,transmissionMap:k,thicknessMap:pe,gradientMap:te,opaque:b.transparent===!1&&b.blending===os&&b.alphaToCoverage===!1,alphaMap:le,alphaTest:Te,alphaHash:Le,combine:b.combine,mapUv:Me&&_(b.map.channel),aoMapUv:P&&_(b.aoMap.channel),lightMapUv:ge&&_(b.lightMap.channel),bumpMapUv:re&&_(b.bumpMap.channel),normalMapUv:we&&_(b.normalMap.channel),displacementMapUv:Se&&_(b.displacementMap.channel),emissiveMapUv:$e&&_(b.emissiveMap.channel),metalnessMapUv:Pe&&_(b.metalnessMap.channel),roughnessMapUv:R&&_(b.roughnessMap.channel),anisotropyMapUv:de&&_(b.anisotropyMap.channel),clearcoatMapUv:ve&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ze&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:X&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:ae&&_(b.sheenRoughnessMap.channel),specularMapUv:He&&_(b.specularMap.channel),specularColorMapUv:Fe&&_(b.specularColorMap.channel),specularIntensityMapUv:je&&_(b.specularIntensityMap.channel),transmissionMapUv:k&&_(b.transmissionMap.channel),thicknessMapUv:pe&&_(b.thicknessMap.channel),alphaMapUv:le&&_(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(we||y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(Me||le),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ne,skinning:O.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Oe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:Me&&b.map.isVideoTexture===!0&&dt.getTransfer(b.map.colorSpace)===_t,decodeVideoTextureEmissive:$e&&b.emissiveMap.isVideoTexture===!0&&dt.getTransfer(b.emissiveMap.colorSpace)===_t,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fn,flipSided:b.side===Jt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:me&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&b.extensions.multiDraw===!0||se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it}function d(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)S.push(D),S.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(w(S,b),M(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function w(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){const S=v[b.type];let D;if(S){const B=Tn[S];D=eu.clone(B.uniforms)}else D=b.uniforms;return D}function N(b,S){let D;for(let B=0,O=h.length;B<O;B++){const I=h[B];if(I.cacheKey===S){D=I,++D.usedTimes;break}}return D===void 0&&(D=new p0(i,S,b,r),h.push(D)),D}function T(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:N,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:L}}function x0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function y0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function oc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ac(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,p,v,_,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:v,renderOrder:u.renderOrder,z:_,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=v,d.renderOrder=u.renderOrder,d.z=_,d.group=m),e++,d}function a(u,f,p,v,_,m){const d=o(u,f,p,v,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,v,_,m){const d=o(u,f,p,v,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||y0),n.length>1&&n.sort(f||oc),s.length>1&&s.sort(f||oc)}function h(){for(let u=e,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function M0(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new ac,i.set(n,[o])):s>=r.length?(o=new ac,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function S0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new nt};break;case"SpotLight":t={position:new A,direction:new A,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function b0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let w0=0;function E0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function T0(i){const e=new S0,t=b0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);const s=new A,r=new Mt,o=new Mt;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,v=0,_=0,m=0,d=0,w=0,M=0,x=0,N=0,T=0,C=0;c.sort(E0);for(let b=0,S=c.length;b<S;b++){const D=c[b],B=D.color,O=D.intensity,I=D.distance,z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=B.r*O,u+=B.g*O,f+=B.b*O;else if(D.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(D.sh.coefficients[V],O);C++}else if(D.isDirectionalLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,G=t.get(D);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=D.shadow.matrix,w++}n.directional[p]=V,p++}else if(D.isSpotLight){const V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(B).multiplyScalar(O),V.distance=I,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[_]=V;const q=D.shadow;if(D.map&&(n.spotLightMap[N]=D.map,N++,q.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[_]=q.matrix,D.castShadow){const G=t.get(D);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=z,x++}_++}else if(D.isRectAreaLight){const V=e.get(D);V.color.copy(B).multiplyScalar(O),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=V,m++}else if(D.isPointLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){const q=D.shadow,G=t.get(D);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,n.pointShadow[v]=G,n.pointShadowMap[v]=z,n.pointShadowMatrix[v]=D.shadow.matrix,M++}n.point[v]=V,v++}else if(D.isHemisphereLight){const V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(O),V.groundColor.copy(D.groundColor).multiplyScalar(O),n.hemi[d]=V,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==p||L.pointLength!==v||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==w||L.numPointShadows!==M||L.numSpotShadows!==x||L.numSpotMaps!==N||L.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=v,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+N-T,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,L.directionalLength=p,L.pointLength=v,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=w,L.numPointShadows=M,L.numSpotShadows=x,L.numSpotMaps=N,L.numLightProbes=C,n.version=w0++)}function l(c,h){let u=0,f=0,p=0,v=0,_=0;const m=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){const M=c[d];if(M.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(M.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const x=n.rectArea[v];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function lc(i){const e=new T0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function A0(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new lc(i),e.set(s,[a])):r>=o.length?(a=new lc(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class C0 extends xs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class P0 extends xs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const R0=`void main() {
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
}`;function L0(i,e,t){let n=new Ka;const s=new ce,r=new ce,o=new yt,a=new C0({depthPacking:bd}),l=new P0,c={},h=t.maxTextureSize,u={[di]:Jt,[Jt]:di,[fn]:fn},f=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:R0,fragmentShader:D0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const v=new Ht;v.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ne(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zc;let d=this.type;this.render=function(T,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const b=i.getRenderTarget(),S=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(hi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const O=d!==zn&&this.type===zn,I=d===zn&&this.type!==zn;for(let z=0,V=T.length;z<V;z++){const q=T[z],G=q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ue=G.getFrameExtents();if(s.multiply(ue),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,G.mapSize.y=r.y)),G.map===null||O===!0||I===!0){const _e=this.type!==zn?{minFilter:Sn,magFilter:Sn}:{};G.map!==null&&G.map.dispose(),G.map=new ui(s.x,s.y,_e),G.map.texture.name=q.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const fe=G.getViewportCount();for(let _e=0;_e<fe;_e++){const Oe=G.getViewport(_e);o.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),B.viewport(o),G.updateMatrices(q,_e),n=G.getFrustum(),x(C,L,G.camera,q,this.type)}G.isPointLightShadow!==!0&&this.type===zn&&w(G,L),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,D)};function w(T,C){const L=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ui(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,L,f,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,L,p,_,null)}function M(T,C,L,b){let S=null;const D=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)S=D;else if(S=L.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const B=S.uuid,O=C.uuid;let I=c[B];I===void 0&&(I={},c[B]=I);let z=I[O];z===void 0&&(z=S.clone(),I[O]=z,C.addEventListener("dispose",N)),S=z}if(S.visible=C.visible,S.wireframe=C.wireframe,b===zn?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const B=i.properties.get(S);B.light=L}return S}function x(T,C,L,b,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===zn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);const O=e.update(T),I=T.material;if(Array.isArray(I)){const z=O.groups;for(let V=0,q=z.length;V<q;V++){const G=z[V],ue=I[G.materialIndex];if(ue&&ue.visible){const fe=M(T,ue,b,S);T.onBeforeShadow(i,T,C,L,O,fe,G),i.renderBufferDirect(L,null,O,fe,T,G),T.onAfterShadow(i,T,C,L,O,fe,G)}}}else if(I.visible){const z=M(T,I,b,S);T.onBeforeShadow(i,T,C,L,O,z,null),i.renderBufferDirect(L,null,O,z,T,null),T.onAfterShadow(i,T,C,L,O,z,null)}}const B=T.children;for(let O=0,I=B.length;O<I;O++)x(B[O],C,L,b,S)}function N(T){T.target.removeEventListener("dispose",N);for(const L in c){const b=c[L],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const I0={[qo]:Zo,[Ko]:Qo,[jo]:ea,[cs]:Jo,[Zo]:qo,[Qo]:Ko,[ea]:jo,[Jo]:cs};function N0(i,e){function t(){let k=!1;const pe=new yt;let te=null;const le=new yt(0,0,0,0);return{setMask:function(Te){te!==Te&&!k&&(i.colorMask(Te,Te,Te,Te),te=Te)},setLocked:function(Te){k=Te},setClear:function(Te,Le,me,Qe,it){it===!0&&(Te*=Qe,Le*=Qe,me*=Qe),pe.set(Te,Le,me,Qe),le.equals(pe)===!1&&(i.clearColor(Te,Le,me,Qe),le.copy(pe))},reset:function(){k=!1,te=null,le.set(-1,0,0,0)}}}function n(){let k=!1,pe=!1,te=null,le=null,Te=null;return{setReversed:function(Le){if(pe!==Le){const me=e.get("EXT_clip_control");pe?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT);const Qe=Te;Te=null,this.setClear(Qe)}pe=Le},getReversed:function(){return pe},setTest:function(Le){Le?Y(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(Le){te!==Le&&!k&&(i.depthMask(Le),te=Le)},setFunc:function(Le){if(pe&&(Le=I0[Le]),le!==Le){switch(Le){case qo:i.depthFunc(i.NEVER);break;case Zo:i.depthFunc(i.ALWAYS);break;case Ko:i.depthFunc(i.LESS);break;case cs:i.depthFunc(i.LEQUAL);break;case jo:i.depthFunc(i.EQUAL);break;case Jo:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=Le}},setLocked:function(Le){k=Le},setClear:function(Le){Te!==Le&&(pe&&(Le=1-Le),i.clearDepth(Le),Te=Le)},reset:function(){k=!1,te=null,le=null,Te=null,pe=!1}}}function s(){let k=!1,pe=null,te=null,le=null,Te=null,Le=null,me=null,Qe=null,it=null;return{setTest:function(Ze){k||(Ze?Y(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(Ze){pe!==Ze&&!k&&(i.stencilMask(Ze),pe=Ze)},setFunc:function(Ze,at,vt){(te!==Ze||le!==at||Te!==vt)&&(i.stencilFunc(Ze,at,vt),te=Ze,le=at,Te=vt)},setOp:function(Ze,at,vt){(Le!==Ze||me!==at||Qe!==vt)&&(i.stencilOp(Ze,at,vt),Le=Ze,me=at,Qe=vt)},setLocked:function(Ze){k=Ze},setClear:function(Ze){it!==Ze&&(i.clearStencil(Ze),it=Ze)},reset:function(){k=!1,pe=null,te=null,le=null,Te=null,Le=null,me=null,Qe=null,it=null}}}const r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,p=[],v=null,_=!1,m=null,d=null,w=null,M=null,x=null,N=null,T=null,C=new nt(0,0,0),L=0,b=!1,S=null,D=null,B=null,O=null,I=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,q=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=q>=2);let ue=null,fe={};const _e=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),We=new yt().fromArray(_e),$=new yt().fromArray(Oe);function he(k,pe,te,le){const Te=new Uint8Array(4),Le=i.createTexture();i.bindTexture(k,Le),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<te;me++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(pe+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Le}const Ee={};Ee[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(cs),re(!1),we(fl),Y(i.CULL_FACE),P(hi);function Y(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function ne(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function ie(k,pe){return u[k]!==pe?(i.bindFramebuffer(k,pe),u[k]=pe,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pe),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function se(k,pe){let te=p,le=!1;if(k){te=f.get(pe),te===void 0&&(te=[],f.set(pe,te));const Te=k.textures;if(te.length!==Te.length||te[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,me=Te.length;Le<me;Le++)te[Le]=i.COLOR_ATTACHMENT0+Le;te.length=Te.length,le=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,le=!0);le&&i.drawBuffers(te)}function Me(k){return v!==k?(i.useProgram(k),v=k,!0):!1}const K={[wi]:i.FUNC_ADD,[Kh]:i.FUNC_SUBTRACT,[jh]:i.FUNC_REVERSE_SUBTRACT};K[Jh]=i.MIN,K[Qh]=i.MAX;const J={[ed]:i.ZERO,[td]:i.ONE,[nd]:i.SRC_COLOR,[$o]:i.SRC_ALPHA,[ld]:i.SRC_ALPHA_SATURATE,[od]:i.DST_COLOR,[sd]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[Yo]:i.ONE_MINUS_SRC_ALPHA,[ad]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[cd]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[dd]:i.CONSTANT_ALPHA,[ud]:i.ONE_MINUS_CONSTANT_ALPHA};function P(k,pe,te,le,Te,Le,me,Qe,it,Ze){if(k===hi){_===!0&&(ne(i.BLEND),_=!1);return}if(_===!1&&(Y(i.BLEND),_=!0),k!==Zh){if(k!==m||Ze!==b){if((d!==wi||x!==wi)&&(i.blendEquation(i.FUNC_ADD),d=wi,x=wi),Ze)switch(k){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFunc(i.ONE,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}w=null,M=null,N=null,T=null,C.set(0,0,0),L=0,m=k,b=Ze}return}Te=Te||pe,Le=Le||te,me=me||le,(pe!==d||Te!==x)&&(i.blendEquationSeparate(K[pe],K[Te]),d=pe,x=Te),(te!==w||le!==M||Le!==N||me!==T)&&(i.blendFuncSeparate(J[te],J[le],J[Le],J[me]),w=te,M=le,N=Le,T=me),(Qe.equals(C)===!1||it!==L)&&(i.blendColor(Qe.r,Qe.g,Qe.b,it),C.copy(Qe),L=it),m=k,b=!1}function ge(k,pe){k.side===fn?ne(i.CULL_FACE):Y(i.CULL_FACE);let te=k.side===Jt;pe&&(te=!te),re(te),k.blending===os&&k.transparent===!1?P(hi):P(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const le=k.stencilWrite;a.setTest(le),le&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),$e(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(k){S!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),S=k)}function we(k){k!==Yh?(Y(i.CULL_FACE),k!==D&&(k===fl?i.cullFace(i.BACK):k===qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),D=k}function Se(k){k!==B&&(V&&i.lineWidth(k),B=k)}function $e(k,pe,te){k?(Y(i.POLYGON_OFFSET_FILL),(O!==pe||I!==te)&&(i.polygonOffset(pe,te),O=pe,I=te)):ne(i.POLYGON_OFFSET_FILL)}function Pe(k){k?Y(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function R(k){k===void 0&&(k=i.TEXTURE0+z-1),ue!==k&&(i.activeTexture(k),ue=k)}function y(k,pe,te){te===void 0&&(ue===null?te=i.TEXTURE0+z-1:te=ue);let le=fe[te];le===void 0&&(le={type:void 0,texture:void 0},fe[te]=le),(le.type!==k||le.texture!==pe)&&(ue!==te&&(i.activeTexture(te),ue=te),i.bindTexture(k,pe||Ee[k]),le.type=k,le.texture=pe)}function U(){const k=fe[ue];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function F(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ye(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ve(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ze(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ce(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(k){We.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),We.copy(k))}function ae(k){$.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),$.copy(k))}function He(k,pe){let te=c.get(pe);te===void 0&&(te=new WeakMap,c.set(pe,te));let le=te.get(k);le===void 0&&(le=i.getUniformBlockIndex(pe,k.name),te.set(k,le))}function Fe(k,pe){const le=c.get(pe).get(k);l.get(pe)!==le&&(i.uniformBlockBinding(pe,le,k.__bindingPointIndex),l.set(pe,le))}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ue=null,fe={},u={},f=new WeakMap,p=[],v=null,_=!1,m=null,d=null,w=null,M=null,x=null,N=null,T=null,C=new nt(0,0,0),L=0,b=!1,S=null,D=null,B=null,O=null,I=null,We.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:ne,bindFramebuffer:ie,drawBuffers:se,useProgram:Me,setBlending:P,setMaterial:ge,setFlipSided:re,setCullFace:we,setLineWidth:Se,setPolygonOffset:$e,setScissorTest:Pe,activeTexture:R,bindTexture:y,unbindTexture:U,compressedTexImage2D:F,compressedTexImage3D:j,texImage2D:Ce,texImage3D:ke,updateUBOMapping:He,uniformBlockBinding:Fe,texStorage2D:ze,texStorage3D:oe,texSubImage2D:Z,texSubImage3D:ye,compressedTexSubImage2D:de,compressedTexSubImage3D:ve,scissor:X,viewport:ae,reset:je}}function cc(i,e,t,n){const s=U0(n);switch(t){case qc:return i*e;case Kc:return i*e;case jc:return i*e*2;case Jc:return i*e/s.components*s.byteLength;case $a:return i*e/s.components*s.byteLength;case Qc:return i*e*2/s.components*s.byteLength;case Ya:return i*e*2/s.components*s.byteLength;case Zc:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case qa:return i*e*4/s.components*s.byteLength;case Ar:case Cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pr:case Rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oa:case la:return Math.max(i,16)*Math.max(e,8)/4;case ra:case aa:return Math.max(i,8)*Math.max(e,8)/2;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case pa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ma:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _a:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ya:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ea:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Dr:case Ta:case Aa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case eh:case Ca:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pa:case Ra:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function U0(i){switch(i){case qn:case Xc:return{byteLength:1,components:1};case Gs:case $c:case qs:return{byteLength:2,components:1};case Wa:case Xa:return{byteLength:2,components:4};case Pi:case Ga:case Wn:return{byteLength:4,components:1};case Yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function O0(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,y){return p?new OffscreenCanvas(R,y):zr("canvas")}function _(R,y,U){let F=1;const j=Pe(R);if((j.width>U||j.height>U)&&(F=U/Math.max(j.width,j.height)),F<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Z=Math.floor(F*j.width),ye=Math.floor(F*j.height);u===void 0&&(u=v(Z,ye));const de=y?v(Z,ye):u;return de.width=Z,de.height=ye,de.getContext("2d").drawImage(R,0,0,Z,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Z+"x"+ye+")."),de}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,y,U,F,j=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=y;if(y===i.RED&&(U===i.FLOAT&&(Z=i.R32F),U===i.HALF_FLOAT&&(Z=i.R16F),U===i.UNSIGNED_BYTE&&(Z=i.R8)),y===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.R8UI),U===i.UNSIGNED_SHORT&&(Z=i.R16UI),U===i.UNSIGNED_INT&&(Z=i.R32UI),U===i.BYTE&&(Z=i.R8I),U===i.SHORT&&(Z=i.R16I),U===i.INT&&(Z=i.R32I)),y===i.RG&&(U===i.FLOAT&&(Z=i.RG32F),U===i.HALF_FLOAT&&(Z=i.RG16F),U===i.UNSIGNED_BYTE&&(Z=i.RG8)),y===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.RG8UI),U===i.UNSIGNED_SHORT&&(Z=i.RG16UI),U===i.UNSIGNED_INT&&(Z=i.RG32UI),U===i.BYTE&&(Z=i.RG8I),U===i.SHORT&&(Z=i.RG16I),U===i.INT&&(Z=i.RG32I)),y===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),U===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),U===i.UNSIGNED_INT&&(Z=i.RGB32UI),U===i.BYTE&&(Z=i.RGB8I),U===i.SHORT&&(Z=i.RGB16I),U===i.INT&&(Z=i.RGB32I)),y===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),U===i.UNSIGNED_INT&&(Z=i.RGBA32UI),U===i.BYTE&&(Z=i.RGBA8I),U===i.SHORT&&(Z=i.RGBA16I),U===i.INT&&(Z=i.RGBA32I)),y===i.RGB&&U===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),y===i.RGBA){const ye=j?qr:dt.getTransfer(F);U===i.FLOAT&&(Z=i.RGBA32F),U===i.HALF_FLOAT&&(Z=i.RGBA16F),U===i.UNSIGNED_BYTE&&(Z=ye===_t?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(R,y){let U;return R?y===null||y===Pi||y===us?U=i.DEPTH24_STENCIL8:y===Wn?U=i.DEPTH32F_STENCIL8:y===Gs&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Pi||y===us?U=i.DEPTH_COMPONENT24:y===Wn?U=i.DEPTH_COMPONENT32F:y===Gs&&(U=i.DEPTH_COMPONENT16),U}function N(R,y){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Sn&&R.minFilter!==Cn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function T(R){const y=R.target;y.removeEventListener("dispose",T),L(y),y.isVideoTexture&&h.delete(y)}function C(R){const y=R.target;y.removeEventListener("dispose",C),S(y)}function L(R){const y=n.get(R);if(y.__webglInit===void 0)return;const U=R.source,F=f.get(U);if(F){const j=F[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(R),Object.keys(F).length===0&&f.delete(U)}n.remove(R)}function b(R){const y=n.get(R);i.deleteTexture(y.__webglTexture);const U=R.source,F=f.get(U);delete F[y.__cacheKey],o.memory.textures--}function S(R){const y=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(y.__webglFramebuffer[F]))for(let j=0;j<y.__webglFramebuffer[F].length;j++)i.deleteFramebuffer(y.__webglFramebuffer[F][j]);else i.deleteFramebuffer(y.__webglFramebuffer[F]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[F])}else{if(Array.isArray(y.__webglFramebuffer))for(let F=0;F<y.__webglFramebuffer.length;F++)i.deleteFramebuffer(y.__webglFramebuffer[F]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let F=0;F<y.__webglColorRenderbuffer.length;F++)y.__webglColorRenderbuffer[F]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[F]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const U=R.textures;for(let F=0,j=U.length;F<j;F++){const Z=n.get(U[F]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(U[F])}n.remove(R)}let D=0;function B(){D=0}function O(){const R=D;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function I(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function z(R,y){const U=n.get(R);if(R.isVideoTexture&&Se(R),R.isRenderTargetTexture===!1&&R.version>0&&U.__version!==R.version){const F=R.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(U,R,y);return}}t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+y)}function V(R,y){const U=n.get(R);if(R.version>0&&U.__version!==R.version){$(U,R,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+y)}function q(R,y){const U=n.get(R);if(R.version>0&&U.__version!==R.version){$(U,R,y);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+y)}function G(R,y){const U=n.get(R);if(R.version>0&&U.__version!==R.version){he(U,R,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+y)}const ue={[ia]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[sa]:i.MIRRORED_REPEAT},fe={[Sn]:i.NEAREST,[Md]:i.NEAREST_MIPMAP_NEAREST,[js]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[ro]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},_e={[Ed]:i.NEVER,[Dd]:i.ALWAYS,[Td]:i.LESS,[nh]:i.LEQUAL,[Ad]:i.EQUAL,[Rd]:i.GEQUAL,[Cd]:i.GREATER,[Pd]:i.NOTEQUAL};function Oe(R,y){if(y.type===Wn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Cn||y.magFilter===ro||y.magFilter===js||y.magFilter===Ai||y.minFilter===Cn||y.minFilter===ro||y.minFilter===js||y.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ue[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ue[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ue[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,fe[y.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,fe[y.minFilter]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,_e[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Sn||y.minFilter!==js&&y.minFilter!==Ai||y.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function We(R,y){let U=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",T));const F=y.source;let j=f.get(F);j===void 0&&(j={},f.set(F,j));const Z=I(y);if(Z!==R.__cacheKey){j[Z]===void 0&&(j[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,U=!0),j[Z].usedTimes++;const ye=j[R.__cacheKey];ye!==void 0&&(j[R.__cacheKey].usedTimes--,ye.usedTimes===0&&b(y)),R.__cacheKey=Z,R.__webglTexture=j[Z].texture}return U}function $(R,y,U){let F=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(F=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(F=i.TEXTURE_3D);const j=We(R,y),Z=y.source;t.bindTexture(F,R.__webglTexture,i.TEXTURE0+U);const ye=n.get(Z);if(Z.version!==ye.__version||j===!0){t.activeTexture(i.TEXTURE0+U);const de=dt.getPrimaries(dt.workingColorSpace),ve=y.colorSpace===ci?null:dt.getPrimaries(y.colorSpace),ze=y.colorSpace===ci||de===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let oe=_(y.image,!1,s.maxTextureSize);oe=$e(y,oe);const Ce=r.convert(y.format,y.colorSpace),ke=r.convert(y.type);let X=M(y.internalFormat,Ce,ke,y.colorSpace,y.isVideoTexture);Oe(F,y);let ae;const He=y.mipmaps,Fe=y.isVideoTexture!==!0,je=ye.__version===void 0||j===!0,k=Z.dataReady,pe=N(y,oe);if(y.isDepthTexture)X=x(y.format===fs,y.type),je&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,X,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,X,oe.width,oe.height,0,Ce,ke,null));else if(y.isDataTexture)if(He.length>0){Fe&&je&&t.texStorage2D(i.TEXTURE_2D,pe,X,He[0].width,He[0].height);for(let te=0,le=He.length;te<le;te++)ae=He[te],Fe?k&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ae.width,ae.height,Ce,ke,ae.data):t.texImage2D(i.TEXTURE_2D,te,X,ae.width,ae.height,0,Ce,ke,ae.data);y.generateMipmaps=!1}else Fe?(je&&t.texStorage2D(i.TEXTURE_2D,pe,X,oe.width,oe.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe.width,oe.height,Ce,ke,oe.data)):t.texImage2D(i.TEXTURE_2D,0,X,oe.width,oe.height,0,Ce,ke,oe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Fe&&je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,X,He[0].width,He[0].height,oe.depth);for(let te=0,le=He.length;te<le;te++)if(ae=He[te],y.format!==Mn)if(Ce!==null)if(Fe){if(k)if(y.layerUpdates.size>0){const Te=cc(ae.width,ae.height,y.format,y.type);for(const Le of y.layerUpdates){const me=ae.data.subarray(Le*Te/ae.data.BYTES_PER_ELEMENT,(Le+1)*Te/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Le,ae.width,ae.height,1,Ce,me)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ae.width,ae.height,oe.depth,Ce,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,X,ae.width,ae.height,oe.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ae.width,ae.height,oe.depth,Ce,ke,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,X,ae.width,ae.height,oe.depth,0,Ce,ke,ae.data)}else{Fe&&je&&t.texStorage2D(i.TEXTURE_2D,pe,X,He[0].width,He[0].height);for(let te=0,le=He.length;te<le;te++)ae=He[te],y.format!==Mn?Ce!==null?Fe?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,ae.width,ae.height,Ce,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,te,X,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?k&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ae.width,ae.height,Ce,ke,ae.data):t.texImage2D(i.TEXTURE_2D,te,X,ae.width,ae.height,0,Ce,ke,ae.data)}else if(y.isDataArrayTexture)if(Fe){if(je&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,X,oe.width,oe.height,oe.depth),k)if(y.layerUpdates.size>0){const te=cc(oe.width,oe.height,y.format,y.type);for(const le of y.layerUpdates){const Te=oe.data.subarray(le*te/oe.data.BYTES_PER_ELEMENT,(le+1)*te/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,oe.width,oe.height,1,Ce,ke,Te)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Ce,ke,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,X,oe.width,oe.height,oe.depth,0,Ce,ke,oe.data);else if(y.isData3DTexture)Fe?(je&&t.texStorage3D(i.TEXTURE_3D,pe,X,oe.width,oe.height,oe.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Ce,ke,oe.data)):t.texImage3D(i.TEXTURE_3D,0,X,oe.width,oe.height,oe.depth,0,Ce,ke,oe.data);else if(y.isFramebufferTexture){if(je)if(Fe)t.texStorage2D(i.TEXTURE_2D,pe,X,oe.width,oe.height);else{let te=oe.width,le=oe.height;for(let Te=0;Te<pe;Te++)t.texImage2D(i.TEXTURE_2D,Te,X,te,le,0,Ce,ke,null),te>>=1,le>>=1}}else if(He.length>0){if(Fe&&je){const te=Pe(He[0]);t.texStorage2D(i.TEXTURE_2D,pe,X,te.width,te.height)}for(let te=0,le=He.length;te<le;te++)ae=He[te],Fe?k&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Ce,ke,ae):t.texImage2D(i.TEXTURE_2D,te,X,Ce,ke,ae);y.generateMipmaps=!1}else if(Fe){if(je){const te=Pe(oe);t.texStorage2D(i.TEXTURE_2D,pe,X,te.width,te.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,ke,oe)}else t.texImage2D(i.TEXTURE_2D,0,X,Ce,ke,oe);m(y)&&d(F),ye.__version=Z.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function he(R,y,U){if(y.image.length!==6)return;const F=We(R,y),j=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+U);const Z=n.get(j);if(j.version!==Z.__version||F===!0){t.activeTexture(i.TEXTURE0+U);const ye=dt.getPrimaries(dt.workingColorSpace),de=y.colorSpace===ci?null:dt.getPrimaries(y.colorSpace),ve=y.colorSpace===ci||ye===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const ze=y.isCompressedTexture||y.image[0].isCompressedTexture,oe=y.image[0]&&y.image[0].isDataTexture,Ce=[];for(let le=0;le<6;le++)!ze&&!oe?Ce[le]=_(y.image[le],!0,s.maxCubemapSize):Ce[le]=oe?y.image[le].image:y.image[le],Ce[le]=$e(y,Ce[le]);const ke=Ce[0],X=r.convert(y.format,y.colorSpace),ae=r.convert(y.type),He=M(y.internalFormat,X,ae,y.colorSpace),Fe=y.isVideoTexture!==!0,je=Z.__version===void 0||F===!0,k=j.dataReady;let pe=N(y,ke);Oe(i.TEXTURE_CUBE_MAP,y);let te;if(ze){Fe&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,He,ke.width,ke.height);for(let le=0;le<6;le++){te=Ce[le].mipmaps;for(let Te=0;Te<te.length;Te++){const Le=te[Te];y.format!==Mn?X!==null?Fe?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Te,0,0,Le.width,Le.height,X,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Te,He,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Te,0,0,Le.width,Le.height,X,ae,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Te,He,Le.width,Le.height,0,X,ae,Le.data)}}}else{if(te=y.mipmaps,Fe&&je){te.length>0&&pe++;const le=Pe(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,He,le.width,le.height)}for(let le=0;le<6;le++)if(oe){Fe?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Ce[le].width,Ce[le].height,X,ae,Ce[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,He,Ce[le].width,Ce[le].height,0,X,ae,Ce[le].data);for(let Te=0;Te<te.length;Te++){const me=te[Te].image[le].image;Fe?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Te+1,0,0,me.width,me.height,X,ae,me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Te+1,He,me.width,me.height,0,X,ae,me.data)}}else{Fe?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,X,ae,Ce[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,He,X,ae,Ce[le]);for(let Te=0;Te<te.length;Te++){const Le=te[Te];Fe?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Te+1,0,0,X,ae,Le.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Te+1,He,X,ae,Le.image[le])}}}m(y)&&d(i.TEXTURE_CUBE_MAP),Z.__version=j.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Ee(R,y,U,F,j,Z){const ye=r.convert(U.format,U.colorSpace),de=r.convert(U.type),ve=M(U.internalFormat,ye,de,U.colorSpace),ze=n.get(y),oe=n.get(U);if(oe.__renderTarget=y,!ze.__hasExternalTextures){const Ce=Math.max(1,y.width>>Z),ke=Math.max(1,y.height>>Z);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,Z,ve,Ce,ke,y.depth,0,ye,de,null):t.texImage2D(j,Z,ve,Ce,ke,0,ye,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),we(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,j,oe.__webglTexture,0,re(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,F,j,oe.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(R,y,U){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){const F=y.depthTexture,j=F&&F.isDepthTexture?F.type:null,Z=x(y.stencilBuffer,j),ye=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=re(y);we(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,Z,y.width,y.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Z,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Z,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,R)}else{const F=y.textures;for(let j=0;j<F.length;j++){const Z=F[j],ye=r.convert(Z.format,Z.colorSpace),de=r.convert(Z.type),ve=M(Z.internalFormat,ye,de,Z.colorSpace),ze=re(y);U&&we(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,ve,y.width,y.height):we(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze,ve,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ve,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const F=n.get(y.depthTexture);F.__renderTarget=y,(!F.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),z(y.depthTexture,0);const j=F.__webglTexture,Z=re(y);if(y.depthTexture.format===as)we(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(y.depthTexture.format===fs)we(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function ie(R){const y=n.get(R),U=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const F=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),F){const j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,F.removeEventListener("dispose",j)};F.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=F}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");ne(y.__webglFramebuffer,R)}else if(U){y.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[F]),y.__webglDepthbuffer[F]===void 0)y.__webglDepthbuffer[F]=i.createRenderbuffer(),Y(y.__webglDepthbuffer[F],R,!1);else{const j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer[F];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Y(y.__webglDepthbuffer,R,!1);else{const F=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,j)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(R,y,U){const F=n.get(R);y!==void 0&&Ee(F.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&ie(R)}function Me(R){const y=R.texture,U=n.get(R),F=n.get(y);R.addEventListener("dispose",C);const j=R.textures,Z=R.isWebGLCubeRenderTarget===!0,ye=j.length>1;if(ye||(F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture()),F.__version=y.version,o.memory.textures++),Z){U.__webglFramebuffer=[];for(let de=0;de<6;de++)if(y.mipmaps&&y.mipmaps.length>0){U.__webglFramebuffer[de]=[];for(let ve=0;ve<y.mipmaps.length;ve++)U.__webglFramebuffer[de][ve]=i.createFramebuffer()}else U.__webglFramebuffer[de]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){U.__webglFramebuffer=[];for(let de=0;de<y.mipmaps.length;de++)U.__webglFramebuffer[de]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(ye)for(let de=0,ve=j.length;de<ve;de++){const ze=n.get(j[de]);ze.__webglTexture===void 0&&(ze.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&we(R)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let de=0;de<j.length;de++){const ve=j[de];U.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[de]);const ze=r.convert(ve.format,ve.colorSpace),oe=r.convert(ve.type),Ce=M(ve.internalFormat,ze,oe,ve.colorSpace,R.isXRRenderTarget===!0),ke=re(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Ce,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,U.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(U.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,y);for(let de=0;de<6;de++)if(y.mipmaps&&y.mipmaps.length>0)for(let ve=0;ve<y.mipmaps.length;ve++)Ee(U.__webglFramebuffer[de][ve],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ve);else Ee(U.__webglFramebuffer[de],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(y)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let de=0,ve=j.length;de<ve;de++){const ze=j[de],oe=n.get(ze);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture),Oe(i.TEXTURE_2D,ze),Ee(U.__webglFramebuffer,R,ze,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,0),m(ze)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(de=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,F.__webglTexture),Oe(de,y),y.mipmaps&&y.mipmaps.length>0)for(let ve=0;ve<y.mipmaps.length;ve++)Ee(U.__webglFramebuffer[ve],R,y,i.COLOR_ATTACHMENT0,de,ve);else Ee(U.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,de,0);m(y)&&d(de),t.unbindTexture()}R.depthBuffer&&ie(R)}function K(R){const y=R.textures;for(let U=0,F=y.length;U<F;U++){const j=y[U];if(m(j)){const Z=w(R),ye=n.get(j).__webglTexture;t.bindTexture(Z,ye),d(Z),t.unbindTexture()}}}const J=[],P=[];function ge(R){if(R.samples>0){if(we(R)===!1){const y=R.textures,U=R.width,F=R.height;let j=i.COLOR_BUFFER_BIT;const Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(R),de=y.length>1;if(de)for(let ve=0;ve<y.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ve=0;ve<y.length;ve++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);const ze=n.get(y[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,U,F,0,0,U,F,j,i.NEAREST),l===!0&&(J.length=0,P.length=0,J.push(i.COLOR_ATTACHMENT0+ve),R.depthBuffer&&R.resolveDepthBuffer===!1&&(J.push(Z),P.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let ve=0;ve<y.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);const ze=n.get(y[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function re(R){return Math.min(s.maxSamples,R.samples)}function we(R){const y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Se(R){const y=o.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function $e(R,y){const U=R.colorSpace,F=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||U!==vs&&U!==ci&&(dt.getTransfer(U)===_t?(F!==Mn||j!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),y}function Pe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=z,this.setTexture2DArray=V,this.setTexture3D=q,this.setTextureCube=G,this.rebindTextures=se,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=we}function F0(i,e){function t(n,s=ci){let r;const o=dt.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===Wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return i.BYTE;if(n===$c)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===Ga)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===qs)return i.HALF_FLOAT;if(n===qc)return i.ALPHA;if(n===Zc)return i.RGB;if(n===Mn)return i.RGBA;if(n===Kc)return i.LUMINANCE;if(n===jc)return i.LUMINANCE_ALPHA;if(n===as)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===Jc)return i.RED;if(n===$a)return i.RED_INTEGER;if(n===Qc)return i.RG;if(n===Ya)return i.RG_INTEGER;if(n===qa)return i.RGBA_INTEGER;if(n===Ar||n===Cr||n===Pr||n===Rr)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ra||n===oa||n===aa||n===la)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ca||n===ha||n===da)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ca||n===ha)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===da)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ua||n===fa||n===pa||n===ma||n===ga||n===va||n===_a||n===xa||n===ya||n===Ma||n===Sa||n===ba||n===wa||n===Ea)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ua)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fa)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pa)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ma)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ga)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===va)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_a)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xa)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ya)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ma)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sa)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ba)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wa)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ea)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dr||n===Ta||n===Aa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Dr)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Aa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eh||n===Ca||n===Pa||n===Ra)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class B0 extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ke extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}const k0={type:"move"};class No{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,v=.005;c.inputState.pinching&&f>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(k0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const z0=`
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

}`;class V0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Qt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new fi({vertexShader:z0,fragmentShader:H0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new ys(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class G0 extends Ii{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,v=null;const _=new V0,m=t.getContextAttributes();let d=null,w=null;const M=[],x=[],N=new ce;let T=null;const C=new jt;C.viewport=new yt;const L=new jt;L.viewport=new yt;const b=[C,L],S=new B0;let D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let he=M[$];return he===void 0&&(he=new No,M[$]=he),he.getTargetRaySpace()},this.getControllerGrip=function($){let he=M[$];return he===void 0&&(he=new No,M[$]=he),he.getGripSpace()},this.getHand=function($){let he=M[$];return he===void 0&&(he=new No,M[$]=he),he.getHandSpace()};function O($){const he=x.indexOf($.inputSource);if(he===-1)return;const Ee=M[he];Ee!==void 0&&(Ee.update($.inputSource,$.frame,c||o),Ee.dispatchEvent({type:$.type,data:$.inputSource}))}function I(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",z);for(let $=0;$<M.length;$++){const he=x[$];he!==null&&(x[$]=null,M[$].disconnect(he))}D=null,B=null,_.reset(),e.setRenderTarget(d),p=null,f=null,u=null,s=null,w=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",I),s.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(N),s.renderState.layers===void 0){const he={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new ui(p.framebufferWidth,p.framebufferHeight,{format:Mn,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let he=null,Ee=null,Y=null;m.depth&&(Y=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=m.stencil?fs:as,Ee=m.stencil?us:Pi);const ne={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(ne),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new ui(f.textureWidth,f.textureHeight,{format:Mn,type:qn,depthTexture:new ph(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),We.setContext(s),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z($){for(let he=0;he<$.removed.length;he++){const Ee=$.removed[he],Y=x.indexOf(Ee);Y>=0&&(x[Y]=null,M[Y].disconnect(Ee))}for(let he=0;he<$.added.length;he++){const Ee=$.added[he];let Y=x.indexOf(Ee);if(Y===-1){for(let ie=0;ie<M.length;ie++)if(ie>=x.length){x.push(Ee),Y=ie;break}else if(x[ie]===null){x[ie]=Ee,Y=ie;break}if(Y===-1)break}const ne=M[Y];ne&&ne.connect(Ee)}}const V=new A,q=new A;function G($,he,Ee){V.setFromMatrixPosition(he.matrixWorld),q.setFromMatrixPosition(Ee.matrixWorld);const Y=V.distanceTo(q),ne=he.projectionMatrix.elements,ie=Ee.projectionMatrix.elements,se=ne[14]/(ne[10]-1),Me=ne[14]/(ne[10]+1),K=(ne[9]+1)/ne[5],J=(ne[9]-1)/ne[5],P=(ne[8]-1)/ne[0],ge=(ie[8]+1)/ie[0],re=se*P,we=se*ge,Se=Y/(-P+ge),$e=Se*-P;if(he.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX($e),$.translateZ(Se),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ne[10]===-1)$.projectionMatrix.copy(he.projectionMatrix),$.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const Pe=se+Se,R=Me+Se,y=re-$e,U=we+(Y-$e),F=K*Me/R*Pe,j=J*Me/R*Pe;$.projectionMatrix.makePerspective(y,U,F,j,Pe,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ue($,he){he===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(he.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let he=$.near,Ee=$.far;_.texture!==null&&(_.depthNear>0&&(he=_.depthNear),_.depthFar>0&&(Ee=_.depthFar)),S.near=L.near=C.near=he,S.far=L.far=C.far=Ee,(D!==S.near||B!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),D=S.near,B=S.far),C.layers.mask=$.layers.mask|2,L.layers.mask=$.layers.mask|4,S.layers.mask=C.layers.mask|L.layers.mask;const Y=$.parent,ne=S.cameras;ue(S,Y);for(let ie=0;ie<ne.length;ie++)ue(ne[ie],Y);ne.length===2?G(S,C,L):S.projectionMatrix.copy(C.projectionMatrix),fe($,S,Y)};function fe($,he,Ee){Ee===null?$.matrix.copy(he.matrixWorld):($.matrix.copy(Ee.matrixWorld),$.matrix.invert(),$.matrix.multiply(he.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(he.projectionMatrix),$.projectionMatrixInverse.copy(he.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=kr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let _e=null;function Oe($,he){if(h=he.getViewerPose(c||o),v=he,h!==null){const Ee=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let Y=!1;Ee.length!==S.cameras.length&&(S.cameras.length=0,Y=!0);for(let ie=0;ie<Ee.length;ie++){const se=Ee[ie];let Me=null;if(p!==null)Me=p.getViewport(se);else{const J=u.getViewSubImage(f,se);Me=J.viewport,ie===0&&(e.setRenderTargetTextures(w,J.colorTexture,f.ignoreDepthValues?void 0:J.depthStencilTexture),e.setRenderTarget(w))}let K=b[ie];K===void 0&&(K=new jt,K.layers.enable(ie),K.viewport=new yt,b[ie]=K),K.matrix.fromArray(se.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(se.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Me.x,Me.y,Me.width,Me.height),ie===0&&(S.matrix.copy(K.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Y===!0&&S.cameras.push(K)}const ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")){const ie=u.getDepthInformation(Ee[0]);ie&&ie.isValid&&ie.texture&&_.init(e,ie,s.renderState)}}for(let Ee=0;Ee<M.length;Ee++){const Y=x[Ee],ne=M[Ee];Y!==null&&ne!==void 0&&ne.update(Y,he,c||o)}_e&&_e($,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),v=null}const We=new uh;We.setAnimationLoop(Oe),this.setAnimationLoop=function($){_e=$},this.dispose=function(){}}}const Mi=new Rn,W0=new Mt;function X0(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,ch(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,M,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),v(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,w,M):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Jt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Jt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const w=e.get(d),M=w.envMap,x=w.envMapRotation;M&&(m.envMap.value=M,Mi.copy(x),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),m.envMapRotation.value.setFromMatrix4(W0.makeRotationFromEuler(Mi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,w,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=M*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Jt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const w=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $0(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){const x=M.program;n.uniformBlockBinding(w,x)}function c(w,M){let x=s[w.id];x===void 0&&(v(w),x=h(w),s[w.id]=x,w.addEventListener("dispose",m));const N=M.program;n.updateUBOMapping(w,N);const T=e.render.frame;r[w.id]!==T&&(f(w),r[w.id]=T)}function h(w){const M=u();w.__bindingPointIndex=M;const x=i.createBuffer(),N=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,N,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const M=s[w.id],x=w.uniforms,N=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,C=x.length;T<C;T++){const L=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,S=L.length;b<S;b++){const D=L[b];if(p(D,T,b,N)===!0){const B=D.__offset,O=Array.isArray(D.value)?D.value:[D.value];let I=0;for(let z=0;z<O.length;z++){const V=O[z],q=_(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,B+I,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,I),I+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,M,x,N){const T=w.value,C=M+"_"+x;if(N[C]===void 0)return typeof T=="number"||typeof T=="boolean"?N[C]=T:N[C]=T.clone(),!0;{const L=N[C];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return N[C]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function v(w){const M=w.uniforms;let x=0;const N=16;for(let C=0,L=M.length;C<L;C++){const b=Array.isArray(M[C])?M[C]:[M[C]];for(let S=0,D=b.length;S<D;S++){const B=b[S],O=Array.isArray(B.value)?B.value:[B.value];for(let I=0,z=O.length;I<z;I++){const V=O[I],q=_(V),G=x%N,ue=G%q.boundary,fe=G+ue;x+=ue,fe!==0&&N-fe<q.storage&&(x+=N-fe),B.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=q.storage}}}const T=x%N;return T>0&&(x+=N-T),w.__size=x,w.__cache={},this}function _(w){const M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){const M=w.target;M.removeEventListener("dispose",m);const x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(const w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class Y0{constructor(e={}){const{canvas:t=Nd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const v=new Uint32Array(4),_=new Int32Array(4);let m=null,d=null;const w=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zt,this.toneMapping=$n,this.toneMappingExposure=1;const x=this;let N=!1,T=0,C=0,L=null,b=-1,S=null;const D=new yt,B=new yt;let O=null;const I=new nt(0);let z=0,V=t.width,q=t.height,G=1,ue=null,fe=null;const _e=new yt(0,0,V,q),Oe=new yt(0,0,V,q);let We=!1;const $=new Ka;let he=!1,Ee=!1;const Y=new Mt,ne=new Mt,ie=new A,se=new yt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function J(){return L===null?G:1}let P=n;function ge(E,H){return t.getContext(E,H)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Va}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",Le,!1),P===null){const H="webgl2";if(P=ge(H,E),P===null)throw ge(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let re,we,Se,$e,Pe,R,y,U,F,j,Z,ye,de,ve,ze,oe,Ce,ke,X,ae,He,Fe,je,k;function pe(){re=new Jp(P),re.init(),Fe=new F0(P,re),we=new $p(P,re,e,Fe),Se=new N0(P,re),we.reverseDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),$e=new tm(P),Pe=new x0,R=new O0(P,re,Se,Pe,we,Fe,$e),y=new qp(x),U=new jp(x),F=new au(P),je=new Wp(P,F),j=new Qp(P,F,$e,je),Z=new im(P,j,F,$e),X=new nm(P,we,R),oe=new Yp(Pe),ye=new _0(x,y,U,re,we,je,oe),de=new X0(x,Pe),ve=new M0,ze=new A0(re),ke=new Gp(x,y,U,Se,Z,p,l),Ce=new L0(x,Z,we),k=new $0(P,$e,we,Se),ae=new Xp(P,re,$e),He=new em(P,re,$e),$e.programs=ye.programs,x.capabilities=we,x.extensions=re,x.properties=Pe,x.renderLists=ve,x.shadowMap=Ce,x.state=Se,x.info=$e}pe();const te=new G0(x,P);this.xr=te,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(V,q,!1))},this.getSize=function(E){return E.set(V,q)},this.setSize=function(E,H,Q=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,q=H,t.width=Math.floor(E*G),t.height=Math.floor(H*G),Q===!0&&(t.style.width=E+"px",t.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(V*G,q*G).floor()},this.setDrawingBufferSize=function(E,H,Q){V=E,q=H,G=Q,t.width=Math.floor(E*Q),t.height=Math.floor(H*Q),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(_e)},this.setViewport=function(E,H,Q,ee){E.isVector4?_e.set(E.x,E.y,E.z,E.w):_e.set(E,H,Q,ee),Se.viewport(D.copy(_e).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Oe)},this.setScissor=function(E,H,Q,ee){E.isVector4?Oe.set(E.x,E.y,E.z,E.w):Oe.set(E,H,Q,ee),Se.scissor(B.copy(Oe).multiplyScalar(G).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(E){Se.setScissorTest(We=E)},this.setOpaqueSort=function(E){ue=E},this.setTransparentSort=function(E){fe=E},this.getClearColor=function(E){return E.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(E=!0,H=!0,Q=!0){let ee=0;if(E){let W=!1;if(L!==null){const be=L.texture.format;W=be===qa||be===Ya||be===$a}if(W){const be=L.texture.type,Ie=be===qn||be===Pi||be===Gs||be===us||be===Wa||be===Xa,Ue=ke.getClearColor(),Ge=ke.getClearAlpha(),et=Ue.r,st=Ue.g,Xe=Ue.b;Ie?(v[0]=et,v[1]=st,v[2]=Xe,v[3]=Ge,P.clearBufferuiv(P.COLOR,0,v)):(_[0]=et,_[1]=st,_[2]=Xe,_[3]=Ge,P.clearBufferiv(P.COLOR,0,_))}else ee|=P.COLOR_BUFFER_BIT}H&&(ee|=P.DEPTH_BUFFER_BIT),Q&&(ee|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),ve.dispose(),ze.dispose(),Pe.dispose(),y.dispose(),U.dispose(),Z.dispose(),je.dispose(),k.dispose(),ye.dispose(),te.dispose(),te.removeEventListener("sessionstart",Dt),te.removeEventListener("sessionend",Wt),qt.stop()};function le(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const E=$e.autoReset,H=Ce.enabled,Q=Ce.autoUpdate,ee=Ce.needsUpdate,W=Ce.type;pe(),$e.autoReset=E,Ce.enabled=H,Ce.autoUpdate=Q,Ce.needsUpdate=ee,Ce.type=W}function Le(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function me(E){const H=E.target;H.removeEventListener("dispose",me),Qe(H)}function Qe(E){it(E),Pe.remove(E)}function it(E){const H=Pe.get(E).programs;H!==void 0&&(H.forEach(function(Q){ye.releaseProgram(Q)}),E.isShaderMaterial&&ye.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,Q,ee,W,be){H===null&&(H=Me);const Ie=W.isMesh&&W.matrixWorld.determinant()<0,Ue=Be(E,H,Q,ee,W);Se.setMaterial(ee,Ie);let Ge=Q.index,et=1;if(ee.wireframe===!0){if(Ge=j.getWireframeAttribute(Q),Ge===void 0)return;et=2}const st=Q.drawRange,Xe=Q.attributes.position;let ut=st.start*et,St=(st.start+st.count)*et;be!==null&&(ut=Math.max(ut,be.start*et),St=Math.min(St,(be.start+be.count)*et)),Ge!==null?(ut=Math.max(ut,0),St=Math.min(St,Ge.count)):Xe!=null&&(ut=Math.max(ut,0),St=Math.min(St,Xe.count));const wt=St-ut;if(wt<0||wt===1/0)return;je.setup(W,ee,Ue,Q,Ge);let en,pt=ae;if(Ge!==null&&(en=F.get(Ge),pt=He,pt.setIndex(en)),W.isMesh)ee.wireframe===!0?(Se.setLineWidth(ee.wireframeLinewidth*J()),pt.setMode(P.LINES)):pt.setMode(P.TRIANGLES);else if(W.isLine){let Ye=ee.linewidth;Ye===void 0&&(Ye=1),Se.setLineWidth(Ye*J()),W.isLineSegments?pt.setMode(P.LINES):W.isLineLoop?pt.setMode(P.LINE_LOOP):pt.setMode(P.LINE_STRIP)}else W.isPoints?pt.setMode(P.POINTS):W.isSprite&&pt.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)pt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))pt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Ye=W._multiDrawStarts,In=W._multiDrawCounts,mt=W._multiDrawCount,gn=Ge?F.get(Ge).bytesPerElement:1,Ni=Pe.get(ee).currentProgram.getUniforms();for(let sn=0;sn<mt;sn++)Ni.setValue(P,"_gl_DrawID",sn),pt.render(Ye[sn]/gn,In[sn])}else if(W.isInstancedMesh)pt.renderInstances(ut,wt,W.count);else if(Q.isInstancedBufferGeometry){const Ye=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,In=Math.min(Q.instanceCount,Ye);pt.renderInstances(ut,wt,In)}else pt.render(ut,wt)};function Ze(E,H,Q){E.transparent===!0&&E.side===fn&&E.forceSinglePass===!1?(E.side=Jt,E.needsUpdate=!0,lt(E,H,Q),E.side=di,E.needsUpdate=!0,lt(E,H,Q),E.side=fn):lt(E,H,Q)}this.compile=function(E,H,Q=null){Q===null&&(Q=E),d=ze.get(Q),d.init(H),M.push(d),Q.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),E!==Q&&E.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();const ee=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const be=W.material;if(be)if(Array.isArray(be))for(let Ie=0;Ie<be.length;Ie++){const Ue=be[Ie];Ze(Ue,Q,W),ee.add(Ue)}else Ze(be,Q,W),ee.add(be)}),M.pop(),d=null,ee},this.compileAsync=function(E,H,Q=null){const ee=this.compile(E,H,Q);return new Promise(W=>{function be(){if(ee.forEach(function(Ie){Pe.get(Ie).currentProgram.isReady()&&ee.delete(Ie)}),ee.size===0){W(E);return}setTimeout(be,10)}re.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let at=null;function vt(E){at&&at(E)}function Dt(){qt.stop()}function Wt(){qt.start()}const qt=new uh;qt.setAnimationLoop(vt),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(E){at=E,te.setAnimationLoop(E),E===null?qt.stop():qt.start()},te.addEventListener("sessionstart",Dt),te.addEventListener("sessionend",Wt),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(H),H=te.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,H,L),d=ze.get(E,M.length),d.init(H),M.push(d),ne.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),$.setFromProjectionMatrix(ne),Ee=this.localClippingEnabled,he=oe.init(this.clippingPlanes,Ee),m=ve.get(E,w.length),m.init(),w.push(m),te.enabled===!0&&te.isPresenting===!0){const be=x.xr.getDepthSensingMesh();be!==null&&bn(be,H,-1/0,x.sortObjects)}bn(E,H,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ue,fe),K=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,K&&ke.addToRenderList(m,E),this.info.render.frame++,he===!0&&oe.beginShadows();const Q=d.state.shadowsArray;Ce.render(Q,E,H),he===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=m.opaque,W=m.transmissive;if(d.setupLights(),H.isArrayCamera){const be=H.cameras;if(W.length>0)for(let Ie=0,Ue=be.length;Ie<Ue;Ie++){const Ge=be[Ie];pi(ee,W,E,Ge)}K&&ke.render(E);for(let Ie=0,Ue=be.length;Ie<Ue;Ie++){const Ge=be[Ie];mn(m,E,Ge,Ge.viewport)}}else W.length>0&&pi(ee,W,E,H),K&&ke.render(E),mn(m,E,H);L!==null&&(R.updateMultisampleRenderTarget(L),R.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(x,E,H),je.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(d=M[M.length-1],he===!0&&oe.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function bn(E,H,Q,ee){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){ee&&se.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ne);const Ie=Z.update(E),Ue=E.material;Ue.visible&&m.push(E,Ie,Ue,Q,se.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){const Ie=Z.update(E),Ue=E.material;if(ee&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),se.copy(E.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),se.copy(Ie.boundingSphere.center)),se.applyMatrix4(E.matrixWorld).applyMatrix4(ne)),Array.isArray(Ue)){const Ge=Ie.groups;for(let et=0,st=Ge.length;et<st;et++){const Xe=Ge[et],ut=Ue[Xe.materialIndex];ut&&ut.visible&&m.push(E,Ie,ut,Q,se.z,Xe)}}else Ue.visible&&m.push(E,Ie,Ue,Q,se.z,null)}}const be=E.children;for(let Ie=0,Ue=be.length;Ie<Ue;Ie++)bn(be[Ie],H,Q,ee)}function mn(E,H,Q,ee){const W=E.opaque,be=E.transmissive,Ie=E.transparent;d.setupLightsView(Q),he===!0&&oe.setGlobalState(x.clippingPlanes,Q),ee&&Se.viewport(D.copy(ee)),W.length>0&&Re(W,H,Q),be.length>0&&Re(be,H,Q),Ie.length>0&&Re(Ie,H,Q),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function pi(E,H,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ee.id]===void 0&&(d.state.transmissionRenderTarget[ee.id]=new ui(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?qs:qn,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));const be=d.state.transmissionRenderTarget[ee.id],Ie=ee.viewport||D;be.setSize(Ie.z,Ie.w);const Ue=x.getRenderTarget();x.setRenderTarget(be),x.getClearColor(I),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),K&&ke.render(Q);const Ge=x.toneMapping;x.toneMapping=$n;const et=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),d.setupLightsView(ee),he===!0&&oe.setGlobalState(x.clippingPlanes,ee),Re(E,Q,ee),R.updateMultisampleRenderTarget(be),R.updateRenderTargetMipmap(be),re.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Xe=0,ut=H.length;Xe<ut;Xe++){const St=H[Xe],wt=St.object,en=St.geometry,pt=St.material,Ye=St.group;if(pt.side===fn&&wt.layers.test(ee.layers)){const In=pt.side;pt.side=Jt,pt.needsUpdate=!0,tt(wt,Q,ee,en,pt,Ye),pt.side=In,pt.needsUpdate=!0,st=!0}}st===!0&&(R.updateMultisampleRenderTarget(be),R.updateRenderTargetMipmap(be))}x.setRenderTarget(Ue),x.setClearColor(I,z),et!==void 0&&(ee.viewport=et),x.toneMapping=Ge}function Re(E,H,Q){const ee=H.isScene===!0?H.overrideMaterial:null;for(let W=0,be=E.length;W<be;W++){const Ie=E[W],Ue=Ie.object,Ge=Ie.geometry,et=ee===null?Ie.material:ee,st=Ie.group;Ue.layers.test(Q.layers)&&tt(Ue,H,Q,Ge,et,st)}}function tt(E,H,Q,ee,W,be){E.onBeforeRender(x,H,Q,ee,W,be),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(x,H,Q,ee,E,be),W.transparent===!0&&W.side===fn&&W.forceSinglePass===!1?(W.side=Jt,W.needsUpdate=!0,x.renderBufferDirect(Q,H,ee,W,E,be),W.side=di,W.needsUpdate=!0,x.renderBufferDirect(Q,H,ee,W,E,be),W.side=fn):x.renderBufferDirect(Q,H,ee,W,E,be),E.onAfterRender(x,H,Q,ee,W,be)}function lt(E,H,Q){H.isScene!==!0&&(H=Me);const ee=Pe.get(E),W=d.state.lights,be=d.state.shadowsArray,Ie=W.state.version,Ue=ye.getParameters(E,W.state,be,H,Q),Ge=ye.getProgramCacheKey(Ue);let et=ee.programs;ee.environment=E.isMeshStandardMaterial?H.environment:null,ee.fog=H.fog,ee.envMap=(E.isMeshStandardMaterial?U:y).get(E.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,et===void 0&&(E.addEventListener("dispose",me),et=new Map,ee.programs=et);let st=et.get(Ge);if(st!==void 0){if(ee.currentProgram===st&&ee.lightsStateVersion===Ie)return bt(E,Ue),st}else Ue.uniforms=ye.getUniforms(E),E.onBeforeCompile(Ue,x),st=ye.acquireProgram(Ue,Ge),et.set(Ge,st),ee.uniforms=Ue.uniforms;const Xe=ee.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Xe.clippingPlanes=oe.uniform),bt(E,Ue),ee.needsLights=ht(E),ee.lightsStateVersion=Ie,ee.needsLights&&(Xe.ambientLightColor.value=W.state.ambient,Xe.lightProbe.value=W.state.probe,Xe.directionalLights.value=W.state.directional,Xe.directionalLightShadows.value=W.state.directionalShadow,Xe.spotLights.value=W.state.spot,Xe.spotLightShadows.value=W.state.spotShadow,Xe.rectAreaLights.value=W.state.rectArea,Xe.ltc_1.value=W.state.rectAreaLTC1,Xe.ltc_2.value=W.state.rectAreaLTC2,Xe.pointLights.value=W.state.point,Xe.pointLightShadows.value=W.state.pointShadow,Xe.hemisphereLights.value=W.state.hemi,Xe.directionalShadowMap.value=W.state.directionalShadowMap,Xe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Xe.spotShadowMap.value=W.state.spotShadowMap,Xe.spotLightMatrix.value=W.state.spotLightMatrix,Xe.spotLightMap.value=W.state.spotLightMap,Xe.pointShadowMap.value=W.state.pointShadowMap,Xe.pointShadowMatrix.value=W.state.pointShadowMatrix),ee.currentProgram=st,ee.uniformsList=null,st}function Je(E){if(E.uniformsList===null){const H=E.currentProgram.getUniforms();E.uniformsList=Ir.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function bt(E,H){const Q=Pe.get(E);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function Be(E,H,Q,ee,W){H.isScene!==!0&&(H=Me),R.resetTextureUnits();const be=H.fog,Ie=ee.isMeshStandardMaterial?H.environment:null,Ue=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:vs,Ge=(ee.isMeshStandardMaterial?U:y).get(ee.envMap||Ie),et=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,st=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Xe=!!Q.morphAttributes.position,ut=!!Q.morphAttributes.normal,St=!!Q.morphAttributes.color;let wt=$n;ee.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(wt=x.toneMapping);const en=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,pt=en!==void 0?en.length:0,Ye=Pe.get(ee),In=d.state.lights;if(he===!0&&(Ee===!0||E!==S)){const ln=E===S&&ee.id===b;oe.setState(ee,E,ln)}let mt=!1;ee.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==In.state.version||Ye.outputColorSpace!==Ue||W.isBatchedMesh&&Ye.batching===!1||!W.isBatchedMesh&&Ye.batching===!0||W.isBatchedMesh&&Ye.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ye.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ye.instancing===!1||!W.isInstancedMesh&&Ye.instancing===!0||W.isSkinnedMesh&&Ye.skinning===!1||!W.isSkinnedMesh&&Ye.skinning===!0||W.isInstancedMesh&&Ye.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ye.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ye.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ye.instancingMorph===!1&&W.morphTexture!==null||Ye.envMap!==Ge||ee.fog===!0&&Ye.fog!==be||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==oe.numPlanes||Ye.numIntersection!==oe.numIntersection)||Ye.vertexAlphas!==et||Ye.vertexTangents!==st||Ye.morphTargets!==Xe||Ye.morphNormals!==ut||Ye.morphColors!==St||Ye.toneMapping!==wt||Ye.morphTargetsCount!==pt)&&(mt=!0):(mt=!0,Ye.__version=ee.version);let gn=Ye.currentProgram;mt===!0&&(gn=lt(ee,H,W));let Ni=!1,sn=!1,ws=!1;const Et=gn.getUniforms(),wn=Ye.uniforms;if(Se.useProgram(gn.program)&&(Ni=!0,sn=!0,ws=!0),ee.id!==b&&(b=ee.id,sn=!0),Ni||S!==E){Se.buffers.depth.getReversed()?(Y.copy(E.projectionMatrix),Od(Y),Fd(Y),Et.setValue(P,"projectionMatrix",Y)):Et.setValue(P,"projectionMatrix",E.projectionMatrix),Et.setValue(P,"viewMatrix",E.matrixWorldInverse);const Jn=Et.map.cameraPosition;Jn!==void 0&&Jn.setValue(P,ie.setFromMatrixPosition(E.matrixWorld)),we.logarithmicDepthBuffer&&Et.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Et.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,sn=!0,ws=!0)}if(W.isSkinnedMesh){Et.setOptional(P,W,"bindMatrix"),Et.setOptional(P,W,"bindMatrixInverse");const ln=W.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Et.setValue(P,"boneTexture",ln.boneTexture,R))}W.isBatchedMesh&&(Et.setOptional(P,W,"batchingTexture"),Et.setValue(P,"batchingTexture",W._matricesTexture,R),Et.setOptional(P,W,"batchingIdTexture"),Et.setValue(P,"batchingIdTexture",W._indirectTexture,R),Et.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&Et.setValue(P,"batchingColorTexture",W._colorsTexture,R));const Es=Q.morphAttributes;if((Es.position!==void 0||Es.normal!==void 0||Es.color!==void 0)&&X.update(W,Q,gn),(sn||Ye.receiveShadow!==W.receiveShadow)&&(Ye.receiveShadow=W.receiveShadow,Et.setValue(P,"receiveShadow",W.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(wn.envMap.value=Ge,wn.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&H.environment!==null&&(wn.envMapIntensity.value=H.environmentIntensity),sn&&(Et.setValue(P,"toneMappingExposure",x.toneMappingExposure),Ye.needsLights&&Lt(wn,ws),be&&ee.fog===!0&&de.refreshFogUniforms(wn,be),de.refreshMaterialUniforms(wn,ee,G,q,d.state.transmissionRenderTarget[E.id]),Ir.upload(P,Je(Ye),wn,R)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ir.upload(P,Je(Ye),wn,R),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Et.setValue(P,"center",W.center),Et.setValue(P,"modelViewMatrix",W.modelViewMatrix),Et.setValue(P,"normalMatrix",W.normalMatrix),Et.setValue(P,"modelMatrix",W.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const ln=ee.uniformsGroups;for(let Jn=0,Qn=ln.length;Jn<Qn;Jn++){const cl=ln[Jn];k.update(cl,gn),k.bind(cl,gn)}}return gn}function Lt(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function ht(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,H,Q){Pe.get(E.texture).__webglTexture=H,Pe.get(E.depthTexture).__webglTexture=Q;const ee=Pe.get(E);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=Q===void 0,ee.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,H){const Q=Pe.get(E);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,Q=0){L=E,T=H,C=Q;let ee=!0,W=null,be=!1,Ie=!1;if(E){const Ge=Pe.get(E);if(Ge.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(P.FRAMEBUFFER,null),ee=!1;else if(Ge.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Ge.__hasExternalTextures)R.rebindTextures(E,Pe.get(E.texture).__webglTexture,Pe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Xe=E.depthTexture;if(Ge.__boundDepthTexture!==Xe){if(Xe!==null&&Pe.has(Xe)&&(E.width!==Xe.image.width||E.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const et=E.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ie=!0);const st=Pe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(st[H])?W=st[H][Q]:W=st[H],be=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?W=Pe.get(E).__webglMultisampledFramebuffer:Array.isArray(st)?W=st[Q]:W=st,D.copy(E.viewport),B.copy(E.scissor),O=E.scissorTest}else D.copy(_e).multiplyScalar(G).floor(),B.copy(Oe).multiplyScalar(G).floor(),O=We;if(Se.bindFramebuffer(P.FRAMEBUFFER,W)&&ee&&Se.drawBuffers(E,W),Se.viewport(D),Se.scissor(B),Se.setScissorTest(O),be){const Ge=Pe.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ge.__webglTexture,Q)}else if(Ie){const Ge=Pe.get(E.texture),et=H||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ge.__webglTexture,Q||0,et)}b=-1},this.readRenderTargetPixels=function(E,H,Q,ee,W,be,Ie){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ue=Ue[Ie]),Ue){Se.bindFramebuffer(P.FRAMEBUFFER,Ue);try{const Ge=E.texture,et=Ge.format,st=Ge.type;if(!we.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-ee&&Q>=0&&Q<=E.height-W&&P.readPixels(H,Q,ee,W,Fe.convert(et),Fe.convert(st),be)}finally{const Ge=L!==null?Pe.get(L).__webglFramebuffer:null;Se.bindFramebuffer(P.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(E,H,Q,ee,W,be,Ie){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ue=Ue[Ie]),Ue){const Ge=E.texture,et=Ge.format,st=Ge.type;if(!we.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=E.width-ee&&Q>=0&&Q<=E.height-W){Se.bindFramebuffer(P.FRAMEBUFFER,Ue);const Xe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Xe),P.bufferData(P.PIXEL_PACK_BUFFER,be.byteLength,P.STREAM_READ),P.readPixels(H,Q,ee,W,Fe.convert(et),Fe.convert(st),0);const ut=L!==null?Pe.get(L).__webglFramebuffer:null;Se.bindFramebuffer(P.FRAMEBUFFER,ut);const St=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ud(P,St,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Xe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,be),P.deleteBuffer(Xe),P.deleteSync(St),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,H=null,Q=0){E.isTexture!==!0&&(Fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1]);const ee=Math.pow(2,-Q),W=Math.floor(E.image.width*ee),be=Math.floor(E.image.height*ee),Ie=H!==null?H.x:0,Ue=H!==null?H.y:0;R.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,Q,0,0,Ie,Ue,W,be),Se.unbindTexture()},this.copyTextureToTexture=function(E,H,Q=null,ee=null,W=0){E.isTexture!==!0&&(Fs("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,E=arguments[1],H=arguments[2],W=arguments[3]||0,Q=null);let be,Ie,Ue,Ge,et,st,Xe,ut,St;const wt=E.isCompressedTexture?E.mipmaps[W]:E.image;Q!==null?(be=Q.max.x-Q.min.x,Ie=Q.max.y-Q.min.y,Ue=Q.isBox3?Q.max.z-Q.min.z:1,Ge=Q.min.x,et=Q.min.y,st=Q.isBox3?Q.min.z:0):(be=wt.width,Ie=wt.height,Ue=wt.depth||1,Ge=0,et=0,st=0),ee!==null?(Xe=ee.x,ut=ee.y,St=ee.z):(Xe=0,ut=0,St=0);const en=Fe.convert(H.format),pt=Fe.convert(H.type);let Ye;H.isData3DTexture?(R.setTexture3D(H,0),Ye=P.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(R.setTexture2DArray(H,0),Ye=P.TEXTURE_2D_ARRAY):(R.setTexture2D(H,0),Ye=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,H.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,H.unpackAlignment);const In=P.getParameter(P.UNPACK_ROW_LENGTH),mt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),gn=P.getParameter(P.UNPACK_SKIP_PIXELS),Ni=P.getParameter(P.UNPACK_SKIP_ROWS),sn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,wt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,wt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ge),P.pixelStorei(P.UNPACK_SKIP_ROWS,et),P.pixelStorei(P.UNPACK_SKIP_IMAGES,st);const ws=E.isDataArrayTexture||E.isData3DTexture,Et=H.isDataArrayTexture||H.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const wn=Pe.get(E),Es=Pe.get(H),ln=Pe.get(wn.__renderTarget),Jn=Pe.get(Es.__renderTarget);Se.bindFramebuffer(P.READ_FRAMEBUFFER,ln.__webglFramebuffer),Se.bindFramebuffer(P.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let Qn=0;Qn<Ue;Qn++)ws&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pe.get(E).__webglTexture,W,st+Qn),E.isDepthTexture?(Et&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pe.get(H).__webglTexture,W,St+Qn),P.blitFramebuffer(Ge,et,be,Ie,Xe,ut,be,Ie,P.DEPTH_BUFFER_BIT,P.NEAREST)):Et?P.copyTexSubImage3D(Ye,W,Xe,ut,St+Qn,Ge,et,be,Ie):P.copyTexSubImage2D(Ye,W,Xe,ut,St+Qn,Ge,et,be,Ie);Se.bindFramebuffer(P.READ_FRAMEBUFFER,null),Se.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Et?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Ye,W,Xe,ut,St,be,Ie,Ue,en,pt,wt.data):H.isCompressedArrayTexture?P.compressedTexSubImage3D(Ye,W,Xe,ut,St,be,Ie,Ue,en,wt.data):P.texSubImage3D(Ye,W,Xe,ut,St,be,Ie,Ue,en,pt,wt):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,W,Xe,ut,be,Ie,en,pt,wt.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,W,Xe,ut,wt.width,wt.height,en,wt.data):P.texSubImage2D(P.TEXTURE_2D,W,Xe,ut,be,Ie,en,pt,wt);P.pixelStorei(P.UNPACK_ROW_LENGTH,In),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,mt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,gn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ni),P.pixelStorei(P.UNPACK_SKIP_IMAGES,sn),W===0&&H.generateMipmaps&&P.generateMipmap(Ye),Se.unbindTexture()},this.copyTextureToTexture3D=function(E,H,Q=null,ee=null,W=0){return E.isTexture!==!0&&(Fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,ee=arguments[1]||null,E=arguments[2],H=arguments[3],W=arguments[4]||0),Fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,H,Q,ee,W)},this.initRenderTarget=function(E){Pe.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),Se.unbindTexture()},this.resetState=function(){T=0,C=0,L=null,Se.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}class Ja{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new nt(e),this.near=t,this.far=n}clone(){return new Ja(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class xh extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class yh extends xs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Hr=new A,Vr=new A,hc=new Mt,Ls=new ps,_r=new Zr,Uo=new A,dc=new A;class q0 extends At{constructor(e=new Ht,t=new yh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Hr.fromBufferAttribute(t,s-1),Vr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Hr.distanceTo(Vr);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(s),_r.radius+=r,e.ray.intersectsSphere(_r)===!1)return;hc.copy(s).invert(),Ls.copy(e.ray).applyMatrix4(hc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let _=p,m=v-1;_<m;_+=c){const d=h.getX(_),w=h.getX(_+1),M=xr(this,e,Ls,l,d,w);M&&t.push(M)}if(this.isLineLoop){const _=h.getX(v-1),m=h.getX(p),d=xr(this,e,Ls,l,_,m);d&&t.push(d)}}else{const p=Math.max(0,o.start),v=Math.min(f.count,o.start+o.count);for(let _=p,m=v-1;_<m;_+=c){const d=xr(this,e,Ls,l,_,_+1);d&&t.push(d)}if(this.isLineLoop){const _=xr(this,e,Ls,l,v-1,p);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function xr(i,e,t,n,s,r){const o=i.geometry.attributes.position;if(Hr.fromBufferAttribute(o,s),Vr.fromBufferAttribute(o,r),t.distanceSqToSegment(Hr,Vr,Uo,dc)>n)return;Uo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Uo);if(!(l<e.near||l>e.far))return{distance:l,point:dc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const uc=new A,fc=new A;class Z0 extends q0{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)uc.fromBufferAttribute(t,s),fc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uc.distanceTo(fc);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ss extends Qt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ln{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ce:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new A,s=[],r=[],o=[],a=new A,l=new Mt;for(let p=0;p<=e;p++){const v=p/e;s[p]=this.getTangentAt(v,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Ot(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,v))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ot(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],p*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Qa extends Ln{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ce){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class K0 extends Qa{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function el(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const yr=new A,Oo=new el,Fo=new el,Bo=new el;class Mh extends Ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new A){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(yr.subVectors(s[0],s[1]).add(s[0]),c=yr);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(yr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),v<1e-4&&(v=_),m<1e-4&&(m=_),Oo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,v,_,m),Fo.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,v,_,m),Bo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,v,_,m)}else this.curveType==="catmullrom"&&(Oo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Fo.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Bo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Oo.calc(l),Fo.calc(l),Bo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function pc(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function j0(i,e){const t=1-i;return t*t*e}function J0(i,e){return 2*(1-i)*i*e}function Q0(i,e){return i*i*e}function zs(i,e,t,n){return j0(i,e)+J0(i,t)+Q0(i,n)}function eg(i,e){const t=1-i;return t*t*t*e}function tg(i,e){const t=1-i;return 3*t*t*i*e}function ng(i,e){return 3*(1-i)*i*i*e}function ig(i,e){return i*i*i*e}function Hs(i,e,t,n,s){return eg(i,e)+tg(i,t)+ng(i,n)+ig(i,s)}class Sh extends Ln{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hs(e,s.x,r.x,o.x,a.x),Hs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class sg extends Ln{constructor(e=new A,t=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new A){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hs(e,s.x,r.x,o.x,a.x),Hs(e,s.y,r.y,o.y,a.y),Hs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class bh extends Ln{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ji extends Ln{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wh extends Ln{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(zs(e,s.x,r.x,o.x),zs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tl extends Ln{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(zs(e,s.x,r.x,o.x),zs(e,s.y,r.y,o.y),zs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eh extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(pc(a,l.x,c.x,h.x,u.x),pc(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ce().fromArray(s))}return this}}var Gr=Object.freeze({__proto__:null,ArcCurve:K0,CatmullRomCurve3:Mh,CubicBezierCurve:Sh,CubicBezierCurve3:sg,EllipseCurve:Qa,LineCurve:bh,LineCurve3:Ji,QuadraticBezierCurve:wh,QuadraticBezierCurve3:tl,SplineCurve:Eh});class Ia extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gr[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Gr[s.type]().fromJSON(s))}return this}}class mc extends Ia{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new bh(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new wh(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Sh(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Eh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new Qa(e,t,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class jr extends Ht{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ot(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/t,u=new A,f=new ce,p=new A,v=new A,_=new A;let m=0,d=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:m=e[w+1].x-e[w].x,d=e[w+1].y-e[w].y,p.x=d*1,p.y=-m,p.z=d*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[w+1].x-e[w].x,d=e[w+1].y-e[w].y,p.x=d*1,p.y=-m,p.z=d*0,v.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(v)}for(let w=0;w<=t;w++){const M=n+w*h*s,x=Math.sin(M),N=Math.cos(M);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*x,u.y=e[T].y,u.z=e[T].x*N,o.push(u.x,u.y,u.z),f.x=w/t,f.y=T/(e.length-1),a.push(f.x,f.y);const C=l[3*T+0]*x,L=l[3*T+1],b=l[3*T+0]*N;c.push(C,L,b)}}for(let w=0;w<t;w++)for(let M=0;M<e.length-1;M++){const x=M+w*e.length,N=x,T=x+e.length,C=x+e.length+1,L=x+1;r.push(N,T,L),r.push(C,L,T)}this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jr(e.points,e.segments,e.phiStart,e.phiLength)}}class Jr extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new A,h=new ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class pn extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],p=[];let v=0;const _=[],m=n/2;let d=0;w(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(p,2));function w(){const x=new A,N=new A;let T=0;const C=(t-e)/n;for(let L=0;L<=r;L++){const b=[],S=L/r,D=S*(t-e)+e;for(let B=0;B<=s;B++){const O=B/s,I=O*l+a,z=Math.sin(I),V=Math.cos(I);N.x=D*z,N.y=-S*n+m,N.z=D*V,u.push(N.x,N.y,N.z),x.set(z,C,V).normalize(),f.push(x.x,x.y,x.z),p.push(O,1-S),b.push(v++)}_.push(b)}for(let L=0;L<s;L++)for(let b=0;b<r;b++){const S=_[b][L],D=_[b+1][L],B=_[b+1][L+1],O=_[b][L+1];(e>0||b!==0)&&(h.push(S,D,O),T+=3),(t>0||b!==r-1)&&(h.push(D,B,O),T+=3)}c.addGroup(d,T,0),d+=T}function M(x){const N=v,T=new ce,C=new A;let L=0;const b=x===!0?e:t,S=x===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),v++;const D=v;for(let B=0;B<=s;B++){const I=B/s*l+a,z=Math.cos(I),V=Math.sin(I);C.x=b*V,C.y=m*S,C.z=b*z,u.push(C.x,C.y,C.z),f.push(0,S,0),T.x=z*.5+.5,T.y=V*.5*S+.5,p.push(T.x,T.y),v++}for(let B=0;B<s;B++){const O=N+B,I=D+B;x===!0?h.push(I,I+1,O):h.push(I+1,I,O),L+=3}c.addGroup(d,L,x===!0?1:2),d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qr extends pn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Qr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class eo extends mc{constructor(e){super(e),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new mc().fromJSON(s))}return this}}const rg={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Th(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,p;if(n&&(r=hg(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let v=t;v<s;v+=t)u=i[v],f=i[v+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Ws(r,o,t,a,l,p,0),o}};function Th(i,e,t,n,s){let r,o;if(s===Mg(i,e,t,n)>0)for(r=e;r<t;r+=n)o=gc(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=gc(r,i[r],i[r+1],o);return o&&to(o,o.next)&&($s(o),o=o.next),o}function Ri(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(to(t,t.next)||Pt(t.prev,t,t.next)===0)){if($s(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ws(i,e,t,n,s,r,o){if(!i)return;!o&&r&&mg(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?ag(i,n,s,r):og(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),$s(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=lg(Ri(i),e,t),Ws(i,e,t,n,s,r,2)):o===2&&cg(i,e,t,n,s,r):Ws(Ri(i),e,t,n,s,r,1);break}}}function og(i){const e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c;let v=n.next;for(;v!==e;){if(v.x>=h&&v.x<=f&&v.y>=u&&v.y<=p&&is(s,a,r,l,o,c,v.x,v.y)&&Pt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function ag(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Pt(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=a<l?a<c?a:c:l<c?l:c,v=h<u?h<f?h:f:u<f?u:f,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,d=Na(p,v,e,t,n),w=Na(_,m,e,t,n);let M=i.prevZ,x=i.nextZ;for(;M&&M.z>=d&&x&&x.z<=w;){if(M.x>=p&&M.x<=_&&M.y>=v&&M.y<=m&&M!==s&&M!==o&&is(a,h,l,u,c,f,M.x,M.y)&&Pt(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=p&&x.x<=_&&x.y>=v&&x.y<=m&&x!==s&&x!==o&&is(a,h,l,u,c,f,x.x,x.y)&&Pt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=d;){if(M.x>=p&&M.x<=_&&M.y>=v&&M.y<=m&&M!==s&&M!==o&&is(a,h,l,u,c,f,M.x,M.y)&&Pt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=w;){if(x.x>=p&&x.x<=_&&x.y>=v&&x.y<=m&&x!==s&&x!==o&&is(a,h,l,u,c,f,x.x,x.y)&&Pt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function lg(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!to(s,r)&&Ah(s,n,n.next,r)&&Xs(s,r)&&Xs(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),$s(n),$s(n.next),n=i=r),n=n.next}while(n!==i);return Ri(n)}function cg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_g(o,a)){let l=Ch(o,a);o=Ri(o,o.next),l=Ri(l,l.next),Ws(o,e,t,n,s,r,0),Ws(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function hg(i,e,t,n){const s=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Th(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(vg(c));for(s.sort(dg),r=0;r<s.length;r++)t=ug(s[r],t);return t}function dg(i,e){return i.x-e.x}function ug(i,e){const t=fg(i,e);if(!t)return e;const n=Ch(t,i);return Ri(n,n.next),Ri(t,t.next)}function fg(i,e){let t=e,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&is(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Xs(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&pg(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function pg(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function mg(i,e,t,n){let s=i;do s.z===0&&(s.z=Na(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gg(s)}function gg(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function Na(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function vg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function is(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function _g(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!xg(i,e)&&(Xs(i,e)&&Xs(e,i)&&yg(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||to(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function to(i,e){return i.x===e.x&&i.y===e.y}function Ah(i,e,t,n){const s=Sr(Pt(i,e,t)),r=Sr(Pt(i,e,n)),o=Sr(Pt(t,n,i)),a=Sr(Pt(t,n,e));return!!(s!==r&&o!==a||s===0&&Mr(i,t,e)||r===0&&Mr(i,n,e)||o===0&&Mr(t,i,n)||a===0&&Mr(t,e,n))}function Mr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Sr(i){return i>0?1:i<0?-1:0}function xg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ah(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Xs(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function yg(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ch(i,e){const t=new Ua(i.i,i.x,i.y),n=new Ua(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function gc(i,e,t,n){const s=new Ua(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $s(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ua(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Mg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Vs{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Vs.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];vc(e),_c(n,e);let o=e.length;t.forEach(vc);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,_c(n,t[l]);const a=rg.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function vc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function _c(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class bs extends Ht{constructor(e=new eo([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:Sg;let M,x=!1,N,T,C,L;d&&(M=d.getSpacedPoints(h),x=!0,f=!1,N=d.computeFrenetFrames(h,!1),T=new A,C=new A,L=new A),f||(m=0,p=0,v=0,_=0);const b=a.extractPoints(c);let S=b.shape;const D=b.holes;if(!Vs.isClockWise(S)){S=S.reverse();for(let K=0,J=D.length;K<J;K++){const P=D[K];Vs.isClockWise(P)&&(D[K]=P.reverse())}}const O=Vs.triangulateShape(S,D),I=S;for(let K=0,J=D.length;K<J;K++){const P=D[K];S=S.concat(P)}function z(K,J,P){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(J,P)}const V=S.length,q=O.length;function G(K,J,P){let ge,re,we;const Se=K.x-J.x,$e=K.y-J.y,Pe=P.x-K.x,R=P.y-K.y,y=Se*Se+$e*$e,U=Se*R-$e*Pe;if(Math.abs(U)>Number.EPSILON){const F=Math.sqrt(y),j=Math.sqrt(Pe*Pe+R*R),Z=J.x-$e/F,ye=J.y+Se/F,de=P.x-R/j,ve=P.y+Pe/j,ze=((de-Z)*R-(ve-ye)*Pe)/(Se*R-$e*Pe);ge=Z+Se*ze-K.x,re=ye+$e*ze-K.y;const oe=ge*ge+re*re;if(oe<=2)return new ce(ge,re);we=Math.sqrt(oe/2)}else{let F=!1;Se>Number.EPSILON?Pe>Number.EPSILON&&(F=!0):Se<-Number.EPSILON?Pe<-Number.EPSILON&&(F=!0):Math.sign($e)===Math.sign(R)&&(F=!0),F?(ge=-$e,re=Se,we=Math.sqrt(y)):(ge=Se,re=$e,we=Math.sqrt(y/2))}return new ce(ge/we,re/we)}const ue=[];for(let K=0,J=I.length,P=J-1,ge=K+1;K<J;K++,P++,ge++)P===J&&(P=0),ge===J&&(ge=0),ue[K]=G(I[K],I[P],I[ge]);const fe=[];let _e,Oe=ue.concat();for(let K=0,J=D.length;K<J;K++){const P=D[K];_e=[];for(let ge=0,re=P.length,we=re-1,Se=ge+1;ge<re;ge++,we++,Se++)we===re&&(we=0),Se===re&&(Se=0),_e[ge]=G(P[ge],P[we],P[Se]);fe.push(_e),Oe=Oe.concat(_e)}for(let K=0;K<m;K++){const J=K/m,P=p*Math.cos(J*Math.PI/2),ge=v*Math.sin(J*Math.PI/2)+_;for(let re=0,we=I.length;re<we;re++){const Se=z(I[re],ue[re],ge);Y(Se.x,Se.y,-P)}for(let re=0,we=D.length;re<we;re++){const Se=D[re];_e=fe[re];for(let $e=0,Pe=Se.length;$e<Pe;$e++){const R=z(Se[$e],_e[$e],ge);Y(R.x,R.y,-P)}}}const We=v+_;for(let K=0;K<V;K++){const J=f?z(S[K],Oe[K],We):S[K];x?(C.copy(N.normals[0]).multiplyScalar(J.x),T.copy(N.binormals[0]).multiplyScalar(J.y),L.copy(M[0]).add(C).add(T),Y(L.x,L.y,L.z)):Y(J.x,J.y,0)}for(let K=1;K<=h;K++)for(let J=0;J<V;J++){const P=f?z(S[J],Oe[J],We):S[J];x?(C.copy(N.normals[K]).multiplyScalar(P.x),T.copy(N.binormals[K]).multiplyScalar(P.y),L.copy(M[K]).add(C).add(T),Y(L.x,L.y,L.z)):Y(P.x,P.y,u/h*K)}for(let K=m-1;K>=0;K--){const J=K/m,P=p*Math.cos(J*Math.PI/2),ge=v*Math.sin(J*Math.PI/2)+_;for(let re=0,we=I.length;re<we;re++){const Se=z(I[re],ue[re],ge);Y(Se.x,Se.y,u+P)}for(let re=0,we=D.length;re<we;re++){const Se=D[re];_e=fe[re];for(let $e=0,Pe=Se.length;$e<Pe;$e++){const R=z(Se[$e],_e[$e],ge);x?Y(R.x,R.y+M[h-1].y,M[h-1].x+P):Y(R.x,R.y,u+P)}}}$(),he();function $(){const K=s.length/3;if(f){let J=0,P=V*J;for(let ge=0;ge<q;ge++){const re=O[ge];ne(re[2]+P,re[1]+P,re[0]+P)}J=h+m*2,P=V*J;for(let ge=0;ge<q;ge++){const re=O[ge];ne(re[0]+P,re[1]+P,re[2]+P)}}else{for(let J=0;J<q;J++){const P=O[J];ne(P[2],P[1],P[0])}for(let J=0;J<q;J++){const P=O[J];ne(P[0]+V*h,P[1]+V*h,P[2]+V*h)}}n.addGroup(K,s.length/3-K,0)}function he(){const K=s.length/3;let J=0;Ee(I,J),J+=I.length;for(let P=0,ge=D.length;P<ge;P++){const re=D[P];Ee(re,J),J+=re.length}n.addGroup(K,s.length/3-K,1)}function Ee(K,J){let P=K.length;for(;--P>=0;){const ge=P;let re=P-1;re<0&&(re=K.length-1);for(let we=0,Se=h+m*2;we<Se;we++){const $e=V*we,Pe=V*(we+1),R=J+ge+$e,y=J+re+$e,U=J+re+Pe,F=J+ge+Pe;ie(R,y,U,F)}}}function Y(K,J,P){l.push(K),l.push(J),l.push(P)}function ne(K,J,P){se(K),se(J),se(P);const ge=s.length/3,re=w.generateTopUV(n,s,ge-3,ge-2,ge-1);Me(re[0]),Me(re[1]),Me(re[2])}function ie(K,J,P,ge){se(K),se(J),se(ge),se(J),se(P),se(ge);const re=s.length/3,we=w.generateSideWallUV(n,s,re-6,re-3,re-2,re-1);Me(we[0]),Me(we[1]),Me(we[3]),Me(we[1]),Me(we[2]),Me(we[3])}function se(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Me(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bg(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Gr[s.type]().fromJSON(s)),new bs(n,e.options)}}const Sg={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ce(r,o),new ce(a,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],p=e[s*3+1],v=e[s*3+2],_=e[r*3],m=e[r*3+1],d=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ce(o,1-l),new ce(c,1-u),new ce(f,1-v),new ce(_,1-d)]:[new ce(a,1-l),new ce(h,1-u),new ce(p,1-v),new ce(m,1-d)]}};function bg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ci extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new A,f=new A,p=[],v=[],_=[],m=[];for(let d=0;d<=n;d++){const w=[],M=d/n;let x=0;d===0&&o===0?x=.5/t:d===n&&l===Math.PI&&(x=-.5/t);for(let N=0;N<=t;N++){const T=N/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+M*a),v.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(T+x,1-M),w.push(c++)}h.push(w)}for(let d=0;d<n;d++)for(let w=0;w<t;w++){const M=h[d][w+1],x=h[d][w],N=h[d+1][w],T=h[d+1][w+1];(d!==0||o>0)&&p.push(M,x,T),(d!==n-1||l<Math.PI)&&p.push(x,N,T)}this.setIndex(p),this.setAttribute("position",new ft(v,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ci(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ys extends Ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new A,u=new A,f=new A;for(let p=0;p<=n;p++)for(let v=0;v<=s;v++){const _=v/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(v/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let v=1;v<=s;v++){const _=(s+1)*p+v-1,m=(s+1)*(p-1)+v-1,d=(s+1)*(p-1)+v,w=(s+1)*p+v;o.push(_,m,w),o.push(m,d,w)}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ys(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Wr extends Ht{constructor(e=new tl(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new A,l=new A,c=new ce;let h=new A;const u=[],f=[],p=[],v=[];_(),this.setIndex(v),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(p,2));function _(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),w(),d()}function m(M){h=e.getPointAt(M/t,h);const x=o.normals[M],N=o.binormals[M];for(let T=0;T<=s;T++){const C=T/s*Math.PI*2,L=Math.sin(C),b=-Math.cos(C);l.x=b*x.x+L*N.x,l.y=b*x.y+L*N.y,l.z=b*x.z+L*N.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let M=1;M<=t;M++)for(let x=1;x<=s;x++){const N=(s+1)*(M-1)+(x-1),T=(s+1)*M+(x-1),C=(s+1)*M+x,L=(s+1)*(M-1)+x;v.push(N,T,L),v.push(T,C,L)}}function w(){for(let M=0;M<=t;M++)for(let x=0;x<=s;x++)c.x=M/t,c.y=x/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Wr(new Gr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class qe extends xs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nl extends qe{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class no extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class wg extends no{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ko=new Mt,xc=new A,yc=new A;class il{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ka,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;xc.setFromMatrixPosition(e.matrixWorld),t.position.copy(xc),yc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yc),t.updateMatrixWorld(),ko.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ko),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ko)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Eg extends il{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=kr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Tg extends no{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Eg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Mc=new Mt,Is=new A,zo=new A;class Ag extends il{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Is.setFromMatrixPosition(e.matrixWorld),n.position.copy(Is),zo.copy(n.position),zo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(zo),n.updateMatrixWorld(),s.makeTranslation(-Is.x,-Is.y,-Is.z),Mc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mc)}}class Ph extends no{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ag}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Cg extends il{constructor(){super(new fh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ho extends no{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Cg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Sc=new Mt;class Pg{constructor(e,t,n=0,s=1/0){this.ray=new ps(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Za,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sc),this}intersectObject(e,t=!0,n=[]){return Oa(e,this,n,t),n.sort(bc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Oa(e[s],this,n,t);return n.sort(bc),n}}function bc(i,e){return i.distance-e.distance}function Oa(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Oa(r[o],e,t,!0)}}class wc{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ot(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ec extends Z0{constructor(e=10,t=10,n=4473924,s=8947848){n=new nt(n),s=new nt(s);const r=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,p=0,v=-a;f<=t;f++,v+=o){l.push(-a,0,v,a,0,v),l.push(v,0,-a,v,0,a);const _=f===r?n:s;_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3}const h=new Ht;h.setAttribute("position",new ft(l,3)),h.setAttribute("color",new ft(c,3));const u=new yh({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Rg extends Ii{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Va}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Va);const Tc={type:"change"},sl={type:"start"},Rh={type:"end"},br=new ps,Ac=new li,Dg=Math.cos(70*Id.DEG2RAD),Ut=new A,nn=2*Math.PI,xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Vo=1e-6;class Lg extends Rg{constructor(e,t=null){super(e,t),this.state=xt.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:rs.ROTATE,MIDDLE:rs.DOLLY,RIGHT:rs.PAN},this.touches={ONE:ts.ROTATE,TWO:ts.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new Zn,this._lastTargetPosition=new A,this._quat=new Zn().setFromUnitVectors(e.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wc,this._sphericalDelta=new wc,this._scale=1,this._panOffset=new A,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new A,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ng.bind(this),this._onPointerDown=Ig.bind(this),this._onPointerUp=Ug.bind(this),this._onContextMenu=Vg.bind(this),this._onMouseWheel=Bg.bind(this),this._onKeyDown=kg.bind(this),this._onTouchStart=zg.bind(this),this._onTouchMove=Hg.bind(this),this._onMouseDown=Og.bind(this),this._onMouseMove=Fg.bind(this),this._interceptControlDown=Gg.bind(this),this._interceptControlUp=Wg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Tc),this.update(),this.state=xt.NONE}update(e=null){const t=this.object.position;Ut.copy(t).sub(this.target),Ut.applyQuaternion(this._quat),this._spherical.setFromVector3(Ut),this.autoRotate&&this.state===xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=nn:n>Math.PI&&(n-=nn),s<-Math.PI?s+=nn:s>Math.PI&&(s-=nn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ut.setFromSpherical(this._spherical),Ut.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ut),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Ut.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ut.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(br.origin.copy(this.object.position),br.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(br.direction))<Dg?this.object.lookAt(this.target):(Ac.setFromNormalAndCoplanarPoint(this.object.up,this.target),br.intersectPlane(Ac,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Vo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Vo||this._lastTargetPosition.distanceToSquared(this.target)>Vo?(this.dispatchEvent(Tc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?nn/60*this.autoRotateSpeed*e:nn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ut.setFromMatrixColumn(t,0),Ut.multiplyScalar(-e),this._panOffset.add(Ut)}_panUp(e,t){this.screenSpacePanning===!0?Ut.setFromMatrixColumn(t,1):(Ut.setFromMatrixColumn(t,0),Ut.crossVectors(this.object.up,Ut)),Ut.multiplyScalar(e),this._panOffset.add(Ut)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ut.copy(s).sub(this.target);let r=Ut.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-nn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Ig(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Ng(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ug(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Rh),this.state=xt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Og(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case rs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=xt.DOLLY;break;case rs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xt.ROTATE}break;case rs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xt.PAN}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(sl)}function Fg(i){switch(this.state){case xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Bg(i){this.enabled===!1||this.enableZoom===!1||this.state!==xt.NONE||(i.preventDefault(),this.dispatchEvent(sl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Rh))}function kg(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function zg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ts.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=xt.TOUCH_ROTATE;break;case ts.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=xt.TOUCH_PAN;break;default:this.state=xt.NONE}break;case 2:switch(this.touches.TWO){case ts.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=xt.TOUCH_DOLLY_PAN;break;case ts.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=xt.TOUCH_DOLLY_ROTATE;break;default:this.state=xt.NONE}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(sl)}function Hg(i){switch(this._trackPointer(i),this.state){case xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=xt.NONE}}function Vg(i){this.enabled!==!1&&i.preventDefault()}function Gg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Wg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Xg extends xh{constructor(){super();const e=new Dn;e.deleteAttribute("uv");const t=new qe({side:Jt}),n=new qe,s=new Ph(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Ne(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Ne(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Ne(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new Ne(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Ne(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new Ne(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new Ne(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const f=new Ne(e,Zi(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const p=new Ne(e,Zi(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const v=new Ne(e,Zi(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const _=new Ne(e,Zi(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new Ne(e,Zi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const d=new Ne(e,Zi(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Zi(i){const e=new jn;return e.color.setScalar(i),e}const Ns=new A;function hn(i,e,t,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ns.copy(e),Ns[n]=0,Ns.normalize();const c=.5*o/(o+a),h=1-Ns.angleTo(i)/l;return Math.sign(Ns[t])===1?h*c:a/(o+a)+c+c*(1-h)}class un extends Dn{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new A,l=new A,c=new A(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,v=new A,_=.5/s;for(let m=0,d=0;m<h.length;m+=3,d+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:v.set(1,0,0),f[d+0]=hn(v,l,"z","y",r,n),f[d+1]=1-hn(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),f[d+0]=1-hn(v,l,"z","y",r,n),f[d+1]=1-hn(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),f[d+0]=1-hn(v,l,"x","z",r,e),f[d+1]=hn(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),f[d+0]=1-hn(v,l,"x","z",r,e),f[d+1]=1-hn(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),f[d+0]=1-hn(v,l,"x","y",r,e),f[d+1]=1-hn(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),f[d+0]=hn(v,l,"x","y",r,e),f[d+1]=1-hn(v,l,"y","x",r,t);break}}}function $g(){const i=document.createElement("canvas");i.width=1472,i.height=1024;const e=i.getContext("2d");e.fillStyle="#317660",e.fillRect(0,0,i.width,i.height);const t=36,n=46,s=32,r=(i.width-t*2)/n,o=(i.height-t*2)/s;e.strokeStyle="rgba(235, 245, 240, 0.22)",e.lineWidth=1;for(let l=0;l<=n;l++){const c=t+l*r;e.beginPath(),e.moveTo(c,t),e.lineTo(c,i.height-t),e.stroke()}for(let l=0;l<=s;l++){const c=t+l*o;e.beginPath(),e.moveTo(t,c),e.lineTo(i.width-t,c),e.stroke()}e.strokeStyle="rgba(245, 250, 248, 0.45)",e.lineWidth=2;for(let l=0;l<=n;l+=5){const c=t+l*r;e.beginPath(),e.moveTo(c,t),e.lineTo(c,i.height-t),e.stroke()}for(let l=0;l<=s;l+=5){const c=t+l*o;e.beginPath(),e.moveTo(t,c),e.lineTo(i.width-t,c),e.stroke()}e.strokeStyle="rgba(255, 255, 255, 0.65)",e.lineWidth=3,e.strokeRect(t,t,i.width-t*2,i.height-t*2),e.fillStyle="rgba(245, 252, 248, 0.85)",e.font='bold 20px "Oswald", sans-serif',e.textAlign="center",e.textBaseline="middle";for(let l=5;l<=40;l+=5)e.fillText(String(l),t+l*r,i.height-t/2);e.font='bold 16px "JetBrains Mono", monospace',e.textAlign="left",e.fillText("HAKIMI · NIGHT VISION MAT · CM",t+8,t-16);const a=new Ss(i);return a.colorSpace=zt,a.anisotropy=8,a}function Yg(){const i=document.createElement("canvas");i.width=256,i.height=128;const e=i.getContext("2d"),t=new Ss(i);t.colorSpace=zt;let n="";function s(r="happy",o=!1){const a=`${r}:${o?1:0}`;if(a===n)return;n=a;const l=e.createRadialGradient(128,64,16,128,64,140);l.addColorStop(0,"#0c182c"),l.addColorStop(1,"#060c17"),e.fillStyle=l,e.fillRect(0,0,256,128),e.fillStyle="rgba(120, 235, 255, 0.04)";for(let h=0;h<128;h+=3)e.fillRect(0,h,256,1);e.strokeStyle="#7ef9ff",e.fillStyle="#7ef9ff",e.lineCap="round",e.lineJoin="round",e.shadowColor="#3de8ff",e.shadowBlur=10;const c=o&&r!=="sleep"&&r!=="alert"?"blink":r;if(c==="blink")e.lineWidth=8,e.beginPath(),e.moveTo(46,58),e.lineTo(96,58),e.moveTo(160,58),e.lineTo(210,58),e.stroke(),e.lineWidth=5,e.beginPath(),e.arc(128,86,14,.15*Math.PI,.85*Math.PI),e.stroke();else if(c==="mambo"){const h=(u,f,p)=>{e.beginPath(),e.moveTo(u,f+p*.35),e.bezierCurveTo(u-p,f-p*.3,u-p*.5,f-p,u,f-p*.35),e.bezierCurveTo(u+p*.5,f-p,u+p,f-p*.3,u,f+p*.35),e.fill()};e.fillStyle="#ff7eb6",e.shadowColor="#ff5ea3",h(72,54,24),h(184,54,24),e.fillStyle="rgba(255, 126, 182, 0.45)",e.shadowBlur=0,e.beginPath(),e.ellipse(42,82,13,6,0,0,Math.PI*2),e.ellipse(214,82,13,6,0,0,Math.PI*2),e.fill(),e.strokeStyle="#7ef9ff",e.shadowColor="#3de8ff",e.shadowBlur=8,e.lineWidth=5,e.beginPath(),e.arc(120,88,9,0,Math.PI),e.arc(138,88,9,0,Math.PI),e.stroke()}else c==="pet"?(e.lineWidth=8,e.beginPath(),e.moveTo(52,40),e.lineTo(86,56),e.lineTo(52,72),e.moveTo(204,40),e.lineTo(170,56),e.lineTo(204,72),e.stroke(),e.fillStyle="rgba(255, 126, 182, 0.72)",e.shadowBlur=0,e.beginPath(),e.ellipse(44,84,14,7,0,0,Math.PI*2),e.ellipse(212,84,14,7,0,0,Math.PI*2),e.fill(),e.lineWidth=5,e.shadowBlur=8,e.beginPath(),e.arc(128,84,16,.1*Math.PI,.9*Math.PI),e.stroke()):c==="alert"?(e.lineWidth=7,e.strokeStyle="#ffd166",e.shadowColor="#ffb703",e.beginPath(),e.arc(72,54,22,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(184,54,22,0,Math.PI*2),e.stroke(),e.fillStyle="#ffd166",e.beginPath(),e.arc(72,54,8,0,Math.PI*2),e.arc(184,54,8,0,Math.PI*2),e.fill(),e.fillStyle="#ffffff",e.shadowBlur=0,e.beginPath(),e.arc(68,49,3,0,Math.PI*2),e.arc(180,49,3,0,Math.PI*2),e.fill(),e.strokeStyle="#ffd166",e.beginPath(),e.arc(128,94,8,0,Math.PI*2),e.stroke()):c==="sleep"?(e.lineWidth=6,e.beginPath(),e.arc(72,56,18,.1*Math.PI,.9*Math.PI),e.stroke(),e.beginPath(),e.arc(184,56,18,.1*Math.PI,.9*Math.PI),e.stroke(),e.shadowBlur=0,e.font='bold 24px "JetBrains Mono", monospace',e.fillText("Zzz",194,30)):(e.lineWidth=8,e.beginPath(),e.arc(72,62,22,1.12*Math.PI,1.88*Math.PI),e.stroke(),e.beginPath(),e.arc(184,62,22,1.12*Math.PI,1.88*Math.PI),e.stroke(),e.fillStyle="rgba(255, 130, 175, 0.42)",e.shadowBlur=0,e.beginPath(),e.ellipse(44,82,13,6,0,0,Math.PI*2),e.ellipse(212,82,13,6,0,0,Math.PI*2),e.fill(),e.strokeStyle="#7ef9ff",e.shadowColor="#3de8ff",e.shadowBlur=8,e.lineWidth=5,e.beginPath(),e.arc(120,86,8,.05*Math.PI,.95*Math.PI),e.arc(136,86,8,.05*Math.PI,.95*Math.PI),e.stroke());e.shadowBlur=0,t.needsUpdate=!0}return s("happy",!1),{canvas:i,texture:t,draw:s}}function Zs(i="esp32"){const e=document.createElement("canvas");e.width=512,e.height=256;const t=e.getContext("2d"),n=(r,o,a=5)=>{t.fillStyle="#e6bd53",t.beginPath(),t.arc(r,o,a,0,Math.PI*2),t.fill(),t.fillStyle="#1b2028",t.beginPath(),t.arc(r,o,a*.42,0,Math.PI*2),t.fill()};if(i==="esp32"){t.fillStyle="#1d232f",t.fillRect(0,0,512,256),t.strokeStyle="rgba(95, 112, 138, 0.35)",t.lineWidth=2;for(let r=0;r<15;r++){const o=46+r*28;n(o,18,6),n(o,238,6)}t.strokeStyle="#e5b84b",t.lineWidth=4,t.beginPath(),t.moveTo(46,60),t.lineTo(46,196),t.lineTo(66,196),t.lineTo(66,80),t.lineTo(86,80),t.lineTo(86,196),t.stroke(),t.fillStyle="#dbe4f0",t.font='bold 15px "JetBrains Mono", monospace',t.fillText("ESP32-DEVKIT V1",112,62),t.font='bold 11px "JetBrains Mono", monospace',t.fillStyle="#ffd166",t.fillText("VIN  GND  IO25  IO26  IO27  EN",112,40),t.fillStyle="#7ef9ff",t.fillText("3V3  GND  IO22  IO21  IO19  IO18  IO4  IO2",112,214)}else if(i==="pca9685"){t.fillStyle="#143c70",t.fillRect(0,0,512,256);for(const[r,o]of[[20,20],[492,20],[20,236],[492,236]])n(r,o,10);t.strokeStyle="rgba(255,255,255,0.22)",t.lineWidth=2,t.strokeRect(10,10,492,236),t.fillStyle="#ffffff",t.font='bold 18px "JetBrains Mono", monospace',t.fillText("PCA9685 16-CH 12-BIT PWM",110,224),t.font='13px "JetBrains Mono", monospace',t.fillText("V+  GND",22,165),t.fillText("PWM  V+  GND",380,145)}else if(i==="hcsr04"){t.fillStyle="#165a9c",t.fillRect(0,0,512,256);for(const[r,o]of[[22,22],[490,22],[22,234],[490,234]])n(r,o,9);t.fillStyle="#ffffff",t.font='bold 20px "JetBrains Mono", monospace',t.fillText("HC-SR04",214,34),t.font='14px "JetBrains Mono", monospace',t.fillText("VCC  TRIG  ECHO  GND",168,236)}else i==="buck"?(t.fillStyle="#1a5a92",t.fillRect(0,0,512,256),n(24,24,9),n(488,232,9),t.fillStyle="#ffffff",t.font='bold 18px "JetBrains Mono", monospace',t.fillText("LM2596 BUCK · REF.",142,34),t.font='14px "JetBrains Mono", monospace',t.fillText("IN+  IN-",24,230),t.fillText("OUT+ OUT-",390,230)):(t.fillStyle="#b93232",t.fillRect(0,0,512,256),t.strokeStyle="#e5b84b",t.lineWidth=6,t.beginPath(),t.arc(256,128,72,0,Math.PI*2),t.stroke(),t.fillStyle="#ffffff",t.font='bold 18px "JetBrains Mono", monospace',t.fillText("TTP223 TOUCH",188,236));const s=new Ss(e);return s.colorSpace=zt,s.anisotropy=4,s}function qg(){const i=document.createElement("canvas");i.width=256,i.height=256;const e=i.getContext("2d");e.fillStyle="#2563d4",e.fillRect(0,0,256,256);const t=e.createLinearGradient(0,0,256,0);t.addColorStop(0,"rgba(255,255,255,0.05)"),t.addColorStop(.35,"rgba(255,255,255,0.22)"),t.addColorStop(.7,"rgba(0,0,0,0.12)"),t.addColorStop(1,"rgba(0,0,0,0.04)"),e.fillStyle=t,e.fillRect(0,0,256,256),e.fillStyle="#13203a",e.fillRect(0,28,256,36),e.fillStyle="#ffffff",e.font='bold 18px "JetBrains Mono", monospace',e.fillText("18650 3.7V 2600mAh",24,52),e.font='bold 15px "Roboto Condensed", sans-serif',e.fillText("LI-ION · PROTECTED",58,138);const n=new Ss(i);return n.colorSpace=zt,n}function Zg(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d");e.fillStyle="#1f2633",e.fillRect(0,0,128,128),e.fillStyle="#8b95a5";for(let n=12;n<120;n+=12)for(let s=12;s<120;s+=12)Math.hypot(s-64,n-64)<52&&(e.beginPath(),e.arc(s,n,2.5,0,Math.PI*2),e.fill());e.strokeStyle="#c8d0dc",e.lineWidth=6,e.beginPath(),e.arc(64,64,58,0,Math.PI*2),e.stroke();const t=new Ss(i);return t.colorSpace=zt,t}function Kg(i,e,t){const n=[],s=new Mt;function r(o){var a;if(!(o===e||!o.visible||(a=o.userData)!=null&&a.isCone)){if(o.isMesh&&o.geometry){o.geometry.boundingBox||o.geometry.computeBoundingBox();const l=o.geometry.boundingBox.clone(),c=l.getSize(new A);if(Math.min(c.x,c.y,c.z)>.009){const h=s.multiplyMatrices(t,o.matrixWorld).clone(),u=new A().setFromMatrixScale(h);l.min.add(new A(-.051/u.x,-.051/u.y,-.051/u.z)),l.max.add(new A(.051/u.x,.051/u.y,.051/u.z));const f=l.clone().applyMatrix4(h);f.local=l,f.inverse=h.invert(),f.meshId=o.uuid,n.push(f)}}o.children.forEach(r)}}return r(i),n}function jg(i){const t=new A(-9,-10,-11),n=new A(9,8,12),s=Math.ceil((n.x-t.x)/.32)+1,r=Math.ceil((n.y-t.y)/.32)+1,o=Math.ceil((n.z-t.z)/.32)+1,a=s*r*o,l=new Uint8Array(a),c=(b,S,D)=>(D*r+S)*s+b,h=(b,S)=>Math.max(0,Math.min(S-1,b)),u=b=>[h(Math.round((b.x-t.x)/.32),s),h(Math.round((b.y-t.y)/.32),r),h(Math.round((b.z-t.z)/.32),o)],f=b=>[b%s,Math.floor(b/s)%r,Math.floor(b/(s*r))],p=(b,S,D)=>new A(t.x+b*.32,t.y+S*.32,t.z+D*.32);for(const b of i){const S=u(b.min.clone().addScalar(-.14400000000000002)),D=u(b.max.clone().addScalar(.32*.45));for(let B=S[2];B<=D[2];B++)for(let O=S[1];O<=D[1];O++)for(let I=S[0];I<=D[0];I++)b.distanceToPoint(p(I,O,B))<.32*.38&&(l[c(I,O,B)]=1)}const v=new ps,_=new A,m=new A,d=new A,w=new A,M=new A,x=new ps,N=new A;function T(b,S,D=null){const B=m.subVectors(S,b).length();return B<1e-7?!0:(v.set(b,m.normalize()),!i.some(O=>{if(!O.containsPoint(b)&&!O.containsPoint(S)&&(!v.intersectBox(O,_)||_.distanceTo(b)>B+1e-4)||D&&Array.isArray(D)&&D.some(I=>I.id===O.meshId&&Math.min(b.distanceTo(I.point),S.distanceTo(I.point))<.1))return!1;if(O.local){d.copy(b).applyMatrix4(O.inverse),w.copy(S).applyMatrix4(O.inverse);const I=M.subVectors(w,d).length();return I<1e-9?O.local.containsPoint(d):(x.set(d,M.normalize()),O.local.containsPoint(d)||O.local.containsPoint(w)||!!(x.intersectBox(O.local,N)&&N.distanceTo(d)<=I+1e-4))}return O.containsPoint(b)||O.containsPoint(S)||!!(v.intersectBox(O,_)&&_.distanceTo(b)<=B+1e-4)}))}function C(b){const[S,D,B]=u(b);let O=-1,I=1/0;for(let z=0;z<=3;z++){for(let V=-z;V<=z;V++)for(let q=-z;q<=z;q++)for(let G=-z;G<=z;G++){const ue=S+G,fe=D+q,_e=B+V;if(ue<0||ue>=s||fe<0||fe>=r||_e<0||_e>=o)continue;const Oe=c(ue,fe,_e);if(l[Oe])continue;const We=p(ue,fe,_e),$=We.distanceToSquared(b);$<I&&T(b,We)&&(I=$,O=Oe)}if(O>=0)return O}return-1}function L(b,S,D=null,B=!1){const O=C(b),I=C(S);if(O<0||I<0)return null;const z=new Float32Array(a);z.fill(1/0),z[O]=0;const V=new Int32Array(a);V.fill(-1);const[q,G,ue]=f(I),fe=(J,P,ge)=>Math.abs(J-q)+Math.abs(P-G)+Math.abs(ge-ue),_e=[];function Oe(J){let P=_e.length;for(_e.push(J);P;){let ge=P-1>>1;if(_e[ge][0]<=J[0])break;_e[P]=_e[ge],P=ge}_e[P]=J}function We(){const J=_e[0],P=_e.pop();if(_e.length){let ge=0;for(;ge*2+1<_e.length;){let re=ge*2+1;if(re+1<_e.length&&_e[re+1][0]<_e[re][0]&&re++,_e[re][0]>=P[0])break;_e[ge]=_e[re],ge=re}_e[ge]=P}return J}const[$,he,Ee]=f(O);Oe([fe($,he,Ee),O,0]);const Y=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];let ne=0,ie=!1;for(;_e.length&&ne++<42e3;){const[,J,P]=We();if(P>z[J])continue;if(J===I){ie=!0;break}const[ge,re,we]=f(J);for(const[Se,$e,Pe]of Y){const R=ge+Se,y=re+$e,U=we+Pe;if(R<0||R>=s||y<0||y>=r||U<0||U>=o)continue;const F=c(R,y,U);if(l[F])continue;const j=D&&D(p(R,y,U));if(B&&j&&F!==I)continue;const Z=P+1+(j?12:0);Z>=z[F]||(z[F]=Z,V[F]=J,Oe([Z+fe(R,y,U),F,Z]))}}if(!ie)return null;const se=[S];for(let J=I;J>=0&&(se.push(p(...f(J))),J!==O);J=V[J]);se.push(b),se.reverse();function Me(J,P){if(!D)return!0;const ge=Math.max(1,Math.ceil(J.distanceTo(P)/.09)),re=new A;for(let we=1;we<ge;we++)if(D(re.copy(J).lerp(P,we/ge)))return!1;return!0}const K=[se[0]];for(let J=0;J<se.length-1;){let P=se.length-1;for(;P>J+1&&(!T(se[J],se[P])||!Me(se[J],se[P]));)P--;K.push(se[P]),J=P}return K.slice(1).every((J,P)=>T(K[P],J))?K:null}return{clear:T,plan:L}}const Ae={cream:new qe({color:16052192,roughness:.36,metalness:.04}),creamWarm:new qe({color:15459537,roughness:.42,metalness:.04}),amber:new qe({color:16171079,roughness:.32,metalness:.06}),amberDeep:new qe({color:14918955,roughness:.35,metalness:.08}),navy:new qe({color:1981020,roughness:.4,metalness:.12}),servoBlue:new qe({color:1590136,roughness:.32,metalness:.08}),brass:new qe({color:13936196,roughness:.25,metalness:.85}),gold:new qe({color:15253076,roughness:.22,metalness:.9}),silver:new qe({color:14015459,roughness:.22,metalness:.88}),darkSteel:new qe({color:3883597,roughness:.35,metalness:.72}),darkPlastic:new qe({color:2106671,roughness:.55,metalness:.1}),rubber:new qe({color:1777188,roughness:.82,metalness:.02}),greenTerm:new qe({color:2071160,roughness:.38,metalness:.05}),whiteHorn:new qe({color:16250350,roughness:.3,metalness:.02})};function Ve(i,e,t,n,s,r=3){const o=new Ne(new un(i,e,t,r,n),s.clone());return o.castShadow=!0,o.receiveShadow=!0,o}function gt(i,e,t,n,s){const r=new Ne(new pn(i,e,t,n),s.clone());return r.castShadow=!0,r.receiveShadow=!0,r}function Di(i=.16){const e=new Ke,t=gt(i,i,i*.65,12,Ae.silver);e.add(t);const n=Ve(i*1.15,i*.22,i*.22,.02,Ae.darkSteel,1);n.position.y=i*.3;const s=Ve(i*.22,i*.22,i*1.15,.02,Ae.darkSteel,1);return s.position.y=i*.3,e.add(n,s),e}function An(i,e=.22,t=2106671,n=.42){var a;const s=new Ke,r=Ve(i*e,.2,e,.03,new qe({color:t,roughness:.5}),1);r.position.y=.1,s.add(r);const o=new Dn(.055,n,.055);for(let l=0;l<i;l++){const c=new Ne(o,Ae.gold.clone());c.position.set((l-(i-1)/2)*e,.1+n/2,0),c.castShadow=!0,s.add(c);const h=new At;h.position.set(c.position.x,.1+n,0),s.add(h),((a=s.userData).pins||(a.pins=[])).push({anchor:h,axis:new A(0,1,0),plug:!0,contact:c})}return s}function Yt(i,e,t=[0,1,0],n=13937237){const s=new A(...t).normalize(),r=gt(.075,.075,.24,10,new qe({color:n,metalness:.55,roughness:.35}));r.quaternion.setFromUnitVectors(new A(0,1,0),s),r.position.set(...e).addScaledVector(s,.12),i.add(r);const o=new At;return o.position.set(...e).addScaledVector(s,.24),i.add(o),{anchor:o,axis:s,plug:!1,contact:r}}function Li(i,e){return Object.fromEntries(e.map((t,n)=>[t,i.userData.pins[n]]))}function Fa(i=.34,e=.78){const t=new Ke,n=gt(i,i,e,18,Ae.darkPlastic);n.position.y=e/2;const s=gt(i*.88,i*.88,.04,18,Ae.silver);s.position.y=e+.01;const r=Ve(i*.3,e*.92,.06,.01,Ae.whiteHorn,1);return r.position.set(0,e/2,i*.96),t.add(n,s,r),t}function Dh(i,e){const t=e/2,n=new eo;return n.absarc(0,0,t,0,Math.PI,!1),n.lineTo(-t,-i),n.absarc(0,-i,t,Math.PI,Math.PI*2,!1),n.lineTo(t,0),n}function Jg(){const i=new Ke,e=Ve(8.2,.34,13.8,.14,Ae.cream,3);i.add(e);const t=Ve(4.8,.06,8.6,.06,Ae.creamWarm,2);t.position.y=.16,i.add(t);const n=[];for(const h of[-1,1]){const u=Ve(.42,.48,12.6,.14,Ae.amber,2);u.position.set(h*4.05,.1,0),u.userData.baseX=h*4.05,u.userData.side=h,i.add(u),n.push(u)}const s=[[-3.4,5.6],[3.4,5.6],[-3.4,1.5],[3.4,1.5],[-3.4,-2.5],[3.4,-2.5],[-3.4,-5.8],[3.4,-5.8]],r=[],o=[];for(const[h,u]of s){const f=gt(.22,.22,1.8,6,Ae.brass);f.position.set(h,1.05,u),f.userData.baseY=1.05;const p=Di(.16);p.position.set(h,1.98,u),p.userData.baseY=1.98,i.add(f,p),r.push(f),o.push(p)}const a=new Ke;a.position.set(0,.55,-6.75);const l=Ve(.62,1.3,.62,.22,Ae.cream,2);l.position.set(0,.55,-.25),l.rotation.x=-.38;const c=Ve(.72,1.15,.72,.28,Ae.amber,2);return c.position.set(0,1.48,-.72),c.rotation.x=-.62,a.add(l,c),i.add(a),{group:i,tailPivot:a,rails:n,standoffs:r,screws:o}}function Qg(){const i=new Ke,e=Ve(7.8,2.35,11.4,.95,Ae.cream,4);e.position.set(0,2.55,-.45),i.add(e);const t=Ve(2.2,.22,9.4,.1,Ae.amber,2);t.position.set(0,3.68,-.5),i.add(t);for(const r of[-1,1]){const o=Ve(.55,1.35,8.8,.25,Ae.creamWarm,3);o.position.set(r*3.85,2.05,-.4),i.add(o);for(let a=0;a<3;a++){const l=Ve(.14,.55,.34,.05,Ae.navy,1);l.position.set(r*4.12,2.1,1.6-a*.9),l.rotation.x=.25,i.add(l)}}const n=gt(.42,.42,.08,16,Ae.amberDeep);n.position.set(0,3.79,-3.2),i.add(n);for(const[r,o]of[[-.45,-3.72],[-.16,-3.88],[.16,-3.88],[.45,-3.72]]){const a=gt(.14,.14,.08,12,Ae.amberDeep);a.position.set(r,3.79,o),i.add(a)}const s=Ve(5.6,.7,1.2,.3,Ae.navy,3);return s.position.set(0,2.05,5.25),i.add(s),i}function Cc(i=0){const e=new Ke,t=Ve(1.22,2.22,2.26,.12,Ae.servoBlue,2);e.add(t);const n=Ve(1.26,.24,3.24,.06,Ae.servoBlue,2);n.position.y=.56,e.add(n);for(const h of[-1.42,1.42]){const u=Di(.12);u.position.set(0,.7,h),e.add(u)}const s=gt(.56,.58,.48,20,Ae.servoBlue);s.position.set(0,1.28,.45);const r=gt(.28,.28,.48,14,Ae.servoBlue);r.position.set(0,1.28,-.15),e.add(s,r);const o=gt(.22,.22,.28,16,Ae.brass);o.position.set(0,1.62,.45);const a=Ve(.45,.16,1.4,.07,Ae.whiteHorn,2);a.position.set(0,1.72,.15);const l=Di(.11);return l.position.set(0,1.82,.45),e.add(o,a,l),[4861467,14034984,16219904].forEach((h,u)=>{var v;const f=gt(.033,.033,.83,8,new qe({color:h,roughness:.5}));f.userData.isServoLead=!0,f.rotation.x=Math.PI/2,f.position.set((u-1)*.12+i*.39,-.75,-1.49),e.add(f);const p=new At;p.position.set((u-1)*.12+i*.39,-.75,-1.905),e.add(p),((v=e.userData).pins||(v.pins=[])).push({anchor:p,axis:new A(0,0,-1),plug:!1,contact:f})}),e}function ev(i){const e=new Ke,t=Dh(Gn,1.38),n=new bs(t,{depth:.44,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2,curveSegments:14});n.rotateY(Math.PI/2),n.translate(-.22,0,0);const s=new Ne(n,Ae.cream.clone());s.castShadow=!0,s.receiveShadow=!0,e.add(s);const r=Ve(.08,Gn*.56,.44,.04,Ae.amber,2);r.position.set(i*.25,-Gn*.5,0),e.add(r);const o=gt(.24,.24,.86,12,Ae.brass);o.rotation.z=Math.PI/2,o.position.set(0,0,0),e.add(o);const a=gt(.24,.24,1.48,12,Ae.brass);return a.rotation.z=Math.PI/2,a.position.set(i*.08,-Gn,0),e.add(a),e}function tv(i){const e=new Ke,t=ks-.96,n=Dh(t,.86),s=new bs(n,{depth:.38,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2,curveSegments:14});s.rotateY(Math.PI/2),s.translate(-.19,0,0);const r=new Ne(s,Ae.navy.clone());r.castShadow=!0,r.receiveShadow=!0,e.add(r);const o=Ve(.94,.74,1.38,.26,Ae.rubber,3);o.position.set(0,-ks+.37,.14),e.add(o);const a=Ve(.58,.22,.3,.08,Ae.amber,2);a.position.set(0,-ks+.25,.74),e.add(a);const l=Di(.15);return l.rotation.z=i>0?-Math.PI/2:Math.PI/2,l.position.set(i*.28,0,0),e.add(l),e}const nv=i=>-1.24+i*.88,Go=.18;function iv(){var h;const i=new Ke,e=Ve(4.8,.2,2.6,.06,new qe({map:Zs("pca9685"),roughness:.42}),2);i.add(e);const t=[];for(const[u,f]of[[-2.15,-1.05],[2.15,-1.05],[-2.15,1.05],[2.15,1.05]]){const p=Di(.13);p.position.set(u,.14,f),p.userData.baseY=.14,i.add(p),t.push(p)}const n=Ve(.82,.68,1.16,.08,Ae.greenTerm,2);n.position.set(-1.68,.44,-.73),i.add(n);for(const u of[-.28,.28]){const f=Di(.14);f.position.set(-1.68,.79,u-.73),i.add(f)}const s=Fa(.32,.75);s.position.set(-.72,.1,-.67),i.add(s);const r=Ve(.75,.14,.55,.02,Ae.darkPlastic,1);r.position.set(.25,.16,-.35),i.add(r);const o=[];for(let u=0;u<4;u++){const f=new Ke,p=nv(u),v=An(4,Go,16171079,.36);v.position.set(p,.1,.45);const _=An(4,Go,13187899,.36);_.position.set(p,.1,.68);const m=An(4,Go,2106671,.36);m.position.set(p,.1,.91),f.add(v,_,m),i.add(f),o.push(f);for(let d=0;d<4;d++){const w=u*4+d;((h=i.userData).servoPorts||(h.servoPorts=[]))[w]=[v.userData.pins[d],_.userData.pins[d],m.userData.pins[d]]}}const a=An(6,.18,2106671,.38);a.rotation.y=Math.PI/2,a.position.set(2.25,.1,0),i.add(a);const l=An(6,.18,2106671,.38);l.rotation.y=Math.PI/2,l.position.set(-2.28,.1,.5),i.add(l);const c=["GND","OE","SCL","SDA","VCC","V+"];return i.userData.ports={...Li(a,c),...Object.fromEntries(Object.entries(Li(l,c)).map(([u,f])=>["pass_"+u,f])),powerPlus:Yt(i,[-2.09,.43,-1.01],[-1,0,0],12953946),powerMinus:Yt(i,[-2.09,.43,-.45],[-1,0,0],12953946)},{group:i,screws:t,headerBanks:o}}function sv(){const i=new Ke,e=Ve(5.4,.22,2.8,.07,new qe({map:Zs("esp32"),roughness:.42}),2);i.add(e);const t=Ve(1.75,.34,1.75,.06,Ae.silver,2);t.position.set(.9,.28,0),i.add(t);const n=Ve(.5,.12,.5,.02,Ae.darkPlastic,1);n.position.set(-1.35,.16,.2);const s=Ve(.55,.16,.42,.02,Ae.darkPlastic,1);s.position.set(-.6,.18,-.55),i.add(n,s);for(const l of[-.75,.75]){const c=Ve(.36,.16,.28,.03,Ae.silver,1);c.position.set(-2.15,.18,l),i.add(c)}const r=Ve(.7,.34,.84,.07,Ae.silver,2);r.position.set(-2.5,.26,0);const o=An(15,.26,2106671,.4);o.position.set(0,.11,-1.18);const a=An(15,.26,2106671,.4);return a.position.set(0,.11,1.18),i.add(r,o,a),i.userData.ports={...Li(o,["VIN","GND","13","12","14","27","26","25","33","32","35","34","VN","VP","EN"]),...Li(a,["3V3","GND2","15","2","4","16","17","5","18","19","21","RX0","TX0","22","23"])},i}function rv(){const i=new Ke,e=Ve(6.4,3.8,1.8,.55,Ae.cream,4);i.add(e);const t=Ve(5.2,1.55,.75,.35,Ae.creamWarm,3);t.position.set(0,-1.05,.65),i.add(t);const n=new eo;n.moveTo(-.55,0),n.quadraticCurveTo(-.7,1.35,0,1.95),n.quadraticCurveTo(.7,1.35,.55,0),n.closePath();const s=new bs(n,{depth:.5,bevelEnabled:!0,bevelThickness:.14,bevelSize:.14,bevelSegments:3}),r=new Ke,o=new Ne(s,Ae.cream.clone());o.castShadow=!0;const a=Ve(.55,1.15,.16,.15,Ae.amber,2);a.position.set(0,.9,.54),r.add(o,a),r.position.set(2.55,1.6,-.25),r.rotation.z=-.24;const l=new Ke,c=new Ne(s,Ae.cream.clone());c.castShadow=!0;const h=Ve(.55,1.15,.16,.15,Ae.amber,2);h.position.set(0,.9,.54),l.add(c,h),l.position.set(-2.55,1.6,-.25),l.rotation.z=.24,i.add(r,l);const u=Yg(),f=Ve(4.5,2.35,.3,.14,Ae.darkPlastic,2);f.position.set(0,.45,.85);const p=new Ne(new ys(3.95,1.98),new jn({map:u.texture}));p.position.set(0,.45,1.01);const v=Ve(4.3,2.25,.15,.04,Ae.servoBlue,1);v.position.set(0,.45,-.82);const _=An(4,.2,2106671,.34);_.rotation.x=-Math.PI/2,_.position.set(0,-.58,-.92),i.add(f,p,v,_),i.userData.ports=Li(_,["VCC","GND","SCL","SDA"]);for(const[m,d]of[[-1.9,1.35],[1.9,1.35],[-1.9,-.45],[1.9,-.45]]){const w=Di(.11);w.rotation.x=Math.PI/2,w.position.set(m,d,1),i.add(w)}return{group:i,earL:r,earR:l,oledFace:u,oledScreen:p}}function ov(){const i=new Ke,e=Ve(4.4,1.5,.22,.05,new qe({map:Zs("hcsr04"),roughness:.42}),2);i.add(e);const t=Zg();for(const l of[-1,1]){const c=gt(.58,.58,.95,24,Ae.silver);c.rotation.x=Math.PI/2,c.position.set(l*1.25,0,.48);const h=new Ne(new Jr(.49,20),new jn({map:t}));h.position.set(l*1.25,0,.96),i.add(c,h)}const n=Ve(.75,.28,.22,.1,Ae.silver,2);n.position.set(0,.48,.18),i.add(n);const s=An(4,.22,2106671,.36);s.rotation.x=Math.PI,s.position.set(0,-.76,.02),i.add(s),i.userData.ports=Li(s,["VCC","Trig","Echo","GND"]);const r=new Qr(4.2,22,24,1,!0);r.translate(0,-11,0),r.rotateX(-Math.PI/2);const o=new jn({color:15297357,transparent:!0,opacity:.22,side:fn,depthWrite:!1}),a=new Ne(r,o);return a.position.set(0,0,.95),a.userData.isCone=!0,a.visible=!1,i.add(a),{group:i,beamCone:a}}function av(){const i=new Ke,e=Ve(1.6,.2,1.6,.06,new qe({map:Zs("ttp223"),roughness:.4}),2),t=gt(.55,.55,.06,20,Ae.gold);t.position.y=.11;const n=Ve(.28,.1,.2,.02,Ae.darkPlastic,1);n.position.set(0,.12,.55);const s=An(3,.2,2106671,.3);return s.rotation.x=-Math.PI/2,s.position.set(0,0,-.78),i.add(e,t,n,s),i.userData.ports=Li(s,["VCC","SIG","GND"]),i}function lv(){const i=new Ke,e=new Ke;e.position.set(-2.45,.32,.31),e.userData.basePos=e.position.clone();const t=gt(.66,.66,.92,24,Ae.darkPlastic);t.position.set(0,.68,0);const n=gt(.52,.52,.04,20,Ae.darkSteel);n.position.set(0,1.15,0);const s=gt(.13,.13,.06,12,Ae.rubber);s.position.set(0,1.16,0),e.add(t,n,s),e.userData.ports={plus:Yt(e,[-.32,.26,.54],[0,0,1]),minus:Yt(e,[.32,.26,.54],[0,0,1])};const r=new Ke;r.position.set(3.44,.27,2.84),r.userData.basePos=r.position.clone();const o=new qe({color:14690344,emissive:0,emissiveIntensity:0,roughness:.18,metalness:.05}),a=new Ne(new Ci(.42,18,18),o);a.position.set(0,.8,0);const l=gt(.46,.46,.26,18,o);l.position.set(0,.54,0);const c=gt(.48,.52,.25,16,Ae.darkPlastic);c.position.set(0,.35,0);const h=Ve(.22,.22,.65,.08,new qe({color:14600348,roughness:.5}),2);h.position.set(-.76,.35,-.5);const u=Ve(.24,.24,.07,.02,new qe({color:13183530}),1);u.position.set(-.76,.35,-.65);const f=Ve(.24,.24,.07,.02,new qe({color:13183530}),1);f.position.set(-.76,.35,-.52);const p=Ve(.24,.24,.07,.02,new qe({color:7028251}),1);return p.position.set(-.76,.35,-.39),r.add(a,l,c,h,u,f,p),r.userData.ports={resIn:Yt(r,[-.76,.35,-.825],[0,0,-1]),resOut:Yt(r,[-.76,.35,-.175],[0,0,1]),anode:Yt(r,[-.25,.35,.38],[0,0,1]),cathode:Yt(r,[.25,.35,.38],[0,0,1])},i.add(e,r),{group:i,ledMat:o,buzzerSub:e,ledSub:r}}function cv(){const i=new Ke,e=Ve(4.35,1.55,7.25,.18,Ae.darkPlastic,3);e.position.set(0,2.52,-3.6),e.userData.baseY=2.52;const t=gt(.14,.14,.26,12,new qe({color:14034984,roughness:.35}));t.position.set(-1.5,-.52,3.6);const n=gt(.14,.14,.26,12,Ae.darkPlastic);n.position.set(-1.1,-.52,3.6),e.add(t,n),e.userData.ports={plus:Yt(e,[-1.5,-.52,3.65],[0,0,1],14034984),minus:Yt(e,[-1.1,-.52,3.65],[0,0,1],2106671)},i.add(e);const s=new qe({map:qg(),roughness:.28,metalness:.12}),r=[];for(const N of[-1.02,1.02]){const T=new Ke,C=gt(.9,.9,6.5,22,s);C.rotation.x=Math.PI/2;const L=gt(.45,.45,.14,16,Ae.silver);L.rotation.x=Math.PI/2,L.position.set(0,0,3.28);const b=gt(.84,.84,.08,18,Ae.whiteHorn);b.rotation.x=Math.PI/2,b.position.set(0,0,3.24),T.add(C,L,b),T.position.set(N,2.84,-3.6),T.userData.baseY=2.84,i.add(T),r.push(T)}const o=new Ke,a=Ve(2.5,.18,1.8,.05,new qe({map:Zs("buck"),roughness:.42}),2),l=Ve(.82,.56,.82,.08,Ae.darkSteel,2);l.position.set(.1,.36,.15);const c=Ve(.48,.48,.36,.04,Ae.servoBlue,1);c.position.set(-.68,.32,-.45);const h=gt(.11,.11,.1,12,Ae.brass);h.position.set(-.68,.58,-.45);const u=Fa(.24,.55);u.position.set(.82,.09,-.48);const f=Fa(.24,.55);f.position.set(.82,.09,.48),o.add(a,l,c,h,u,f);const p=Ve(.46,.15,1.78,.04,Ae.greenTerm,1);p.position.set(1.34,.02,0),o.add(p),o.userData.ports={inPlus:Yt(o,[-1.16,.16,-.6],[0,1,0]),inMinus:Yt(o,[-1.16,.16,.6],[0,1,0])};for(const[N,T]of[["outPlus",-.72],["outPlusEsp",-.43],["outPlusAux",-.14],["outMinus",.14],["outMinusEsp",.43],["outMinusAux",.72]])o.userData.ports[N]=Yt(o,[1.37,.14,T],[0,1,0],N.includes("Plus")?14034984:2106671);o.position.set(-2.45,.36,-4.6),o.userData.baseY=.36,i.add(o);const v=new Ke;v.position.set(-3.75,.44,-1.8),v.userData.baseY=.44;const _=Ve(.82,.52,1.42,.08,Ae.darkPlastic,2),m=Ve(.42,.35,.45,.06,Ae.silver,1);m.position.set(0,.34,.18),v.add(_,m),v.userData.ports={in:Yt(v,[0,.05,.72],[0,0,1]),out:Yt(v,[0,.05,-.72],[0,0,-1])};const d=new Ke,w=Ve(1.42,.15,3.2,.05,Ae.greenTerm,2);d.add(w),d.position.set(2.28,.39,-.8),i.add(d);const M=["5V_IN","5V_A","5V_B","GND_IN","GND_A","GND_B","GND_C","GND_D","GND_E","3V3_IN","3V3_A","3V3_B","ECHO_IN","ECHO_OUT","TRIG_IN","TRIG_OUT","BUZ_IN","BUZ_OUT"];d.userData.ports={};for(let N=0;N<M.length;N++){const T=N<9?-1:1,C=(N%9-4)*.34;d.userData.ports[M[N]]=Yt(d,[T*.62,.1,C],[0,1,0])}for(const N of[.5,.86]){const T=Ve(.42,.14,.16,.04,Ae.cream,1);T.position.set(0,.15,N),d.add(T)}const x=Ve(.36,.22,.38,.04,Ae.darkPlastic,1);return x.position.set(0,.19,1.24),d.add(x),i.userData.aux=d,i.add(v),{group:i,holder:e,cells:r,buckGroup:o,swGroup:v,swKnob:m}}function hv(i,e){const t=new Ke,n={},s=[],r={power:14034984,ground:2106671,scl:16032353,sda:2792847,signal:3835647,pwm:16219904},o=new Mt;function a(Y){return Y.anchor.updateWorldMatrix(!0,!1),Y.anchor.getWorldPosition(new A).applyMatrix4(o)}function l(Y,ne,ie=.68){const se=Y.axis.clone().transformDirection(Y.anchor.matrixWorld).transformDirection(o);return ne.clone().addScaledVector(se,ie)}function c(Y,ne,ie,se,Me={}){if(!ne||!ie)throw Error("Missing electrical terminal: "+Y);let K=n[Y];K||(K=new Ke,K.userData.wireId=Y,n[Y]=K,t.add(K));const J=new Ne(new Ht,new qe({color:se,roughness:.5}));J.userData.routeStatus="pending",J.userData.wireId=Y,J.userData.isWireTube=!0,J.userData.fullDrawCount=0,K.add(J);const P=[ne,ie].map((ge,re)=>{var Se;if(!ge.plug)return null;const we=Ve(.12,.18,.12,.02,Ae.darkPlastic,1);return we.userData.plugRole=re?"end":"start",we.userData.terminalMeshId=(Se=ge.contact)==null?void 0:Se.uuid,K.add(we),we});s.push({wid:Y,from:ne,to:ie,mesh:J,plugs:P,opts:Me,last:null})}const{esp:h,pca:u,servos:f,holder:p,buck:v,sw:_,aux:m,oled:d,us:w,touch:M,buzzer:x,led:N}=i,T=(Y,ne,ie,se,Me)=>c(Y,ne,ie,r[se]??se,Me),C="wire_power",L="wire_i2c_driver",b="wire_i2c_oled";T(C,p.plus,_.in,"power",{lane:-4.7,height:2.5}),T(C,_.out,v.inPlus,"power",{lane:-4.8,height:1.05,finished:!0}),T(C,p.minus,v.inMinus,"ground",{lane:-4.5,height:2.4}),T(C,v.outPlus,u.powerPlus,"power",{lane:-3.05,height:1.8,finishedHeight:1,finished:!0}),T(C,v.outMinus,u.powerMinus,"ground",{lane:-3.16,height:1.95,finishedHeight:1,finished:!0}),T(C,v.outPlusEsp,h.VIN,"power",{lane:-1.7,height:3.7}),T(C,v.outMinusEsp,h.GND,"ground",{lane:-1.52,height:3.85}),T(C,v.outPlusAux,m["5V_IN"],"power",{lane:-3,height:4.25,finishedHeight:1,finished:!0}),T(C,v.outMinusAux,m.GND_IN,"ground",{lane:-3.1,height:4.4,finishedHeight:1,finished:!0}),T(C,h["3V3"],m["3V3_IN"],"power",{lane:2,height:3.6}),T(L,m["3V3_A"],u.VCC,"power",{lane:2.85,height:2,finishedHeight:1,finished:!0}),T(L,m.GND_A,u.GND,"ground",{lane:2.99,height:2.14,finishedHeight:1,finished:!0}),T(L,h[22],u.SCL,"scl",{lane:2,height:3.5}),T(L,h[21],u.SDA,"sda",{lane:2.17,height:3.65});for(const[Y,[ne,ie]]of[["VCC","power"],["GND","ground"],["SCL","scl"],["SDA","sda"]].entries())T(b,u["pass_"+ne],d[ne],ie,{lane:-2.95-Y*.17,height:2.5+Y*.15,head:!0});f.forEach(({pins:Y,side:ne,rear:ie,channel:se,joint:Me},K)=>{const J="wire_servos";for(let P=0;P<3;P++)T(J,u.servoPorts[se][P],Y[2-P],["pwm","power",4861467][P],{servo:!0,side:ne,rear:ie,joint:Me,channel:se,k:P,finished:!1})}),T("wire_us",m["5V_A"],w.VCC,"power",{head:!0,lane:3.3,height:2.45}),T("wire_us",h[18],m.TRIG_IN,"signal",{lane:2,height:3.4}),T("wire_us",m.TRIG_OUT,w.Trig,"signal",{head:!0,lane:3.48,height:2.6}),T("wire_us",w.Echo,m.ECHO_IN,16171079,{head:!0,lane:3.65,height:2.75}),T("wire_us",m.ECHO_OUT,h[19],16171079,{lane:2.2,height:3.55}),T("wire_us",m.GND_B,w.GND,"ground",{head:!0,lane:3.8,height:2.9}),T("wire_touch",m["3V3_B"],M.VCC,"power",{head:!0,lane:3,height:4.5}),T("wire_touch",h[4],M.SIG,"signal",{head:!0,lane:2.8,height:4.65}),T("wire_touch",m.GND_C,M.GND,"ground",{head:!0,lane:3.2,height:4.8}),T("wire_buzzer",h[25],m.BUZ_IN,"signal",{lane:-2,height:3.9}),T("wire_buzzer",m["5V_B"],x.plus,"power",{lane:1.8,height:1.7,finishedHeight:1,finished:!0}),T("wire_buzzer",m.BUZ_OUT,x.minus,"ground",{lane:1.7,height:1.9,finishedHeight:.95,finished:!0}),T("wire_led",h[2],N.resIn,16171079,{lane:3.2,height:3.8}),T("wire_led",N.resOut,N.anode,16171079,{short:!0,finished:!0}),T("wire_led",m.GND_D,N.cathode,"ground",{lane:3.4,height:2.1,finishedHeight:.95,finished:!0});function S(Y,ne,ie,se,Me,K=0){const J=[Y,ie];if(Me.short)J.push(new A(ie.x,Math.max(ie.y,se.y)+.24,ie.z),new A(se.x,Math.max(ie.y,se.y)+.24,se.z));else if(Me.servo){const P=Me.side*(4.65+Me.joint*.22+Me.k*.12+K*.32),ge=1.12+Me.channel*.07+Me.k*.11+Math.abs(K)*.3,re=ie.z+.32+Me.channel*.03+Me.k*.05;J.push(new A(ie.x,ge,ie.z),new A(ie.x,ge,re),new A(P,ge,re),new A(P,ge,se.z),new A(P,se.y,se.z),new A(se.x,se.y,se.z))}else{const P=(Me.lane??3)+K,ge=Math.max(((q?Me.finishedHeight??Me.height:Me.height)??2.6)+Math.abs(K)*.55,ie.y,se.y);J.push(new A(ie.x,ge,ie.z),new A(P,ge,ie.z),new A(P,ge,se.z),new A(se.x,ge,se.z))}return J.push(se,ne),J.filter((P,ge)=>ge===0||P.distanceToSquared(J[ge-1])>1e-4)}function D(Y){let ne=Y[0];const ie=new Ia;for(let se=1;se<Y.length-1;se++){const Me=Y[se-1],K=Y[se],J=Y[se+1],P=Math.min(.18,Me.distanceTo(K)*.31,J.distanceTo(K)*.31),ge=K.clone().lerp(Me,P/Me.distanceTo(K)),re=K.clone().lerp(J,P/K.distanceTo(J));ie.add(new Ji(ne,ge)),ie.add(new tl(ge,K,re)),ne=re}return ie.add(new Ji(ne,Y.at(-1))),ie}function B(Y){return Y.filter((ne,ie,se)=>!ie||ne.distanceToSquared(se[ie-1])>1e-6)}function O(Y){return Y.slice(1).reduce((ne,ie,se)=>ne+ie.distanceTo(Y[se]),0)}function I(Y,ne,ie,se,Me){const K=Y.getSpacedPoints(Math.min(700,Math.max(50,Math.ceil(Y.getLength()*34))));return K.slice(1).every((J,P)=>{const ge=K[P];return ne.clear(ge,J,Me)})}function z(Y){const ne=new Ia;for(let ie=1;ie<Y.length;ie++)ne.add(new Ji(Y[ie-1],Y[ie]));return ne}function V(Y,ne,ie,se){const Me=[];for(const K of[.16,.22,.36,.53,.74,1,1.25,1.55]){const J=l(Y,ne,K);ie.clear(ne,J,se)&&Me.push(J)}return Me}let q=!1;function G(Y){if(q!==Y){q=Y;for(const ne of s){const ie=!Y||ne.opts.finished;ne.mesh.visible=!!(ie&&ne.curve),ne.plugs.forEach(se=>{se&&(se.visible=!!(ie&&ne.curve))}),ne.layoutKey=null}}}const ue=Y=>n[Y.wid].visible&&(!q||Y.opts.finished);function fe(){for(const Y of s)Y.opts.servo&&Y.to.contact&&(Y.to.contact.visible=!q||!!(ue(Y)&&Y.mesh.visible))}function _e(Y=!1,ne="base"){var Pe,R;if(e.updateWorldMatrix(!0,!0),o.copy(t.matrixWorld).invert(),!Object.entries(n).filter(([,y])=>y.visible).map(([y])=>y).join("|")&&!Y)return;const se=[];for(const y of s){if(!Y&&!ue(y))continue;const U=a(y.from),F=a(y.to);!Y&&y.last&&y.curve&&y.layoutKey===ne&&U.distanceToSquared(y.last[0])<4e-6&&F.distanceToSquared(y.last[1])<4e-6||se.push({w:y,a:U,b:F})}if(!se.length)return;for(const y of s)y.opts.servo&&y.to.contact&&ue(y)&&(y.to.contact.visible=!0);const Me=jg(Kg(e,t,o)),K=.14,J=.095,P=new Map,ge=y=>[Math.floor(y.x/K),Math.floor(y.y/K),Math.floor(y.z/K)],re=(y,U,F)=>(y+256)*1048576+(U+256)*1024+F+256;function we(y,U,F){const j=Math.max(2,Math.ceil(y.getLength()/.032));for(const Z of y.getSpacedPoints(j)){const ye=re(...ge(Z));P.has(ye)||P.set(ye,[]),P.get(ye).push({p:Z,a:U,b:F})}}function Se(y,U,F,j=!1){if(!j&&(y.distanceToSquared(U)<.12**2||y.distanceToSquared(F)<.12**2))return!1;const[Z,ye,de]=ge(y);for(let ve=-1;ve<=1;ve++)for(let ze=-1;ze<=1;ze++)for(let oe=-1;oe<=1;oe++)for(const Ce of P.get(re(Z+ve,ye+ze,de+oe))||[]){if(y.distanceToSquared(Ce.p)>=(j?.07:J)**2)continue;if(![U,F].some(X=>(X.distanceToSquared(Ce.a)<.045**2||X.distanceToSquared(Ce.b)<.045**2)&&y.distanceToSquared(X)<.24**2))return!0}return!1}for(const y of s){if(y.wid!=="wire_i2c_driver"&&!(y.opts.servo&&y.opts.channel===6)||!ue(y))continue;const U=a(y.from),F=a(y.to);we(new Ji(U,l(y.from,U,.24)),U,F),we(new Ji(F,l(y.to,F,.24)),U,F)}const $e=new Set(se.map(y=>y.w));for(const y of s)ue(y)&&!$e.has(y)&&y.last&&y.curve&&y.layoutKey===ne&&we(y.curve,...y.last);for(const{w:y,a:U,b:F}of se){let je=function(me){let Qe=0,it=0,Ze=0;for(let at=1;at<me.length;at++){const vt=me[at-1].distanceTo(me[at]),Dt=Math.max(1,Math.ceil(vt/.075));Qe+=vt;for(let Wt=1;Wt<=Dt;Wt++)ke(Fe.copy(me[at-1]).lerp(me[at],Wt/Dt))&&(it+=vt/Dt);for(let Wt=1;Wt<=Dt;Wt++)ae(Fe.copy(me[at-1]).lerp(me[at],Wt/Dt))&&(Ze+=vt/Dt)}return Qe+it*30+Ze*22},k=function(me,Qe,it){const Ze=je(me);if(Ze>=oe)return;let at=D(me);I(at,Me,U,F,j)||(at=z(me)),I(at,Me,U,F,j)&&(de=me,ve=Qe,ze=it,oe=Ze,Ce=at)};const j=[{id:(Pe=y.from.contact)==null?void 0:Pe.uuid,point:U},{id:(R=y.to.contact)==null?void 0:R.uuid,point:F}],Z=V(y.from,U,Me,j),ye=V(y.to,F,Me,j);let de=null,ve,ze,oe=1/0,Ce=null;const ke=me=>Se(me,U,F),X=me=>Se(me,U,F,!0),ae=me=>Math.abs(me.x)>5.65||me.y>Math.max(2.45,U.y+.55,F.y+.55)||me.z<Math.min(U.z,F.z)-1.1||me.z>Math.max(U.z,F.z)+1.1,He=me=>ae(me)||ke(me),Fe=new A;for(const me of Z.slice(0,3))for(const Qe of ye.slice(0,3))for(const it of[0,.18,-.18,.36,-.36,.58,-.58,.85,-.85]){const Ze=B(S(U,F,me,Qe,y.opts,it)),at=Ze.slice(1,-1);at.slice(1).every((vt,Dt)=>Me.clear(at[Dt],vt))&&k(Ze,me,Qe)}for(const me of Z.slice(0,2))for(const Qe of ye.slice(0,2)){const it=Me.plan(me,Qe,He,!0);if(it&&k(B([U,...it,F]),me,Qe),de&&oe<O(de)+.2)break}if(!de)for(const me of Z.slice(0,3))for(const Qe of ye.slice(0,3)){const it=Me.plan(me,Qe,He,!1);it&&k(B([U,...it,F]),me,Qe)}let pe=Ce;if(pe&&pe.getSpacedPoints(Math.ceil(pe.getLength()/.035)).some(X)){let Qe=function(Ze){return Ze.reduce((at,vt)=>at+Number(X(vt)),0)},me=pe.getSpacedPoints(Math.ceil(pe.getLength()/.05));for(let Ze=0;Ze<12;Ze++){let at=me.findIndex((bn,mn)=>mn>2&&mn<me.length-3&&X(bn));if(at<0)break;let vt=at;for(;vt+1<me.length-2&&X(me[vt+1]);)vt++;let Dt=null,Wt=Qe(me),qt=1/0;for(const bn of[5,8,12])for(const mn of[.12,.2,.3,.42])for(const pi of[new A(0,1,0),new A(0,-1,0),new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1)]){const Re=Math.max(1,at-bn),tt=Math.min(me.length-2,vt+bn),lt=me.slice();for(let Be=Re;Be<=tt;Be++){const Lt=Be<at?(Be-Re)/Math.max(1,at-Re):Be>vt?(tt-Be)/Math.max(1,tt-vt):1;lt[Be]=me[Be].clone().addScaledVector(pi,mn*Math.sin(Lt*Math.PI/2)**2)}if(lt.slice(Re,tt+1).some(Be=>Be.y>Math.max(2.75,U.y+.85,F.y+.85)))continue;const Je=Qe(lt);if(Je>=Wt||!lt.slice(Re,tt+2).every((Be,Lt)=>Me.clear(lt[Re+Lt-1],Be,j)))continue;const bt=Je*100+mn;bt<qt&&(Dt=lt,Wt=Je,qt=bt)}if(!Dt)break;me=Dt}const it=z(me);I(it,Me,U,F,j)&&(pe=it)}if(y.last=[U,F],y.layoutKey=ne,y.mesh.userData.routeStatus=pe?"clear":"unroutable",y.mesh.userData.terminals=j.map(me=>({id:me.id,point:me.point.clone()})),y.mesh.visible=!!pe,y.plugs.forEach(me=>{me&&(me.visible=!!pe)}),y.curve=pe,!pe)continue;we(pe,U,F);const te=new Wr(pe,Math.min(600,Math.max(40,Math.ceil(pe.getLength()*28))),y.opts.servo?.023:.031,7,!1),le=y.mesh.geometry,Te=y.mesh.userData.fullDrawCount,Le=Te?Math.min(1,le.drawRange.count/Te):1;le.dispose(),y.mesh.geometry=te,y.mesh.userData.fullDrawCount=te.index.count,te.setDrawRange(0,Math.floor(te.index.count*Le/6)*6),[U,F].forEach((me,Qe)=>{const it=y.plugs[Qe];if(it){const Ze=(Qe?ze:ve).clone().sub(me).normalize();it.position.copy(me).addScaledVector(Ze,-.065),it.quaternion.setFromUnitVectors(new A(0,1,0),Ze)}})}fe()}const Oe=new Ke,We=[16032353,2792847,14034984,3835647,16171079,10182117,15087942,2106671],$=.36,he=6.6;We.forEach((Y,ne)=>{const ie=(ne-(We.length-1)/2)*$,se=Math.sin(ne*.85)*.14,Me=new Mh([new A(-he/2,.08,ie),new A(-he*.18,.08,ie+se),new A(he*.18,.08,ie-se),new A(he/2,.08,ie)]),K=new Ne(new Wr(Me,20,.065,8,!1),new qe({color:Y,roughness:.45}));K.castShadow=!0,Oe.add(K)});const Ee=We.length*$+.12;for(const Y of[-he/2,he/2]){const ne=Ve(.54,.28,Ee,.05,Ae.darkPlastic,1);ne.position.set(Y,.14,0),Oe.add(ne);for(let ie=0;ie<We.length;ie++){const se=(ie-(We.length-1)/2)*$,Me=Ve(.24,.05,.05,.01,Ae.gold,1);Me.position.set(Y+(Y<0?-.34:.34),.14,se),Oe.add(Me)}}return Oe.visible=!1,t.add(Oe),{wiresGroup:t,wireGroups:n,matHarness:Oe,syncWires:_e,setFinishedMode:G,syncServoLeads:fe}}function dv(){const i=new Ke,e=Ve(1.65,.32,.92,.08,Ae.navy,2);e.position.set(0,-.46,0);const t=Ve(1.88,1.05,.88,.18,Ae.darkSteel,3);t.position.set(0,.08,0);const n=Ve(1.72,.14,.72,.05,Ae.amber,2);n.position.set(0,.62,0);const s=Ve(1.7,.88,.12,.03,Ae.servoBlue,1);s.position.set(0,.06,-.48);const r=Ve(.95,.18,.18,.02,Ae.darkPlastic,1);r.position.set(0,-.22,-.52);const o=gt(.47,.51,.42,28,Ae.darkPlastic);o.rotation.x=Math.PI/2,o.position.set(0,.08,.54);const a=gt(.43,.43,.07,28,Ae.gold);a.rotation.x=Math.PI/2,a.position.set(0,.08,.74);const l=gt(.36,.39,.18,28,Ae.darkSteel);l.rotation.x=Math.PI/2,l.position.set(0,.08,.78);const c=new qe({color:730432,emissive:671074,emissiveIntensity:.45,roughness:.08,metalness:.92}),h=new Ne(new Ci(.31,24,16,0,Math.PI*2,0,Math.PI*.42),c);h.rotation.x=Math.PI/2,h.position.set(0,.08,.74);const u=new Ne(new Jr(.08,16),new jn({color:9684477,transparent:!0,opacity:.65}));u.position.set(.11,.19,.98);const f=new qe({color:4132888,emissive:16723532,emissiveIntensity:.55,roughness:.2,metalness:.1}),p=[[-.64,.28],[.64,.28],[-.64,-.14],[.64,-.14]];for(const[M,x]of p){const N=gt(.11,.12,.08,14,Ae.darkPlastic);N.rotation.x=Math.PI/2,N.position.set(M,x,.45);const T=new Ne(new Ci(.08,12,12),f);T.position.set(M,x,.48),i.add(N,T)}const v=new qe({color:16171079,emissive:16171079,emissiveIntensity:.8,roughness:.18,metalness:.1}),_=new Ne(new Ci(.095,12,12),v);_.position.set(.62,.69,.16);const m=new Qr(5.6,18,32,1,!0);m.translate(0,-9,0),m.rotateX(-Math.PI/2);const d=new jn({color:16633954,transparent:!0,opacity:.16,side:fn,depthWrite:!1}),w=new Ne(m,d);return w.position.set(0,.08,.96),w.userData.isCone=!0,w.visible=!1,i.add(e,t,n,s,r,o,a,l,h,u,_,w),{group:i,fovCone:w,statusLedMat:v,irMat:f}}const gs=i=>Math.max(0,Math.min(1,i)),oi=i=>1-Math.pow(1-gs(i),3),Pc=i=>{const e=gs(i);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2},kn=i=>{const e=gs(i),t=1.70158;return 1+(t+1)*Math.pow(e-1,3)+t*Math.pow(e-1,2)},Tt=(i,e,t)=>gs((i-e)/Math.max(1e-4,t-e));function dn(i,e,t){return i+(e-i)*t}const Hn=.16;function ai(i,e=Hn){i.updateMatrixWorld(!0);const t=new Kn,n=new Kn;if(i.traverse(s=>{var r;!s.isMesh||!s.visible||(r=s.userData)!=null&&r.isCone||(s.geometry.boundingBox||s.geometry.computeBoundingBox(),n.copy(s.geometry.boundingBox).applyMatrix4(s.matrixWorld),t.union(n))}),!t.isEmpty()){const s=e-t.min.y;return i.position.y+=s,i.updateMatrixWorld(!0),s}return 0}function uv(){const i=new Ke,e=new Ke;e.position.set(0,Kt,0),i.add(e);const t={},{group:n,tailPivot:s,rails:r,standoffs:o,screws:a}=Jg();n.userData={partId:"chassis",step:2,assembledPos:new A(0,0,0),matPos:new A(-14.8,0,-3.5),explodeOffset:new A(0,0,0)},e.add(n),t.chassis=n;const l=new Ke,c=[{key:"fl",x:4.35,z:4.8,side:1},{key:"fr",x:-4.35,z:4.8,side:-1},{key:"rl",x:4.35,z:-4.8,side:1},{key:"rr",x:-4.35,z:-4.8,side:-1}],h=[],u=[];for(const X of c){const ae=Cc(X.side);ae.rotation.z=X.side>0?-Math.PI/2:Math.PI/2;const He=X.x-X.side*.65;ae.position.set(He,-.15,X.z),ae.userData.baseX=He,ae.userData.basePos=ae.position.clone(),ae.userData.baseRot=ae.rotation.clone(),ae.userData.side=X.side,l.add(ae),h.push(ae),u.push({pins:ae.userData.pins,side:X.side,rear:X.z<0,channel:c.indexOf(X)*2,joint:0})}l.userData={partId:"servos_hip",step:2,assembledPos:new A(0,0,0),matPos:new A(-3.2,0,.4),explodeOffset:new A(0,0,0)},e.add(l),t.servos_hip=l;const f=new Ke,p={};for(const X of c){const ae=new Ke,He=X.x+X.side*.45;ae.position.set(He,-.15,X.z),ae.userData.baseX=He,ae.userData.basePos=ae.position.clone(),ae.userData.baseRot=ae.rotation.clone(),ae.userData.side=X.side;const Fe=new Ke,je=ev(X.side);Fe.add(je);const k=Cc(X.side);k.scale.setScalar(.76),k.rotation.z=X.side>0?-Math.PI/2:Math.PI/2,k.position.set(-X.side*.88,-Gn,0),Fe.add(k),u.push({pins:k.userData.pins,side:X.side,rear:X.z<0,channel:c.indexOf(X)*2+1,joint:1});const pe=new Ke,te=X.side*.62;pe.position.set(te,-Gn,0),pe.userData.baseX=te,pe.userData.side=X.side;const le=tv(X.side);pe.add(le),Fe.add(pe),ae.add(Fe),f.add(ae),p[X.key]={hipPivot:ae,thighGroup:Fe,shinGroup:pe}}f.userData={partId:"legs",step:2,assembledPos:new A(0,0,0),matPos:new A(-3.2,0,9.5),explodeOffset:new A(0,0,0)},e.add(f),t.legs=f;const{group:v,screws:_,headerBanks:m}=iv();v.position.set(0,.48,3.2),v.userData={...v.userData,partId:"driver",step:3,assembledPos:new A(0,.48,3.2),matPos:new A(6.5,0,-9.8),explodeOffset:new A(0,4.5,2.5)},e.add(v),t.driver=v;const d=new Ke,w=sv();d.add(w),d.rotation.y=Math.PI/2,d.position.set(0,.74,-.95),d.userData={partId:"controller",step:3,assembledPos:new A(0,.74,-.95),matPos:new A(15.5,0,-9.5),explodeOffset:new A(0,7.6,0)},e.add(d),t.controller=d;const M=new Ke;M.position.set(0,1.45,6.4);const{group:x,earL:N,earR:T,oledFace:C,oledScreen:L}=rv();x.userData={...x.userData,partId:"oled",step:4,assembledPos:new A(0,0,0),matPos:new A(15.5,0,-.5),explodeOffset:new A(0,2,6)},M.add(x),t.oled=x;const{group:b,beamCone:S}=ov();b.position.set(0,-1.05,.95),b.userData={...b.userData,partId:"ultrasonic",step:4,assembledPos:new A(0,-1.05,.95),matPos:new A(15.5,0,8.8),explodeOffset:new A(0,-.5,9.2)},M.add(b),t.ultrasonic=b;const D=av();D.position.set(0,1.96,-.38),D.userData={...D.userData,partId:"touch",step:4,assembledPos:new A(0,1.96,-.38),matPos:new A(6.5,0,9.8),explodeOffset:new A(-3,8,4)},M.add(D),t.touch=D;const{group:B,fovCone:O,statusLedMat:I,irMat:z}=dv();B.position.set(0,2.38,.38),B.userData={partId:"camera",step:4,assembledPos:new A(0,2.38,.38),matPos:new A(6.5,0,-2.5),explodeOffset:new A(2.5,6,8)};const V=new At;V.position.set(0,.08,1.05),B.add(V),M.add(B),t.camera=B;const q=new qe({color:6758436,roughness:.38}),G=new Ne(new Ci(.29,16,12),q);G.position.set(2.4,-1.34,1.02),G.scale.setScalar(1.25),G.visible=!1;const ue=new Ph(16721700,0,4.2);ue.position.copy(G.position),ue.position.z+=.43;const fe=new Ke;fe.position.set(2.5,2.4,1.45),fe.rotation.y=.65;for(const X of[.66,1.02,1.39]){const ae=new jn({color:16764772,transparent:!0,depthWrite:!1}),He=new Ne(new Ys(X,.065,6,22,.95),ae);He.rotation.z=.5,fe.add(He)}fe.visible=!1,M.add(G,ue,fe),e.add(M);const{group:_e,ledMat:Oe,buzzerSub:We,ledSub:$}=lv();_e.userData={partId:"audio_led",step:4,assembledPos:new A(0,0,0),matPos:new A(6.5,0,3.8),explodeOffset:new A(4.5,3.5,2.5)},e.add(_e),t.audio_led=_e;const{group:he,holder:Ee,cells:Y,buckGroup:ne,swGroup:ie,swKnob:se}=cv();Ee.userData.basePos=Ee.position.clone(),Y.forEach(X=>X.userData.basePos=X.position.clone()),ne.userData.basePos=ne.position.clone(),ie.userData.basePos=ie.position.clone(),he.userData={...he.userData,partId:"power",step:3,assembledPos:new A(0,0,0),matPos:new A(-3.2,0,-8.2),explodeOffset:new A(0,10,-4)},e.add(he),t.power=he;const{wiresGroup:Me,wireGroups:K,matHarness:J,syncWires:P,setFinishedMode:ge,syncServoLeads:re}=hv({esp:w.userData.ports,pca:{...v.userData.ports,servoPorts:v.userData.servoPorts},servos:u,holder:Ee.userData.ports,buck:ne.userData.ports,sw:ie.userData.ports,aux:he.userData.aux.userData.ports,oled:x.userData.ports,us:b.userData.ports,touch:D.userData.ports,buzzer:We.userData.ports,led:$.userData.ports},e);Me.userData={partId:"wires",step:3,assembledPos:new A(0,0,0),matPos:new A(-14.8,0,9.5),explodeOffset:new A(0,2.2,0)},e.add(Me),t.wires=Me;const we=Qg();we.userData={partId:"shell",step:4,isShell:!0,assembledPos:new A(0,0,0),matPos:new A(0,0,0),explodeOffset:new A(0,14,-.5)},e.add(we),t.shell=we,i.traverse(X=>{X.isMesh&&X.material&&(X.userData.origMat={opacity:X.material.opacity??1,transparent:!!X.material.transparent,emissive:X.material.emissive?X.material.emissive.clone():null,emissiveIntensity:X.material.emissiveIntensity??0})});let Se=0,$e="",Pe="base",R=!0;function y(X=.016){Se+=X,!(!R&&Se<.22)&&(Se=0,R=!1,P(!1,Pe))}let U=0;const F={bodyY:Kt,bodyPitch:0,bodyRoll:0,bodyYaw:0,tailWag:0,headPitch:0,headYaw:0,earWiggle:0,joints:{fl:{hipRad:0,kneeRad:0},fr:{hipRad:0,kneeRad:0},rl:{hipRad:0,kneeRad:0},rr:{hipRad:0,kneeRad:0}}};function j(X,ae=!1){Oe.emissive.setHex(X?16722474:0),Oe.emissiveIntensity=X?2:0,G.visible=ae,q.color.setHex(X?16729152:6758436),q.emissive.setHex(X?16720158:0),q.emissiveIntensity=X?2.6:0,ue.intensity=ae&&X?7:0}function Z(X,ae){fe.visible=X,X&&fe.children.forEach((He,Fe)=>{He.material.opacity=.34+.6*(.5+Math.sin(ae/74-Fe*.74)*.5)})}function ye(X,ae=120){if(S.visible=X,X){const He=Math.max(4,Math.min(28,ae*.42));S.scale.set(He/22,He/22,He/22)}}function de(X,ae=!1,He=!1){O.visible=X,O.material.color.setHex(ae?3126159:16633954),O.material.opacity=He?.035:ae?.2:.14,I.color.setHex(ae?3126159:16171079),I.emissive.setHex(ae?3126159:16171079),I.emissiveIntensity=ae?1.8:.85,z.emissiveIntensity=X||ae?1.35:.45}let ve=null;function ze(X){X?(ve={fov:O.visible,beam:S.visible},O.visible=!1,S.visible=!1):ve&&(O.visible=ve.fov,S.visible=ve.beam,ve=null)}function oe(X,ae=.016,He=!1){const Fe=He?1:1-Math.exp(-12*Math.max(.001,ae));F.bodyY=dn(F.bodyY,X.bodyY,Fe),F.bodyPitch=dn(F.bodyPitch,X.bodyPitch,Fe),F.bodyRoll=dn(F.bodyRoll,X.bodyRoll,Fe),F.bodyYaw=dn(F.bodyYaw,X.bodyYaw,Fe),F.tailWag=dn(F.tailWag,X.tailWag,Fe),F.headPitch=dn(F.headPitch,X.headPitch,Fe),F.headYaw=dn(F.headYaw,X.headYaw,Fe),F.earWiggle=dn(F.earWiggle,X.earWiggle,Fe),e.position.y=F.bodyY,e.rotation.set(F.bodyPitch,F.bodyYaw,F.bodyRoll),s.rotation.z=F.tailWag,M.rotation.set(F.headPitch,F.headYaw,0),N.rotation.z=-.24-F.earWiggle,T.rotation.z=.24+F.earWiggle;for(const[pe,te]of Object.entries(X.joints)){const le=p[pe],Te=F.joints[pe];!le||!Te||(Te.hipRad=dn(Te.hipRad,te.hipRad,Fe),Te.kneeRad=dn(Te.kneeRad,te.kneeRad,Fe),le.thighGroup.rotation.x=Te.hipRad,le.shinGroup.rotation.x=Te.kneeRad)}i.updateMatrixWorld(!0);const je=new A;let k=1/0;for(const pe of Object.values(p))je.set(0,-4.6,.14),pe.shinGroup.localToWorld(je),je.y<k&&(k=je.y),je.set(0,-Gn-.55,0),pe.thighGroup.localToWorld(je),je.y<k&&(k=je.y);je.set(0,-.95,0),e.localToWorld(je),je.y<k&&(k=je.y),Number.isFinite(k)&&k<.02&&(e.position.y+=.02-k)}function Ce(){n.rotation.set(0,0,0),r.forEach(X=>X.position.x=X.userData.baseX),o.forEach(X=>X.position.y=X.userData.baseY),a.forEach(X=>{X.position.y=X.userData.baseY,X.rotation.y=0}),h.forEach(X=>{X.position.copy(X.userData.basePos),X.rotation.copy(X.userData.baseRot)});for(const X of Object.values(p))X.hipPivot.position.copy(X.hipPivot.userData.basePos),X.hipPivot.rotation.copy(X.hipPivot.userData.baseRot),X.shinGroup.position.x=X.shinGroup.userData.baseX;v.rotation.set(0,0,0),_.forEach(X=>{X.position.y=X.userData.baseY,X.rotation.y=0}),d.rotation.set(0,Math.PI/2,0),Ee.position.copy(Ee.userData.basePos),Y.forEach(X=>X.position.copy(X.userData.basePos)),ne.position.copy(ne.userData.basePos),ie.position.copy(ie.userData.basePos),se.position.z=.18,We.position.copy(We.userData.basePos),$.position.copy($.userData.basePos);for(const X of Object.values(K))X.visible=!0,X.traverse(ae=>{ae.userData.isWireTube&&ae.geometry&&ae.geometry.setDrawRange(0,1/0),ae.userData.plugRole&&ae.scale.setScalar(1)});J.visible=!1}function ke({stepNum:X,isMatLayout:ae,separated:He=!1,explodeAmt:Fe,highlightPartId:je,highlightWireId:k,animPhase:pe,isPlaying:te=!1,shellXray:le=!1,isArena:Te=!1,dt:Le=.016}){const me=ae,Qe=1-Math.exp(-8.5*Math.max(.001,Le));if(U=dn(U,Fe,Qe),Fe===0&&U<.001&&(U=0),Ce(),me){e.position.set(0,0,0),e.rotation.set(0,0,0),M.position.set(0,0,0),M.rotation.set(0,0,0),s.rotation.set(0,0,0);for(const Re of Object.values(p))Re.thighGroup.rotation.set(0,0,0),Re.shinGroup.rotation.set(0,0,0)}else M.position.set(0,1.45,6.4);for(const[Re,tt]of Object.entries(t)){const lt=tt.userData;if(me)tt.visible=!lt.isShell,tt.position.copy(lt.matPos);else{tt.visible=lt.step<=X;const Je=lt.assembledPos.clone().addScaledVector(lt.explodeOffset,U);tt.position.copy(Je)}}if(!me&&U>.001){const Re=U;for(let tt=0;tt<h.length;tt++){const lt=h[tt],Je=c[tt];lt.position.x+=Je.side*3*Re,lt.position.z+=Math.sign(Je.z)*1.4*Re;const bt=p[Je.key];bt.hipPivot.position.x+=Je.side*7*Re,bt.hipPivot.position.z+=Math.sign(Je.z)*1.4*Re,bt.hipPivot.position.y+=1*Re,bt.shinGroup.position.x+=Je.side*2.8*Re}M.rotation.set(0,0,0),e.rotation.set(0,0,0),e.position.set(0,Kt,0)}if(me){d.rotation.set(0,0,0);for(const Je of Object.values(K))Je.visible=!1;J.visible=!0;const Re=[[-2.2,0,-1.9],[1.8,0,-1.9],[-2.2,0,1.9],[1.8,0,1.9]];h.forEach((Je,bt)=>{const[Be,Lt,ht]=Re[bt];Je.position.set(Be,Lt,ht),Je.rotation.set(0,0,-Math.PI/2)}),["fl","fr","rl","rr"].forEach((Je,bt)=>{const Be=p[Je];Be.hipPivot.position.set(-4.2,0,-3+bt*2),Be.hipPivot.rotation.set(0,0,Math.PI/2),Be.thighGroup.rotation.set(0,0,0),Be.shinGroup.rotation.set(-.32,0,0)}),Ee.position.set(1.4,.775,0),Y[0].position.set(.38,1.095,0),Y[1].position.set(2.42,1.095,0),ne.position.set(-2.5,.09,-1.2),ie.position.set(-2.5,.26,1.4),We.position.set(-1.1,0,0),$.position.set(1.1,0,0),i.updateMatrixWorld(!0);for(const Je of["chassis","wires","driver","camera","touch","controller","oled","ultrasonic"])ai(t[Je],Hn);h.forEach(Je=>ai(Je,Hn)),Object.values(p).forEach(Je=>ai(Je.hipPivot,Hn));const lt=ai(Ee,Hn);Y.forEach(Je=>{Je.position.y+=lt}),ai(ne,Hn),ai(ie,Hn),ai(We,Hn),ai($,Hn)}let it=-1,Ze=null,at=null,vt=null;if(!me&&!He&&(te||pe<.999)){const Re=gs(pe);if(X===2){const tt=oi(Tt(Re,0,.22));n.position.y+=(1-tt)*2.8,r.forEach(ht=>{ht.position.x=ht.userData.baseX+ht.userData.side*(1-tt)*1.6});const lt=Tt(Re,.16,.42);o.forEach((ht,E)=>{const H=kn(Tt(lt,E*.05,E*.05+.45));ht.position.y=ht.userData.baseY+(1-H)*2.2}),a.forEach((ht,E)=>{const H=oi(Tt(lt,E*.05+.12,E*.05+.55));ht.position.y=ht.userData.baseY+(1-H)*2.4,ht.rotation.y=(1-H)*Math.PI*2});const Je=Tt(Re,.36,.62);h.forEach((ht,E)=>{const H=kn(Tt(Je,E*.12,E*.12+.5));ht.position.x=ht.userData.baseX+ht.userData.side*(1-H)*2.4});const bt=Tt(Re,.56,.82),Be=Tt(Re,.72,.96);Object.values(p).forEach((ht,E)=>{const H=kn(Tt(bt,E*.12,E*.12+.52));ht.hipPivot.position.x=ht.hipPivot.userData.baseX+ht.hipPivot.userData.side*(1-H)*2.5;const Q=kn(Tt(Be,E*.12,E*.12+.52));ht.shinGroup.position.x=ht.shinGroup.userData.baseX+ht.shinGroup.userData.side*(1-Q)*2});const Lt=Tt(Re,.88,1);Lt>0&&(vt={flex:Math.sin(Lt*Math.PI*2)*.12}),it=Re<.38?0:Re<.65?1:2}else if(X===3){const tt=oi(Tt(Re,0,.25));v.position.y+=(1-tt)*2.8,v.rotation.x=(1-tt)*.18;const lt=kn(Tt(Re,.18,.44));d.position.y+=(1-lt)*3;const Je=oi(Tt(Re,.34,.56));Ee.position.y=Ee.userData.baseY+(1-Je)*2.5,Y.forEach((E,H)=>{const Q=kn(Tt(Re,.42+H*.08,.62+H*.08));E.position.y=E.userData.baseY+(1-Q)*2.2});const bt=oi(Tt(Re,.48,.68));ne.position.y=ne.userData.baseY+(1-bt)*2;const Be=Pc(Tt(Re,.64,.78));se.position.z=dn(-.22,.18,Be);const Lt=Tt(Re,.78,1),ht=["wire_power","wire_i2c_driver","wire_servos"];if(Lt>0){const E=1/ht.length,H=Math.min(ht.length-1,Math.floor(Lt/E));Ze=ht[H],ht.forEach((Q,ee)=>{const W=K[Q];if(!W)return;const be=gs((Lt-ee*E)/E),Ie=Pc(be);W.traverse(Ue=>{if(Ue.userData.isWireTube&&Ue.geometry){const Ge=Math.floor(Ue.userData.fullDrawCount*Ie/48)*48;Ue.geometry.setDrawRange(0,Ge)}Ue.userData.plugRole==="start"?Ue.scale.setScalar(be>.02?Math.min(1,be*6):.001):Ue.userData.plugRole==="end"&&Ue.scale.setScalar(be>.82?Math.min(1,(be-.82)*6):.001)})})}it=Re<.28?0:Re<.56?1:2}else if(X===4){const tt=kn(Tt(Re,0,.28));x.position.z+=(1-tt)*2.8,N.rotation.z=-.24-Math.sin(tt*Math.PI)*.2,T.rotation.z=.24+Math.sin(tt*Math.PI)*.2;const lt=kn(Tt(Re,.22,.44));b.position.z+=(1-lt)*2.4;const Je=oi(Tt(Re,.36,.54));D.position.y+=(1-Je)*2.2;const bt=kn(Tt(Re,.46,.72));B.position.y+=(1-bt)*3,B.position.z+=(1-bt)*1.4;const Be=oi(Tt(Re,.68,.9));we.position.y+=(1-Be)*4.2;const Lt=oi(Tt(Re,.6,.85));_e.position.y+=(1-Lt)*1.8,Re>.72&&(at=!0);const ht=Tt(Re,.76,1);ht>0&&(vt={headYaw:Math.sin(ht*Math.PI*2)*.34,tailWag:Math.sin(ht*Math.PI*5)*.45}),it=Re<.45?0:Re<.72?1:2}}if(!me&&X===3&&k){const Re={wire_i2c_oled:"oled",wire_us:"ultrasonic",wire_touch:"touch",wire_buzzer:"audio_led",wire_led:"audio_led"}[k];Re&&t[Re]&&(t[Re].visible=!0)}const Dt=k||Ze,Wt=!!je,qt=!!Dt;for(const[Re,tt]of Object.entries(t)){if(Re==="wires"&&qt)continue;const lt=Wt&&Re===je,Je=Wt&&!lt,bt=tt.userData.isShell&&le;tt.traverse(Be=>{if(!Be.isMesh||!Be.userData.origMat||Be===S||Be===O||Be===L)return;const Lt=Be.userData.origMat;bt?(Be.material.transparent=!0,Be.material.opacity=.24,Be.material.depthWrite=!1,Be.material.emissive&&(Be.material.emissiveIntensity=0)):Je?(Be.material.transparent=!0,Be.material.opacity=.22,Be.material.depthWrite=!0,Be.material.emissive&&(Be.material.emissiveIntensity=0)):(Be.material.transparent=Lt.transparent,Be.material.opacity=Lt.opacity,Be.material.depthWrite=!0,Be.material.depthTest=!0,Be.renderOrder=0,Be.material.emissive&&(Be.material.emissive.copy(lt?new nt(16633954):Lt.emissive),Be.material.emissiveIntensity=lt?.35:Lt.emissiveIntensity))})}if(X===3&&(te||pe<.999)&&pe<.4){const Re=Math.min(3,Math.floor(pe/.4*4));m.forEach((tt,lt)=>{tt.traverse(Je=>{Je.isMesh&&Je.material&&Je.material.emissive&&(Je.material.emissive.setHex(lt===Re?16633954:0),Je.material.emissiveIntensity=lt===Re?.5:0)})})}ge(X>=4&&!me);const bn=new Set(["wire_i2c_oled","wire_us","wire_touch","wire_buzzer","wire_led"]);for(const[Re,tt]of Object.entries(K)){if(me||U>0||He||X<3){tt.visible=!1;continue}if(X>=4){tt.visible=pe>=.999&&["wire_power","wire_led","wire_buzzer","wire_i2c_driver"].includes(Re);continue}const lt=!qt||Re===Dt,Je=!bn.has(Re)||Dt===Re,bt=pe>=.78;tt.visible=Je&&bt&&(!k||Re===k),tt.visible&&tt.traverse(Be=>{!Be.isMesh||!Be.userData.origMat||(Be.material.depthTest=!0,Be.material.depthWrite=!0,Be.renderOrder=0,Be.material.transparent=!lt,Be.material.opacity=lt?1:.14,Be.material.emissive&&(Be.material.emissive.copy(qt&&Re===Dt?Be.material.color:new nt(0)),Be.material.emissiveIntensity=qt&&Re===Dt?.26:0))})}re();const mn=Object.entries(t).filter(([Re,tt])=>Re!=="wires"&&tt.visible).map(([Re])=>Re).join("|"),pi=Object.entries(K).filter(([,Re])=>Re.visible).map(([Re])=>Re).join("|");return(mn!==Pe||pi!==$e)&&(Pe=mn,$e=pi,R=!0),{activeTaskIndex:it,activeAutoWireId:Ze,stepSelfTestLed:at,stepSelfTestPose:vt}}return{root:i,bodyRoot:e,partGroups:t,cameraGroup:B,fpvAnchor:V,oledFace:C,setLedState:j,setBuzzerFeedback:Z,setBeamVisible:ye,setFovVisible:de,setConesTemporaryHidden:ze,applyPose:oe,applyBuildState:ke,syncWires:y}}const bi=55,Ba=[{kind:"bottle",x:-4.2,z:22,r:2.2,h:10.6,color:"#58b4d1",label:"瓶子"},{kind:"cup",x:3.85,z:19.75,r:2.8,h:5.8,rot:-1.05,color:"#f4f1ea",label:"杯子"},{kind:"bottle",x:-20,z:38,r:2.2,h:11.3,color:"#58b4d1",label:"瓶子"},{kind:"bottle_wine",x:-17,z:19,r:1.9,h:11.4,color:"#2b6e44",label:"酒瓶"},{kind:"cup",x:17,z:29,r:2.7,h:5.6,rot:.6,color:"#f4f1ea",label:"杯子"},{kind:"chair",x:-34,z:23,w:8.5,d:8.5,h:12.6,rot:.35,color:"#c48a4e",label:"椅子"},{kind:"table",x:34,z:35,w:15,d:10,h:8.4,rot:-.25,color:"#b8834b",label:"餐桌"},{kind:"chair",x:36,z:18,w:8.5,d:8.5,h:12.6,rot:-.6,color:"#c48a4e",label:"椅子"},{kind:"bottle_wine",x:-29,z:-9,r:2,h:12,color:"#75401f",label:"琥珀瓶"},{kind:"cup",x:-16,z:-16,r:2.7,h:5.6,rot:1.25,color:"#f4f1ea",label:"杯子"},{kind:"car",x:25,z:-9,w:7.5,d:14.6,h:5.6,rot:-.9,color:"#427a6d",label:"汽车"},{kind:"chair",x:-35,z:-32,w:8.5,d:8.5,h:12.6,rot:1.15,color:"#c48a4e",label:"椅子"},{kind:"table",x:-13,z:-38,w:15,d:10,h:8.4,rot:.15,color:"#b8834b",label:"餐桌"},{kind:"car",x:12,z:-32,w:7.5,d:14.6,h:5.6,rot:.43,color:"#4384b4",label:"汽车"}];function fv(){const i=document.createElement("canvas");i.width=256,i.height=96;const e=i.getContext("2d");e.fillStyle="#f8f6ee",e.fillRect(0,0,256,96),e.fillStyle="#1e3a5c",e.fillRect(0,0,256,16),e.fillRect(0,80,256,16),e.fillStyle="#3b82b6",e.fillRect(16,30,120,12),e.fillStyle="#8cb4d0",e.fillRect(16,50,88,7),e.fillRect(16,62,68,7),e.fillStyle="#e6b843",e.beginPath(),e.arc(204,48,18,0,Math.PI*2),e.fill();const t=new Ss(i);return t.colorSpace=zt,t}function Rc(i,e,t,n=!1){const s=new Ke,r=new nl({color:t,roughness:.14,metalness:.06,transparent:!0,opacity:n?.92:.78,clearcoat:.9,clearcoatRoughness:.12}),o=n?[new ce(0,0),new ce(i,0),new ce(i*1.02,e*.56),new ce(i*.92,e*.64),new ce(i*.42,e*.74),new ce(i*.34,e*.94),new ce(i*.38,e*.96),new ce(i*.34,e),new ce(0,e)]:[new ce(0,0),new ce(i*.96,0),new ce(i,e*.08),new ce(i,e*.58),new ce(i*.94,e*.66),new ce(i*.55,e*.78),new ce(i*.34,e*.85),new ce(i*.34,e*.95),new ce(0,e*.95)],a=new Ne(new jr(o,32),r);if(a.castShadow=!0,a.receiveShadow=!0,s.add(a),!n){const u=new qe({color:3907010,roughness:.25,transparent:!0,opacity:.52}),f=new Ne(new pn(i*.88,i*.88,e*.52,24),u);f.position.y=e*.265,s.add(f)}const l=new qe({map:fv(),roughness:.68,metalness:0}),c=new Ne(new pn(i+.05,i+.05,e*.24,28,1,!0),l);c.position.y=n?e*.3:e*.36,s.add(c);const h=new Ne(new pn(i*.39,i*.39,e*.095,24),new qe({color:n?6035995:1454676,roughness:.36}));return h.position.y=n?e*.96:e*.955,h.castShadow=!0,s.add(h),s}function Lh(i,e){const t=new Ke,n=new nl({color:16250093,roughness:.18,metalness:.04,clearcoat:.8,clearcoatRoughness:.15}),s=new Ne(new pn(i*1.48,i*1,.42,32),n);s.position.y=.21,s.castShadow=!0,s.receiveShadow=!0,t.add(s);const r=[new ce(0,.38),new ce(i*.82,.38),new ce(i*.96,e*.55),new ce(i,e),new ce(i*.88,e),new ce(i*.84,e*.55),new ce(i*.72,.72),new ce(0,.72)],o=new Ne(new jr(r,32),n);o.castShadow=!0,o.receiveShadow=!0,t.add(o);const a=new Ne(new pn(i*.86,i*.86,.18,28),new qe({color:3875090,roughness:.18}));a.position.y=e-.55,t.add(a);const l=new Ne(new Ys(i*.99,.09,10,32),new qe({color:1981020,roughness:.35}));l.rotation.x=Math.PI/2,l.position.y=e-.1,t.add(l);const c=new Ne(new Ys(e*.3,.34,14,28,Math.PI*1.15),n);return c.rotation.z=-Math.PI*.57,c.position.set(i*.92,e*.54,0),c.castShadow=!0,t.add(c),t}function pv(){const i=new Ke,e=new qe({color:13143376,roughness:.52}),t=new qe({color:10184756,roughness:.58}),n=6,s=6.4,r=6;for(const[c,h]of[[-2.7,-2.5],[2.7,-2.5],[-2.7,2.5],[2.7,2.5]]){const u=new Ne(new un(.68,n,.68,2,.1),t);u.position.set(c,n/2,h),u.castShadow=!0,u.receiveShadow=!0,i.add(u)}for(const c of[-2.5,2.5]){const h=new Ne(new un(5.2,.38,.38,1,.06),t);h.position.set(0,1.9,c),i.add(h)}const o=new Ne(new un(s,.58,r,2,.14),e);o.position.y=n+.25,o.castShadow=!0,o.receiveShadow=!0,i.add(o);for(const c of[-2.7,2.7]){const h=new Ne(new un(.66,6.4,.66,2,.1),e);h.position.set(c,n+3.5,-2.6),h.castShadow=!0,i.add(h)}const a=new Ne(new un(6.2,.9,.62,2,.14),e);a.position.set(0,n+6.4,-2.6),a.castShadow=!0,i.add(a);const l=new Ne(new un(5.2,.5,.44,1,.08),t);l.position.set(0,n+2.1,-2.6),i.add(l);for(const c of[-1.4,0,1.4]){const h=new Ne(new un(.45,4.1,.34,1,.06),e);h.position.set(c,n+4.2,-2.6),h.castShadow=!0,i.add(h)}return i}function mv(i="#d5dbe0"){const e=new Ke,t=new nl({color:i,roughness:.36,metalness:.18,clearcoat:.62,clearcoatRoughness:.24}),n=new qe({color:3492188,roughness:.26,metalness:.15}),s=new qe({color:2698546,roughness:.88}),r=new qe({color:14147043,roughness:.34,metalness:.42}),o=new qe({color:1383202,roughness:.64}),a=new qe({color:16251388,emissive:14543103,emissiveIntensity:.32}),l=new qe({color:14232882,emissive:12067107,emissiveIntensity:.18}),c=(d,w,M,x,N,T,C,L=.09)=>{const b=new Ne(new un(d,w,M,2,L),C);return b.position.set(x,N,T),b.castShadow=!0,b.receiveShadow=!0,e.add(b),b},h=(d,w)=>{const M=new Ht;M.setAttribute("position",new ft(d.flat(),3)),M.setIndex([0,1,2,0,2,3]),M.computeVertexNormals();const x=new Ne(M,w);return x.material.side=fn,e.add(x),x},u=new eo;u.moveTo(-7.04,1.15),u.lineTo(-7.04,2.05),u.quadraticCurveTo(-6.8,3,-5.8,3.25),u.lineTo(-3.35,3.3),u.lineTo(2.75,3.3),u.lineTo(5.9,3.25),u.quadraticCurveTo(6.96,3.04,7.04,2.25),u.lineTo(7.04,1.15),u.lineTo(5.99,1.15),u.bezierCurveTo(6.02,3.86,2.5,3.86,2.53,1.15),u.lineTo(-2.53,1.15),u.bezierCurveTo(-2.5,3.86,-6.02,3.86,-5.99,1.15),u.lineTo(-7.04,1.15);const f=new bs(u,{depth:6.45,bevelEnabled:!0,bevelSize:.1,bevelThickness:.13,bevelSegments:2,curveSegments:16,steps:1});f.translate(0,0,-3.225),f.rotateY(Math.PI/2);const p=new Ne(f,t);p.castShadow=!0,p.receiveShadow=!0,e.add(p);for(const d of[-1,1])c(.17,.26,5,d*3.27,1.43,0,o,.045);const v=[[-2.94,3.05,3.35],[2.94,3.05,3.35],[2.94,3.05,-4.1],[-2.94,3.05,-4.1]],_=[[-2.36,5.3,1.52],[2.36,5.3,1.52],[2.36,5.3,-2.3],[-2.36,5.3,-2.3]];for(let d=0;d<4;d++){const w=(d+1)%4;h([v[d],v[w],_[w],_[d]],n)}h(_,t),c(4.88,.18,4.05,0,5.33,-.39,t,.08);const m=(d,w,M,x)=>{const N=new A(...d),T=new A(...w),C=T.clone().sub(N),L=new Ne(new Dn(M,C.length(),M),x);L.position.copy(N).lerp(T,.5),L.quaternion.setFromUnitVectors(new A(0,1,0),C.normalize()),e.add(L)};for(const d of[-1,1]){m([d*2.95,3.09,3.35],[d*2.38,5.3,1.52],.2,t),m([d*2.95,3.09,-4.1],[d*2.38,5.3,-2.3],.23,t),m([d*2.96,3.1,-.36],[d*2.39,5.29,-.39],.18,o),m([d*2.95,3.1,3.35],[d*2.95,3.1,-4.1],.12,r);for(const w of[1.25,-2.2])c(.12,.13,.66,d*3.38,2.76,w,r,.04);c(.52,.28,.62,d*3.3,3.48,2.72,t,.07),c(.12,.2,.42,d*3.57,3.49,2.72,n,.03),c(.025,.79,.039,d*3.366,2.3,-.38,o,.008)}for(const d of[-1,1])for(const w of[-4.26,4.26]){const M=new Ne(new pn(1.56,1.56,1.06,32),s);M.userData.carWheel=!0,M.rotation.z=Math.PI/2,M.position.set(d*3.09,1.56,w),M.castShadow=!0,e.add(M);const x=new Ne(new pn(.94,.94,.12,24),r);x.rotation.z=Math.PI/2,x.position.set(d*3.63,1.56,w),e.add(x);const N=new Ne(new pn(.23,.23,.16,16),o);N.rotation.z=Math.PI/2,N.position.set(d*3.65,1.56,w),e.add(N);for(let T=0;T<5;T++){const C=T*Math.PI*2/5,L=c(.035,.18,.45,d*3.69,1.56+Math.sin(C)*.5,w+Math.cos(C)*.5,o,.015);L.rotation.x=-C}}for(const d of[-1,1])c(1.64,.56,.16,d*2.21,2.34,7.15,a,.12),c(1.45,.46,.16,d*2.28,2.33,-7.15,l,.09);c(2.7,.68,.16,0,2.19,7.16,o,.09);for(let d=0;d<3;d++)c(2.46,.055,.06,0,1.98+d*.2,7.26,r,.012);return c(1.18,.32,.16,0,1.57,7.16,a,.025),c(1.18,.32,.16,0,1.72,-7.16,a,.025),c(3.8,.23,.2,0,1.34,-7.16,o,.04),e}function gv(){const i=new Ke,e=new qe({color:12749394,roughness:.56}),t=new qe({color:9396274,roughness:.6}),n=7.4;for(const[o,a]of[[-6.2,-4],[6.2,-4],[-6.2,4],[6.2,4]]){const l=new Ne(new un(.85,n,.85,2,.12),t);l.position.set(o,n/2,a),l.castShadow=!0,l.receiveShadow=!0,i.add(l)}const s=new Ne(new un(14.8,.85,9.8,2,.2),e);s.position.y=n+.4,s.castShadow=!0,s.receiveShadow=!0,i.add(s);const r=Lh(1.5,3.2);return r.position.set(-2.5,n+.82,.8),r.rotation.y=.5,i.add(r),i}function vv(i){let e;if(i.kind==="bottle")e=Rc(i.r,i.h,i.color,!1);else if(i.kind==="bottle_wine")e=Rc(i.r,i.h,i.color,!0);else if(i.kind==="cup")e=Lh(i.r,i.h);else if(i.kind==="chair")e=pv();else if(i.kind==="car")e=mv(i.color);else if(i.kind==="table")e=gv();else{e=new Ke;const t=new Ne(new un(i.w||6,i.h||6,i.d||6,3,.5),new qe({color:i.color||"#d49a5a",roughness:.58}));t.position.y=(i.h||6)/2,e.add(t)}return e.rotation.y=i.rot||0,e.position.set(i.x,0,i.z),e}const Nr=new Uint8ClampedArray(256);for(let i=0;i<256;i++)Nr[i]=Math.min(255,Math.round(Math.pow(i/255,1/2.2)*255));function _v(i,e){const t=new xh,n=new nt(16184296),s=new nt(329745);t.background=n.clone(),t.fog=new Ja(16184296,85,190);const r=new jt(40,1,.5,400);r.position.set(16,15,22);const o=640,a=400,l=new jt(50,o/a,.35,150),c=new ui(o,a),h=new Uint8Array(o*a*4);let u=null;const f=new Y0({antialias:!0,powerPreference:"high-performance"});f.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),f.shadowMap.enabled=!0,f.shadowMap.type=Hc,f.toneMapping=Gc,f.toneMappingExposure=1.05,i.appendChild(f.domElement);const p=new Da(f);t.environment=p.fromScene(new Xg,.04).texture,t.environmentIntensity=.62;const v=new Lg(r,f.domElement);v.enableDamping=!0,v.dampingFactor=.08,v.maxPolarAngle=Math.PI/2-.04,v.minDistance=8,v.maxDistance=95,v.target.set(0,3.2,0);const _={active:!1,pos:new A,target:new A};v.addEventListener("start",()=>{_.active=!1});const m=new wg(16776693,14209214,.9);t.add(m);const d=new Ho(16775402,1.45);d.position.set(22,38,24),d.castShadow=!0,d.shadow.mapSize.set(2048,2048),d.shadow.camera.near=5,d.shadow.camera.far=120,d.shadow.camera.left=-45,d.shadow.camera.right=45,d.shadow.camera.top=45,d.shadow.camera.bottom=-45,d.shadow.bias=-5e-4,t.add(d);const w=new Ho(15660543,.42);w.position.set(-20,18,-18),t.add(w);const M=new Ho(10207487,0);M.position.set(-18,22,32),t.add(M);const x=new Tg(16773590,0,58,Math.PI/3.4,.65,1.15);x.castShadow=!1;const N=new At;t.add(x,N),x.target=N;const T=new ys(320,320),C=new qe({color:16052452,roughness:.92,metalness:0}),L=new Ne(T,C);L.rotation.x=-Math.PI/2,L.receiveShadow=!0,t.add(L);const b=new Ec(240,48,14736075,15328470);b.position.y=.01,t.add(b);const S=new Ec(240,48,2504788,1582394);S.position.y=.012,S.visible=!1,t.add(S);const D=new Ne(new Dn(46,.16,32),new qe({map:$g(),roughness:.78}));D.position.set(0,.08,0),D.receiveShadow=!0,t.add(D);const B=new Ke,O=[];for(const U of Ba){const F=vv(U);B.add(F),F.traverse(j=>{j.isMesh&&O.push(j)})}B.visible=!1,t.add(B);const I=uv();t.add(I.root);let z=!1,V=!1;function q(){V&&z?(t.background.copy(s),t.fog.color.copy(s),m.color.setHex(5929384),m.groundColor.setHex(593432),m.intensity=.07,d.intensity=.04,w.intensity=.02,M.intensity=.09,t.environmentIntensity=.05,C.color.setHex(791070),b.visible=!1,S.visible=!0,x.intensity=3.8,f.toneMappingExposure=1.35):(t.background.copy(n),t.fog.color.copy(n),m.color.setHex(16776693),m.groundColor.setHex(14209214),m.intensity=.9,d.intensity=1.45,w.intensity=.42,M.intensity=0,t.environmentIntensity=.62,C.color.setHex(16052452),b.visible=!0,S.visible=!1,x.intensity=0,f.toneMappingExposure=1.05)}function G(U){z=!!U,q()}function ue(U){U.updateMatrixWorld(!0);const F=new Kn,j=new Kn;return U.traverse(Z=>{var ye;!Z.isMesh||!Z.visible||(ye=Z.userData)!=null&&ye.isCone||(Z.geometry.boundingBox||Z.geometry.computeBoundingBox(),j.copy(Z.geometry.boundingBox).applyMatrix4(Z.matrixWorld),F.union(j))}),F}const fe=new Map;function _e(U,F,j){if(!e)return;if(!F){e.innerHTML="",fe.clear();return}const Z=i.clientWidth,ye=i.clientHeight;if(Z===0||ye===0)return;const de=new A;for(const ve of U){const ze=I.partGroups[ve.id];if(!ze)continue;if(!ze.visible){const He=fe.get(ve.id);He&&(He.style.display="none");continue}let oe=fe.get(ve.id);oe||(oe=document.createElement("button"),oe.type="button",oe.className="mat-label",oe.textContent=ve.matLabel,oe.dataset.partId=ve.id,e.appendChild(oe),fe.set(ve.id,oe));const Ce=ue(ze);Ce.isEmpty()?(ze.getWorldPosition(de),de.y+=1.4):(Ce.getCenter(de),de.y=Ce.max.y+.55),de.project(r);const ke=(de.x*.5+.5)*Z,X=(-de.y*.5+.5)*ye,ae=de.z<1&&ke>28&&ke<Z-28&&X>26&&X<ye-24;oe.style.display=ae?"block":"none",oe.style.left=`${ke}px`,oe.style.top=`${X}px`,oe.classList.toggle("is-active",j===ve.id)}}function Oe(U){V=!!U,v.enabled=!0,D.visible=!U,B.visible=U,U||(r.fov!==40&&(r.fov=40,r.updateProjectionMatrix()),I.root.position.set(0,0,0),I.root.rotation.set(0,0,0)),q()}const We={parts:{pos:[0,39,27],target:[0,.4,0]},chassis:{pos:[15.5,11.5,18],target:[0,3.6,.2]},electronics:{pos:[13,14.5,13.5],target:[0,5.2,.6]},vision:{pos:[14.5,11.8,22.5],target:[0,6.2,8.2]},deploy:{pos:[15.5,12.2,23.5],target:[0,5.8,7.2]}};function $(U,F=null,j=null,Z=!1){let ye,de;if(F&&I.partGroups[F]){const ve=ue(I.partGroups[F]),ze=new A;ve.isEmpty()?I.partGroups[F].getWorldPosition(ze):ve.getCenter(ze),ye=ze,de=new A(ze.x+11,ze.y+8,ze.z+13)}else if(U==="separated")ye=j==="chassis"?new A(0,4,0):new A(0,10,1.5),de=j==="chassis"?new A(30,24,34):new A(39,33,45);else if(U==="mat")ye=new A(0,.4,0),de=new A(0,39,27);else if(U==="arena"){const ve=I.root.position.x,ze=I.root.position.z,oe=r.aspect<1?10*Math.max(0,(r.aspect-.55)/.45):10;ye=new A(ve,4.2,ze+oe),de=new A(ve+22,17,ze-15)}else j&&We[j]?(ye=new A(...We[j].target),de=new A(...We[j].pos)):(ye=new A(0,4.2,.5),de=new A(16,14,19));Z?(_.active=!1,v.target.copy(ye),r.position.copy(de)):(_.target.copy(ye),_.pos.copy(de),_.active=!0)}const he=new A,Ee=new A,Y=new Zn,ne=new A,ie=new A;function se(U,F=!1){if(!U){v.enabled=!0,r.fov!==40&&(r.fov=40,r.updateProjectionMatrix()),F&&$("arena");return}_.active=!1,v.enabled=!1,r.fov!==58&&(r.fov=58,r.updateProjectionMatrix()),I.root.updateMatrixWorld(!0),I.fpvAnchor.getWorldPosition(Ee),I.cameraGroup.getWorldQuaternion(Y),ne.set(0,0,1).applyQuaternion(Y),ie.set(1,0,0).applyQuaternion(Y),he.copy(Ee).addScaledVector(ne,-7.2),he.y+=4.5,Ee.addScaledVector(ne,23),Ee.y-=4.6,r.position.lerp(he,F?1:.12),v.target.lerp(Ee,F?1:.16)}const Me=new A,K=new Zn,J=new A,P=new A;function ge(){I.root.updateMatrixWorld(!0),I.fpvAnchor.getWorldPosition(Me),I.cameraGroup.getWorldQuaternion(K),J.set(0,-.14,1).applyQuaternion(K).normalize(),P.copy(Me).addScaledVector(J,18),x.position.copy(Me),N.position.copy(P),l.position.copy(Me),l.lookAt(P)}function re(U){if(!U)return;ge();const F=f.getRenderTarget(),j=f.toneMapping;I.setConesTemporaryHidden(!0),f.toneMapping=$n,f.setRenderTarget(c),f.render(t,l),f.readRenderTargetPixels(c,0,0,o,a,h),f.setRenderTarget(F),f.toneMapping=j,I.setConesTemporaryHidden(!1),U.width!==o&&(U.width=o),U.height!==a&&(U.height=a);const Z=U.getContext("2d");u||(u=Z.createImageData(o,a));const ye=u.data;for(let de=0;de<a;de++){const ve=(a-1-de)*o*4,ze=de*o*4;for(let oe=0;oe<o*4;oe+=4){const Ce=ve+oe,ke=ze+oe;ye[ke]=Nr[h[Ce]],ye[ke+1]=Nr[h[Ce+1]],ye[ke+2]=Nr[h[Ce+2]],ye[ke+3]=255}}Z.putImageData(u,0,0)}const we=new Pg;function Se(U=0){const F=I.root.rotation.y+U,j=new A(Math.sin(F),0,Math.cos(F)).normalize(),Z=new A(I.root.position.x+j.x*7.2,4.5,I.root.position.z+j.z*7.2);we.set(Z,j),we.far=140;const ye=we.intersectObjects(O,!1);let de=140;if(ye.length>0&&(de=Math.min(de,ye[0].distance)),Math.abs(j.x)>1e-4){const ve=((j.x>0?bi:-bi)-Z.x)/j.x;ve>0&&(de=Math.min(de,ve))}if(Math.abs(j.z)>1e-4){const ve=((j.z>0?bi:-bi)-Z.z)/j.z;ve>0&&(de=Math.min(de,ve))}return Math.max(2,de)}function $e(U,F){if(Math.abs(U)>bi-8||Math.abs(F)>bi-8)return!0;const j=6.8;for(const Z of Ba){const ye=Z.r?Z.r:Math.max(Z.w,Z.d)*.46;if(Math.hypot(U-Z.x,F-Z.z)<j+ye)return!0}return!1}function Pe(){const U=i.clientWidth,F=i.clientHeight;if(U<=0||F<=0)return;r.aspect=U/F,r.zoom=Math.min(1,Math.max(.45,r.aspect/1.2)),r.updateProjectionMatrix();const j=Math.min(window.devicePixelRatio||1,U<=600?1.5:2);f.getPixelRatio()!==j&&f.setPixelRatio(j),f.setSize(U,F,!1)}new ResizeObserver(Pe).observe(i),Pe();function y(U=.016){if(_.active){const F=1-Math.exp(-6.5*Math.max(.001,U));r.position.lerp(_.pos,F),v.target.lerp(_.target,F),r.position.distanceTo(_.pos)<.08&&v.target.distanceTo(_.target)<.08&&(_.active=!1)}ge(),v.update(),f.render(t,r)}return{scene:t,camera:r,controls:v,dog:I,setMode:Oe,setNightMode:G,frameCamera:$,updateChaseCamera:se,renderFpvToCanvas:re,measureDistanceCm:Se,checkCollision:$e,syncMatLabels:_e,render:y}}function xv(i,{dogX:e,dogZ:t,dogYaw:n,obstacles:s,arenaHalfSize:r}){if(!i)return;const o=i.getContext("2d"),a=i.width,l=i.height;o.clearRect(0,0,a,l),o.fillStyle="#f8f5ea",o.fillRect(0,0,a,l),o.strokeStyle="#e4dfd1",o.lineWidth=1;const c=a/8;for(let p=1;p<8;p++)o.beginPath(),o.moveTo(p*c,0),o.lineTo(p*c,l),o.stroke(),o.beginPath(),o.moveTo(0,p*c),o.lineTo(a,p*c),o.stroke();const h=p=>(p+r)/(r*2)*a;for(const p of s){const v=h(p.x),_=h(p.z);if(o.fillStyle=p.color||"#d59f63",p.kind==="cylinder"){const m=p.r/(r*2)*a;o.beginPath(),o.arc(v,_,Math.max(4,m),0,Math.PI*2),o.fill()}else{const m=p.w/(r*2)*a,d=p.d/(r*2)*l;o.save(),o.translate(v,_),o.rotate(-(p.rot||0)),o.fillRect(-m/2,-d/2,m,d),o.restore()}}const u=h(e),f=h(t);o.save(),o.translate(u,f),o.rotate(-n),o.fillStyle="rgba(235, 112, 82, 0.22)",o.beginPath(),o.moveTo(0,4),o.lineTo(-10,26),o.lineTo(10,26),o.closePath(),o.fill(),o.fillStyle="#1e3a5c",o.beginPath(),o.roundRect(-6,-8,12,16,3),o.fill(),o.fillStyle="#fdd062",o.beginPath(),o.arc(0,6,4,0,Math.PI*2),o.fill(),o.restore()}let Ki=null;function yv(){if(!Ki&&typeof window<"u"){const i=window.AudioContext||window.webkitAudioContext;i&&(Ki=new i)}return Ki&&Ki.state==="suspended"&&Ki.resume().catch(()=>{}),Ki}function Xr(i=880,e=.09,t="sine",n=.08){const s=yv();if(!s)return;const r=s.currentTime,o=s.createOscillator(),a=s.createGain();o.type=t,o.frequency.setValueAtTime(i,r),a.gain.setValueAtTime(n,r),a.gain.exponentialRampToValueAtTime(1e-4,r+e),o.connect(a),a.connect(s.destination),o.start(r),o.stop(r+e+.02)}function $r(i=!0){i&&(Xr(980,.07,"triangle",.07),setTimeout(()=>Xr(1320,.09,"triangle",.07),75))}function Ih(i=!0,e=.11){i&&Xr(620,e,"square",.05)}function Nh(i=!0){if(!i)return;[659,784,987,1318].forEach((t,n)=>{setTimeout(()=>Xr(t,.08,"triangle",.065),n*95)})}const Uh="hakimi_vision_state_v3";function Mv(){try{return JSON.parse(localStorage.getItem(Uh)||"{}")}catch{return{}}}const Us=Mv(),g={stepIdx:0,activeView:"platform",workbenchHash:"#detection",arenaTab:"vision",lang:Us.lang==="en"?"en":"zh",partDetailId:null,hoveredPartId:null,hoveredWireId:null,isPlaying:!1,playSpeed:1,animPhase:1,exploded:!1,shellXray:!1,showFov:!0,nightMode:Us.nightMode??!0,settingsOpen:!1,flowModalOpen:!1,selectedFlowId:"way_clear",deploy:{status:"idle",models:Object.fromEntries(es.map(i=>[i.file,{state:"pending",sizeMB:null}])),logs:[]},vision:{mode:"auto",view:"raw",live:!0,running:!1,boxes:[],hasEnhanced:!1,enhancing:!1,summaryText:"",progressText:"",provider:"",lastElapsedMs:0,lastModeLabel:"",lastTargetLabel:"—",lastLuma:null,lastEnhancedLuma:null,lastEnhancedRescued:0},simConfig:{target:"sim",buzzerAudio:Us.buzzerAudio??!0,showBeam:Us.showBeam??!1,chaseCam:Us.chaseCam??!1},drive:{mode:"manual",speedPct:70,pitchDeg:0,action:"stand",ledOn:!1,buzzerUntil:0,patStartedAt:-1/0,mood:"happy",gaitLabel:"STAND",frontDistCm:null,keys:{up:!1,down:!1,left:!1,right:!1},dpad:{throttle:0,turn:0},serialLines:[]}};function Vn(){try{localStorage.setItem(Uh,JSON.stringify({lang:g.lang,buzzerAudio:g.simConfig.buzzerAudio,showBeam:g.simConfig.showBeam,showFov:g.showFov,nightMode:g.nightMode,chaseCam:g.simConfig.chaseCam}))}catch{}}function an(i){return String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")}function Rt(){var i;return((i=ss[g.stepIdx])==null?void 0:i.id)||"parts"}function Oh(){const i=window.location.hash||"#parts",e=ss.findIndex(t=>t.hash===i);g.stepIdx=e>=0?e:0,g.partDetailId=null,g.hoveredPartId=null,g.hoveredWireId=null,g.isPlaying=!1,g.animPhase=1,g.exploded=!1}function Fh(){return g.drive.serialLines.map(i=>`<div class="${i.level==="warn"?"serial-line--warn":i.level==="ok"?"serial-line--ok":""}">[${i.ts}] ${an(i.msg)}</div>`).join("")}function Bh(){return g.deploy.logs.length===0?`<div>${g.lang==="zh"?"可选检查：确认模型文件能否访问，无需先检查即可使用功能。":"Optional: check model file availability. Inference loads models on demand."}</div>`:g.deploy.logs.map(i=>`<div class="${i.level==="warn"?"serial-line--warn":i.level==="ok"?"serial-line--ok":""}">[${i.ts}] ${an(i.msg)}</div>`).join("")}function Ct(i,e=""){const n=new Date().toTimeString().slice(0,8);g.drive.serialLines.push({ts:n,msg:i,level:e}),g.drive.serialLines.length>60&&g.drive.serialLines.shift();const s=document.getElementById("serial-log");s&&(s.innerHTML=Fh(),s.scrollTop=s.scrollHeight)}function ji(i,e=""){const n=new Date().toTimeString().slice(0,8);g.deploy.logs.push({ts:n,msg:i,level:e}),g.deploy.logs.length>40&&g.deploy.logs.shift();const s=document.getElementById("deploy-log");s&&(s.innerHTML=Bh(),s.scrollTop=s.scrollHeight)}const Sv="modulepreload",bv=function(i,e){return new URL(i,e).href},Dc={},wv=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let o=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=o(t.map(h=>{if(h=bv(h,n),h in Dc)return;Dc[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(!!n)for(let _=a.length-1;_>=0;_--){const m=a[_];if(m.href===h&&(!u||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const v=document.createElement("link");if(v.rel=u?"stylesheet":Sv,u||(v.as="script"),v.crossOrigin="",v.href=h,c&&v.setAttribute("nonce",c),document.head.appendChild(v),u)return new Promise((_,m)=>{v.addEventListener("load",_),v.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})},ka=["自行车","船","瓶子","公交车","汽车","猫","椅子","杯子","狗","摩托车","人","餐桌"],Vt=256,Lc=.85;function Ur(i){return new URL(i,window.location.href).href}const Ev={B:"B_original_finetuned.onnx",C:"best_unet.onnx + C_mixed_finetuned.onnx"},rl=document.createElement("canvas");rl.width=32;rl.height=32;const Ic=rl.getContext("2d",{willReadFrequently:!0});function za(i){Ic.drawImage(i,0,0,32,32);const e=Ic.getImageData(0,0,32,32).data;let t=0;for(let n=0;n<e.length;n+=4)t+=.2126*e[n]+.7152*e[n+1]+.0722*e[n+2];return t/(1024*255)}function Tv(){if(typeof Worker!="function"||typeof OffscreenCanvas!="function"||typeof createImageBitmap!="function")return null;let i;try{i=new Worker(Ur("./workbench/detection-live-worker.js?v=hakimi-5"),{type:"module"})}catch{return null}let e=0,t=null,n=!1,s=!1,r=null;function o(l){l&&(l.timer&&clearTimeout(l.timer),l.capTimer&&clearTimeout(l.capTimer))}function a(l,c,h=!1){if(h&&!n&&(n=!0,i.terminate()),!t)return;const u=t;t=null,o(u),l?u.reject(l):u.resolve(c)}return i.onmessage=({data:l})=>{var c,h;if((t==null?void 0:t.id)===l.id){if(l.progress){(c=t.resetTimer)==null||c.call(t),(h=t.onProgress)==null||h.call(t,l.progress);return}a(l.error?new Error(l.error):null,l.result)}},i.onerror=l=>{l.preventDefault(),r=new Error(l.message||"后台检测线程不可用"),a(r,null,!0)},i.onmessageerror=()=>{r=new Error("后台检测结果读取失败"),a(r,null,!0)},{async run(l,c="auto",h=.8,u=null){if(r)throw r;if(n||t||s)return null;s=!0;const f=performance.now();try{const p=za(l),v=await createImageBitmap(l);if(n||r)throw v.close(),r||new DOMException("已停止检测","AbortError");const _=++e,m=await new Promise((C,L)=>{const b={id:_,onProgress:u,resolve:C,reject:L,timer:null,capTimer:setTimeout(()=>{r=new Error("后台检测超时，请重试"),a(r,null,!0)},24e4),resetTimer(){b.timer&&clearTimeout(b.timer),b.timer=setTimeout(()=>{r=new Error("后台检测无响应，请重试"),a(r,null,!0)},45e3)}};b.resetTimer(),t=b;try{i.postMessage({id:_,bitmap:v,requested:c},[v])}catch(S){v.close(),a(S)}}),d=Math.round(performance.now()-f),M=(m.fused||m.raw||[]).filter(C=>C.score>=h),x=M.filter(C=>C.source==="enhanced").length,N=m.model||c,T=Ev[N]||"ONNX";return{boxes:M,elapsedMs:d,provider:String(m.provider||"wasm").toUpperCase(),modelUsed:N,modeLabel:T,luma:p,reason:m.reason||null,enhancedRescued:x}}finally{s=!1}},close(){n||(n=!0,i.terminate(),a(new DOMException("已停止检测","AbortError")))}}}let wr=null;async function Av(){return wr||(wr=(async()=>{const i=Ur("./workbench/vendor/"),e=await import(Ur("./workbench/asset-loader.js?v=hakimi-5")),t=await wv(()=>import(`${i}ort.all.min.mjs`),[],import.meta.url);await e.prepareOrtRuntime(t,i);const n=await e.loadModelBytes("nightvision_live.onnx",Ur("./workbench/"),"实时增强模型"),s=["webgpu","webgl","wasm"];let r=null,o="wasm";for(const a of s){if(a==="webgpu")try{if(!navigator.gpu||!await navigator.gpu.requestAdapter())continue}catch{continue}try{r=await t.InferenceSession.create(n,{executionProviders:[a]}),o=a;break}catch{}}if(!r)throw new Error("无法初始化增强推理会话");return{ort:t,session:r,provider:o}})().catch(i=>{throw wr=null,i})),wr}const ol=document.createElement("canvas");ol.width=Vt;ol.height=Vt;const Nc=ol.getContext("2d",{willReadFrequently:!0}),Os=new Float32Array(3*Vt*Vt);function Uc(i){const e=new Uint16Array(i),t=new Uint16Array(i),n=new Float32Array(i);for(let s=0;s<i;s++){const r=Math.max(0,Math.min(Vt-1,(s+.5)*Vt/i-.5));e[s]=Math.floor(r),t[s]=Math.min(Vt-1,e[s]+1),n[s]=r-e[s]}return{start:e,end:t,frac:n}}async function Cv(i,e){const{ort:t,session:n}=await Av(),s=za(i),r=Vt*Vt;Nc.drawImage(i,0,0,Vt,Vt);const o=Nc.getImageData(0,0,Vt,Vt).data;for(let M=0,x=0;M<r;M++,x+=4)Os[M]=o[x]/255,Os[r+M]=o[x+1]/255,Os[2*r+M]=o[x+2]/255;const a=new t.Tensor("float32",Os,[1,3,Vt,Vt]);let l,c;try{l=await n.run({photo:a});const M=l.enhanced||l[n.outputNames[0]];c=Float32Array.from(await M.getData())}finally{a.dispose(),l&&Object.values(l).forEach(M=>M.dispose())}const h=new Float32Array(3*r);for(let M=0;M<h.length;M++)h[M]=(c[M]-Os[M])*255;const u=i.width,f=i.height;e.width!==u&&(e.width=u),e.height!==f&&(e.height=f);const p=e.getContext("2d",{willReadFrequently:!0});p.drawImage(i,0,0);const v=p.getImageData(0,0,u,f),_=v.data,m=Uc(u),d=Uc(f);for(let M=0;M<f;M++){const x=d.start[M]*Vt,N=d.end[M]*Vt,T=d.frac[M];for(let C=0;C<u;C++){const L=m.start[C],b=m.end[C],S=m.frac[C],D=(M*u+C)*4;for(let B=0;B<3;B++){const O=B*r+x,I=B*r+N,z=h[O+L]*(1-S)+h[O+b]*S,V=h[I+L]*(1-S)+h[I+b]*S,q=_[D+B],G=Math.max(0,Math.min(255,q+z*(1-T)+V*T));_[D+B]=Math.round((1-Lc)*q+Lc*G)}}}p.putImageData(v,0,0);const w=za(e);return{rawLuma:s,enhancedLuma:w}}const Oc=["#e7c85b","#65dbd4","#c7a8ff","#f6a06a","#79c5ff","#f6a6cb","#9de47c","#e5d5a0","#adbbff","#f08f81","#68dfbf","#9bd3ec"];function Pv(i,e,t,n){const s=i.width,r=i.height,o=i.getContext("2d");if(o.clearRect(0,0,s,r),!e||e.length===0)return;const a=s/t,l=r/n,c=Math.max(12,Math.round(s/32));o.font=`700 ${c}px "Microsoft YaHei UI", system-ui, sans-serif`,o.lineWidth=Math.max(2,Math.round(s/240));for(const h of[...e].reverse()){const u=h.x1*a,f=h.y1*l,p=Math.max(6,(h.x2-h.x1)*a),v=Math.max(6,(h.y2-h.y1)*l),_=Oc[h.cls%Oc.length];o.strokeStyle=_,o.strokeRect(u,f,p,v);const m=`${ka[h.cls]} ${Math.round(h.score*100)}%`,d=Math.min(s,o.measureText(m).width+12),w=c+8,M=Math.max(0,Math.min(u,s-d)),x=Math.max(0,f-w);o.fillStyle=_,o.fillRect(M,x,d,w),o.fillStyle="#0e1932",o.fillText(m,M+6,x+c+2,d-8)}}function Rv({workbench:i}){let e=null,t=null,n="",s=!1,r=!1,o=!1,a=0,l=0,c="",h="",u="",f=null,p=0;function v(I,z){let V=I-z;for(;V>Math.PI;)V-=Math.PI*2;for(;V<-Math.PI;)V+=Math.PI*2;return V}function _(){const I=i.dog.root.position;return{step:Rt(),night:g.nightMode?1:0,mode:g.vision.mode,x:I.x,z:I.z,yaw:i.dog.root.rotation.y,pitch:g.drive.pitchDeg}}function m(I,z){return!I||I.step!==z.step||I.night!==z.night||I.mode!==z.mode||Math.abs(I.pitch-z.pitch)>2||Math.hypot(z.x-I.x,z.z-I.z)>2.2||Math.abs(v(z.yaw,I.yaw))>.14}function d(){const I=i.dog.root.position,z=i.dog.root.rotation.y;return[Rt(),g.nightMode?1:0,g.vision.mode,Math.round(I.x*10),Math.round(I.z*10),Math.round(z*20),Math.round(g.drive.pitchDeg)].join("|")}function w(){const I=document.getElementById("fpv-overlay");if(!I)return;const z=I.getContext("2d");z&&z.clearRect(0,0,I.width,I.height)}function M(I=!0){l++,h="",u="",f=null,I&&(g.vision.boxes=[],g.vision.hasEnhanced=!1,g.vision.lastTargetLabel="—",w(),T())}function x(){return e||(e=Tv()),e}function N(){t&&(clearTimeout(t),t=null),M(!0)}function T(){const I=Rt()==="arena"&&g.activeView!=="workbench",z=document.getElementById("fpv-card");if(!z||(z.style.display=I?"block":"none",!I))return;const V=document.getElementById("fpv-title-txt"),q=z.querySelector(".fpv-live-dot"),G=document.getElementById("fpv-tab-raw"),ue=document.getElementById("fpv-tab-enh"),fe=document.getElementById("fpv-canvas"),_e=document.getElementById("fpv-enhanced"),Oe=document.getElementById("fpv-status"),We=document.getElementById("btn-fpv-quick-detect"),$=document.getElementById("btn-detect-fpv"),he=document.getElementById("vision-summary"),Ee=document.getElementById("hud-target"),Y=g.vision.view==="enhanced"&&g.vision.hasEnhanced&&u===d();V&&(V.textContent=xe(g.lang,"fpvTitle")),q&&q.classList.toggle("is-paused",!g.vision.live),G&&(G.textContent=xe(g.lang,"fpvRaw"),G.classList.toggle("is-active",g.vision.view==="raw")),ue&&(ue.textContent=xe(g.lang,"fpvEnhanced"),ue.disabled=!1,ue.classList.toggle("is-active",g.vision.view==="enhanced")),fe&&_e&&(fe.hidden=Y,_e.hidden=!Y),We&&(We.disabled=!1,We.textContent=g.vision.live?xe(g.lang,"fpvQuickDetect"):xe(g.lang,"fpvQuickResume")),$&&($.textContent=s?g.lang==="zh"?"检测中…":"Detecting…":xe(g.lang,"singleDetectBtn"),$.disabled=s);const ne=g.vision.provider?`${g.vision.provider} · ${g.vision.lastElapsedMs}ms`:"",ie=g.vision.lastLuma!==null?g.vision.lastEnhancedLuma!==null&&g.vision.view==="enhanced"?g.lang==="zh"?`亮度 ${g.vision.lastLuma.toFixed(2)} → ${g.vision.lastEnhancedLuma.toFixed(2)}`:`Luma ${g.vision.lastLuma.toFixed(2)} → ${g.vision.lastEnhancedLuma.toFixed(2)}`:g.lang==="zh"?`亮度 ${g.vision.lastLuma.toFixed(2)}`:`Luma ${g.vision.lastLuma.toFixed(2)}`:"";Oe&&(Oe.textContent=g.vision.running&&g.vision.progressText?g.vision.progressText:g.vision.summaryText?`${ie?ie+" · ":""}${ne?ne+" · ":""}${g.vision.summaryText}`:g.vision.running?g.lang==="zh"?"正在检测当前视野…":"Detecting current view…":g.lang==="zh"?"实时检测已暂停":"Live paused"),he&&(g.vision.running&&g.vision.progressText&&!g.vision.summaryText?he.innerHTML=`<div class="vision-summary__body">${an(g.vision.progressText)}</div>`:g.vision.running&&g.vision.progressText&&g.vision.progressText.includes("下载")?he.innerHTML=`<div class="vision-summary__body">${an(g.vision.progressText)}</div>`:g.vision.summaryText?he.innerHTML=`
          <div class="vision-summary__top">
            <span>${an(g.vision.lastModeLabel||"ONNX")}</span>
            ${ne?`<span class="vision-summary__badge">${an(ne)}</span>`:""}
          </div>
          <div class="vision-summary__body">${an(g.vision.summaryText)}${ie?` · ${an(ie)}`:""}</div>
        `:g.vision.running&&(he.innerHTML=`<div class="vision-summary__body">${g.lang==="zh"?"正在后台 Web Worker 中初始化 WebGPU / WASM 模型（不卡顿 3D 画面）…":"Initializing WebGPU / WASM model in background Worker…"}</div>`)),Ee&&(Ee.textContent=g.vision.lastTargetLabel)}function C(I=!1){if(Rt()!=="arena"||g.activeView==="workbench"||g.vision.view!=="enhanced")return;const z=d();if(!I&&u===z&&g.vision.hasEnhanced)return;if(r){o=!0;return}const V=document.getElementById("fpv-canvas"),q=document.getElementById("fpv-enhanced");if(!V||!q)return;const G=l,ue=z;r=!0,o=!1,i.renderFpvToCanvas(V),Cv(V,q).then(fe=>{if(G!==l||Rt()!=="arena"||g.activeView==="workbench"){o=!0;return}u=ue,fe&&(g.vision.lastLuma=fe.rawLuma,g.vision.lastEnhancedLuma=fe.enhancedLuma),g.vision.hasEnhanced||(g.vision.hasEnhanced=!0,Ct(`FPV live U-Net enhancement active (${fe?`${fe.rawLuma.toFixed(2)} -> ${fe.enhancedLuma.toFixed(2)}`:"ready"})`,"ok")),T()}).catch(fe=>{g.vision.view="raw",Ct(`Enhance error: ${(fe==null?void 0:fe.message)||fe}`,"warn"),T()}).finally(()=>{r=!1,o&&Rt()==="arena"&&g.activeView!=="workbench"&&g.vision.view==="enhanced"&&(o=!1,C(!0))})}function L(I=80){t&&(clearTimeout(t),t=null),!(Rt()!=="arena"||g.activeView==="workbench"||!g.vision.live&&!s)&&(t=setTimeout(()=>{t=null,Rt()==="arena"&&g.activeView!=="workbench"&&!g.vision.running&&(s?D(!1):g.vision.live&&(d()!==h?D(!0):L(1200)))},I))}function b(){L(30)}function S(){Rt()!=="arena"||g.activeView==="workbench"||(s=!0,h="",T(),Ct("Manual single-frame detect queued…"),g.vision.running||(t&&(clearTimeout(t),t=null),D(!1)))}async function D(I=!1){if(g.vision.running||Rt()!=="arena"||g.activeView==="workbench")return;const z=document.getElementById("fpv-canvas"),V=document.getElementById("fpv-overlay");if(!z||!V)return;const q=x();if(!q){s=!1,g.vision.summaryText="当前浏览器不支持后台 Web Worker 检测",T();return}const G=s||!I;s=!1;const ue=l,fe=d(),_e=_();i.renderFpvToCanvas(z),g.vision.running=!0,(G||!g.vision.summaryText)&&T();let Oe=!1,We=!1;try{const $=await q.run(z,g.vision.mode,.8,he=>{g.vision.progressText=he,T()});if(!$)return;if(g.vision.progressText="",ue!==l||Rt()!=="arena"||g.activeView==="workbench"){Oe=!0;return}if(h=fe,f=_e,g.vision.boxes=$.boxes,g.vision.lastElapsedMs=$.elapsedMs,g.vision.provider=$.provider,g.vision.lastModeLabel=$.modelUsed==="C"?g.lang==="zh"?"高精度 · 双路融合":"Precision · dual-branch fusion":g.lang==="zh"?"快速 · 原图检测":"Fast · raw detection",g.vision.lastLuma=$.luma,g.vision.lastEnhancedRescued=$.enhancedRescued||0,Pv(V,$.boxes,z.width,z.height),$.boxes.length>0){const he=new Map;for(const se of $.boxes){const Me=ka[se.cls];he.set(Me,(he.get(Me)||0)+1)}const Ee=$.boxes[0],Y=`${ka[Ee.cls]} ${Math.round(Ee.score*100)}%`,ne=[...he.entries()].map(([se,Me])=>`${se}×${Me}`).join(" "),ie=g.vision.lastEnhancedRescued>0?g.lang==="zh"?`（含增强路 ${g.vision.lastEnhancedRescued} 个）`:` (${g.vision.lastEnhancedRescued} enhanced)`:"";g.vision.summaryText=`检出 ${$.boxes.length} 个：${ne}${ie}`,g.vision.lastTargetLabel=Y,(G||n!==`${$.provider}:${$.modelUsed}:${Y}`)&&(Ct(`FPV [${$.modeLabel} · ${$.provider}] ${Y} (${$.elapsedMs}ms)`,"ok"),n=`${$.provider}:${$.modelUsed}:${Y}`)}else g.vision.summaryText=g.lang==="zh"?"当前视野未检出目标":"No detections",g.vision.lastTargetLabel=g.lang==="zh"?"无":"None",G&&Ct(`FPV [${$.modeLabel} · ${$.provider}] no detections (${$.elapsedMs}ms)`,"warn")}catch($){($==null?void 0:$.name)!=="AbortError"&&(We=!0,g.vision.summaryText=($==null?void 0:$.message)||"后台推理失败",g.vision.lastTargetLabel="ERR",Ct(`FPV worker error: ${($==null?void 0:$.message)||$}`,"warn"),e&&(e.close(),e=null))}finally{g.vision.progressText="",g.vision.running=!1,T(),Rt()==="arena"&&g.activeView!=="workbench"&&(s||g.vision.live)&&L(We?4e3:s||Oe?25:1200)}}function B(){const I=g.vision.view==="enhanced"&&g.vision.hasEnhanced&&u===d(),z=document.getElementById(I?"fpv-enhanced":"fpv-canvas"),V=document.getElementById("fpv-overlay");if(!z)return;const q=document.createElement("canvas");q.width=z.width,q.height=z.height;const G=q.getContext("2d");G.drawImage(z,0,0),V&&G.drawImage(V,0,0);const ue=document.createElement("a");ue.href=q.toDataURL("image/png"),ue.download=`hakimi-fpv-${g.nightMode?"night":"day"}.png`,ue.click(),Ct("Saved FPV snapshot PNG","ok")}function O(I){const z=d(),V=_();if(z!==c){c=z,m(f,V)?(l++,f=V,h="",u="",g.vision.boxes=[],g.vision.hasEnhanced=!1,w(),p=.14,T()):(u="",p=.25);const G=document.getElementById("fpv-canvas");G&&i.renderFpvToCanvas(G)}else if(a+=I,a>=.055){a=0;const q=document.getElementById("fpv-canvas");q&&i.renderFpvToCanvas(q)}p>0?(p-=I,p<=0&&(p=0,g.vision.view==="enhanced"&&C(!0),g.vision.live&&!g.vision.running&&L(15))):g.vision.view==="enhanced"&&u!==z&&!r&&C(!1)}return{updateFpvCardState:T,scheduleEnhancedRefresh:C,triggerLiveLoop:b,stopLiveLoop:N,requestManualDetect:S,saveFpvSnapshot:B,invalidateScene:M,tickFpv:O,isRunning:()=>g.vision.running}}const Qi=150,Or=44,Dv=[["capture","route"],["route","fast","快速","Fast"],["route","precision","高精度","Precision"],["fast","display"],["precision","display"],["mode","manual","手动","Manual"],["mode","measure","自动","Auto"],["measure","way_clear"],["way_clear","drive_on","是","Yes"],["way_clear","stop_beep","否","No"],["stop_beep","stuck_check"],["stuck_check","back_off","是","Yes"],["stuck_check","look_around","否","No"],["back_off","look_around"],["look_around","room_to_turn"],["room_to_turn","back_again","否","No"],["room_to_turn","pick_clear_side","是","Yes"]],Fc=i=>[i.x+Qi/2,i.y+Or/2];function Lv(i){const e=i.filter((n,s)=>!s||Math.hypot(n[0]-i[s-1][0],n[1]-i[s-1][1])>.01);let t=`M${e[0].join(" ")}`;for(let n=1;n<e.length-1;n++){const s=e[n-1],r=e[n],o=e[n+1],a=Math.hypot(r[0]-s[0],r[1]-s[1]),l=Math.hypot(o[0]-r[0],o[1]-r[1]),c=Math.min(8,a/2,l/2),h=[r[0]+(s[0]-r[0])*c/a,r[1]+(s[1]-r[1])*c/a],u=[r[0]+(o[0]-r[0])*c/l,r[1]+(o[1]-r[1])*c/l];t+=` L${h.join(" ")} Q${r.join(" ")} ${u.join(" ")}`}return t+` L${e.at(-1).join(" ")}`}function Iv(i,e,t="zh",n=!1){const s=t==="zh",r=Object.fromEntries(Fr.map(f=>[f.id,f])),o={same_way:"pick_clear_side",do_turn:"pick_clear_side"}[i]||i,a=new Set(["route","mode","way_clear","stuck_check"]),l=new Set,c=Dv.map(([f,p,v,_])=>{const m=r[f],d=r[p],[w,M]=Fc(m),[x,N]=Fc(d);let T,C,L;if(f==="look_around"&&p==="room_to_turn")T=[[w,m.y+Or],[w,353],[x,353],[x,d.y]];else if(Math.abs(w-x)<1)T=[[w,m.y+Or],[x,d.y]];else if(x<w)T=[[m.x,M],[d.x+Qi,N]],C=(m.x+d.x+Qi)/2,L=M-9;else{const S=m.x+Qi,D=d.x,B=S+(D-S)*.4;T=[[S,M],[B,M],[B,N],[D,N]],a.has(f)&&l.add(`${B},${M}`),C=B+(D-B)/2,L=N-9}const b=v?`<text x="${C}" y="${L}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#58687d">${s?v:_}</text>`:"";return`<path d="${Lv(T)}" fill="none" stroke="#8b99a9" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" marker-end="url(#flow-arrow)"/>${b}`}).join(""),h=Fr.map(f=>{const p=f.id===e,v=f.id===o,_=f.type==="start"?"#1e3a5c":f.type==="decision"?"#ffda7d":v?"#e0f5e9":"#fffdf5",m=p?"#18253d":v?"#1f9a78":"#c4bba5";return`<g data-flow-id="${f.id}" class="flow-node ${v?"is-active":""}" style="cursor:${n?"default":"pointer"}"><rect x="${f.x}" y="${f.y}" width="${Qi}" height="${Or}" rx="${f.type==="start"?22:9}" fill="${_}" stroke="${m}" stroke-width="${p||v?3:1.5}"/><text x="${f.x+Qi/2}" y="${f.y+27}" text-anchor="middle" font-size="13" font-weight="600" fill="${f.type==="start"?"white":"#18253d"}">${s?f.labelZh:f.labelEn}</text></g>`}).join(""),u=[...l].map(f=>{const[p,v]=f.split(",");return`<circle cx="${p}" cy="${v}" r="2.5" fill="#8b99a9"/>`}).join("");return`<svg viewBox="0 0 1278 452" class="flow-svg" xmlns="http://www.w3.org/2000/svg" aria-label="${s?"视觉与自主巡航流程":"Vision and motion flow"}"><defs><marker id="flow-arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#8b99a9"/></marker></defs><text x="24" y="20" fill="#1e3a5c" font-size="15" font-weight="700">${s?"视觉感知（独立运行）":"Vision (independent)"}</text><path d="M24 174H1254" stroke="#cfc7b2" stroke-dasharray="5 5"/><text x="24" y="201" fill="#1e3a5c" font-size="15" font-weight="700">${s?"运动控制":"Motion control"}</text>${c}${u}${h}<text x="24" y="443" fill="#536275" font-size="13">${s?"前进、后退或转向结束后重新测距；目标检测结果目前不参与避障控制。":"Measure again after moving or turning; detections do not control avoidance."}</text></svg>`}async function Nv({onUpdate:i}){if(g.deploy.status==="running")return;g.deploy.status="running",g.deploy.logs=[],g.showFov=!0,Vn(),ji("Checking access to published model files…");for(const t of es)g.deploy.models[t.file]={state:"checking",sizeMB:null};i();let e=0;for(const t of es){g.deploy.models[t.file]={state:"checking",sizeMB:null},i();const n=`./workbench/model/${t.file}`;try{let s=await fetch(n,{method:"HEAD"}).catch(()=>null),r=s!=null&&s.ok?Number(s.headers.get("content-length")||0):0;if(!s||!s.ok){s=await fetch(n,{headers:{Range:"bytes=0-0"}});const o=s.headers.get("content-range")||"",a=/\/(\d+)$/.exec(o);r=Number(a?a[1]:s.headers.get("content-length")||0)}if(s.ok){const o=r>0?(r/1048576).toFixed(1):null;g.deploy.models[t.file]={state:"ready",sizeMB:o},e++,ji(`OK  ${t.file}${o?` (${o} MB)`:""}`,"ok")}else g.deploy.models[t.file]={state:"missing",sizeMB:null},ji(`ERR ${t.file} -> HTTP ${s.status}`,"warn")}catch(s){g.deploy.models[t.file]={state:"missing",sizeMB:null},ji(`ERR ${t.file} -> ${(s==null?void 0:s.message)||"network error"}`,"warn")}await new Promise(s=>setTimeout(s,200)),i()}g.deploy.status="done",e===es.length?(ji("All 4 ONNX files are accessible. Models load when used.","ok"),$r(g.simConfig.buzzerAudio)):ji(`Accessible: ${e}/${es.length} model files.`,"warn"),i(!0)}function Uv({workbench:i,autoController:e,vision:t,goToStep:n,openPlatform:s,openWorkbench:r}){function o(){const m=document.getElementById("lesson-card");if(!m||Rt()!=="arena")return;const d=g.drive,w=g.vision;m.querySelectorAll("[data-vmode]").forEach(L=>{L.classList.toggle("is-active",L.dataset.vmode===w.mode)});const M=document.getElementById("btn-toggle-live");M&&(M.textContent=w.live?xe(g.lang,"liveOnBtn"):xe(g.lang,"liveOffBtn")),m.querySelectorAll("[data-mode]").forEach(L=>{L.classList.toggle("is-active",L.dataset.mode===d.mode)}),m.querySelectorAll("[data-pet-act]").forEach(L=>{L.classList.toggle("is-active",L.dataset.petAct===d.action)});const x=document.getElementById("tgl-led");x&&(x.classList.toggle("is-on",d.ledOn),x.setAttribute("aria-pressed",String(d.ledOn)));const N=document.getElementById("tgl-buzzer");N&&(N.textContent=xe(g.lang,g.simConfig.buzzerAudio?"buzzerPreview":"buzzerMuted"));const T=document.getElementById("hud-mode");T&&(T.textContent=Tr(d.mode,g.lang));const C=document.getElementById("hud-gait");C&&(C.textContent=Xo(d.gaitLabel,g.lang)),t.updateFpvCardState()}function a(){const m=document.getElementById("topbar"),d=g.activeView!=="workbench";m.innerHTML=`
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
        <button type="button" class="${d?"is-active":""}" id="nav-tab-platform">${xe(g.lang,"navPlatform")}</button>
        <button type="button" class="${d?"":"is-active"}" id="nav-tab-workbench">${xe(g.lang,"navWorkbench")}</button>
      </nav>
      <div class="topbar__right">
        <button type="button" class="icon-pill" id="btn-lang">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>
          </svg>
          <span>${g.lang==="zh"?"中文":"EN"}</span>
        </button>
        <button type="button" class="icon-pill icon-pill--sq" id="btn-settings" title="${xe(g.lang,"settingsTitle")}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.2.64.78 1.08 1.45 1.09H21a2 2 0 1 1 0 4h-.09c-.67.01-1.25.45-1.51 1z"/>
          </svg>
        </button>
      </div>
    `,document.getElementById("brand-home").onclick=w=>{w.preventDefault(),s()},document.getElementById("nav-tab-platform").onclick=()=>s(),document.getElementById("nav-tab-workbench").onclick=()=>r("#detection"),document.getElementById("btn-lang").onclick=()=>{g.lang=g.lang==="zh"?"en":"zh",Vn(),_()},document.getElementById("btn-settings").onclick=()=>{g.settingsOpen=!0,v()}}function l(){g.exploded=!g.exploded,g.isPlaying=!1,g.animPhase=1,g.hoveredWireId=null,i.frameCamera(g.exploded?"separated":"bench",null,Rt()),c()}function c(){const m=Rt(),d=m==="arena",w=m==="deploy",M=document.getElementById("bench-card"),x=document.getElementById("bench-top-left"),N=document.getElementById("bench-tools"),T=document.getElementById("minimap-wrap");if(M&&(M.classList.toggle("is-night",d&&g.nightMode),M.classList.toggle("is-chase",d&&g.simConfig.chaseCam)),i.setNightMode(d&&g.nightMode),d)x.innerHTML=`
        <div class="bench__title-row">
          <div class="badge-circle">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <circle cx="12" cy="12" r="9"/><path d="M12 3v4M3 12h4M21 12h-4M12 21v-4"/>
            </svg>
          </div>
          <div class="bench__heading">${g.nightMode?xe(g.lang,"arenaTitle"):xe(g.lang,"arenaTitleDay")}</div>
          <div class="night-pill-toggle">
            <button type="button" class="night-pill-btn ${g.nightMode?"is-active":""}" id="btn-mode-night">🌙 ${xe(g.lang,"nightModeBtn")}</button>
            <button type="button" class="night-pill-btn ${g.nightMode?"":"is-active"}" id="btn-mode-day">☀ ${xe(g.lang,"dayModeBtn")}</button>
          </div>
        </div>
        <div class="hud-row">
          <div class="hud__item"><div class="hud__k">${xe(g.lang,"hudDistance")}</div><div class="hud__v" id="hud-dist">${g.drive.frontDistCm===null?"—":g.drive.frontDistCm.toFixed(1)+" cm"}</div></div>
          <div class="hud__item"><div class="hud__k">${xe(g.lang,"hudGait")}</div><div class="hud__v" id="hud-gait">${Xo(g.drive.gaitLabel,g.lang)}</div></div>
          <div class="hud__item"><div class="hud__k">${xe(g.lang,"hudMode")}</div><div class="hud__v" id="hud-mode">${Tr(g.drive.mode,g.lang)}</div></div>
          <div class="hud__item"><div class="hud__k">${xe(g.lang,"hudTarget")}</div><div class="hud__v" id="hud-target">${an(g.vision.lastTargetLabel)}</div></div>
        </div>
      `,N.innerHTML=`
        <button type="button" class="tool ${g.nightMode?"is-active":""}" id="tool-night" title="${xe(g.lang,"nightTitle")}">
          ${g.nightMode?"🌙":"☀"}
        </button>
        <button type="button" class="tool ${g.simConfig.chaseCam?"is-active":""}" id="tool-chase" aria-pressed="${g.simConfig.chaseCam}" title="${xe(g.lang,"chaseTitle")}">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>
          </svg>
        </button>
        <button type="button" class="tool" id="tool-flow" title="${xe(g.lang,"flowTitle")}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h6v9M6 9v6h9"/>
          </svg>
        </button>
      `,document.getElementById("btn-mode-night").onclick=()=>{g.nightMode=!0,Vn(),t.invalidateScene(!0),c(),g.vision.live&&t.triggerLiveLoop()},document.getElementById("btn-mode-day").onclick=()=>{g.nightMode=!1,Vn(),t.invalidateScene(!0),c(),g.vision.live&&t.triggerLiveLoop()},document.getElementById("tool-night").onclick=()=>{g.nightMode=!g.nightMode,Vn(),t.invalidateScene(!0),c(),g.vision.live&&t.triggerLiveLoop()},document.getElementById("tool-chase").onclick=()=>{g.simConfig.chaseCam=!g.simConfig.chaseCam,i.updateChaseCamera(g.simConfig.chaseCam,!0),Vn(),c()},document.getElementById("tool-flow").onclick=()=>{g.flowModalOpen=!0,v()},T.style.display="block";else{x.innerHTML=`
        <div class="bench__title-row">
          <div class="badge-circle">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              ${w?'<path d="M4 9V5h4M16 5h4v4M20 15v4h-4M8 19H4v-4"/><circle cx="12" cy="12" r="3"/>':'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'}
            </svg>
          </div>
          <div class="bench__heading">${g.exploded?g.lang==="zh"?"爆炸视图":"EXPLODED VIEW":w?xe(g.lang,"deployTitle"):xe(g.lang,"workbenchTitle")}</div>
          ${w&&g.deploy.status==="done"&&Object.values(g.deploy.models).every(b=>b.state==="ready")?`<div class="pill--status"><span class="status-dot"></span><span>${g.lang==="zh"?"模型文件可访问":"Files Accessible"}</span></div>`:""}
        </div>
      `;const C=g.stepIdx>=1&&g.stepIdx<=3,L=g.stepIdx>=1;N.innerHTML=`
        ${C?`<button type="button" class="tool tool--primary" id="tool-play" title="${xe(g.lang,"playTitle")}">
                ${g.isPlaying?'<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>':'<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>'}
               </button>
               <button type="button" class="tool" id="tool-speed" title="${xe(g.lang,"speedTitle")}">${g.playSpeed}×</button>`:""}
        ${L?`<button type="button" class="tool ${g.exploded?"is-active":""}" id="tool-explode" title="${xe(g.lang,"explodeTitle")}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
               </button>`:""}
      `,C&&(document.getElementById("tool-play").onclick=()=>{g.exploded&&(g.exploded=!1,i.frameCamera("bench",null,m)),g.isPlaying=!g.isPlaying,g.isPlaying&&g.animPhase>=1&&(g.animPhase=0),c()},document.getElementById("tool-speed").onclick=()=>{g.playSpeed=g.playSpeed===1?2:g.playSpeed===2?.5:1,c()}),L&&(document.getElementById("tool-explode").onclick=()=>{l()}),T.style.display="none"}t.updateFpvCardState()}function h(){const m=hl(g.lang),d=document.getElementById("timeline"),w=m.map((N,T)=>{const C=T<g.stepIdx||N.id==="deploy"&&g.deploy.status==="done";return`
          <button type="button" class="stepcard ${T===g.stepIdx?"is-active":""} ${C?"is-done":""}" data-step-idx="${T}">
            <div class="stepcard__icon">${Hh(N.id)}</div>
            <div class="stepcard__meta">
              <span class="stepcard__num">${C&&T!==g.stepIdx?"✓ ":""}${N.num}</span>
              <span class="stepcard__name">${N.short}</span>
            </div>
          </button>
        `}).join(""),M='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><path d="m10 5 7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';d.innerHTML=`
      <button type="button" class="nav-arrow nav-arrow--prev" id="tl-prev" aria-label="${xe(g.lang,"timelinePrev")}" title="${xe(g.lang,"timelinePrev")}" ${g.stepIdx===0?"disabled":""}>${M}</button>
      <div class="timeline-track" id="tl-track">${w}</div>
      <button type="button" class="nav-arrow" id="tl-next" aria-label="${xe(g.lang,"timelineNext")}" title="${xe(g.lang,"timelineNext")}" ${g.stepIdx===m.length-1?"disabled":""}>${M}</button>
    `,d.querySelectorAll("[data-step-idx]").forEach(N=>{N.onclick=()=>n(Number(N.dataset.stepIdx))}),document.getElementById("tl-prev").onclick=()=>n(g.stepIdx-1),document.getElementById("tl-next").onclick=()=>n(g.stepIdx+1);const x=d.querySelector(".stepcard.is-active");x&&x.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}function u(){const m=g.drive,d=g.vision,w=`
      <div class="arena-tabs" role="tablist">
        <button type="button" class="arena-tab ${g.arenaTab==="vision"?"is-active":""}" data-arena-tab="vision" role="tab" aria-selected="${g.arenaTab==="vision"}">${xe(g.lang,"arenaTabVision")}</button>
        <button type="button" class="arena-tab ${g.arenaTab==="control"?"is-active":""}" data-arena-tab="control" role="tab" aria-selected="${g.arenaTab==="control"}">${xe(g.lang,"arenaTabControl")}</button>
      </div>
    `;return g.arenaTab==="control"?`
        ${w}
        <div class="section-bar" style="margin-top:10px;"><span class="section-bar__title">${xe(g.lang,"driveHeading")}</span></div>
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
              <div class="slider-row__head"><span>${xe(g.lang,"speedLabel")}</span><span id="val-speed">${m.speedPct}%</span></div>
              <input type="range" min="20" max="100" value="${m.speedPct}" class="slider" id="rng-speed" />
            </div>
            <div>
              <div style="font-size:12.5px;font-weight:600;margin-bottom:4px;">${xe(g.lang,"modeLabel")}</div>
              <div class="seg" style="width:100%;justify-content:space-between;">
                <button type="button" class="seg__btn ${m.mode==="manual"?"is-active":""}" data-mode="manual" style="flex:1;justify-content:center;">${xe(g.lang,"modeManual")}</button>
                <button type="button" class="seg__btn ${m.mode==="auto"?"is-active":""}" data-mode="auto" style="flex:1;justify-content:center;">${xe(g.lang,"modeAuto")}</button>
                <button type="button" class="seg__btn ${m.mode==="stop"?"is-active":""}" data-mode="stop" style="flex:1;justify-content:center;">${xe(g.lang,"modeStop")}</button>
              </div>
            </div>
          </div>
        </div>

        <div class="section-bar"><span class="section-bar__title">${xe(g.lang,"petActionsHeading")}</span></div>
        <div class="pet-actions">
          ${[["stand","actStand"],["sit","actSit"],["wave","actWave"],["mambo","actMambo"],["stretch","actStretch"],["sleep","actSleep"]].map(([M,x])=>`<button type="button" class="pet-btn ${m.action===M?"is-active":""}" data-pet-act="${M}">${xe(g.lang,x)}</button>`).join("")}
          <button type="button" class="pet-btn" id="btn-head-pat">🐾 ${xe(g.lang,"actPet")}</button>
        </div>

        <div class="section-bar"><span class="section-bar__title">${xe(g.lang,"actuatorsHeading")}</span></div>
        <div class="actuators-row">
          <div class="switch-tile">
            <span>${xe(g.lang,"ledLabel")}</span>
            <button type="button" class="toggle ${m.ledOn?"is-on":""}" id="tgl-led" aria-label="${xe(g.lang,"ledLabel")}" aria-pressed="${m.ledOn}"></button>
          </div>
          <div class="switch-tile">
            <span>${xe(g.lang,"buzzerLabel")}</span>
            <button type="button" class="pet-btn" id="tgl-buzzer">${xe(g.lang,g.simConfig.buzzerAudio?"buzzerPreview":"buzzerMuted")}</button>
          </div>
        </div>
        <div class="slider-row" style="margin-top:10px;">
          <div class="slider-row__head"><span>${xe(g.lang,"pitchLabel")}</span><span id="val-pitch">${m.pitchDeg}°</span></div>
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
      <div class="section-bar" style="margin-top:10px;"><span class="section-bar__title">${xe(g.lang,"visionHeading")}</span></div>
      <div class="vision-panel">
        <div class="seg" style="width:100%;">
          <button type="button" class="seg__btn ${d.mode==="auto"?"is-active":""}" data-vmode="auto" style="flex:1;justify-content:center;">${xe(g.lang,"detectModeAuto")}</button>
          <button type="button" class="seg__btn ${d.mode==="B"?"is-active":""}" data-vmode="B" style="flex:1;justify-content:center;">${xe(g.lang,"detectModeFast")}</button>
          <button type="button" class="seg__btn ${d.mode==="C"?"is-active":""}" data-vmode="C" style="flex:1;justify-content:center;">${xe(g.lang,"detectModePrecision")}</button>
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
            ${d.live?xe(g.lang,"liveOnBtn"):xe(g.lang,"liveOffBtn")}
          </button>
          <button type="button" class="pet-btn" id="btn-detect-fpv">${xe(g.lang,"singleDetectBtn")}</button>
          <button type="button" class="pet-btn" id="btn-save-fpv">${xe(g.lang,"saveFpvBtn")}</button>
        </div>
        <div class="vision-summary" id="vision-summary">
          ${d.summaryText?`<strong>${an(d.lastModeLabel||"ONNX")}</strong>${d.provider?` · <strong>${an(d.provider)} · ${d.lastElapsedMs}ms</strong>`:""} · ${an(d.summaryText)}`:g.lang==="zh"?"进入仿真后自动在后台 Web Worker（WebGPU 优先）连续实时检测，不卡顿 3D 画面。":"Continuous off-thread Worker detection (WebGPU-first) runs automatically in #arena."}
        </div>
        <button type="button" class="btn-deploy-wb" data-open-wb="#detection" style="width:100%;">${xe(g.lang,"openVisionBtn")}</button>
      </div>

      <div class="section-bar">
        <span class="section-bar__title">${xe(g.lang,"serialHeading")}</span>
        <button type="button" class="term-btn" id="btn-clear-serial" style="background:#edeae0;color:var(--ink);">${xe(g.lang,"clearBtn")}</button>
      </div>
      <div class="terminal">
        <div class="serial-log" id="serial-log">${Fh()}</div>
      </div>
    `}function f(){var D;const m=kc(g.lang),d=hl(g.lang),w=d[g.stepIdx],M=document.getElementById("lesson-card"),x=g.partDetailId?`part:${g.partDetailId}`:w.id==="arena"?`step:arena:${g.arenaTab}`:`step:${w.id}`,N=M.dataset.viewKey===x&&((D=M.querySelector(".lesson__body"))==null?void 0:D.scrollTop)||0;if(g.partDetailId){const B=m.find(O=>O.id===g.partDetailId);if(B){const O=d[B.step-1]||w;M.dataset.viewKey=x,M.innerHTML=`
          <div class="lesson__body">
            <div class="partview__top">
              <button type="button" class="pill-back" id="btn-part-back">${xe(g.lang,"backToStep",{n:w.num,short:w.short})}</button>
              <span class="kbd">${xe(g.lang,"escBadge")}</span>
            </div>
            <div class="lesson__kicker">${B.category}</div>
            <h2 class="lesson__title">${B.name}</h2>
            <p class="lesson__intro" style="margin-top:10px;">${B.desc}</p>
            <div class="section-bar"><span class="section-bar__title">${xe(g.lang,"specsHeading")}</span></div>
            <div class="tile-list">
              ${B.specs.map(I=>`<div class="spec-row"><span class="spec-row__k">${I.k}</span><span class="spec-row__v">${I.v}</span></div>`).join("")}
            </div>
            ${w.id==="parts"?`<div class="note-box">${xe(g.lang,"fittedInStep",{n:O.num,short:O.short})}</div>`:""}
          </div>
        `,document.getElementById("btn-part-back").onclick=()=>{g.partDetailId=null,g.hoveredPartId=null,i.frameCamera(w.id==="parts"?"mat":g.exploded?"separated":"bench",null,w.id),f()};return}}let T="";if(w.id==="parts")T=`
        <p class="lesson__intro">${w.intro}</p>
        <div class="section-bar">
          <span class="section-bar__title">${xe(g.lang,"partsHeading")}</span>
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
      `;else if(w.id==="arena")T=u();else if(w.id==="deploy"){const B=g.lang==="zh",O=g.deploy.status==="running",I=g.deploy.status==="done";T=`
        <p class="lesson__intro">${w.intro}</p>
        <div class="deploy-actions-bar">
          <button type="button" class="btn-primary" id="btn-run-deploy" ${O?"disabled":""}>
            ${O?xe(g.lang,"deployingBtn"):I?xe(g.lang,"deployedBtn"):xe(g.lang,"deployBtn")}
          </button>
          <button type="button" class="btn-deploy-wb ${I?"is-ready":""}" data-open-wb="#detection">${xe(g.lang,"enterWorkbench")}</button>
        </div>

        <div class="section-bar"><span class="section-bar__title">${xe(g.lang,"deployFeaturesHeading")}</span></div>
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

        <div class="section-bar"><span class="section-bar__title">${xe(g.lang,"deployModelsHeading")}</span></div>
        <div class="tile-list">
          ${es.map(z=>{const V=g.deploy.models[z.file]||{state:"pending",sizeMB:null},q=V.state==="checking"?"is-checking":V.state==="ready"?"is-ready":V.state==="missing"?"is-missing":"",G=V.state==="checking"?xe(g.lang,"modelChecking"):V.state==="ready"?V.sizeMB?`${xe(g.lang,"modelReady")} · ${V.sizeMB} MB`:xe(g.lang,"modelReady"):V.state==="missing"?xe(g.lang,"modelMissing"):xe(g.lang,"modelPending");return`
              <div class="model-row">
                <div class="model-row__meta">
                  <div class="model-row__file">${z.file}</div>
                  <div class="model-row__desc">${B?`${z.roleZh} · ${z.descZh}`:`${z.roleEn} · ${z.descEn}`}</div>
                </div>
                <span class="model-status ${q}">${G}</span>
              </div>`}).join("")}
        </div>

        <div class="section-bar"><span class="section-bar__title">${xe(g.lang,"deployLogHeading")}</span></div>
        <div class="terminal">
          <div class="serial-log" id="deploy-log">${Bh()}</div>
        </div>
      `}else{const B=(w.need||[]).map(O=>m.find(I=>I.id===O)).filter(Boolean);T=`
        <p class="lesson__intro">${w.intro}</p>
        <div class="section-bar"><span class="section-bar__title">${xe(g.lang,"modulesHeading")}</span></div>
        <div class="tile-list">
          ${B.map(O=>`
              <button type="button" class="need-chip" data-part-open="${O.id}" data-part-hover="${O.id}">
                <span class="qty-pill">${O.qty}</span>
                <span class="bom-row__name">${O.name}</span>
              </button>`).join("")}
        </div>
        ${w.pins?`
          <div class="section-bar">
            <span class="section-bar__title">${xe(g.lang,"pinMapHeading")}</span>
          </div>
          <div class="tile-list">
            ${w.pins.map(O=>`
                <button type="button" class="pin-row" data-wire-hover="${O.id}" aria-pressed="false">
                  <span class="pin-row__label">${O.label}</span>
                  <span class="pin-badge">${O.pin}</span>
                </button>`).join("")}
          </div>`:""}
        ${w.highlights?`
          <div class="section-bar"><span class="section-bar__title">${xe(g.lang,"highlightsHeading")}</span></div>
          <div class="highlight-list">
            ${w.highlights.map((O,I)=>`
                <div class="highlight-row">
                  <span class="highlight-dot">${I+1}</span>
                  <span>${O}</span>
                </div>`).join("")}
          </div>`:""}
        ${w.note?`<div class="note-box">${w.note}</div>`:""}
      `}const C=d[g.stepIdx+1];M.dataset.viewKey=x,M.innerHTML=`
      <div class="lesson__head">
        <div class="badge-circle badge-circle--lg">${w.num}</div>
        <div>
          <div class="lesson__kicker">${w.kicker}</div>
          <h1 class="lesson__title">${w.title}</h1>
        </div>
      </div>
      <div class="lesson__body">${T}</div>
      <div class="lesson__foot">
        <button type="button" class="btn-ghost" id="btn-prev-step" ${g.stepIdx===0?"disabled":""}>${xe(g.lang,"backBtn")}</button>
        ${C?`<button type="button" class="btn-primary" id="btn-next-step">${xe(g.lang,"nextPrefix")}${C.short} →</button>`:`<button type="button" class="btn-primary" data-open-wb="#detection">${xe(g.lang,"enterWorkbench")}</button>`}
      </div>
    `;const L=M.querySelector(".lesson__body");L&&N>0&&(L.scrollTop=N);const b=document.getElementById("serial-log");b&&(b.scrollTop=b.scrollHeight);const S=document.getElementById("deploy-log");S&&(S.scrollTop=S.scrollHeight),p(w),w.id==="arena"&&t.updateFpvCardState()}function p(m){const d=document.getElementById("lesson-card");d.querySelectorAll("[data-open-wb]").forEach(C=>{C.onclick=L=>{L.preventDefault(),r(C.dataset.openWb||"#detection")}}),d.querySelectorAll("[data-part-open]").forEach(C=>{C.onclick=()=>{g.partDetailId=C.dataset.partOpen,g.hoveredPartId=C.dataset.partOpen,i.frameCamera("bench",g.partDetailId),f()}}),d.querySelectorAll("[data-part-hover]").forEach(C=>{C.onmouseenter=()=>{g.hoveredPartId=C.dataset.partHover},C.onmouseleave=()=>{g.partDetailId||(g.hoveredPartId=null)}});let w=null;const M=[...d.querySelectorAll("[data-wire-hover]")];function x(C){C&&g.exploded&&(g.exploded=!1,i.frameCamera("bench",null,m.id),c()),C&&(g.isPlaying||g.animPhase<1)&&(g.isPlaying=!1,g.animPhase=1,c()),g.hoveredWireId=C,M.forEach(L=>L.setAttribute("aria-pressed",String(L.dataset.wireHover===C)))}M.forEach(C=>{C.onmouseenter=()=>x(C.dataset.wireHover),C.onmouseleave=()=>x(w),C.onclick=()=>{w=w===C.dataset.wireHover?null:C.dataset.wireHover,x(w)},C.onfocus=()=>x(C.dataset.wireHover),C.onblur=()=>x(w)});const N=document.getElementById("btn-run-deploy");if(N&&(N.onclick=()=>Nv({onUpdate:C=>{C&&(c(),h()),f()}})),m.id==="arena"){d.querySelectorAll("[data-arena-tab]").forEach(q=>{q.onclick=()=>{const G=q.dataset.arenaTab;g.arenaTab!==G&&(g.arenaTab=G,f())}}),d.querySelectorAll("[data-vmode]").forEach(q=>{q.onclick=()=>{g.vision.mode=q.dataset.vmode,t.invalidateScene(!0),g.vision.mode==="C"?(g.vision.view="enhanced",t.scheduleEnhancedRefresh(!0)):g.vision.mode==="B"&&(g.vision.view="raw"),Ct(`FPV mode -> ${g.vision.mode}`),o(),g.vision.live&&t.triggerLiveLoop()}});const C=document.getElementById("btn-toggle-live");C&&(C.onclick=()=>{g.vision.live=!g.vision.live,Ct(`Live FPV detection -> ${g.vision.live?"ON":"PAUSED"}`),o(),g.vision.live?t.triggerLiveLoop():t.stopLiveLoop()});const L=document.getElementById("btn-detect-fpv");L&&(L.onclick=()=>t.requestManualDetect());const b=document.getElementById("btn-save-fpv");b&&(b.onclick=()=>t.saveFpvSnapshot());const S=(q,G)=>{if(q==="stop"){g.drive.mode="stop",g.drive.dpad={throttle:0,turn:0},Ct("EMERGENCY STOP"),o();return}G&&(g.drive.mode="manual"),g.drive.dpad=G?{throttle:q==="up"?1:q==="down"?-1:0,turn:q==="left"?1:q==="right"?-1:0}:{throttle:0,turn:0}};d.querySelectorAll("[data-dpad]").forEach(q=>{const G=q.dataset.dpad;q.onpointerdown=ue=>{ue.preventDefault(),S(G,!0)},q.onpointerup=()=>S(G,!1),q.onpointerleave=()=>S(G,!1),q.onpointercancel=()=>S(G,!1)});const D=document.getElementById("rng-speed");D&&(D.oninput=()=>{g.drive.speedPct=Number(D.value),document.getElementById("val-speed").textContent=`${g.drive.speedPct}%`});const B=document.getElementById("rng-pitch");B&&(B.oninput=()=>{g.drive.pitchDeg=Number(B.value),document.getElementById("val-pitch").textContent=`${g.drive.pitchDeg}°`}),d.querySelectorAll("[data-mode]").forEach(q=>{q.onclick=()=>{g.drive.mode=q.dataset.mode,g.drive.mode==="auto"?(e.reset(),Ct("Mode -> AUTO (Obstacle avoider active)","ok")):Ct(`Mode -> ${Tr(g.drive.mode,g.lang)}`),o()}}),d.querySelectorAll("[data-pet-act]").forEach(q=>{q.onclick=()=>{const G=q.dataset.petAct;g.drive.mode="manual",g.drive.action=G,g.drive.mood=G==="mambo"?"mambo":G==="sleep"?"sleep":"happy",G==="mambo"?Nh(g.simConfig.buzzerAudio):$r(g.simConfig.buzzerAudio),Ct(`Pet Action -> ${G.toUpperCase()}`,"ok"),o()}});const O=document.getElementById("btn-head-pat");O&&(O.onclick=()=>{g.drive.patStartedAt=performance.now(),$r(g.simConfig.buzzerAudio),Ct("Head touch · ears perk and tail wag","ok"),o()});const I=document.getElementById("tgl-led");I&&(I.onclick=()=>{g.drive.ledOn=!g.drive.ledOn,Ct(`Collar LED: ${g.drive.ledOn?"ON":"OFF"}`),o()});const z=document.getElementById("tgl-buzzer");z&&(z.onclick=()=>{g.drive.buzzerUntil=performance.now()+850,Ih(g.simConfig.buzzerAudio,.52),Ct(g.simConfig.buzzerAudio?"Buzzer preview":"Buzzer preview · visual only"),o()});const V=document.getElementById("btn-clear-serial");V&&(V.onclick=()=>{g.drive.serialLines=[];const q=document.getElementById("serial-log");q&&(q.innerHTML="")})}document.getElementById("btn-prev-step").onclick=()=>n(g.stepIdx-1);const T=document.getElementById("btn-next-step");T&&(T.onclick=()=>n(g.stepIdx+1))}function v(){const m=document.getElementById("modal-root");if(!g.settingsOpen&&!g.flowModalOpen){m.innerHTML="";return}if(g.settingsOpen)m.innerHTML=`
        <div class="modal-backdrop" id="modal-bg">
          <div class="modal-card">
            <div class="modal-head">
              <div class="modal-title">${xe(g.lang,"settingsTitle")}</div>
              <button type="button" class="icon-pill icon-pill--sq" id="btn-close-modal">✕</button>
            </div>
            <div class="section-bar"><span class="section-bar__title">${xe(g.lang,"connectLabel")}</span></div>
            <div class="seg" style="width:100%;">
              <button type="button" class="seg__btn ${g.simConfig.target==="sim"?"is-active":""}" data-target="sim" style="flex:1;justify-content:center;">${xe(g.lang,"simPill")}</button>
              <button type="button" class="seg__btn ${g.simConfig.target==="real"?"is-active":""}" data-target="real" style="flex:1;justify-content:center;">${xe(g.lang,"realPill")}</button>
            </div>
            <p style="font-size:13px;color:var(--muted);margin:8px 0 12px;">
              ${g.simConfig.target==="sim"?xe(g.lang,"connectSimDesc"):xe(g.lang,"connectRealDesc")}
            </p>
            <div class="section-bar"><span class="section-bar__title">${xe(g.lang,"displaySoundHeading")}</span></div>
            <div class="tile-list">
              <div class="switch-tile"><span>${xe(g.lang,"optNight")}</span><button type="button" class="toggle ${g.nightMode?"is-on":""}" id="set-night"></button></div>
              <div class="switch-tile"><span>${xe(g.lang,"optBuzzer")}</span><button type="button" class="toggle ${g.simConfig.buzzerAudio?"is-on":""}" id="set-buzzer"></button></div>
              <div class="switch-tile"><span>${xe(g.lang,"optBeam")}</span><button type="button" class="toggle ${g.simConfig.showBeam?"is-on":""}" id="set-beam"></button></div>
              <div class="switch-tile"><span>${xe(g.lang,"optChase")}</span><button type="button" class="toggle ${g.simConfig.chaseCam?"is-on":""}" id="set-chase"></button></div>
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:16px;">
              <button type="button" class="btn-ghost" id="btn-reset-sim">${xe(g.lang,"resetSimBtn")}</button>
              <button type="button" class="btn-primary" id="btn-apply-settings">${xe(g.lang,"applyBtn")}</button>
            </div>
          </div>
        </div>
      `,m.querySelectorAll("[data-target]").forEach(d=>{d.onclick=()=>{g.simConfig.target=d.dataset.target,v()}}),document.getElementById("set-night").onclick=()=>{g.nightMode=!g.nightMode,v()},document.getElementById("set-buzzer").onclick=()=>{g.simConfig.buzzerAudio=!g.simConfig.buzzerAudio,v()},document.getElementById("set-beam").onclick=()=>{g.simConfig.showBeam=!g.simConfig.showBeam,v()},document.getElementById("set-chase").onclick=()=>{g.simConfig.chaseCam=!g.simConfig.chaseCam,v()},document.getElementById("btn-reset-sim").onclick=()=>{i.dog.root.position.set(0,0,0),i.dog.root.rotation.set(0,0,0),e.reset(),Ct("Simulation pose reset to origin"),g.settingsOpen=!1,v()},document.getElementById("btn-close-modal").onclick=document.getElementById("btn-apply-settings").onclick=()=>{Vn(),g.settingsOpen=!1,v(),c()},document.getElementById("modal-bg").onclick=d=>{d.target.id==="modal-bg"&&(g.settingsOpen=!1,v())};else if(g.flowModalOpen){const d=Fr.find(x=>x.id===g.selectedFlowId)||Fr[1],w=g.drive.mode==="auto"?e.activeNode:null,M=g.lang==="zh";m.innerHTML=`
        <div class="modal-backdrop" id="modal-bg">
          <div class="modal-card modal-card--wide">
            <div class="modal-head">
              <div>
                <span class="modal-title">${xe(g.lang,"flowModalTitle")}</span>
                <span style="margin-left:10px;font-size:13px;color:var(--muted);">${xe(g.lang,"flowModalSub")}</span>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <span style="font-size:12.5px;color:var(--muted);">${xe(g.lang,"flowPickHint")}</span>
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
                <div class="terminal__bar"><span>${xe(g.lang,"flowCodeCaption")}</span></div>
                <pre class="terminal__pre"><code>${an(d.code)}</code></pre>
              </div>
            </div>
          </div>
        </div>
      `,m.querySelectorAll("[data-flow-id]").forEach(x=>{x.onclick=()=>{g.selectedFlowId=x.dataset.flowId,v()}}),document.getElementById("btn-close-modal").onclick=()=>{g.flowModalOpen=!1,v()},document.getElementById("modal-bg").onclick=x=>{x.target.id==="modal-bg"&&(g.flowModalOpen=!1,v())}}}function _(){a(),c(),h(),f(),v()}return{renderTopbar:a,renderBenchOverlays:c,renderTimeline:h,renderLessonCard:f,renderModals:v,renderAll:_,syncArenaControlsDom:o,toggleSeparated:l}}Oh();const Ov=document.getElementById("app");Ov.innerHTML=`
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
`;const ct=_v(document.getElementById("canvas-wrap"),document.getElementById("label-layer")),kh=new $h,Nt=Rv({workbench:ct});let Gt;function Fv(){g.activeView="platform";const i=document.getElementById("platform-workspace"),e=document.getElementById("workbench-pane");i&&(i.hidden=!1),e&&(e.hidden=!0),Gt.renderTopbar(),Nt.updateFpvCardState(),Rt()==="arena"&&g.vision.live&&(Nt.invalidateScene(!0),Nt.triggerLiveLoop())}function Bv(i="#detection"){g.activeView="workbench",g.workbenchHash=i,Nt.stopLiveLoop();const e=document.getElementById("platform-workspace"),t=document.getElementById("workbench-pane"),n=document.getElementById("workbench-frame");if(e&&(e.hidden=!0),t&&(t.hidden=!1),n)if(!n.dataset.loaded)n.src=`./workbench/?embed=1${i}`,n.dataset.loaded="1";else try{n.contentWindow&&n.contentWindow.location.hash!==i&&(n.contentWindow.location.hash=i)}catch{n.src=`./workbench/?embed=1${i}`}Gt.renderTopbar()}function Ha(i,e=!0){g.activeView==="workbench"&&(g.activeView="platform",document.getElementById("platform-workspace").hidden=!1,document.getElementById("workbench-pane").hidden=!0);const t=Math.max(0,Math.min(ss.length-1,i));g.stepIdx=t,g.partDetailId=null,g.hoveredPartId=null,g.hoveredWireId=null,g.exploded=!1;const n=ss[t].id,s=t>=1&&t<=3;e&&s?(g.isPlaying=!0,g.animPhase=0):(g.isPlaying=!1,g.animPhase=1),n!=="arena"?Nt.stopLiveLoop():Nt.invalidateScene(!0),e&&n==="arena"&&(g.drive.mode="manual",g.drive.action="stand",g.drive.mood="happy",$r(g.simConfig.buzzerAudio));const r=ss[t].hash;window.location.hash!==r&&(window.location.hash=r);const o=n==="arena",a=n==="parts";ct.setMode(o),ct.frameCamera(a?"mat":o?"arena":"bench",null,n,!1),Gt.renderAll(),o&&g.vision.live&&Nt.triggerLiveLoop()}Gt=Uv({workbench:ct,autoController:kh,vision:Nt,goToStep:Ha,openPlatform:Fv,openWorkbench:Bv});Ct("Hakimi Vision 3D Simulator ready","ok");Ct("Simulated motion control · Inference: Browser ONNX");Ct("Virtual camera and scene lighting ready","ok");document.getElementById("fpv-tab-raw").onclick=()=>{g.vision.view="raw",Nt.updateFpvCardState()};document.getElementById("fpv-tab-enh").onclick=()=>{g.vision.view="enhanced",Nt.updateFpvCardState(),Nt.scheduleEnhancedRefresh(!0)};document.getElementById("btn-fpv-quick-detect").onclick=()=>{g.vision.live=!g.vision.live,Ct(`Live FPV detection -> ${g.vision.live?"ON":"PAUSED"}`),Gt.syncArenaControlsDom(),g.vision.live?Nt.triggerLiveLoop():Nt.stopLiveLoop()};window.addEventListener("hashchange",()=>{if(window.location.hash===ss[g.stepIdx].hash)return;const i=g.stepIdx;Oh(),i!==g.stepIdx&&g.stepIdx>=1&&g.stepIdx<=3&&(g.isPlaying=!0,g.animPhase=0);const e=Rt();e!=="arena"?Nt.stopLiveLoop():Nt.invalidateScene(!0);const t=e==="arena",n=e==="parts";ct.setMode(t),ct.frameCamera(n?"mat":t?"arena":"bench",null,e,!1),Gt.renderAll(),t&&g.vision.live&&Nt.triggerLiveLoop()});window.addEventListener("keydown",i=>{if(g.activeView==="workbench"||i.target.tagName==="INPUT"||i.target.tagName==="TEXTAREA")return;const e=i.key.toLowerCase();if(i.key==="Escape"){if(g.settingsOpen||g.flowModalOpen){g.settingsOpen=!1,g.flowModalOpen=!1,Gt.renderModals();return}if(g.partDetailId){g.partDetailId=null,g.hoveredPartId=null,ct.frameCamera(Rt()==="parts"?"mat":g.exploded?"separated":"bench",null,Rt()),Gt.renderLessonCard();return}}if(Rt()!=="arena"){i.key==="ArrowRight"?Ha(g.stepIdx+1):i.key==="ArrowLeft"?Ha(g.stepIdx-1):e==="e"&&g.stepIdx>=1&&Gt.toggleSeparated();return}e==="n"?(g.nightMode=!g.nightMode,Vn(),Nt.invalidateScene(!0),Gt.renderBenchOverlays(),g.vision.live&&Nt.triggerLiveLoop()):e==="w"||i.key==="ArrowUp"?(g.drive.mode="manual",g.drive.keys.up=!0):e==="s"||i.key==="ArrowDown"?(g.drive.mode="manual",g.drive.keys.down=!0):e==="a"||i.key==="ArrowLeft"?(g.drive.mode="manual",g.drive.keys.left=!0):e==="d"||i.key==="ArrowRight"?(g.drive.mode="manual",g.drive.keys.right=!0):i.code==="Space"?(i.preventDefault(),g.drive.mode="stop",Ct("EMERGENCY STOP"),Gt.syncArenaControlsDom()):e==="l"?(g.drive.ledOn=!g.drive.ledOn,Gt.syncArenaControlsDom()):e==="m"?(g.drive.mode="manual",g.drive.action="mambo",g.drive.mood="mambo",Nh(g.simConfig.buzzerAudio),Ct("Pet Action -> MAMBO!","ok"),Gt.syncArenaControlsDom()):e==="c"&&(g.simConfig.chaseCam=!g.simConfig.chaseCam,ct.updateChaseCamera(g.simConfig.chaseCam,!0),Vn(),Gt.renderBenchOverlays())});window.addEventListener("keyup",i=>{const e=i.key.toLowerCase();(e==="w"||i.key==="ArrowUp")&&(g.drive.keys.up=!1),(e==="s"||i.key==="ArrowDown")&&(g.drive.keys.down=!1),(e==="a"||i.key==="ArrowLeft")&&(g.drive.keys.left=!1),(e==="d"||i.key==="ArrowRight")&&(g.drive.keys.right=!1)});function kv(){g.drive.dpad={throttle:0,turn:0},g.drive.keys={up:!1,down:!1,left:!1,right:!1}}window.addEventListener("pointerup",()=>{g.drive.dpad={throttle:0,turn:0}});window.addEventListener("blur",kv);document.getElementById("label-layer").addEventListener("click",i=>{const e=i.target.closest("[data-part-id]");e&&(g.partDetailId=e.dataset.partId,g.hoveredPartId=e.dataset.partId,Gt.renderLessonCard())});const al=Rt(),ll=al==="arena",zv=al==="parts";ct.setMode(ll);ct.frameCamera(zv?"mat":ll?"arena":"bench",null,al,!0);Gt.renderAll();ll&&g.vision.live&&Nt.triggerLiveLoop();let Bc=performance.now(),Er=0,Wo=0;const Hv=Ba.map(i=>({kind:i.r?"cylinder":"box",x:i.x,z:i.z,w:i.w||4,d:i.d||4,r:i.r||4,rot:i.rot||0,color:i.color||"#d49a5a"}));function zh(i){var u,f;requestAnimationFrame(zh);const e=Math.min(.05,(i-Bc)/1e3);if(Bc=i,g.activeView==="workbench")return;Er+=e;const t=Rt(),n=t==="arena",s=t==="deploy",r=t==="parts";if(g.isPlaying){const p=t==="electronics"?3.8:2.8;g.animPhase+=e/p*g.playSpeed,g.animPhase>=1&&(g.animPhase=1,g.isPlaying=!1,Gt.renderBenchOverlays())}else g.animPhase=1;const o=document.getElementById("bench-progress"),a=document.getElementById("bench-progress-fill");o&&a&&(o.classList.toggle("is-visible",g.isPlaying),a.style.width=`${Math.round(g.animPhase*100)}%`);const l=Math.min(4,g.stepIdx+1),c=ct.dog.applyBuildState({stepNum:l,isMatLayout:r,separated:g.exploded&&!n&&!r,explodeAmt:g.exploded&&!n&&!r?1:0,highlightPartId:g.hoveredPartId,highlightWireId:g.hoveredWireId,animPhase:Math.min(1,g.animPhase),isPlaying:g.isPlaying,shellXray:!n&&g.shellXray,isArena:n,dt:e}),h=document.getElementById("lesson-card");if(h&&h.querySelectorAll(".pin-row").forEach(v=>{v.classList.toggle("is-animating",g.isPlaying&&v.dataset.wireHover===c.activeAutoWireId)}),!r&&!g.exploded){let p=0,v=0,_=0,m="stand",d="happy",w=!1;if(n){const L=ct.measureDistanceCm(0),b=ct.measureDistanceCm(Math.PI/4),S=ct.measureDistanceCm(-Math.PI/4);if(g.drive.frontDistCm=L,g.drive.mode==="auto"){const D=kh.step(e,{frontDistCm:L,leftDistCm:b,rightDistCm:S});p=D.throttle,v=D.turn,_=D.headYawDeg,m=D.action,d=D.mood,w=D.ledAlert||g.drive.ledOn,D.beep&&(g.drive.buzzerUntil=performance.now()+420,Ih(g.simConfig.buzzerAudio),Ct(D.statusText,"warn"))}else g.drive.mode==="manual"?(p=(g.drive.keys.up?1:0)-(g.drive.keys.down?1:0)+g.drive.dpad.throttle,v=(g.drive.keys.left?1:0)-(g.drive.keys.right?1:0)+g.drive.dpad.turn,p=Math.max(-1,Math.min(1,p)),v=Math.max(-1,Math.min(1,v)),m=g.drive.action,d=g.drive.mood,w=g.drive.ledOn):(m="stand",d="alert",w=!0);if(Math.abs(v)>.02&&(ct.dog.root.rotation.y+=v*e*2.1*(.5+g.drive.speedPct/100)),Math.abs(p)>.02){const D=p*e*14*(.4+g.drive.speedPct/120),B=ct.dog.root.rotation.y,O=ct.dog.root.position.x+Math.sin(B)*D,I=ct.dog.root.position.z+Math.cos(B)*D;ct.checkCollision(O,I)||(ct.dog.root.position.x=O,ct.dog.root.position.z=I)}ct.dog.setBeamVisible(g.simConfig.showBeam,L),xv(document.getElementById("minimap-canvas"),{dogX:ct.dog.root.position.x,dogZ:ct.dog.root.position.z,dogYaw:ct.dog.root.rotation.y,obstacles:Hv,arenaHalfSize:bi})}else ct.dog.setBeamVisible(!1),s&&(_=Math.sin(Er*.9)*18);ct.dog.setFovVisible(g.stepIdx>=3,!0,n&&g.simConfig.chaseCam);const M=Xh({action:m,time:t==="electronics"?0:Er,moveThrottle:p,moveTurn:v,speedPct:g.drive.speedPct,pitchDeg:n?g.drive.pitchDeg:0,headYawDeg:_});if(!n&&c.stepSelfTestPose&&(typeof c.stepSelfTestPose.headYaw=="number"&&(M.headYaw=c.stepSelfTestPose.headYaw),typeof c.stepSelfTestPose.tailWag=="number"&&(M.tailWag=c.stepSelfTestPose.tailWag),typeof c.stepSelfTestPose.flex=="number"))for(const L of["fl","fr","rl","rr"])M.joints[L].hipRad+=c.stepSelfTestPose.flex,M.joints[L].kneeRad-=c.stepSelfTestPose.flex*1.4;const x=performance.now(),N=(x-g.drive.patStartedAt)/1250,T=n&&N<1;if(T){const L=Math.sin(N*Math.PI);M.headPitch-=.29*L,M.headYaw+=.14*L,M.earWiggle+=Math.sin(N*Math.PI*4)*.25*L,M.tailWag+=Math.sin(N*Math.PI*9)*.68*L}ct.dog.applyPose(M,e,t==="electronics"),n&&ct.updateChaseCamera(g.simConfig.chaseCam),(f=(u=ct.dog).syncWires)==null||f.call(u,e),ct.dog.setLedState(!!c.stepSelfTestLed||w,n),ct.dog.setBuzzerFeedback(n&&x<g.drive.buzzerUntil,x),g.drive.gaitLabel=M.gaitLabel,g.drive.mood=d;const C=T?N<.15:Er%4.2>4.02;if(ct.dog.oledFace.draw(T?"pet":d,C),n&&Nt.tickFpv(e),Wo+=e,n&&Wo>.1){Wo=0;const L=document.getElementById("hud-dist"),b=document.getElementById("hud-gait"),S=document.getElementById("hud-mode"),D=document.getElementById("hud-target");L&&(L.textContent=`${g.drive.frontDistCm.toFixed(1)} cm`,L.classList.toggle("is-alert",g.drive.frontDistCm<24)),b&&(b.textContent=Xo(g.drive.gaitLabel,g.lang)),S&&(S.textContent=Tr(g.drive.mode,g.lang)),D&&(D.textContent=g.vision.lastTargetLabel)}}else ct.dog.setBeamVisible(!1),ct.dog.setFovVisible(!1,!1),ct.dog.oledFace.draw("happy",!1);ct.render(e),ct.syncMatLabels(kc(g.lang),r&&!g.partDetailId,g.hoveredPartId)}requestAnimationFrame(zh);
