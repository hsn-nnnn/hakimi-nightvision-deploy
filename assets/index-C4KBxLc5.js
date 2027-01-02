(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const eo={zh:{brand:"哈基米视觉平台",subtitlePrefix:"夜间视觉系统",subtitleText:"载体仿真 · 浏览器推理 · 工作台",switchWorkbench:"哈基米工作台 →",navPlatform:"载体与仿真",navHardware:"硬件载体",navDeploy:"算法部署",navArena:"3D 仿真",timelinePrev:"上一阶段",timelineNext:"下一阶段",flowCodeCaption:"仿真逻辑 · 伪代码",navWorkbench:"哈基米工作台",arenaTabVision:"视觉检测",arenaTabControl:"机械狗操控",workbenchTitle:"3D 硬件装配台",arenaTitle:"3D 夜间仿真竞技场",arenaTitleDay:"3D 桌面仿真竞技场",deployTitle:"夜间视觉 · 算法部署台",simPill:"3D 仿真器",realPill:"硬件接口设想",playTitle:"播放 / 暂停装配动画",speedTitle:"切换播放速度",explodeTitle:"爆炸视图 / 复原 (E)",xrayTitle:"外壳透视 X-Ray (X)",fovTitle:"视觉视锥体 (V)",chaseTitle:"跟随视角 (C)",nightTitle:"切换夜间 / 白天光照 (N)",flowTitle:"打开自主决策流程图",backBtn:"← 上一步",nextPrefix:"下一步：",enterWorkbench:"进入哈基米工作台 →",backToStep:"← 返回第 {n} 步 · {short}",escBadge:"Esc",specsHeading:"核心参数",fittedInStep:"集成于第 {n} 步 · {short}",modulesHeading:"包含模块",highlightsHeading:"架构说明",pinMapHeading:"ESP32 总线与引脚映射",flowMiniTitle:"决策流程图",flowAutoOff:"自动巡航未开启",flowModalTitle:"机械狗自主决策逻辑",flowModalSub:"视觉感知与测距避障并行",flowPickHint:"点击节点查看逻辑说明",hudDistance:"前方距离",hudGait:"当前步态",hudMode:"运行模式",hudTarget:"识别目标",driveHeading:"运动控制",speedLabel:"速度",modeLabel:"模式",modeManual:"手动",modeAuto:"自动",modeStop:"急停",nightModeBtn:"夜间",dayModeBtn:"白天",visionHeading:"夜间视觉检测联动",detectModeFast:"快速",detectModeAuto:"自动",detectModePrecision:"高精度",liveOnBtn:"实时检测: 运行中",liveOffBtn:"开启实时检测",singleDetectBtn:"单帧检测",saveFpvBtn:"保存 PNG",fpvTitle:"哈基米第一视角",fpvRaw:"原图",fpvEnhanced:"增强",fpvQuickDetect:"暂停实时",fpvQuickResume:"开启实时",petActionsHeading:"哈基米 互动动作",actStand:"站立",actSit:"坐下",actWave:"招手",actMambo:"曼波舞",actStretch:"伸懒腰",actSleep:"趴下睡觉",actPet:"摸头杀",openVisionBtn:"进入哈基米工作台（完整功能） →",actuatorsHeading:"外设与姿态",ledLabel:"项圈 LED",buzzerLabel:"蜂鸣器",buzzerPreview:"试听",buzzerMuted:"看提示",pitchLabel:"俯仰角",serialHeading:"视觉与仿真日志",clearBtn:"清空",settingsTitle:"仿真与显示设置",connectLabel:"仿真目标",connectSimDesc:"纯软件模式：在 3D 桌面夜间场景中实时取景并调用本地 ONNX 模型推理，无需任何硬件。",connectRealDesc:"实物接口为概念预留。当前演示的运动、传感器与控制逻辑都在浏览器内运行。",displaySoundHeading:"显示与音效",optBuzzer:"通过浏览器扬声器播放蜂鸣器提示音",optBeam:"显示模拟超声波探测范围",optFov:"显示头部夜间视觉摄像头视锥",optNight:"3D 仿真默认启用夜间暗光环境",optChase:"3D 相机自动跟随机械狗移动",resetSimBtn:"重置仿真位置",applyBtn:"应用设置",stepLabel:"阶段 {n} / 6",partsHeading:"全车硬件模块",deployFeaturesHeading:"哈基米工作台能力",deployModelsHeading:"本地 ONNX 模型清单",deployLogHeading:"模型检查日志",deployBtn:"检查模型文件",deployingBtn:"正在检查…",deployedBtn:"重新检查",modelPending:"待校验",modelChecking:"校验中…",modelReady:"可访问",modelMissing:"未找到"},en:{brand:"HAKIMI VISION",subtitlePrefix:"NIGHT VISION SYSTEM",subtitleText:"Simulated carrier · Browser inference · Workbench",switchWorkbench:"Workbench →",navPlatform:"Robot & 3D Sim",navHardware:"Hardware",navDeploy:"Deploy",navArena:"3D Arena",timelinePrev:"Previous stage",timelineNext:"Next stage",flowCodeCaption:"Browser simulation · Pseudocode",navWorkbench:"Workbench",arenaTabVision:"Vision",arenaTabControl:"Controls",workbenchTitle:"3D ASSEMBLY BENCH",arenaTitle:"3D NIGHT ARENA",arenaTitleDay:"3D TEST ARENA",deployTitle:"VISION DEPLOYMENT",simPill:"3D Simulator",realPill:"Future hardware interface",playTitle:"Play / Pause assembly animation",speedTitle:"Playback speed",explodeTitle:"Separate / reassemble modules (E)",xrayTitle:"Shell X-Ray (X)",fovTitle:"Camera FOV cone (V)",chaseTitle:"Chase view (C)",nightTitle:"Toggle Night / Day lighting (N)",flowTitle:"Open autonomous decision flowchart",backBtn:"← Back",nextPrefix:"Next: ",enterWorkbench:"Open Hakimi Workbench →",backToStep:"← Back to step {n} · {short}",escBadge:"Esc",specsHeading:"SPECS",fittedInStep:"Integrated in step {n} · {short}",modulesHeading:"MODULES",highlightsHeading:"HIGHLIGHTS",pinMapHeading:"ESP32 BUS & PIN MAP",flowMiniTitle:"PROGRAM FLOW",flowAutoOff:"Auto is off",flowModalTitle:"HOW THE PET DECIDES",flowModalSub:"Obstacle avoider & pet state machine",flowPickHint:"Pick a box to see its code",hudDistance:"DISTANCE",hudGait:"GAIT",hudMode:"MODE",hudTarget:"DETECTED",driveHeading:"DRIVE",speedLabel:"Speed",modeLabel:"Mode",modeManual:"Manual",modeAuto:"Auto",modeStop:"Stop",nightModeBtn:"Night",dayModeBtn:"Day",visionHeading:"NIGHT VISION DETECTION",detectModeFast:"Fast",detectModeAuto:"Auto",detectModePrecision:"Precision",liveOnBtn:"Live: Running",liveOffBtn:"Start Live",singleDetectBtn:"Detect Once",saveFpvBtn:"Save PNG",fpvTitle:"Hakimi FPV Camera",fpvRaw:"Raw",fpvEnhanced:"Enhanced",fpvQuickDetect:"Pause Live",fpvQuickResume:"Resume Live",petActionsHeading:"HAKIMI PET ACTIONS",actStand:"Stand",actSit:"Sit",actWave:"Wave",actMambo:"Mambo",actStretch:"Stretch",actSleep:"Sleep",actPet:"Head Pat",openVisionBtn:"Open Hakimi Workbench (Full) →",actuatorsHeading:"ACTUATORS & POSTURE",ledLabel:"Collar LED",buzzerLabel:"Buzzer",buzzerPreview:"Play",buzzerMuted:"Show",pitchLabel:"Pitch",serialHeading:"VISION & SIMULATION LOG",clearBtn:"Clear",settingsTitle:"SETTINGS",connectLabel:"SIMULATION TARGET",connectSimDesc:"Software-only mode: real-time 3D night FPV capture with local ONNX inference, no hardware required.",connectRealDesc:"Hardware integration is a concept. Motion, sensors, and control currently run in the browser.",displaySoundHeading:"DISPLAY & SOUND",optBuzzer:"Play the buzzer through the speakers",optBeam:"Show the simulated ultrasonic sensing range",optFov:"Show the night vision camera FOV cone",optNight:"Use night lighting by default in 3D arena",optChase:"Camera follows the robot dog",resetSimBtn:"Reset simulation",applyBtn:"Apply",stepLabel:"STAGE {n} OF 6",partsHeading:"HARDWARE MODULES",deployFeaturesHeading:"WORKBENCH CAPABILITIES",deployModelsHeading:"LOCAL ONNX MODELS",deployLogHeading:"MODEL CHECK LOG",deployBtn:"Check Model Files",deployingBtn:"Checking…",deployedBtn:"Check Again",modelPending:"Pending",modelChecking:"Checking…",modelReady:"Accessible",modelMissing:"Missing"}};function pt(n,t,e={}){let s=(eo[n]||eo.zh)[t]??eo.zh[t]??t;for(const[r,o]of Object.entries(e))s=s.replaceAll(`{${r}}`,String(o));return s}function Go(n,t){return t==="zh"&&{STAND:"站立",TURN:"转向",TROT:"小跑",SIT:"坐下",WAVE:"招手",MAMBO:"曼波舞",STRETCH:"伸懒腰",SLEEP:"趴睡"}[n]||n}function Er(n,t){return t==="zh"?{manual:"手动",auto:"自动巡航",stop:"急停"}[n]||n:n.toUpperCase()}function zh(n){const t={parts:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="3" y="6" width="30" height="24" rx="3" fill="#317660"/><path d="M9 12h18M9 18h18M9 24h18" stroke="#9ad4bf" stroke-width="1.2"/><rect x="7" y="10" width="7" height="5" rx="1" fill="#f6c047"/><rect x="17" y="10" width="9" height="5" rx="1" fill="#1e3a5c"/><circle cx="22" cy="22" r="3" fill="#e5e7eb"/></svg>',chassis:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="7" y="11" width="22" height="10" rx="3" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.6"/><rect x="6" y="13" width="24" height="2.4" rx="1" fill="#f6c047"/><path d="M11 21l-2.5 7M15 21l1.5 7M21 21l-1.5 7M25 21l2.5 7" stroke="#1e3a5c" stroke-width="2.2" stroke-linecap="round"/></svg>',controller:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="9" width="28" height="18" rx="2.5" fill="#1d232f"/><rect x="16" y="12" width="11" height="12" rx="1.5" fill="#c8d0dc"/><path d="M7 13v10h3v-7h3v7" fill="none" stroke="#e8be54" stroke-width="1.5"/><path d="M7 10h22M7 26h22" stroke="#e8be54" stroke-width="2" stroke-dasharray="2 2"/></svg>',electronics:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="9" width="28" height="18" rx="2.5" fill="#1d232f"/><rect x="16" y="12" width="11" height="12" rx="1.5" fill="#c8d0dc"/><path d="M7 13v10h3v-7h3v7" fill="none" stroke="#e8be54" stroke-width="1.5"/><path d="M7 10h22M7 26h22" stroke="#e8be54" stroke-width="2" stroke-dasharray="2 2"/></svg>',vision:'<svg viewBox="0 0 36 36" width="28" height="28"><path d="M9 12l3-5 4 4h4l4-4 3 5v13a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3z" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.5"/><rect x="11.5" y="14" width="13" height="8" rx="1.5" fill="#09111e"/><path d="M13.5 18a2 2 0 0 1 2.8 0M19.7 18a2 2 0 0 1 2.8 0" stroke="#fdd062" stroke-width="1.6" stroke-linecap="round"/><circle cx="18" cy="10" r="3.4" fill="#1e3a5c" stroke="#fdd062" stroke-width="1.2"/><circle cx="18" cy="10" r="1.4" fill="#38bdf8"/></svg>',arena:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="8" y="13" width="20" height="10" rx="4" fill="#f4efe0" stroke="#1e3a5c" stroke-width="1.5"/><rect x="12" y="12" width="12" height="3" rx="1.5" fill="#f6c047"/><path d="M12 23l-2 6M24 23l2 6M14 13l-1-5 4 3M22 13l1-5-4 3" stroke="#1e3a5c" stroke-width="2.2" stroke-linecap="round"/><circle cx="18" cy="10" r="1.7" fill="#1f9a78"/></svg>',deploy:'<svg viewBox="0 0 36 36" width="28" height="28"><rect x="4" y="6" width="28" height="24" rx="4" fill="#13203a"/><path d="M9 13V9h4M23 9h4v4M27 23v4h-4M13 27H9v-4" fill="none" stroke="#fdd062" stroke-width="2" stroke-linecap="round"/><rect x="13" y="13" width="10" height="10" rx="2" fill="none" stroke="#6ee7b7" stroke-width="1.8"/><circle cx="18" cy="18" r="2.2" fill="#fdd062"/></svg>'};return t[n]||t.chassis}function Fc(n="zh"){const t=n==="zh";return[{id:"camera",qty:"1×",step:4,category:t?"夜间视觉核心":"NIGHT VISION",name:t?"夜间广角视觉摄像头模组（IR 补光）":"Wide-angle night vision camera (IR ring)",matLabel:t?"夜间视觉摄像头":"Night vision cam",desc:t?"3D 概念中，额头安装广角相机和四颗补光灯。真实近红外补光需要选用能响应相应波长的相机。当前仿真由虚拟相机取景，工作台支持本机摄像头或上传素材。":"The concept shows a wide-angle camera with four illuminators. Real near-IR needs a compatible sensor and optics. The simulation uses a virtual camera, and the Workbench accepts local camera input or files.",specs:[{k:t?"光学镜头":"OPTICS",v:t?"广角镜头，具体型号待选":"Wide-angle lens, model to be selected"},{k:t?"辅助照明":"ILLUMINATION",v:t?"4× 补光灯（概念造型）":"4× illuminators (concept)"},{k:t?"推理后端":"PIPELINE",v:t?"U-Net 低光增强 + YOLO 双路检测":"U-Net + two-pass YOLO fusion"}]},{id:"chassis",qty:"1×",step:2,category:t?"结构件":"STRUCTURE",name:t?"机身底板与铜柱框架（参考设计）":"Chassis deck and brass standoffs (reference design)",matLabel:t?"机身底板与铜柱":"Chassis & standoffs",desc:t?"3D 模型演示底板、八根铜柱以及髋关节和电控模块的位置。":"The model shows the deck, eight standoffs, and mounting locations for the hip joints and electronics.",specs:[{k:t?"仿真底板尺寸（长 × 宽 × 厚）":"SIMULATED DECK (L × W × T)",v:"138 × 82 × 3.4 mm"},{k:t?"候选材料":"MATERIAL OPTIONS",v:t?"PLA+ 或亚克力，待结构验证":"PLA+ or acrylic, pending structural checks"},{k:t?"铜柱规格":"STANDOFFS",v:t?"仿真 8 根，高 18 mm":"8 standoffs, 18 mm tall in the model"}]},{id:"servos_hip",qty:"4×",step:2,category:t?"执行器":"ACTUATORS",name:t?"MG90S 金属齿舵机（髋关节 ×4）":"MG90S metal-gear servos (4× hip)",matLabel:t?"4× 髋关节舵机":"4× hip MG90S",desc:t?"负责四条腿前后摆动的高扭矩金属齿舵机，对称安装于底板四角。":"Metal-gear 9g servos driving fore-aft hip swing at all four corners.",specs:[{k:t?"工作电压":"VOLTAGE",v:"4.8 V (TowerPro)"},{k:t?"堵转扭矩":"TORQUE",v:"1.8 kgf·cm @ 4.8 V"},{k:t?"供电核算":"CURRENT BUDGET",v:t?"按实际批次和负载测量":"Measure for actual units and loads"}]},{id:"legs",qty:"4套",step:2,category:t?"连杆机构":"LINKAGE",name:t?"2-DOF 四足连杆 + 4× 膝舵机 + 防滑脚垫":"4× 2-DOF leg links + knee servos + paws",matLabel:t?"4× 腿部连杆与膝舵机":"4× leg links & knees",desc:t?"2-DOF 平面连杆腿（大腿 42 mm、小腿 46 mm），采用肘式向后构型搭配硅胶脚垫。连杆长度为仿真参数。":"Planar 2-DOF legs (42 mm thigh, 46 mm shin) with silicone paw pads. Link lengths are simulation parameters.",specs:[{k:t?"连杆长度":"LINK LENGTHS",v:"L1 = 42 mm · L2 = 46 mm"},{k:t?"仿真摆动幅度":"SIMULATED SWING",v:"±24 mm"},{k:t?"自由度":"DOF",v:"8-DOF (2 per leg)"}]},{id:"driver",qty:"1×",step:3,category:t?"核心电路":"ELECTRONICS",name:t?"PCA9685 16 路 I2C 舵机驱动板":"PCA9685 16-ch I2C PWM servo driver",matLabel:"PCA9685 驱动板",desc:t?"主控通过 I²C 配置 PCA9685。芯片能输出 16 路 12 位 PWM，频率共用，各路脉宽可调。设计用其中 8 路，频率按舵机规格设定。":"The MCU configures a shared PWM frequency over I²C. Each of the 16 outputs has independent 12-bit pulse control. Eight outputs are assigned to the servos.",specs:[{k:t?"I2C 地址":"I2C ADDRESS",v:"0x40 (default)"},{k:t?"舵机供电 (V+)":"SERVO RAIL",v:t?"外部供电，按舵机规格选压":"External supply sized for the servos"},{k:t?"逻辑供电 (VCC)":"LOGIC SUPPLY",v:"3.3 V"},{k:t?"通道分配":"CHANNELS",v:"CH0–CH7"}]},{id:"controller",qty:"1×",step:3,category:t?"无线主控":"WIRELESS MCU",name:t?"ESP32 DevKit V1（Wi-Fi / BLE 控制端）":"ESP32 DevKit V1 (Wi-Fi / BLE)",matLabel:"ESP32-WROOM-32",desc:t?"硬件设想中，ESP32 负责步态控制、外设和 Wi‑Fi 通信。当前视觉算法在浏览器运行，实体相机及视频传输链路待选型。":"The proposed ESP32 handles motion, peripherals, and Wi-Fi communication. ONNX inference runs in the browser. Hardware camera and streaming interfaces are TBD.",specs:[{k:"MCU",v:"ESP32-WROOM-32 (up to 240 MHz, dual-core)"},{k:"WIRELESS",v:"Wi-Fi 802.11 b/g/n + BLE"},{k:"I2C",v:"GPIO22 (SCL) · GPIO21 (SDA)"},{k:t?"视觉算力位置":"CV INFERENCE",v:t?"上位机 / 浏览器 ONNX":"Host / Browser ONNX"}]},{id:"power",qty:"1套",step:3,category:t?"电源管理":"POWER",name:t?"2S 电池组与稳压供电（参考设计）":"2S battery and regulated supplies (reference design)",matLabel:t?"电池盒与 5V 降压":"Battery & 5V buck",desc:t?"电池包需要与电芯规格匹配的 2S 保护和充电方案。舵机电源与主控电源分支供电并共地。稳压器选型需要核算同时起动、堵转电流、发热和低电量时的压差。":"Use pack protection and charging matched to the cells. Servo and controller supply branches share ground. Size regulators for concurrent start/stall current, heat, and low-battery voltage headroom.",specs:[{k:t?"输入":"INPUT",v:t?"典型 2S 为 7.4 V 标称、8.4 V 满充（以电芯规格为准）":"Typical 2S: 7.4 V nominal, 8.4 V charged; check cell specs"},{k:t?"输出":"OUTPUT",v:t?"按开发板与舵机规格选定，容量待核算":"Check board and servo ratings; current budget TBD"}]},{id:"wires",qty:"1束",step:3,category:t?"线束":"WIRING",name:t?"I2C 共享总线与传感器排线束":"Shared I2C bus & sensor harness",matLabel:t?"总线与信号排线":"Signal harness",desc:t?"OLED 与 PCA9685 并联共用 I2C 总线，传感器与电源独立分色走线。":"Color-coded harness linking the shared I2C bus, sensors, and regulated 5 V rail.",specs:[{k:t?"线规":"GAUGE",v:t?"电源线按电流、压降和接头额定值选定":"Size power wiring for current, voltage drop, and connector ratings"}]},{id:"oled",qty:"1×",step:4,category:t?"交互屏幕":"DISPLAY",name:t?"0.96 寸 SSD1306 OLED 表情屏":'0.96" SSD1306 OLED faceplate',matLabel:t?'0.96" OLED 表情屏':'0.96" OLED face',desc:t?"128×64 OLED 屏幕与 PCA9685 共用 I2C 总线，实时显示眨眼、开心、警觉等表情状态。":"128×64 I2C OLED rendering live blinking, happy, alert, and sleep faces.",specs:[{k:t?"分辨率":"RESOLUTION",v:"128 × 64 px"},{k:t?"I2C 地址":"I2C ADDRESS",v:t?"0x3C 或 0x3D，视模块配置":"0x3C or 0x3D, depending on module"}]},{id:"ultrasonic",qty:"1×",step:4,category:t?"环境测距":"SENSOR",name:t?"HC-SR04 超声波测距模块":"HC-SR04 ultrasonic sensor",matLabel:t?"HC-SR04 超声波":"HC-SR04 nose",desc:t?"常见 5 V 版 HC-SR04 通过测量回波脉宽估算距离。接 ESP32 前需转换 Echo 电平。浏览器用射线求交模拟前方距离。":"The common 5 V HC-SR04 estimates distance from echo pulse width. Shift Echo to 3.3 V logic before connecting to an ESP32. The browser simulates distance with a raycast.",specs:[{k:t?"模块标称测距范围":"MODULE SPECIFIED RANGE",v:"2 – 400 cm"}]},{id:"touch",qty:"1×",step:4,category:t?"人机交互":"INTERACTION",name:t?"TTP223 头顶电容触摸模块":"TTP223 capacitive touch pad",matLabel:t?"TTP223 触摸传感器":"TTP223 touch",desc:t?"用于感知摸头互动，触发开心表情、摇尾等反馈；不参与视觉识别或避障。实物触摸电路尚未接入，仿真可通过「摸头杀」按钮体验。":"Detects a pat for expression and tail-wag feedback, not vision or avoidance. The physical circuit is not connected; the simulation offers a Pet action.",specs:[{k:t?"信号":"OUTPUT",v:t?"3.3 V 供电，选直接高有效模式":"3.3 V supply, configure direct active-high mode"}]},{id:"audio_led",qty:"1组",step:4,category:t?"声光反馈":"FEEDBACK",name:t?"有源蜂鸣器 + 项圈状态 LED":"Active buzzer + collar LED",matLabel:t?"蜂鸣器与项圈 LED":"Buzzer & LED",desc:t?"用于开机提示音、避障警报与状态灯指示。":"Provides startup chimes, obstacle alerts, and visual status.",specs:[{k:t?"蜂鸣器":"BUZZER",v:t?"按器件额定电压供电，GPIO 经驱动控制":"Supply per buzzer rating; GPIO controls a driver"}]}]}const es=[{id:"parts",num:"01",hash:"#parts"},{id:"chassis",num:"02",hash:"#chassis"},{id:"electronics",num:"03",hash:"#electronics"},{id:"vision",num:"04",hash:"#vision"},{id:"deploy",num:"05",hash:"#deploy"},{id:"arena",num:"06",hash:"#arena"}],Hh=[{id:"detection",hash:"#detection",badgeZh:"物体识别",badgeEn:"Detection",titleZh:"目标检测",titleEn:"Object Detection",descZh:"支持照片、视频与摄像头实时检测，内置亮度自动路由与双路融合策略。",descEn:"Photo, video, and live camera detection with adaptive routing and dual-branch fusion."},{id:"scan",hash:"#scan",badgeZh:"OCR 导出",badgeEn:"OCR",titleZh:"文字扫描",titleEn:"Text Scan",descZh:"支持原图/增强图识别、框选旋转与 TXT / 可编辑 Word 文档导出。",descEn:"Text recognition with optional low-light pre-enhancement, crop/rotate, and TXT/DOCX export."},{id:"photo",hash:"#photo",badgeZh:"离线增强",badgeEn:"Offline",titleZh:"照片增强",titleEn:"Photo Enhance",descZh:"暗光照片一键提亮，支持强度调节、场景模式、局部框选增强与前后对比导出。",descEn:"Low-light enhancement with strength slider, scene modes, region selection, and before/after compare."},{id:"video",hash:"#video",badgeZh:"逐帧处理",badgeEn:"Frame-by-frame",titleZh:"视频增强",titleEn:"Video Enhance",descZh:"逐帧提亮暗光视频，处理完成后支持同步对比播放与保存导出。",descEn:"Frame-by-frame dark video enhancement with synchronized playback comparison and export."},{id:"camera",hash:"#camera",badgeZh:"实时取景",badgeEn:"Live",titleZh:"实时取景",titleEn:"Live Camera",descZh:"实时低光取景增强，支持增强画面拍照与录像保存。",descEn:"Real-time low-light viewfinder enhancement with photo capture and video recording."}],ji=[{file:"B_original_finetuned.onnx",roleZh:"快速目标检测模型",roleEn:"Fast Detector",descZh:"原图微调 YOLO 检测器 · 640×640",descEn:"Original-image fine-tuned YOLO · 640×640"},{file:"C_mixed_finetuned.onnx",roleZh:"高精度目标检测模型",roleEn:"Precision Detector",descZh:"增强混合微调 YOLO 检测器 · 640×640",descEn:"Mixed-enhanced fine-tuned YOLO · 640×640"},{file:"best_unet.onnx",roleZh:"静态低光增强网络",roleEn:"Photo / Detection Enhancer",descZh:"轻量化 U-Net 校正场 · 256×256",descEn:"Lightweight U-Net correction field · 256×256"},{file:"nightvision_live.onnx",roleZh:"实时取景增强网络",roleEn:"Live Stream Enhancer",descZh:"面向视频与摄像头的实时低光增强权重",descEn:"Live enhancement weights for video & camera"}];function cl(n="zh"){const t=n==="zh";return[{id:"parts",num:"01",hash:"#parts",short:t?"零件总览":"Parts",kicker:t?"硬件清单 · 阶段 1 / 6":"HARDWARE · STAGE 1 OF 6",title:t?"概念载体硬件总览":"HARDWARE OVERVIEW",intro:t?"绿色切割垫上平铺展示了哈基米夜间视觉载体的全部 12 个核心模块。悬停列表或点击 3D 标签即可定位查看参数。":"All 12 modules of the Hakimi night vision quadruped laid out on the cutting mat. Hover a row or click any 3D label to inspect specs.",note:t?"提示：无需逐项勾选或准备工具，本页用于快速了解硬件组成；点击右侧「下一步：机身四足」即可预览整机装配动画。":"No checklist required — hover or click any module to inspect specs, then proceed to assembly."},{id:"chassis",num:"02",hash:"#chassis",short:t?"机身四足":"Chassis",kicker:t?"硬件载体 · 阶段 2 / 6":"HARDWARE · STAGE 2 OF 6",title:t?"四足载体结构与舵机":"QUADRUPED CHASSIS & LEGS",intro:t?"模拟一个 8 自由度四足载体。每条腿有髋、膝两个主动关节，头、耳和尾部动作另作动画展示。":"A simulated quadruped has two actuated joints per leg, at hip and knee. Head, ear, and tail animations are separate.",need:["chassis","servos_hip","legs"],highlights:t?["仿真设定大腿 42 mm、小腿 46 mm。程序用平面两连杆逆运动学从目标足点求髋、膝角。","每条腿采用向后弯曲的关节构型，小跑时两组对角腿交替摆动。实体稳定性还需要实测。","播放可查看装配过程；爆炸视图沿装配轴线拉开零件，保留相对位置和朝向。"]:["The simulated thigh and shin are 42 mm and 46 mm. Planar two-link inverse kinematics computes the joint angles from a target foot position.","The knees use the backward-bending configuration. Diagonal leg pairs alternate at the trot. Real stability requires physical tests.","Use Play or Exploded view on the toolbar to inspect the mechanical assembly."]},{id:"electronics",num:"03",hash:"#electronics",short:t?"电控供电":"Electronics",kicker:t?"硬件载体 · 阶段 3 / 6":"HARDWARE · STAGE 3 OF 6",title:t?"ESP32 无线主控、驱动与供电":"ESP32, DRIVER & POWER",intro:t?"参考电控方案使用搭载 ESP32-WROOM-32 的开发板控制步态和外设，并通过 I²C 配置舵机驱动板。":"The reference design uses a board with ESP32-WROOM-32 for motion and I/O and configures the servo driver over I²C.",need:["driver","controller","power","wires"],pins:[{id:"wire_power",label:t?"2S 电池经保护和稳压，舵机与主控分支供电并共地":"Protected 2S pack, regulated servo and MCU branches, common ground",pin:"V+ / VIN / GND"},{id:"wire_i2c_driver",label:t?"PCA9685 逻辑 VCC 用 3.3 V，SCL 和 SDA 上拉到 3.3 V":"PCA9685 logic VCC and SCL/SDA pull-ups use 3.3 V",pin:"SCL GPIO22 · SDA GPIO21"},{id:"wire_i2c_oled",label:t?"选用兼容 3.3 V 逻辑的 OLED 与 PCA9685 并联共用 I²C":"Use a 3.3 V logic-compatible OLED on the shared I²C bus",pin:"VCC / GND / SCL / SDA"},{id:"wire_servos",label:t?"四条腿的髋、膝舵机分别接 PWM，V+ 来自外部舵机电源":"Hip and knee servo signals use PWM; V+ comes from the servo supply",pin:"CH0–CH7 · PWM / V+ / GND"},{id:"wire_us",label:t?"HC-SR04 经接口板转换 Trig / Echo 逻辑电平，再接 ESP32":"Level-shift the 5 V HC-SR04 Echo to 3.3 V logic before connecting the MCU",pin:"Trig GPIO18 · Echo GPIO19"},{id:"wire_touch",label:t?"TTP223 参考接法为 3.3 V 供电，输出送 GPIO4":"TTP223 reference wiring uses a 3.3 V supply and GPIO4 input",pin:"3V3 / GPIO4 / GND"},{id:"wire_buzzer",label:t?"GPIO25 经接口板低侧驱动控制 5 V 有源蜂鸣器":"GPIO25 controls a driver; supply the buzzer at its rated voltage",pin:"GPIO25 → driver"},{id:"wire_led",label:t?"项圈 LED 串联限流电阻。若沿用 GPIO2，需核对其启动电平":"Use a series resistor on the LED and verify boot strapping if using GPIO2",pin:"GPIO2 → R → LED"}],note:t?"悬停或点击接线条目，高亮对应引脚之间的走线。绿色接口板表示供电分配、电平转换和蜂鸣器驱动；实物需核对板型、保护电路及供电容量。":"Hover or click a wiring row to highlight its conceptual route. Head peripheral routes can be previewed before mounting. Real assembly requires the specific board pinout, regulator sizing, level shifting, drivers, and protection."},{id:"vision",num:"04",hash:"#vision",short:t?"头部视觉":"Vision",kicker:t?"感知系统 · 阶段 4 / 6":"PERCEPTION · STAGE 4 OF 6",title:t?"夜间视觉摄像头与头部感知":"NIGHT VISION CAMERA & HEAD",intro:t?"头部概念设计包含相机、补光灯、OLED 表情屏和超声波传感器。仿真用虚拟相机和场景灯光表现暗光场景。":"The concept shows a camera, illuminators, an OLED faceplate and an ultrasonic sensor. The virtual camera and scene lighting simulate low-light conditions.",need:["camera","oled","ultrasonic","touch","audio_led"],highlights:t?["3D 画面由虚拟相机生成。工作台可在浏览器内对照片、视频和本机摄像头画面进行增强和检测。","摄像头前方的视锥始终显示，用于表示虚拟相机的观察方向和范围。","超声波模块用于测距。暗光增强和目标检测由浏览器处理相机画面。"]:["The simulation generates a virtual camera feed. The Workbench processes photos, videos and local camera frames in the browser.","The camera FOV remains visible to indicate its viewing direction and range.","Ultrasonic sensing measures distance. The browser enhances frames and runs object detection."]},{id:"deploy",num:"05",hash:"#deploy",short:t?"算法部署":"Deploy",kicker:t?"视觉算法 · 阶段 5 / 6":"DEPLOYMENT · STAGE 5 OF 6",title:t?"夜间视觉模型与功能":"NIGHT VISION MODELS & FEATURES",intro:t?"视觉模型已随网页发布，使用时自动加载。可选的模型文件检查用于确认 4 个 ONNX 文件是否可访问；无需先检查即可进入仿真或工作台。":"Models load on demand. The optional check verifies access to four ONNX files; the arena and workbench do not require it."},{id:"arena",num:"06",hash:"#arena",short:t?"3D 仿真":"3D Arena",kicker:t?"夜间仿真 · 阶段 6 / 6":"NIGHT SIM · STAGE 6 OF 6",title:t?"夜间桌面仿真与第一视角检测":"NIGHT ARENA & FPV DETECTION",intro:t?"模拟哈基米在暗光桌面漫游：开启头灯照亮前方目标，右下角实时输出狗头第一视角（FPV）画面，可直接调用本地 ONNX 夜间目标检测与低光增强算法。":"Explore a dark desk with the head lamp on, watch Hakimi’s live FPV camera, and run the deployed local ONNX night object detection & enhancement directly on the feed."}]}const Vh=[{id:"measure",labelZh:"超声波测距",labelEn:"Measure distance",type:"start",x:40,y:78,descZh:"浏览器用射线求交模拟前方距离。实物 HC-SR04 则用至少 10 µs 的 Trig 高电平触发，并用回波往返时间估算距离。",descEn:"The browser uses a raycast. A physical HC-SR04 is triggered by a high pulse of at least 10 µs and estimates distance from echo round-trip time.",code:"const frontDistCm = scene.raycastDistance(0);"},{id:"way_clear",labelZh:"前方畅通?",labelEn:"Way clear?",type:"decision",x:175,y:78,descZh:"仿真中，前方距离至少 24 cm 且未判定卡住时，进入前进状态。",descEn:"Clear means no obstacle closer than 24 cm (STOP_CM) and not stuck.",code:`if (d >= STOP_CM && !stuck) {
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
Gait_Turn(dir, 650);`}],pi=(n,t,e,i,s,r,o,a,l)=>({id:n,labelZh:t,labelEn:e,type:i,x:s,y:r,descZh:o,descEn:a,code:l}),bn=(n,t,e)=>({...Vh.find(i=>i.id===n),x:t,y:e}),Ur=[pi("capture","虚拟相机取景","FPV capture","start",18,55,"虚拟狗头相机生成当前场景画面，送入独立视觉检测流程。","Virtual head camera captures current scene for independent inference.","workbench.renderFpvToCanvas(rawCanvas);"),pi("route","检测模式选择","Detection mode","decision",205,55,"手动选快速或高精度；自动模式根据亮度和近期检测结果选择路线。","Select fast or precision manually, or use brightness and recent detection results in auto mode.","client.run(rawCanvas, state.vision.mode, 0.8);"),pi("fast","原图快速检测","Fast raw detection","action",445,22,"原图送入微调 YOLO，快速输出候选框。","Raw image goes to the fine-tuned YOLO detector.","detect(rawFrame);"),pi("precision","增强 + 双路融合","Enhance + fuse","action",445,90,"U-Net 增强后，同一高精度检测器分别检测原图和增强图，逐类融合结果。","Enhance with U-Net, detect raw and enhanced frames, and merge boxes by class.","fuse(detect(raw), detect(enhanced));"),pi("display","显示类别与置信度","Display detections","action",680,55,"显示检测框、类别、置信度和耗时；识别结果只用于视觉展示，不直接控制行走。","Display boxes, classes and scores. Detections are presented separately from motion control.","drawFpvBoxes(overlayCanvas, result.boxes);"),pi("mode","运动模式选择","Motion mode","decision",18,230,"手动模式由方向控制，急停保持停止，自动巡航使用模拟测距。","Manual control, emergency stop, or autonomous raycast-based cruising.",'if (mode === "auto") autoController.step(dt, distances);'),pi("manual","手动控制 / 急停","Manual / stop","action",205,166,"方向键控制移动，急停时停止步态。","Direction input drives movement; emergency stop halts movement.",'if (mode === "stop") action = "stand";'),bn("measure",205,230),bn("way_clear",402,230),bn("drive_on",600,166),bn("stop_beep",600,230),bn("stuck_check",790,230),bn("back_off",972,166),bn("look_around",972,230),bn("room_to_turn",790,318),bn("back_again",600,318),bn("pick_clear_side",972,318)],Vn=4.2,Us=4.6,Ss=1.2,no=Vn+Us-.15,qe=6.2;function Gh(n,t,e=-1,i=Vn,s=Us){let r=n,o=t,a=Math.hypot(r,o);if(a<1e-5)r=-Ss,o=0,a=Ss;else if(a<Ss){const f=Ss/a;r*=f,o*=f,a=Ss}else if(a>no){const f=no/a;r*=f,o*=f,a=no}const l=Math.max(-1,Math.min(1,(a*a-i*i-s*s)/(2*i*s))),c=e*Math.acos(l),h=Math.atan2(-o,-r),u=Math.atan2(s*Math.sin(c),i+s*Math.cos(c));return{hipRad:h-u,kneeRad:c}}const hl=["fl","fr","rl","rr"],Zs={fl:{y:-qe,z:.4},fr:{y:-qe,z:.4},rl:{y:-qe,z:-.4},rr:{y:-qe,z:-.4}};function dl(n,t,e){return n+(t-n)*e}function Wh({action:n="stand",time:t=0,moveThrottle:e=0,moveTurn:i=0,speedPct:s=70,pitchDeg:r=0,headYawDeg:o=0}={}){const a=.45+s/100*1.15,l={fl:{...Zs.fl},fr:{...Zs.fr},rl:{...Zs.rl},rr:{...Zs.rr}};let c=qe;const h=r*Math.PI/180;let u=h,p=0,f=0,v=0,x=Math.sin(t*4.5)*.25,m=0,d=o*Math.PI/180,S="STAND";if((Math.abs(e)>.05||Math.abs(i)>.05)&&n!=="sleep"){S=Math.abs(i)>Math.abs(e)?"TURN":"TROT";const T=t*8.5*a,R=2*e,b=1.6*i,M=1.65,D={fl:0,rr:0,fr:Math.PI,rl:Math.PI};for(const F of hl){const I=R+(F==="fl"||F==="rl"?b:-b),V=Math.max(-2.4,Math.min(2.4,I)),H=T+D[F],$=Math.sin(H),G=Math.max(0,Math.cos(H));l[F].z+=$*V,l[F].y+=G*M}c=qe+Math.sin(T*2)*.22,p=Math.sin(T)*.045,x=Math.sin(t*12)*.55,v=Math.sin(T*2)*.1}else if(n==="sit")S="SIT",l.fl={y:-6.4,z:.7},l.fr={y:-6.4,z:.7},l.rl={y:-3.9,z:.8},l.rr={y:-3.9,z:.8},c=5.45,u-=.24,m=.16,x=Math.sin(t*6)*.45;else if(n==="wave")S="WAVE",l.fl={y:-6.2,z:.4},l.rl={y:-4.1,z:.7},l.rr={y:-4.1,z:.7},l.fr={y:-2.2+Math.sin(t*8.5)*.75,z:4.3},c=5.5,u-=.2,p=-.06,m=.14,v=Math.sin(t*8.5)*.16,x=Math.sin(t*9)*.65;else if(n==="mambo"){S="MAMBO";const T=t*9,R=Math.abs(Math.sin(T)),b=Math.sin(T*.5);l.fl={y:-qe+Math.max(0,Math.sin(T))*1.2,z:.65*Math.cos(T)},l.fr={y:-qe+Math.max(0,-Math.sin(T))*1.2,z:-.65*Math.cos(T)},l.rl={y:-qe+Math.max(0,-Math.sin(T))*.95,z:-.4},l.rr={y:-qe+Math.max(0,Math.sin(T))*.95,z:-.4},c=qe-.35+R*.7,p=b*.12,u+=Math.sin(T)*.08,f=b*.12,v=Math.sin(T*2)*.28,x=Math.sin(T*1.5)*.85}else n==="stretch"?(S="STRETCH",l.fl={y:-3.2,z:2.9},l.fr={y:-3.2,z:2.9},l.rl={y:-6.5,z:-1.1},l.rr={y:-6.5,z:-1.1},c=5.1,u+=.26,m=-.18,x=Math.sin(t*3.5)*.35):n==="sleep"?(S="SLEEP",l.fl={y:-2.9,z:1.4},l.fr={y:-2.9,z:1.4},l.rl={y:-2.9,z:-.9},l.rr={y:-2.9,z:-.9},c=2.95+Math.sin(t*1.8)*.06,m=-.12,x=Math.sin(t*1.2)*.08):(c=qe+Math.sin(t*2.2)*.12,v=Math.sin(t*1.7)*.05);const _=-.15,N={fl:4.8,fr:4.8,rl:-4.8,rr:-4.8},E={};for(const T of hl){let R=l[T].y,b=l[T].z;if(Math.abs(h)>1e-4){const M=N[T],D=_+R,F=M+b,U=Math.cos(h),I=Math.sin(h),V=_*U-M*I,H=_*I+M*U,$=D-V,G=F-H;R=$*U+G*I,b=-$*I+G*U}E[T]=Gh(R,b,-1)}return{joints:E,targets:l,bodyY:c,bodyPitch:u,bodyRoll:p,bodyYaw:f,earWiggle:v,tailWag:x,headPitch:m,headYaw:d,gaitLabel:S}}class Xh{constructor(){this.reset()}reset(){this.state="MEASURE",this.timer=0,this.activeNode="measure",this.scanRightCm=120,this.scanLeftCm=120,this.turnDir=1,this.justTurned=!1,this.lastDist=100,this.stuckFrames=0,this.headYawDeg=0,this.action="stand",this.throttle=0,this.turn=0,this.ledAlert=!1,this.beep=!1,this.mood="happy",this.statusText="Measuring distance"}step(t,{frontDistCm:e,leftDistCm:i,rightDistCm:s}){this.timer+=t,this.beep=!1;const r=24,o=22;switch(this.state){case"MEASURE":{this.headYawDeg=0,this.activeNode="way_clear",e>=r&&this.stuckFrames<45?(this.state="TROT_ON",this.timer=0,this.throttle=.9,this.turn=0,this.justTurned=!1,this.ledAlert=!1,this.mood="happy",this.activeNode="drive_on",this.statusText=`Path clear (${e.toFixed(1)} cm) · Trotting`):(this.state="ALERT_STOP",this.timer=0,this.throttle=0,this.turn=0,this.ledAlert=!0,this.beep=!0,this.mood="alert",this.activeNode="stop_beep",this.statusText=`Obstacle at ${e.toFixed(1)} cm · Stop & alert`);break}case"TROT_ON":{this.headYawDeg=0,this.throttle=.9,this.turn=0,this.action="stand",this.activeNode="drive_on",this.mood="happy",Math.abs(e-this.lastDist)<.04?this.stuckFrames++:this.stuckFrames=0,this.lastDist=e,(e<r||this.stuckFrames>=45)&&(this.state="ALERT_STOP",this.timer=0,this.throttle=0,this.ledAlert=!0,this.beep=!0,this.mood="alert",this.activeNode="stop_beep",this.statusText=this.stuckFrames>=45?"Stuck detected · Backing off":`Obstacle at ${e.toFixed(1)} cm`);break}case"ALERT_STOP":{this.throttle=0,this.turn=0,this.activeNode=this.timer<.25?"stop_beep":"stuck_check",this.timer>=.45&&(this.stuckFrames>=45?(this.state="BACK_OFF",this.timer=0,this.stuckFrames=0,this.activeNode="back_off"):(this.state="LOOK_RIGHT",this.timer=0,this.activeNode="look_around"));break}case"BACK_OFF":{this.throttle=-.75,this.turn=0,this.headYawDeg=0,this.activeNode="back_off",this.statusText="Backing up safely",this.timer>=.65&&(this.throttle=0,this.state="LOOK_RIGHT",this.timer=0);break}case"LOOK_RIGHT":{this.throttle=0,this.headYawDeg=dl(0,-45,Math.min(1,this.timer/.35)),this.activeNode="look_around",this.statusText="Scanning right side...",this.timer>=.45&&(this.scanRightCm=s,this.state="LOOK_LEFT",this.timer=0);break}case"LOOK_LEFT":{this.throttle=0,this.headYawDeg=dl(-45,45,Math.min(1,this.timer/.45)),this.activeNode="look_around",this.statusText="Scanning left side...",this.timer>=.55&&(this.scanLeftCm=i,this.headYawDeg=0,this.state="DECIDE_TURN",this.timer=0,this.activeNode="room_to_turn");break}case"DECIDE_TURN":{this.activeNode="room_to_turn",Math.max(this.scanLeftCm,this.scanRightCm)<o?(this.state="BACK_OFF",this.timer=0,this.activeNode="back_again",this.statusText="Too tight · Backing up"):(this.justTurned?this.activeNode="same_way":(this.turnDir=this.scanLeftCm>=this.scanRightCm?1:-1,this.activeNode="pick_clear_side"),this.justTurned=!0,this.state="TURN",this.timer=0,this.statusText=`Left ${this.scanLeftCm.toFixed(0)} cm · Right ${this.scanRightCm.toFixed(0)} cm`);break}case"TURN":{this.throttle=0,this.turn=this.turnDir*.9,this.activeNode="do_turn",this.ledAlert=!1,this.mood="happy",this.timer>=.65&&(this.turn=0,this.state="MEASURE",this.timer=0);break}}return{action:this.action,throttle:this.throttle,turn:this.turn,headYawDeg:this.headYawDeg,ledAlert:this.ledAlert,beep:this.beep,mood:this.mood,activeNode:this.activeNode,statusText:this.statusText,scanLeftCm:this.scanLeftCm,scanRightCm:this.scanRightCm}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const za="170",ns={ROTATE:0,DOLLY:1,PAN:2},Ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$h=0,ul=1,Yh=2,Bc=1,kc=2,kn=3,hi=0,Ke=1,mn=2,ci=0,is=1,fl=2,pl=3,ml=4,qh=5,bi=100,Zh=101,Kh=102,jh=103,Jh=104,Qh=200,td=201,ed=202,nd=203,Wo=204,Xo=205,id=206,sd=207,rd=208,od=209,ad=210,ld=211,cd=212,hd=213,dd=214,$o=0,Yo=1,qo=2,os=3,Zo=4,Ko=5,jo=6,Jo=7,zc=0,ud=1,fd=2,Xn=0,pd=1,md=2,gd=3,Hc=4,vd=5,_d=6,xd=7,Vc=300,as=301,ls=302,Qo=303,ta=304,Xr=306,ea=1e3,Ei=1001,na=1002,_n=1003,yd=1004,Ks=1005,Cn=1006,io=1007,Ti=1008,Yn=1009,Gc=1010,Wc=1011,ks=1012,Ha=1013,Ci=1014,Gn=1015,Ws=1016,Va=1017,Ga=1018,cs=1020,Xc=35902,$c=1021,Yc=1022,vn=1023,qc=1024,Zc=1025,ss=1026,hs=1027,Kc=1028,Wa=1029,jc=1030,Xa=1031,$a=1033,Tr=33776,Ar=33777,Cr=33778,Pr=33779,ia=35840,sa=35841,ra=35842,oa=35843,aa=36196,la=37492,ca=37496,ha=37808,da=37809,ua=37810,fa=37811,pa=37812,ma=37813,ga=37814,va=37815,_a=37816,xa=37817,ya=37818,Ma=37819,Sa=37820,ba=37821,Rr=36492,wa=36494,Ea=36495,Jc=36283,Ta=36284,Aa=36285,Ca=36286,Md=3200,Sd=3201,Qc=0,bd=1,li="",Be="srgb",fs="srgb-linear",$r="linear",pe="srgb",Ni=7680,gl=519,wd=512,Ed=513,Td=514,th=515,Ad=516,Cd=517,Pd=518,Rd=519,vl=35044,_l="300 es",Wn=2e3,Or=2001;class Li{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dr=Math.PI/180,Fr=180/Math.PI;function ps(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function Ie(n,t,e){return Math.max(t,Math.min(e,n))}function Dd(n,t){return(n%t+t)%t}function so(n,t,e){return(1-e)*n+e*t}function bs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Qe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ld={DEG2RAD:Dr};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ee{constructor(t,e,i,s,r,o,a,l,c){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],f=i[5],v=i[8],x=s[0],m=s[3],d=s[6],S=s[1],y=s[4],_=s[7],N=s[2],E=s[5],T=s[8];return r[0]=o*x+a*S+l*N,r[3]=o*m+a*y+l*E,r[6]=o*d+a*_+l*T,r[1]=c*x+h*S+u*N,r[4]=c*m+h*y+u*E,r[7]=c*d+h*_+u*T,r[2]=p*x+f*S+v*N,r[5]=p*m+f*y+v*E,r[8]=p*d+f*_+v*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,f=c*r-o*l,v=e*u+i*p+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=p*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ro.makeScale(t,e)),this}rotate(t){return this.premultiply(ro.makeRotation(-t)),this}translate(t,e){return this.premultiply(ro.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ro=new ee;function eh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Br(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Id(){const n=Br("canvas");return n.style.display="block",n}const xl={};function Is(n){n in xl||(xl[n]=!0,console.warn(n))}function Nd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Ud(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Od(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const oe={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(n.r=$n(n.r),n.g=$n(n.g),n.b=$n(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(n.r=rs(n.r),n.g=rs(n.g),n.b=rs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===li?$r:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function $n(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const yl=[.64,.33,.3,.6,.15,.06],Ml=[.2126,.7152,.0722],Sl=[.3127,.329],bl=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wl=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[fs]:{primaries:yl,whitePoint:Sl,transfer:$r,toXYZ:bl,fromXYZ:wl,luminanceCoefficients:Ml,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:yl,whitePoint:Sl,transfer:pe,toXYZ:bl,fromXYZ:wl,luminanceCoefficients:Ml,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}});let Ui;class Fd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ui===void 0&&(Ui=Br("canvas")),Ui.width=t.width,Ui.height=t.height;const i=Ui.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Br("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$n(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($n(e[i]/255)*255):e[i]=$n(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Bd=0;class nh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oo(s[o].image)):r.push(oo(s[o]))}else r=oo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function oo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let kd=0;class je extends Li{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,i=Ei,s=Ei,r=Cn,o=Ti,a=vn,l=Yn,c=je.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=ps(),this.name="",this.source=new nh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ea:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ea:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Vc;je.DEFAULT_ANISOTROPY=1;class ge{constructor(t=0,e=0,i=0,s=1){ge.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],v=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(f+1)/2,N=(d+1)/2,E=(h+p)/4,T=(u+x)/4,R=(v+m)/4;return y>_&&y>N?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=T/i):_>N?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=R/s):N<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),i=T/r,s=R/r),this.set(i,s,r,e),this}let S=Math.sqrt((m-v)*(m-v)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(S)<.001&&(S=1),this.x=(m-v)/S,this.y=(u-x)/S,this.z=(p-h)/S,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zd extends Li{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new je(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new nh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends zd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class ih extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hd extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qn{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const p=r[o+0],f=r[o+1],v=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=v,t[e+3]=x;return}if(u!==x||l!==p||c!==f||h!==v){let m=1-a;const d=l*p+c*f+h*v+u*x,S=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const N=Math.sqrt(y),E=Math.atan2(N,d*S);m=Math.sin(m*E)/N,a=Math.sin(a*E)/N}const _=a*S;if(l=l*m+p*_,c=c*m+f*_,h=h*m+v*_,u=u*m+x*_,m===1-a){const N=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=N,c*=N,h*=N,u*=N}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],p=r[o+1],f=r[o+2],v=r[o+3];return t[e]=a*v+h*u+l*f-c*p,t[e+1]=l*v+h*p+c*u-a*f,t[e+2]=c*v+h*f+a*p-l*u,t[e+3]=h*v-a*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),p=l(i/2),f=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*f*v,this._y=c*f*u-p*h*v,this._z=c*h*v+p*f*u,this._w=c*h*u-p*f*v;break;case"YXZ":this._x=p*h*u+c*f*v,this._y=c*f*u-p*h*v,this._z=c*h*v-p*f*u,this._w=c*h*u+p*f*v;break;case"ZXY":this._x=p*h*u-c*f*v,this._y=c*f*u+p*h*v,this._z=c*h*v+p*f*u,this._w=c*h*u-p*f*v;break;case"ZYX":this._x=p*h*u-c*f*v,this._y=c*f*u+p*h*v,this._z=c*h*v-p*f*u,this._w=c*h*u+p*f*v;break;case"YZX":this._x=p*h*u+c*f*v,this._y=c*f*u+p*h*v,this._z=c*h*v-p*f*u,this._w=c*h*u-p*f*v;break;case"XZY":this._x=p*h*u-c*f*v,this._y=c*f*u-p*h*v,this._z=c*h*v+p*f*u,this._w=c*h*u+p*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=i+a+u;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*u+this._w*p,this._x=i*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,i=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(El.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(El.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ao.copy(this).projectOnVector(t),this.sub(ao)}reflect(t){return this.sub(ao.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ao=new C,El=new qn;class Zn{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,un):un.fromBufferAttribute(r,o),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),js.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),js.copy(i.boundingBox)),js.applyMatrix4(t.matrixWorld),this.union(js)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),Js.subVectors(this.max,ws),Oi.subVectors(t.a,ws),Fi.subVectors(t.b,ws),Bi.subVectors(t.c,ws),Qn.subVectors(Fi,Oi),ti.subVectors(Bi,Fi),mi.subVectors(Oi,Bi);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-mi.z,mi.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,mi.z,0,-mi.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-mi.y,mi.x,0];return!lo(e,Oi,Fi,Bi,Js)||(e=[1,0,0,0,1,0,0,0,1],!lo(e,Oi,Fi,Bi,Js))?!1:(Qs.crossVectors(Qn,ti),e=[Qs.x,Qs.y,Qs.z],lo(e,Oi,Fi,Bi,Js))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const In=[new C,new C,new C,new C,new C,new C,new C,new C],un=new C,js=new Zn,Oi=new C,Fi=new C,Bi=new C,Qn=new C,ti=new C,mi=new C,ws=new C,Js=new C,Qs=new C,gi=new C;function lo(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){gi.fromArray(n,r);const a=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),l=t.dot(gi),c=e.dot(gi),h=i.dot(gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Vd=new Zn,Es=new C,co=new C;class Yr{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Vd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Es.subVectors(t,this.center);const e=Es.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Es,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Es.copy(t.center).add(co)),this.expandByPoint(Es.copy(t.center).sub(co))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Nn=new C,ho=new C,tr=new C,ei=new C,uo=new C,er=new C,fo=new C;class Xs{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ho.copy(t).add(e).multiplyScalar(.5),tr.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(ho);const r=t.distanceTo(e)*.5,o=-this.direction.dot(tr),a=ei.dot(this.direction),l=-ei.dot(tr),c=ei.lengthSq(),h=Math.abs(1-o*o);let u,p,f,v;if(h>0)if(u=o*l-a,p=o*a-l,v=r*h,u>=0)if(p>=-v)if(p<=v){const x=1/h;u*=x,p*=x,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-v?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=v?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ho).addScaledVector(tr,p),f}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);const i=Nn.dot(this.direction),s=Nn.dot(Nn)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,i,s,r){uo.subVectors(e,t),er.subVectors(i,t),fo.crossVectors(uo,er);let o=this.direction.dot(fo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ei.subVectors(this.origin,t);const l=a*this.direction.dot(er.crossVectors(ei,er));if(l<0)return null;const c=a*this.direction.dot(uo.cross(ei));if(c<0||l+c>o)return null;const h=-a*ei.dot(fo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve{constructor(t,e,i,s,r,o,a,l,c,h,u,p,f,v,x,m){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,p,f,v,x,m)}set(t,e,i,s,r,o,a,l,c,h,u,p,f,v,x,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=v,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/ki.setFromMatrixColumn(t,0).length(),r=1/ki.setFromMatrixColumn(t,1).length(),o=1/ki.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const p=o*h,f=o*u,v=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+v*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=v+f*c,e[10]=o*l}else if(t.order==="YXZ"){const p=l*h,f=l*u,v=c*h,x=c*u;e[0]=p+x*a,e[4]=v*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-v,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){const p=l*h,f=l*u,v=c*h,x=c*u;e[0]=p-x*a,e[4]=-o*u,e[8]=v+f*a,e[1]=f+v*a,e[5]=o*h,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const p=o*h,f=o*u,v=a*h,x=a*u;e[0]=l*h,e[4]=v*c-f,e[8]=p*c+x,e[1]=l*u,e[5]=x*c+p,e[9]=f*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const p=o*l,f=o*c,v=a*l,x=a*c;e[0]=l*h,e[4]=x-p*u,e[8]=v*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+v,e[10]=p-x*u}else if(t.order==="XZY"){const p=o*l,f=o*c,v=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+x,e[5]=o*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=a*h,e[10]=x*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gd,t,Wd)}lookAt(t,e,i){const s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ni.crossVectors(i,nn),ni.lengthSq()===0&&(Math.abs(i.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ni.crossVectors(i,nn)),ni.normalize(),nr.crossVectors(nn,ni),s[0]=ni.x,s[4]=nr.x,s[8]=nn.x,s[1]=ni.y,s[5]=nr.y,s[9]=nn.y,s[2]=ni.z,s[6]=nr.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],f=i[13],v=i[2],x=i[6],m=i[10],d=i[14],S=i[3],y=i[7],_=i[11],N=i[15],E=s[0],T=s[4],R=s[8],b=s[12],M=s[1],D=s[5],F=s[9],U=s[13],I=s[2],V=s[6],H=s[10],$=s[14],G=s[3],j=s[7],Z=s[11],ot=s[15];return r[0]=o*E+a*M+l*I+c*G,r[4]=o*T+a*D+l*V+c*j,r[8]=o*R+a*F+l*H+c*Z,r[12]=o*b+a*U+l*$+c*ot,r[1]=h*E+u*M+p*I+f*G,r[5]=h*T+u*D+p*V+f*j,r[9]=h*R+u*F+p*H+f*Z,r[13]=h*b+u*U+p*$+f*ot,r[2]=v*E+x*M+m*I+d*G,r[6]=v*T+x*D+m*V+d*j,r[10]=v*R+x*F+m*H+d*Z,r[14]=v*b+x*U+m*$+d*ot,r[3]=S*E+y*M+_*I+N*G,r[7]=S*T+y*D+_*V+N*j,r[11]=S*R+y*F+_*H+N*Z,r[15]=S*b+y*U+_*$+N*ot,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],v=t[3],x=t[7],m=t[11],d=t[15];return v*(+r*l*u-s*c*u-r*a*p+i*c*p+s*a*f-i*l*f)+x*(+e*l*f-e*c*p+r*o*p-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+d*(-s*a*h-e*l*u+e*a*p+s*o*u-i*o*p+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],v=t[12],x=t[13],m=t[14],d=t[15],S=u*m*c-x*p*c+x*l*f-a*m*f-u*l*d+a*p*d,y=v*p*c-h*m*c-v*l*f+o*m*f+h*l*d-o*p*d,_=h*x*c-v*u*c+v*a*f-o*x*f-h*a*d+o*u*d,N=v*u*l-h*x*l-v*a*p+o*x*p+h*a*m-o*u*m,E=e*S+i*y+s*_+r*N;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=S*T,t[1]=(x*p*r-u*m*r-x*s*f+i*m*f+u*s*d-i*p*d)*T,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*d+i*l*d)*T,t[3]=(u*l*r-a*p*r-u*s*c+i*p*c+a*s*f-i*l*f)*T,t[4]=y*T,t[5]=(h*m*r-v*p*r+v*s*f-e*m*f-h*s*d+e*p*d)*T,t[6]=(v*l*r-o*m*r-v*s*c+e*m*c+o*s*d-e*l*d)*T,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*f+e*l*f)*T,t[8]=_*T,t[9]=(v*u*r-h*x*r-v*i*f+e*x*f+h*i*d-e*u*d)*T,t[10]=(o*x*r-v*a*r+v*i*c-e*x*c-o*i*d+e*a*d)*T,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*T,t[12]=N*T,t[13]=(h*x*s-v*u*s+v*i*p-e*x*p-h*i*m+e*u*m)*T,t[14]=(v*a*s-o*x*s-v*i*l+e*x*l+o*i*m-e*a*m)*T,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*p+e*a*p)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,f=r*h,v=r*u,x=o*h,m=o*u,d=a*u,S=l*c,y=l*h,_=l*u,N=i.x,E=i.y,T=i.z;return s[0]=(1-(x+d))*N,s[1]=(f+_)*N,s[2]=(v-y)*N,s[3]=0,s[4]=(f-_)*E,s[5]=(1-(p+d))*E,s[6]=(m+S)*E,s[7]=0,s[8]=(v+y)*T,s[9]=(m-S)*T,s[10]=(1-(p+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=ki.set(s[0],s[1],s[2]).length();const o=ki.set(s[4],s[5],s[6]).length(),a=ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],fn.copy(this);const c=1/r,h=1/o,u=1/a;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,e.setFromRotationMatrix(fn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Wn){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s);let f,v;if(a===Wn)f=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Or)f=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Wn){const l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),p=(e+t)*c,f=(i+s)*h;let v,x;if(a===Wn)v=(o+r)*u,x=-2*u;else if(a===Or)v=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ki=new C,fn=new ve,Gd=new C(0,0,0),Wd=new C(1,1,1),ni=new C,nr=new C,nn=new C,Tl=new ve,Al=new qn;class Rn{constructor(t=0,e=0,i=0,s=Rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Tl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Al.setFromEuler(this),this.setFromQuaternion(Al,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rn.DEFAULT_ORDER="XYZ";class Ya{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Xd=0;const Cl=new C,zi=new qn,Un=new ve,ir=new C,Ts=new C,$d=new C,Yd=new qn,Pl=new C(1,0,0),Rl=new C(0,1,0),Dl=new C(0,0,1),Ll={type:"added"},qd={type:"removed"},Hi={type:"childadded",child:null},po={type:"childremoved",child:null};class Ee extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new C,e=new Rn,i=new qn,s=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new ee}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(Pl,t)}rotateY(t){return this.rotateOnAxis(Rl,t)}rotateZ(t){return this.rotateOnAxis(Dl,t)}translateOnAxis(t,e){return Cl.copy(t).applyQuaternion(this.quaternion),this.position.add(Cl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pl,t)}translateY(t){return this.translateOnAxis(Rl,t)}translateZ(t){return this.translateOnAxis(Dl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ir.copy(t):ir.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Ts,ir,this.up):Un.lookAt(ir,Ts,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(Un),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ll),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qd),po.child=t,this.dispatchEvent(po),po.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ll),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,t,$d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Yd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),f=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ee.DEFAULT_UP=new C(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pn=new C,On=new C,mo=new C,Fn=new C,Vi=new C,Gi=new C,Il=new C,go=new C,vo=new C,_o=new C,xo=new ge,yo=new ge,Mo=new ge;class gn{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),pn.subVectors(t,e),s.cross(pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){pn.subVectors(s,e),On.subVectors(i,e),mo.subVectors(t,e);const o=pn.dot(pn),a=pn.dot(On),l=pn.dot(mo),c=On.dot(On),h=On.dot(mo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const p=1/u,f=(c*l-a*h)*p,v=(o*h-a*l)*p;return r.set(1-f-v,v,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(o,Fn.y),l.addScaledVector(a,Fn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return xo.setScalar(0),yo.setScalar(0),Mo.setScalar(0),xo.fromBufferAttribute(t,e),yo.fromBufferAttribute(t,i),Mo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xo,r.x),o.addScaledVector(yo,r.y),o.addScaledVector(Mo,r.z),o}static isFrontFacing(t,e,i,s){return pn.subVectors(i,e),On.subVectors(t,e),pn.cross(On).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),pn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return gn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Vi.subVectors(s,i),Gi.subVectors(r,i),go.subVectors(t,i);const l=Vi.dot(go),c=Gi.dot(go);if(l<=0&&c<=0)return e.copy(i);vo.subVectors(t,s);const h=Vi.dot(vo),u=Gi.dot(vo);if(h>=0&&u<=h)return e.copy(s);const p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Vi,o);_o.subVectors(t,r);const f=Vi.dot(_o),v=Gi.dot(_o);if(v>=0&&f<=v)return e.copy(r);const x=f*c-l*v;if(x<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(i).addScaledVector(Gi,a);const m=h*v-f*u;if(m<=0&&u-h>=0&&f-v>=0)return Il.subVectors(r,s),a=(u-h)/(u-h+(f-v)),e.copy(s).addScaledVector(Il,a);const d=1/(m+x+p);return o=x*d,a=p*d,e.copy(i).addScaledVector(Vi,o).addScaledVector(Gi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},sr={h:0,s:0,l:0};function So(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class jt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=Dd(t,1),e=Ie(e,0,1),i=Ie(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=So(o,r,t+1/3),this.g=So(o,r,t),this.b=So(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=Be){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const i=sh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return oe.fromWorkingColorSpace(Xe.copy(this),t),Math.round(Ie(Xe.r*255,0,255))*65536+Math.round(Ie(Xe.g*255,0,255))*256+Math.round(Ie(Xe.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Xe.copy(this),e);const i=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Be){oe.fromWorkingColorSpace(Xe.copy(this),t);const e=Xe.r,i=Xe.g,s=Xe.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(sr);const i=so(ii.h,sr.h,e),s=so(ii.s,sr.s,e),r=so(ii.l,sr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new jt;jt.NAMES=sh;let Zd=0;class ms extends Li{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=ps(),this.name="",this.blending=is,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=Xo,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(i.blending=this.blending),this.side!==hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wo&&(i.blendSrc=this.blendSrc),this.blendDst!==Xo&&(i.blendDst=this.blendDst),this.blendEquation!==bi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Kn extends ms{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new C,rr=new at;class Pn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vl,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)rr.fromBufferAttribute(this,e),rr.applyMatrix3(t),this.setXY(e,rr.x,rr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=bs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Qe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),i=Qe(i,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vl&&(t.usage=this.usage),t}}class rh extends Pn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class oh extends Pn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ce extends Pn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Kd=0;const an=new ve,bo=new Ee,Wi=new C,sn=new Zn,As=new Zn,Fe=new C;class Ve extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eh(t)?oh:rh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,i){return an.makeTranslation(t,e,i),this.applyMatrix4(an),this}scale(t,e,i){return an.makeScale(t,e,i),this.applyMatrix4(an),this}lookAt(t){return bo.lookAt(t),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const i=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];As.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(sn.min,As.min),sn.expandByPoint(Fe),Fe.addVectors(sn.max,As.max),sn.expandByPoint(Fe)):(sn.expandByPoint(As.min),sn.expandByPoint(As.max))}sn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Fe.fromBufferAttribute(a,c),l&&(Wi.fromBufferAttribute(t,c),Fe.add(Wi)),s=Math.max(s,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new C,l[R]=new C;const c=new C,h=new C,u=new C,p=new at,f=new at,v=new at,x=new C,m=new C;function d(R,b,M){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),p.fromBufferAttribute(r,R),f.fromBufferAttribute(r,b),v.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(p),v.sub(p);const D=1/(f.x*v.y-v.x*f.y);isFinite(D)&&(x.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(D),a[R].add(x),a[b].add(x),a[M].add(x),l[R].add(m),l[b].add(m),l[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,b=S.length;R<b;++R){const M=S[R],D=M.start,F=M.count;for(let U=D,I=D+F;U<I;U+=3)d(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const y=new C,_=new C,N=new C,E=new C;function T(R){N.fromBufferAttribute(s,R),E.copy(N);const b=a[R];y.copy(b),y.sub(N.multiplyScalar(N.dot(b))).normalize(),_.crossVectors(E,b);const D=_.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,D)}for(let R=0,b=S.length;R<b;++R){const M=S[R],D=M.start,F=M.count;for(let U=D,I=D+F;U<I;U+=3)T(t.getX(U+0)),T(t.getX(U+1)),T(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);const s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let p=0,f=t.count;p<f;p+=3){const v=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h);let f=0,v=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let d=0;d<h;d++)p[v++]=c[f++]}return new Pn(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ve,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const p=c[h],f=t(p,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nl=new ve,vi=new Xs,or=new Yr,Ul=new C,ar=new C,lr=new C,cr=new C,wo=new C,hr=new C,Ol=new C,dr=new C;class Rt extends Ee{constructor(t=new Ve,e=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){hr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(wo.fromBufferAttribute(u,t),o?hr.addScaledVector(wo,h):hr.addScaledVector(wo.sub(e),h))}e.add(hr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),or.copy(i.boundingSphere),or.applyMatrix4(r),vi.copy(t.ray).recast(t.near),!(or.containsPoint(vi.origin)===!1&&(vi.intersectSphere(or,Ul)===null||vi.origin.distanceToSquared(Ul)>(t.far-t.near)**2))&&(Nl.copy(r).invert(),vi.copy(t.ray).applyMatrix4(Nl),!(i.boundingBox!==null&&vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,x=p.length;v<x;v++){const m=p[v],d=o[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,N=y;_<N;_+=3){const E=a.getX(_),T=a.getX(_+1),R=a.getX(_+2);s=ur(this,d,t,i,c,h,u,E,T,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=v,d=x;m<d;m+=3){const S=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=ur(this,o,t,i,c,h,u,S,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,x=p.length;v<x;v++){const m=p[v],d=o[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,N=y;_<N;_+=3){const E=_,T=_+1,R=_+2;s=ur(this,d,t,i,c,h,u,E,T,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=v,d=x;m<d;m+=3){const S=m,y=m+1,_=m+2;s=ur(this,o,t,i,c,h,u,S,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function jd(n,t,e,i,s,r,o,a){let l;if(t.side===Ke?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===hi,a),l===null)return null;dr.copy(a),dr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(dr);return c<e.near||c>e.far?null:{distance:c,point:dr.clone(),object:n}}function ur(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,ar),n.getVertexPosition(l,lr),n.getVertexPosition(c,cr);const h=jd(n,t,e,i,ar,lr,cr,Ol);if(h){const u=new C;gn.getBarycoord(Ol,ar,lr,cr,u),s&&(h.uv=gn.getInterpolatedAttribute(s,a,l,c,u,new at)),r&&(h.uv1=gn.getInterpolatedAttribute(r,a,l,c,u,new at)),o&&(h.normal=gn.getInterpolatedAttribute(o,a,l,c,u,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new C,materialIndex:0};gn.getNormal(ar,lr,cr,p.normal),h.face=p,h.barycoord=u}return h}class hn extends Ve{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let p=0,f=0;v("z","y","x",-1,-1,i,e,t,o,r,0),v("z","y","x",1,-1,i,e,-t,o,r,1),v("x","z","y",1,1,t,i,e,s,o,2),v("x","z","y",1,-1,t,i,-e,s,o,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function v(x,m,d,S,y,_,N,E,T,R,b){const M=_/T,D=N/R,F=_/2,U=N/2,I=E/2,V=T+1,H=R+1;let $=0,G=0;const j=new C;for(let Z=0;Z<H;Z++){const ot=Z*D-U;for(let ft=0;ft<V;ft++){const vt=ft*M-F;j[x]=vt*S,j[m]=ot*y,j[d]=I,c.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[d]=E>0?1:-1,h.push(j.x,j.y,j.z),u.push(ft/T),u.push(1-Z/R),$+=1}}for(let Z=0;Z<R;Z++)for(let ot=0;ot<T;ot++){const ft=p+ot+V*Z,vt=p+ot+V*(Z+1),B=p+(ot+1)+V*(Z+1),Y=p+(ot+1)+V*Z;l.push(ft,vt,Y),l.push(vt,B,Y),G+=6}a.addGroup(f,G,b),f+=G,p+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ds(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ye(n){const t={};for(let e=0;e<n.length;e++){const i=ds(n[e]);for(const s in i)t[s]=i[s]}return t}function Jd(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ah(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const Qd={clone:ds,merge:Ye};var tu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends ms{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tu,this.fragmentShader=eu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Jd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class lh extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new C,Fl=new at,Bl=new at;class Ze extends lh{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,Fl,Bl),e.subVectors(Bl,Fl)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Dr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Xi=-90,$i=1;class nu extends Ee{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ze(Xi,$i,t,e);s.layers=this.layers,this.add(s);const r=new Ze(Xi,$i,t,e);r.layers=this.layers,this.add(r);const o=new Ze(Xi,$i,t,e);o.layers=this.layers,this.add(o);const a=new Ze(Xi,$i,t,e);a.layers=this.layers,this.add(a);const l=new Ze(Xi,$i,t,e);l.layers=this.layers,this.add(l);const c=new Ze(Xi,$i,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class ch extends je{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:as,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class iu extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ch(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hn(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ke,blending:ci});r.uniforms.tEquirect.value=e;const o=new Rt(s,r),a=e.minFilter;return e.minFilter===Ti&&(e.minFilter=Cn),new nu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const Eo=new C,su=new C,ru=new ee;class ai{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Eo.subVectors(i,e).cross(su.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Eo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||ru.getNormalMatrix(t),s=this.coplanarPoint(Eo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _i=new Yr,fr=new C;class qa{constructor(t=new ai,e=new ai,i=new ai,s=new ai,r=new ai,o=new ai){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wn){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],p=s[7],f=s[8],v=s[9],x=s[10],m=s[11],d=s[12],S=s[13],y=s[14],_=s[15];if(i[0].setComponents(l-r,p-c,m-f,_-d).normalize(),i[1].setComponents(l+r,p+c,m+f,_+d).normalize(),i[2].setComponents(l+o,p+h,m+v,_+S).normalize(),i[3].setComponents(l-o,p-h,m-v,_-S).normalize(),i[4].setComponents(l-a,p-u,m-x,_-y).normalize(),e===Wn)i[5].setComponents(l+a,p+u,m+x,_+y).normalize();else if(e===Or)i[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(t){return _i.center.set(0,0,0),_i.radius=.7071067811865476,_i.applyMatrix4(t.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(fr.x=s.normal.x>0?t.max.x:t.min.x,fr.y=s.normal.y>0?t.max.y:t.min.y,fr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function hh(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ou(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,v)=>f.start-v.start);let p=0;for(let f=1;f<u.length;f++){const v=u[p],x=u[f];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++p,u[p]=x)}u.length=p+1;for(let f=0,v=u.length;f<v;f++){const x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class gs extends Ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,p=e/l,f=[],v=[],x=[],m=[];for(let d=0;d<h;d++){const S=d*p-o;for(let y=0;y<c;y++){const _=y*u-r;v.push(_,-S,0),x.push(0,0,1),m.push(y/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<a;S++){const y=S+c*d,_=S+c*(d+1),N=S+1+c*(d+1),E=S+1+c*d;f.push(y,_,E),f.push(_,N,E)}this.setIndex(f),this.setAttribute("position",new ce(v,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gs(t.width,t.height,t.widthSegments,t.heightSegments)}}var au=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lu=`#ifdef USE_ALPHAHASH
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
#endif`,cu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,du=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fu=`#ifdef USE_AOMAP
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
#endif`,pu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mu=`#ifdef USE_BATCHING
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
#endif`,gu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_u=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yu=`#ifdef USE_IRIDESCENCE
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
#endif`,Mu=`#ifdef USE_BUMPMAP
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
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Au=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ru=`#define PI 3.141592653589793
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
} // validated`,Du=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lu=`vec3 transformedNormal = objectNormal;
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
#endif`,Iu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ou=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ku=`#ifdef USE_ENVMAP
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
#endif`,zu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hu=`#ifdef USE_ENVMAP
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
#endif`,Vu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gu=`#ifdef USE_ENVMAP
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
#endif`,Wu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$u=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qu=`#ifdef USE_GRADIENTMAP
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
}`,Zu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ku=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ju=`uniform bool receiveShadow;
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
#endif`,Qu=`#ifdef USE_ENVMAP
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
material.diffuseColor = diffuseColor.rgb;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rf=`PhysicalMaterial material;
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
#endif`,of=`struct PhysicalMaterial {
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
}`,af=`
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
#endif`,lf=`#if defined( RE_IndirectDiffuse )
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
#endif`,cf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,df=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ff=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vf=`#if defined( USE_POINTS_UV )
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
#endif`,_f=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bf=`#ifdef USE_MORPHTARGETS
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
#endif`,wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ef=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rf=`#ifdef USE_NORMALMAP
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
#endif`,Df=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,If=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Of=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ff=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$f=`float getShadowMask() {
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
}`,Yf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qf=`#ifdef USE_SKINNING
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
#endif`,Zf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kf=`#ifdef USE_SKINNING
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
#endif`,jf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qf=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ep=`#ifdef USE_TRANSMISSION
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
#endif`,np=`#ifdef USE_TRANSMISSION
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lp=`uniform sampler2D t2D;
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,up=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`#include <common>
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
}`,pp=`#if DEPTH_PACKING == 3200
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
}`,mp=`#define DISTANCE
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
}`,gp=`#define DISTANCE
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`uniform float scale;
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
}`,yp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,Sp=`uniform vec3 diffuse;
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
}`,bp=`#define LAMBERT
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
}`,wp=`#define LAMBERT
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
}`,Ep=`#define MATCAP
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
}`,Tp=`#define MATCAP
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
}`,Ap=`#define NORMAL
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
}`,Cp=`#define NORMAL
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
}`,Pp=`#define PHONG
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
}`,Rp=`#define PHONG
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
}`,Dp=`#define STANDARD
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
}`,Lp=`#define STANDARD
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
}`,Ip=`#define TOON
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
}`,Np=`#define TOON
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
}`,Up=`uniform float size;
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
}`,Op=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,Bp=`uniform vec3 color;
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
}`,kp=`uniform float rotation;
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
}`,zp=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:au,alphahash_pars_fragment:lu,alphamap_fragment:cu,alphamap_pars_fragment:hu,alphatest_fragment:du,alphatest_pars_fragment:uu,aomap_fragment:fu,aomap_pars_fragment:pu,batching_pars_vertex:mu,batching_vertex:gu,begin_vertex:vu,beginnormal_vertex:_u,bsdfs:xu,iridescence_fragment:yu,bumpmap_pars_fragment:Mu,clipping_planes_fragment:Su,clipping_planes_pars_fragment:bu,clipping_planes_pars_vertex:wu,clipping_planes_vertex:Eu,color_fragment:Tu,color_pars_fragment:Au,color_pars_vertex:Cu,color_vertex:Pu,common:Ru,cube_uv_reflection_fragment:Du,defaultnormal_vertex:Lu,displacementmap_pars_vertex:Iu,displacementmap_vertex:Nu,emissivemap_fragment:Uu,emissivemap_pars_fragment:Ou,colorspace_fragment:Fu,colorspace_pars_fragment:Bu,envmap_fragment:ku,envmap_common_pars_fragment:zu,envmap_pars_fragment:Hu,envmap_pars_vertex:Vu,envmap_physical_pars_fragment:Qu,envmap_vertex:Gu,fog_vertex:Wu,fog_pars_vertex:Xu,fog_fragment:$u,fog_pars_fragment:Yu,gradientmap_pars_fragment:qu,lightmap_pars_fragment:Zu,lights_lambert_fragment:Ku,lights_lambert_pars_fragment:ju,lights_pars_begin:Ju,lights_toon_fragment:tf,lights_toon_pars_fragment:ef,lights_phong_fragment:nf,lights_phong_pars_fragment:sf,lights_physical_fragment:rf,lights_physical_pars_fragment:of,lights_fragment_begin:af,lights_fragment_maps:lf,lights_fragment_end:cf,logdepthbuf_fragment:hf,logdepthbuf_pars_fragment:df,logdepthbuf_pars_vertex:uf,logdepthbuf_vertex:ff,map_fragment:pf,map_pars_fragment:mf,map_particle_fragment:gf,map_particle_pars_fragment:vf,metalnessmap_fragment:_f,metalnessmap_pars_fragment:xf,morphinstance_vertex:yf,morphcolor_vertex:Mf,morphnormal_vertex:Sf,morphtarget_pars_vertex:bf,morphtarget_vertex:wf,normal_fragment_begin:Ef,normal_fragment_maps:Tf,normal_pars_fragment:Af,normal_pars_vertex:Cf,normal_vertex:Pf,normalmap_pars_fragment:Rf,clearcoat_normal_fragment_begin:Df,clearcoat_normal_fragment_maps:Lf,clearcoat_pars_fragment:If,iridescence_pars_fragment:Nf,opaque_fragment:Uf,packing:Of,premultiplied_alpha_fragment:Ff,project_vertex:Bf,dithering_fragment:kf,dithering_pars_fragment:zf,roughnessmap_fragment:Hf,roughnessmap_pars_fragment:Vf,shadowmap_pars_fragment:Gf,shadowmap_pars_vertex:Wf,shadowmap_vertex:Xf,shadowmask_pars_fragment:$f,skinbase_vertex:Yf,skinning_pars_vertex:qf,skinning_vertex:Zf,skinnormal_vertex:Kf,specularmap_fragment:jf,specularmap_pars_fragment:Jf,tonemapping_fragment:Qf,tonemapping_pars_fragment:tp,transmission_fragment:ep,transmission_pars_fragment:np,uv_pars_fragment:ip,uv_pars_vertex:sp,uv_vertex:rp,worldpos_vertex:op,background_vert:ap,background_frag:lp,backgroundCube_vert:cp,backgroundCube_frag:hp,cube_vert:dp,cube_frag:up,depth_vert:fp,depth_frag:pp,distanceRGBA_vert:mp,distanceRGBA_frag:gp,equirect_vert:vp,equirect_frag:_p,linedashed_vert:xp,linedashed_frag:yp,meshbasic_vert:Mp,meshbasic_frag:Sp,meshlambert_vert:bp,meshlambert_frag:wp,meshmatcap_vert:Ep,meshmatcap_frag:Tp,meshnormal_vert:Ap,meshnormal_frag:Cp,meshphong_vert:Pp,meshphong_frag:Rp,meshphysical_vert:Dp,meshphysical_frag:Lp,meshtoon_vert:Ip,meshtoon_frag:Np,points_vert:Up,points_frag:Op,shadow_vert:Fp,shadow_frag:Bp,sprite_vert:kp,sprite_frag:zp},Et={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Tn={basic:{uniforms:Ye([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Ye([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new jt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Ye([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Ye([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Ye([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new jt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Ye([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Ye([Et.points,Et.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Ye([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Ye([Et.common,Et.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Ye([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Ye([Et.sprite,Et.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:Ye([Et.common,Et.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:Ye([Et.lights,Et.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Tn.physical={uniforms:Ye([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const pr={r:0,b:0,g:0},xi=new Rn,Hp=new ve;function Vp(n,t,e,i,s,r,o){const a=new jt(0);let l=r===!0?0:1,c,h,u=null,p=0,f=null;function v(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function x(S){let y=!1;const _=v(S);_===null?d(a,l):_&&_.isColor&&(d(_,1),y=!0);const N=n.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,y){const _=v(y);_&&(_.isCubeTexture||_.mapping===Xr)?(h===void 0&&(h=new Rt(new hn(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:ds(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),xi.copy(y.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hp.makeRotationFromEuler(xi)),h.material.toneMapped=oe.getTransfer(_.colorSpace)!==pe,(u!==_||p!==_.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,p=_.version,f=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Rt(new gs(2,2),new ui({name:"BackgroundMaterial",uniforms:ds(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=oe.getTransfer(_.colorSpace)!==pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||p!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,p=_.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,y){S.getRGB(pr,ah(n)),i.buffers.color.setClear(pr.r,pr.g,pr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(a,l)},render:x,addToRenderList:m}}function Gp(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let r=s,o=!1;function a(M,D,F,U,I){let V=!1;const H=u(U,F,D);r!==H&&(r=H,c(r.object)),V=f(M,U,F,I),V&&v(M,U,F,I),I!==null&&t.update(I,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(M,D,F,U),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,D,F){const U=F.wireframe===!0;let I=i[M.id];I===void 0&&(I={},i[M.id]=I);let V=I[D.id];V===void 0&&(V={},I[D.id]=V);let H=V[U];return H===void 0&&(H=p(l()),V[U]=H),H}function p(M){const D=[],F=[],U=[];for(let I=0;I<e;I++)D[I]=0,F[I]=0,U[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:U,object:M,attributes:{},index:null}}function f(M,D,F,U){const I=r.attributes,V=D.attributes;let H=0;const $=F.getAttributes();for(const G in $)if($[G].location>=0){const Z=I[G];let ot=V[G];if(ot===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),Z===void 0||Z.attribute!==ot||ot&&Z.data!==ot.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function v(M,D,F,U){const I={},V=D.attributes;let H=0;const $=F.getAttributes();for(const G in $)if($[G].location>=0){let Z=V[G];Z===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor));const ot={};ot.attribute=Z,Z&&Z.data&&(ot.data=Z.data),I[G]=ot,H++}r.attributes=I,r.attributesNum=H,r.index=U}function x(){const M=r.newAttributes;for(let D=0,F=M.length;D<F;D++)M[D]=0}function m(M){d(M,0)}function d(M,D){const F=r.newAttributes,U=r.enabledAttributes,I=r.attributeDivisors;F[M]=1,U[M]===0&&(n.enableVertexAttribArray(M),U[M]=1),I[M]!==D&&(n.vertexAttribDivisor(M,D),I[M]=D)}function S(){const M=r.newAttributes,D=r.enabledAttributes;for(let F=0,U=D.length;F<U;F++)D[F]!==M[F]&&(n.disableVertexAttribArray(F),D[F]=0)}function y(M,D,F,U,I,V,H){H===!0?n.vertexAttribIPointer(M,D,F,I,V):n.vertexAttribPointer(M,D,F,U,I,V)}function _(M,D,F,U){x();const I=U.attributes,V=F.getAttributes(),H=D.defaultAttributeValues;for(const $ in V){const G=V[$];if(G.location>=0){let j=I[$];if(j===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),j!==void 0){const Z=j.normalized,ot=j.itemSize,ft=t.get(j);if(ft===void 0)continue;const vt=ft.buffer,B=ft.type,Y=ft.bytesPerElement,tt=B===n.INT||B===n.UNSIGNED_INT||j.gpuType===Ha;if(j.isInterleavedBufferAttribute){const it=j.data,gt=it.stride,Ot=j.offset;if(it.isInstancedInterleavedBuffer){for(let Ft=0;Ft<G.locationSize;Ft++)d(G.location+Ft,it.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ft=0;Ft<G.locationSize;Ft++)m(G.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let Ft=0;Ft<G.locationSize;Ft++)y(G.location+Ft,ot/G.locationSize,B,Z,gt*Y,(Ot+ot/G.locationSize*Ft)*Y,tt)}else{if(j.isInstancedBufferAttribute){for(let it=0;it<G.locationSize;it++)d(G.location+it,j.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let it=0;it<G.locationSize;it++)m(G.location+it);n.bindBuffer(n.ARRAY_BUFFER,vt);for(let it=0;it<G.locationSize;it++)y(G.location+it,ot/G.locationSize,B,Z,ot*Y,ot/G.locationSize*it*Y,tt)}}else if(H!==void 0){const Z=H[$];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(G.location,Z);break;case 3:n.vertexAttrib3fv(G.location,Z);break;case 4:n.vertexAttrib4fv(G.location,Z);break;default:n.vertexAttrib1fv(G.location,Z)}}}}S()}function N(){R();for(const M in i){const D=i[M];for(const F in D){const U=D[F];for(const I in U)h(U[I].object),delete U[I];delete D[F]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;const D=i[M.id];for(const F in D){const U=D[F];for(const I in U)h(U[I].object),delete U[I];delete D[F]}delete i[M.id]}function T(M){for(const D in i){const F=i[D];if(F[M.id]===void 0)continue;const U=F[M.id];for(const I in U)h(U[I].object),delete U[I];delete F[M.id]}}function R(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:N,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function Wp(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];e.update(f,i,1)}function l(c,h,u,p){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)o(c[v],h[v],p[v]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,u);let v=0;for(let x=0;x<u;x++)v+=h[x]*p[x];e.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Xp(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==vn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===Ws&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Yn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Gn&&!R)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=v>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:N,maxSamples:E}}function $p(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new ai,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const f=u.length!==0||p||i!==0||s;return s=p,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){const v=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{const S=r?0:i,y=S*4;let _=d.clippingState||null;l.value=_,_=h(v,p,y,f);for(let N=0;N!==y;++N)_[N]=e[N];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,f,v){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,v!==!0||m===null){const d=f+x*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,_=f;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(S,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Yp(n){let t=new WeakMap;function e(o,a){return a===Qo?o.mapping=as:a===ta&&(o.mapping=ls),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Qo||a===ta)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new iu(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class dh extends lh{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Qi=4,kl=[.125,.215,.35,.446,.526,.582],wi=20,To=new dh,zl=new jt;let Ao=null,Co=0,Po=0,Ro=!1;const Mi=(1+Math.sqrt(5))/2,Yi=1/Mi,Hl=[new C(-Mi,Yi,0),new C(Mi,Yi,0),new C(-Yi,0,Mi),new C(Yi,0,Mi),new C(0,Mi,-Yi),new C(0,Mi,Yi),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class Pa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ao=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ao,Co,Po),this._renderer.xr.enabled=Ro,t.scissorTest=!1,mr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===as||t.mapping===ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ao=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Ws,format:vn,colorSpace:fs,depthBuffer:!1},s=Vl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vl(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qp(r)),this._blurMaterial=Zp(r,t,e)}return s}_compileMaterial(t){const e=new Rt(this._lodPlanes[0],t);this._renderer.compile(e,To)}_sceneToCubeUV(t,e,i,s){const a=new Ze(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(zl),h.toneMapping=Xn,h.autoClear=!1;const f=new Kn({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),v=new Rt(new hn,f);let x=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(zl),x=!0);for(let d=0;d<6;d++){const S=d%3;S===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):S===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const y=this._cubeSize;mr(s,S*y,d>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(v,a),h.render(t,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===as||t.mapping===ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;mr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,To)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hl[(s-r-1)%Hl.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Rt(this._lodPlanes[s],c),p=c.uniforms,f=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*wi-1),x=r/v,m=isFinite(r)?1+Math.floor(h*x):wi;m>wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wi}`);const d=[];let S=0;for(let T=0;T<wi;++T){const R=T/x,b=Math.exp(-R*R/2);d.push(b),T===0?S+=b:T<m&&(S+=2*b)}for(let T=0;T<d.length;T++)d[T]=d[T]/S;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:y}=this;p.dTheta.value=v,p.mipInt.value=y-i;const _=this._sizeLods[s],N=3*_*(s>y-Qi?s-y+Qi:0),E=4*(this._cubeSize-_);mr(e,N,E,3*_,2*_),l.setRenderTarget(e),l.render(u,To)}}function qp(n){const t=[],e=[],i=[];let s=n;const r=n-Qi+1+kl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Qi?l=kl[o-n+Qi-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,x=3,m=2,d=1,S=new Float32Array(x*v*f),y=new Float32Array(m*v*f),_=new Float32Array(d*v*f);for(let E=0;E<f;E++){const T=E%3*2/3-1,R=E>2?0:-1,b=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];S.set(b,x*v*E),y.set(p,m*v*E);const M=[E,E,E,E,E,E];_.set(M,d*v*E)}const N=new Ve;N.setAttribute("position",new Pn(S,x)),N.setAttribute("uv",new Pn(y,m)),N.setAttribute("faceIndex",new Pn(_,d)),t.push(N),s>Qi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Vl(n,t,e){const i=new di(n,t,e);return i.texture.mapping=Xr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function mr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Zp(n,t,e){const i=new Float32Array(wi),s=new C(0,1,0);return new ui({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Za(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Gl(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Za(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Wl(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Za(){return`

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
	`}function Kp(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Qo||l===ta,h=l===as||l===ls;if(c||h){let u=t.get(a);const p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Pa(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Pa(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function jp(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Is("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Jp(n,t,e,i){const s={},r=new WeakMap;function o(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const v in p.attributes)t.remove(p.attributes[v]);for(const v in p.morphAttributes){const x=p.morphAttributes[v];for(let m=0,d=x.length;m<d;m++)t.remove(x[m])}p.removeEventListener("dispose",o),delete s[p.id];const f=r.get(p);f&&(t.remove(f),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(u){const p=u.attributes;for(const v in p)t.update(p[v],n.ARRAY_BUFFER);const f=u.morphAttributes;for(const v in f){const x=f[v];for(let m=0,d=x.length;m<d;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(u){const p=[],f=u.index,v=u.attributes.position;let x=0;if(f!==null){const S=f.array;x=f.version;for(let y=0,_=S.length;y<_;y+=3){const N=S[y+0],E=S[y+1],T=S[y+2];p.push(N,E,E,T,T,N)}}else if(v!==void 0){const S=v.array;x=v.version;for(let y=0,_=S.length/3-1;y<_;y+=3){const N=y+0,E=y+1,T=y+2;p.push(N,E,E,T,T,N)}}else return;const m=new(eh(p)?oh:rh)(p,1);m.version=x;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){const p=r.get(u);if(p){const f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Qp(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*o),e.update(f,i,1)}function c(p,f,v){v!==0&&(n.drawElementsInstanced(i,f,r,p*o,v),e.update(f,i,v))}function h(p,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,v);let m=0;for(let d=0;d<v;d++)m+=f[d];e.update(m,i,1)}function u(p,f,v,x){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/o,f[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,p,0,x,0,v);let d=0;for(let S=0;S<v;S++)d+=f[S]*x[S];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function tm(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function em(n,t,e){const i=new WeakMap,s=new ge;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let p=i.get(a);if(p===void 0||p.count!==u){let b=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();const f=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),v===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,N=1;_>t.maxTextureSize&&(N=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const E=new Float32Array(_*N*4*u),T=new ih(E,_,N,u);T.type=Gn,T.needsUpdate=!0;const R=y*4;for(let M=0;M<u;M++){const D=m[M],F=d[M],U=S[M],I=_*N*4*M;for(let V=0;V<D.count;V++){const H=V*R;f===!0&&(s.fromBufferAttribute(D,V),E[I+H+0]=s.x,E[I+H+1]=s.y,E[I+H+2]=s.z,E[I+H+3]=0),v===!0&&(s.fromBufferAttribute(F,V),E[I+H+4]=s.x,E[I+H+5]=s.y,E[I+H+6]=s.z,E[I+H+7]=0),x===!0&&(s.fromBufferAttribute(U,V),E[I+H+8]=s.x,E[I+H+9]=s.y,E[I+H+10]=s.z,E[I+H+11]=U.itemSize===4?s.w:1)}}p={count:u,texture:T,size:new at(_,N)},i.set(a,p),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const v=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function nm(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class uh extends je{constructor(t,e,i,s,r,o,a,l,c,h=ss){if(h!==ss&&h!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ss&&(i=Ci),i===void 0&&h===hs&&(i=cs),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:_n,this.minFilter=l!==void 0?l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const fh=new je,Xl=new uh(1,1),ph=new ih,mh=new Hd,gh=new ch,$l=[],Yl=[],ql=new Float32Array(16),Zl=new Float32Array(9),Kl=new Float32Array(4);function vs(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=$l[s];if(r===void 0&&(r=new Float32Array(s),$l[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ne(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ue(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function qr(n,t){let e=Yl[t];e===void 0&&(e=new Int32Array(t),Yl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function im(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function sm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2fv(this.addr,t),Ue(e,t)}}function rm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;n.uniform3fv(this.addr,t),Ue(e,t)}}function om(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4fv(this.addr,t),Ue(e,t)}}function am(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,i))return;Kl.set(i),n.uniformMatrix2fv(this.addr,!1,Kl),Ue(e,i)}}function lm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,i))return;Zl.set(i),n.uniformMatrix3fv(this.addr,!1,Zl),Ue(e,i)}}function cm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,i))return;ql.set(i),n.uniformMatrix4fv(this.addr,!1,ql),Ue(e,i)}}function hm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function dm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2iv(this.addr,t),Ue(e,t)}}function um(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3iv(this.addr,t),Ue(e,t)}}function fm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4iv(this.addr,t),Ue(e,t)}}function pm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function mm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2uiv(this.addr,t),Ue(e,t)}}function gm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3uiv(this.addr,t),Ue(e,t)}}function vm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4uiv(this.addr,t),Ue(e,t)}}function _m(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Xl.compareFunction=th,r=Xl):r=fh,e.setTexture2D(t||r,s)}function xm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||mh,s)}function ym(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||gh,s)}function Mm(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ph,s)}function Sm(n){switch(n){case 5126:return im;case 35664:return sm;case 35665:return rm;case 35666:return om;case 35674:return am;case 35675:return lm;case 35676:return cm;case 5124:case 35670:return hm;case 35667:case 35671:return dm;case 35668:case 35672:return um;case 35669:case 35673:return fm;case 5125:return pm;case 36294:return mm;case 36295:return gm;case 36296:return vm;case 35678:case 36198:case 36298:case 36306:case 35682:return _m;case 35679:case 36299:case 36307:return xm;case 35680:case 36300:case 36308:case 36293:return ym;case 36289:case 36303:case 36311:case 36292:return Mm}}function bm(n,t){n.uniform1fv(this.addr,t)}function wm(n,t){const e=vs(t,this.size,2);n.uniform2fv(this.addr,e)}function Em(n,t){const e=vs(t,this.size,3);n.uniform3fv(this.addr,e)}function Tm(n,t){const e=vs(t,this.size,4);n.uniform4fv(this.addr,e)}function Am(n,t){const e=vs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Cm(n,t){const e=vs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Pm(n,t){const e=vs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Rm(n,t){n.uniform1iv(this.addr,t)}function Dm(n,t){n.uniform2iv(this.addr,t)}function Lm(n,t){n.uniform3iv(this.addr,t)}function Im(n,t){n.uniform4iv(this.addr,t)}function Nm(n,t){n.uniform1uiv(this.addr,t)}function Um(n,t){n.uniform2uiv(this.addr,t)}function Om(n,t){n.uniform3uiv(this.addr,t)}function Fm(n,t){n.uniform4uiv(this.addr,t)}function Bm(n,t,e){const i=this.cache,s=t.length,r=qr(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||fh,r[o])}function km(n,t,e){const i=this.cache,s=t.length,r=qr(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||mh,r[o])}function zm(n,t,e){const i=this.cache,s=t.length,r=qr(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||gh,r[o])}function Hm(n,t,e){const i=this.cache,s=t.length,r=qr(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ph,r[o])}function Vm(n){switch(n){case 5126:return bm;case 35664:return wm;case 35665:return Em;case 35666:return Tm;case 35674:return Am;case 35675:return Cm;case 35676:return Pm;case 5124:case 35670:return Rm;case 35667:case 35671:return Dm;case 35668:case 35672:return Lm;case 35669:case 35673:return Im;case 5125:return Nm;case 36294:return Um;case 36295:return Om;case 36296:return Fm;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return zm;case 36289:case 36303:case 36311:case 36292:return Hm}}class Gm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Sm(e.type)}}class Wm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vm(e.type)}}class Xm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Do=/(\w+)(\])?(\[|\.)?/g;function jl(n,t){n.seq.push(t),n.map[t.id]=t}function $m(n,t,e){const i=n.name,s=i.length;for(Do.lastIndex=0;;){const r=Do.exec(i),o=Do.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jl(e,c===void 0?new Gm(a,n,t):new Wm(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Xm(a),jl(e,u)),e=u}}}class Lr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);$m(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Jl(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Ym=37297;let qm=0;function Zm(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Ql=new ee;function Km(n){oe._getMatrix(Ql,oe.workingColorSpace,n);const t=`mat3( ${Ql.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case $r:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function tc(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Zm(n.getShaderSource(t),o)}else return s}function jm(n,t){const e=Km(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jm(n,t){let e;switch(t){case pd:e="Linear";break;case md:e="Reinhard";break;case gd:e="Cineon";break;case Hc:e="ACESFilmic";break;case _d:e="AgX";break;case xd:e="Neutral";break;case vd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const gr=new C;function Qm(){oe.getLuminanceCoefficients(gr);const n=gr.x.toFixed(4),t=gr.y.toFixed(4),e=gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function e0(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function n0(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ns(n){return n!==""}function ec(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const i0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ra(n){return n.replace(i0,r0)}const s0=new Map;function r0(n,t){let e=ne[t];if(e===void 0){const i=s0.get(t);if(i!==void 0)e=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ra(e)}const o0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ic(n){return n.replace(o0,a0)}function a0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sc(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function l0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===kc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===kn&&(t="SHADOWMAP_TYPE_VSM"),t}function c0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case as:case ls:t="ENVMAP_TYPE_CUBE";break;case Xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function h0(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ls:t="ENVMAP_MODE_REFRACTION";break}return t}function d0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zc:t="ENVMAP_BLENDING_MULTIPLY";break;case ud:t="ENVMAP_BLENDING_MIX";break;case fd:t="ENVMAP_BLENDING_ADD";break}return t}function u0(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function f0(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=l0(e),c=c0(e),h=h0(e),u=d0(e),p=u0(e),f=t0(e),v=e0(r),x=s.createProgram();let m,d,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ns).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ns).join(`
`),d.length>0&&(d+=`
`)):(m=[sc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),d=[sc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Xn?Jm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,jm("linearToOutputTexel",e.outputColorSpace),Qm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ns).join(`
`)),o=Ra(o),o=ec(o,e),o=nc(o,e),a=Ra(a),a=ec(a,e),a=nc(a,e),o=ic(o),a=ic(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===_l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=S+m+o,_=S+d+a,N=Jl(s,s.VERTEX_SHADER,y),E=Jl(s,s.FRAGMENT_SHADER,_);s.attachShader(x,N),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(D){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(N).trim(),I=s.getShaderInfoLog(E).trim();let V=!0,H=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,N,E);else{const $=tc(s,N,"vertex"),G=tc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+$+`
`+G)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(U===""||I==="")&&(H=!1);H&&(D.diagnostics={runnable:V,programLog:F,vertexShader:{log:U,prefix:m},fragmentShader:{log:I,prefix:d}})}s.deleteShader(N),s.deleteShader(E),R=new Lr(s,x),b=n0(s,x)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Ym)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=N,this.fragmentShader=E,this}let p0=0;class m0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new g0(t),e.set(t,i)),i}}class g0{constructor(t){this.id=p0++,this.code=t,this.usedTimes=0}}function v0(n,t,e,i,s,r,o){const a=new Ya,l=new m0,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures;let f=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,D,F,U){const I=F.fog,V=U.geometry,H=b.isMeshStandardMaterial?F.environment:null,$=(b.isMeshStandardMaterial?e:t).get(b.envMap||H),G=$&&$.mapping===Xr?$.image.height:null,j=v[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const Z=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ot=Z!==void 0?Z.length:0;let ft=0;V.morphAttributes.position!==void 0&&(ft=1),V.morphAttributes.normal!==void 0&&(ft=2),V.morphAttributes.color!==void 0&&(ft=3);let vt,B,Y,tt;if(j){const ae=Tn[j];vt=ae.vertexShader,B=ae.fragmentShader}else vt=b.vertexShader,B=b.fragmentShader,l.update(b),Y=l.getVertexShaderID(b),tt=l.getFragmentShaderID(b);const it=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),Ot=U.isInstancedMesh===!0,Ft=U.isBatchedMesh===!0,Bt=!!b.map,st=!!b.matcap,ct=!!$,L=!!b.aoMap,Tt=!!b.lightMap,ht=!!b.bumpMap,Pt=!!b.normalMap,_t=!!b.displacementMap,bt=!!b.emissiveMap,Nt=!!b.metalnessMap,P=!!b.roughnessMap,w=b.anisotropy>0,k=b.clearcoat>0,q=b.dispersion>0,et=b.iridescence>0,K=b.sheen>0,xt=b.transmission>0,dt=w&&!!b.anisotropyMap,O=k&&!!b.clearcoatMap,ut=k&&!!b.clearcoatNormalMap,rt=k&&!!b.clearcoatRoughnessMap,mt=et&&!!b.iridescenceMap,wt=et&&!!b.iridescenceThicknessMap,Dt=K&&!!b.sheenColorMap,yt=K&&!!b.sheenRoughnessMap,Zt=!!b.specularMap,Yt=!!b.specularColorMap,se=!!b.specularIntensityMap,z=xt&&!!b.transmissionMap,At=xt&&!!b.thicknessMap,nt=!!b.gradientMap,lt=!!b.alphaMap,Lt=b.alphaTest>0,Ct=!!b.alphaHash,qt=!!b.extensions;let ye=Xn;b.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ye=n.toneMapping);const Te={shaderID:j,shaderType:b.type,shaderName:b.name,vertexShader:vt,fragmentShader:B,defines:b.defines,customVertexShaderID:Y,customFragmentShaderID:tt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&U._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&U.instanceColor!==null,instancingMorph:Ot&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:fs,alphaToCoverage:!!b.alphaToCoverage,map:Bt,matcap:st,envMap:ct,envMapMode:ct&&$.mapping,envMapCubeUVHeight:G,aoMap:L,lightMap:Tt,bumpMap:ht,normalMap:Pt,displacementMap:p&&_t,emissiveMap:bt,normalMapObjectSpace:Pt&&b.normalMapType===bd,normalMapTangentSpace:Pt&&b.normalMapType===Qc,metalnessMap:Nt,roughnessMap:P,anisotropy:w,anisotropyMap:dt,clearcoat:k,clearcoatMap:O,clearcoatNormalMap:ut,clearcoatRoughnessMap:rt,dispersion:q,iridescence:et,iridescenceMap:mt,iridescenceThicknessMap:wt,sheen:K,sheenColorMap:Dt,sheenRoughnessMap:yt,specularMap:Zt,specularColorMap:Yt,specularIntensityMap:se,transmission:xt,transmissionMap:z,thicknessMap:At,gradientMap:nt,opaque:b.transparent===!1&&b.blending===is&&b.alphaToCoverage===!1,alphaMap:lt,alphaTest:Lt,alphaHash:Ct,combine:b.combine,mapUv:Bt&&x(b.map.channel),aoMapUv:L&&x(b.aoMap.channel),lightMapUv:Tt&&x(b.lightMap.channel),bumpMapUv:ht&&x(b.bumpMap.channel),normalMapUv:Pt&&x(b.normalMap.channel),displacementMapUv:_t&&x(b.displacementMap.channel),emissiveMapUv:bt&&x(b.emissiveMap.channel),metalnessMapUv:Nt&&x(b.metalnessMap.channel),roughnessMapUv:P&&x(b.roughnessMap.channel),anisotropyMapUv:dt&&x(b.anisotropyMap.channel),clearcoatMapUv:O&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ut&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:yt&&x(b.sheenRoughnessMap.channel),specularMapUv:Zt&&x(b.specularMap.channel),specularColorMapUv:Yt&&x(b.specularColorMap.channel),specularIntensityMapUv:se&&x(b.specularIntensityMap.channel),transmissionMapUv:z&&x(b.transmissionMap.channel),thicknessMapUv:At&&x(b.thicknessMap.channel),alphaMapUv:lt&&x(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Pt||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(Bt||lt),fog:!!I,useFog:b.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:gt,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:ft,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ye,decodeVideoTexture:Bt&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:bt&&b.emissiveMap.isVideoTexture===!0&&oe.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===mn,flipSided:b.side===Ke,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:qt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&b.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function d(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)M.push(D),M.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(S(M,b),y(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function S(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){const M=v[b.type];let D;if(M){const F=Tn[M];D=Qd.clone(F.uniforms)}else D=b.uniforms;return D}function N(b,M){let D;for(let F=0,U=h.length;F<U;F++){const I=h[F];if(I.cacheKey===M){D=I,++D.usedTimes;break}}return D===void 0&&(D=new f0(n,M,b,r),h.push(D)),D}function E(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:N,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:R}}function _0(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function x0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function rc(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function oc(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,p,f,v,x,m){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:v,renderOrder:u.renderOrder,z:x,group:m},n[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=v,d.renderOrder=u.renderOrder,d.z=x,d.group=m),t++,d}function a(u,p,f,v,x,m){const d=o(u,p,f,v,x,m);f.transmission>0?i.push(d):f.transparent===!0?s.push(d):e.push(d)}function l(u,p,f,v,x,m){const d=o(u,p,f,v,x,m);f.transmission>0?i.unshift(d):f.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,p){e.length>1&&e.sort(u||x0),i.length>1&&i.sort(p||rc),s.length>1&&s.sort(p||rc)}function h(){for(let u=t,p=n.length;u<p;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function y0(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new oc,n.set(i,[o])):s>=r.length?(o=new oc,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function M0(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new jt};break;case"SpotLight":e={position:new C,direction:new C,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new C,halfWidth:new C,halfHeight:new C};break}return n[t.id]=e,e}}}function S0(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let b0=0;function w0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function E0(n){const t=new M0,e=S0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);const s=new C,r=new ve,o=new ve;function a(c){let h=0,u=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,v=0,x=0,m=0,d=0,S=0,y=0,_=0,N=0,E=0,T=0;c.sort(w0);for(let b=0,M=c.length;b<M;b++){const D=c[b],F=D.color,U=D.intensity,I=D.distance,V=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=F.r*U,u+=F.g*U,p+=F.b*U;else if(D.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(D.sh.coefficients[H],U);T++}else if(D.isDirectionalLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const $=D.shadow,G=e.get(D);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=V,i.directionalShadowMatrix[f]=D.shadow.matrix,S++}i.directional[f]=H,f++}else if(D.isSpotLight){const H=t.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(F).multiplyScalar(U),H.distance=I,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,i.spot[x]=H;const $=D.shadow;if(D.map&&(i.spotLightMap[N]=D.map,N++,$.updateMatrices(D),D.castShadow&&E++),i.spotLightMatrix[x]=$.matrix,D.castShadow){const G=e.get(D);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=V,_++}x++}else if(D.isRectAreaLight){const H=t.get(D);H.color.copy(F).multiplyScalar(U),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=H,m++}else if(D.isPointLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){const $=D.shadow,G=e.get(D);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,i.pointShadow[v]=G,i.pointShadowMap[v]=V,i.pointShadowMatrix[v]=D.shadow.matrix,y++}i.point[v]=H,v++}else if(D.isHemisphereLight){const H=t.get(D);H.skyColor.copy(D.color).multiplyScalar(U),H.groundColor.copy(D.groundColor).multiplyScalar(U),i.hemi[d]=H,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;const R=i.hash;(R.directionalLength!==f||R.pointLength!==v||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==S||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==N||R.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=v,i.hemi.length=d,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+N-E,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,R.directionalLength=f,R.pointLength=v,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=S,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=N,R.numLightProbes=T,i.version=b0++)}function l(c,h){let u=0,p=0,f=0,v=0,x=0;const m=h.matrixWorldInverse;for(let d=0,S=c.length;d<S;d++){const y=c[d];if(y.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const _=i.rectArea[v];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){const _=i.point[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function ac(n){const t=new E0(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function T0(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new ac(n),t.set(s,[a])):r>=o.length?(a=new ac(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class A0 extends ms{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class C0 extends ms{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const P0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R0=`uniform sampler2D shadow_pass;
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
}`;function D0(n,t,e){let i=new qa;const s=new at,r=new at,o=new ge,a=new A0({depthPacking:Sd}),l=new C0,c={},h=e.maxTextureSize,u={[hi]:Ke,[Ke]:hi,[mn]:mn},p=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:P0,fragmentShader:R0}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const v=new Ve;v.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Rt(v,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bc;let d=this.type;this.render=function(E,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const b=n.getRenderTarget(),M=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(ci),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const U=d!==kn&&this.type===kn,I=d===kn&&this.type!==kn;for(let V=0,H=E.length;V<H;V++){const $=E[V],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const j=G.getFrameExtents();if(s.multiply(j),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,G.mapSize.y=r.y)),G.map===null||U===!0||I===!0){const ot=this.type!==kn?{minFilter:_n,magFilter:_n}:{};G.map!==null&&G.map.dispose(),G.map=new di(s.x,s.y,ot),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const Z=G.getViewportCount();for(let ot=0;ot<Z;ot++){const ft=G.getViewport(ot);o.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),F.viewport(o),G.updateMatrices($,ot),i=G.getFrustum(),_(T,R,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===kn&&S(G,R),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(b,M,D)};function S(E,T){const R=t.update(x);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new di(s.x,s.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(T,null,R,p,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(T,null,R,f,x,null)}function y(E,T,R,b){let M=null;const D=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)M=D;else if(M=R.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const F=M.uuid,U=T.uuid;let I=c[F];I===void 0&&(I={},c[F]=I);let V=I[U];V===void 0&&(V=M.clone(),I[U]=V,T.addEventListener("dispose",N)),M=V}if(M.visible=T.visible,M.wireframe=T.wireframe,b===kn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const F=n.properties.get(M);F.light=R}return M}function _(E,T,R,b,M){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===kn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const U=t.update(E),I=E.material;if(Array.isArray(I)){const V=U.groups;for(let H=0,$=V.length;H<$;H++){const G=V[H],j=I[G.materialIndex];if(j&&j.visible){const Z=y(E,j,b,M);E.onBeforeShadow(n,E,T,R,U,Z,G),n.renderBufferDirect(R,null,U,Z,E,G),E.onAfterShadow(n,E,T,R,U,Z,G)}}}else if(I.visible){const V=y(E,I,b,M);E.onBeforeShadow(n,E,T,R,U,V,null),n.renderBufferDirect(R,null,U,V,E,null),E.onAfterShadow(n,E,T,R,U,V,null)}}const F=E.children;for(let U=0,I=F.length;U<I;U++)_(F[U],T,R,b,M)}function N(E){E.target.removeEventListener("dispose",N);for(const R in c){const b=c[R],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const L0={[$o]:Yo,[qo]:jo,[Zo]:Jo,[os]:Ko,[Yo]:$o,[jo]:qo,[Jo]:Zo,[Ko]:os};function I0(n,t){function e(){let z=!1;const At=new ge;let nt=null;const lt=new ge(0,0,0,0);return{setMask:function(Lt){nt!==Lt&&!z&&(n.colorMask(Lt,Lt,Lt,Lt),nt=Lt)},setLocked:function(Lt){z=Lt},setClear:function(Lt,Ct,qt,ye,Te){Te===!0&&(Lt*=ye,Ct*=ye,qt*=ye),At.set(Lt,Ct,qt,ye),lt.equals(At)===!1&&(n.clearColor(Lt,Ct,qt,ye),lt.copy(At))},reset:function(){z=!1,nt=null,lt.set(-1,0,0,0)}}}function i(){let z=!1,At=!1,nt=null,lt=null,Lt=null;return{setReversed:function(Ct){if(At!==Ct){const qt=t.get("EXT_clip_control");At?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const ye=Lt;Lt=null,this.setClear(ye)}At=Ct},getReversed:function(){return At},setTest:function(Ct){Ct?it(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(Ct){nt!==Ct&&!z&&(n.depthMask(Ct),nt=Ct)},setFunc:function(Ct){if(At&&(Ct=L0[Ct]),lt!==Ct){switch(Ct){case $o:n.depthFunc(n.NEVER);break;case Yo:n.depthFunc(n.ALWAYS);break;case qo:n.depthFunc(n.LESS);break;case os:n.depthFunc(n.LEQUAL);break;case Zo:n.depthFunc(n.EQUAL);break;case Ko:n.depthFunc(n.GEQUAL);break;case jo:n.depthFunc(n.GREATER);break;case Jo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=Ct}},setLocked:function(Ct){z=Ct},setClear:function(Ct){Lt!==Ct&&(At&&(Ct=1-Ct),n.clearDepth(Ct),Lt=Ct)},reset:function(){z=!1,nt=null,lt=null,Lt=null,At=!1}}}function s(){let z=!1,At=null,nt=null,lt=null,Lt=null,Ct=null,qt=null,ye=null,Te=null;return{setTest:function(ae){z||(ae?it(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(ae){At!==ae&&!z&&(n.stencilMask(ae),At=ae)},setFunc:function(ae,It,Qt){(nt!==ae||lt!==It||Lt!==Qt)&&(n.stencilFunc(ae,It,Qt),nt=ae,lt=It,Lt=Qt)},setOp:function(ae,It,Qt){(Ct!==ae||qt!==It||ye!==Qt)&&(n.stencilOp(ae,It,Qt),Ct=ae,qt=It,ye=Qt)},setLocked:function(ae){z=ae},setClear:function(ae){Te!==ae&&(n.clearStencil(ae),Te=ae)},reset:function(){z=!1,At=null,nt=null,lt=null,Lt=null,Ct=null,qt=null,ye=null,Te=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},p=new WeakMap,f=[],v=null,x=!1,m=null,d=null,S=null,y=null,_=null,N=null,E=null,T=new jt(0,0,0),R=0,b=!1,M=null,D=null,F=null,U=null,I=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,$=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=$>=2);let j=null,Z={};const ot=n.getParameter(n.SCISSOR_BOX),ft=n.getParameter(n.VIEWPORT),vt=new ge().fromArray(ot),B=new ge().fromArray(ft);function Y(z,At,nt,lt){const Lt=new Uint8Array(4),Ct=n.createTexture();n.bindTexture(z,Ct),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<nt;qt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(At,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,Lt):n.texImage2D(At+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Lt);return Ct}const tt={};tt[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),tt[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),tt[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(n.DEPTH_TEST),o.setFunc(os),ht(!1),Pt(ul),it(n.CULL_FACE),L(ci);function it(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function gt(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function Ot(z,At){return u[z]!==At?(n.bindFramebuffer(z,At),u[z]=At,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=At),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=At),!0):!1}function Ft(z,At){let nt=f,lt=!1;if(z){nt=p.get(At),nt===void 0&&(nt=[],p.set(At,nt));const Lt=z.textures;if(nt.length!==Lt.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let Ct=0,qt=Lt.length;Ct<qt;Ct++)nt[Ct]=n.COLOR_ATTACHMENT0+Ct;nt.length=Lt.length,lt=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,lt=!0);lt&&n.drawBuffers(nt)}function Bt(z){return v!==z?(n.useProgram(z),v=z,!0):!1}const st={[bi]:n.FUNC_ADD,[Zh]:n.FUNC_SUBTRACT,[Kh]:n.FUNC_REVERSE_SUBTRACT};st[jh]=n.MIN,st[Jh]=n.MAX;const ct={[Qh]:n.ZERO,[td]:n.ONE,[ed]:n.SRC_COLOR,[Wo]:n.SRC_ALPHA,[ad]:n.SRC_ALPHA_SATURATE,[rd]:n.DST_COLOR,[id]:n.DST_ALPHA,[nd]:n.ONE_MINUS_SRC_COLOR,[Xo]:n.ONE_MINUS_SRC_ALPHA,[od]:n.ONE_MINUS_DST_COLOR,[sd]:n.ONE_MINUS_DST_ALPHA,[ld]:n.CONSTANT_COLOR,[cd]:n.ONE_MINUS_CONSTANT_COLOR,[hd]:n.CONSTANT_ALPHA,[dd]:n.ONE_MINUS_CONSTANT_ALPHA};function L(z,At,nt,lt,Lt,Ct,qt,ye,Te,ae){if(z===ci){x===!0&&(gt(n.BLEND),x=!1);return}if(x===!1&&(it(n.BLEND),x=!0),z!==qh){if(z!==m||ae!==b){if((d!==bi||_!==bi)&&(n.blendEquation(n.FUNC_ADD),d=bi,_=bi),ae)switch(z){case is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fl:n.blendFunc(n.ONE,n.ONE);break;case pl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ml:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case pl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ml:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,y=null,N=null,E=null,T.set(0,0,0),R=0,m=z,b=ae}return}Lt=Lt||At,Ct=Ct||nt,qt=qt||lt,(At!==d||Lt!==_)&&(n.blendEquationSeparate(st[At],st[Lt]),d=At,_=Lt),(nt!==S||lt!==y||Ct!==N||qt!==E)&&(n.blendFuncSeparate(ct[nt],ct[lt],ct[Ct],ct[qt]),S=nt,y=lt,N=Ct,E=qt),(ye.equals(T)===!1||Te!==R)&&(n.blendColor(ye.r,ye.g,ye.b,Te),T.copy(ye),R=Te),m=z,b=!1}function Tt(z,At){z.side===mn?gt(n.CULL_FACE):it(n.CULL_FACE);let nt=z.side===Ke;At&&(nt=!nt),ht(nt),z.blending===is&&z.transparent===!1?L(ci):L(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const lt=z.stencilWrite;a.setTest(lt),lt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),bt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?it(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ht(z){M!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),M=z)}function Pt(z){z!==$h?(it(n.CULL_FACE),z!==D&&(z===ul?n.cullFace(n.BACK):z===Yh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),D=z}function _t(z){z!==F&&(H&&n.lineWidth(z),F=z)}function bt(z,At,nt){z?(it(n.POLYGON_OFFSET_FILL),(U!==At||I!==nt)&&(n.polygonOffset(At,nt),U=At,I=nt)):gt(n.POLYGON_OFFSET_FILL)}function Nt(z){z?it(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function P(z){z===void 0&&(z=n.TEXTURE0+V-1),j!==z&&(n.activeTexture(z),j=z)}function w(z,At,nt){nt===void 0&&(j===null?nt=n.TEXTURE0+V-1:nt=j);let lt=Z[nt];lt===void 0&&(lt={type:void 0,texture:void 0},Z[nt]=lt),(lt.type!==z||lt.texture!==At)&&(j!==nt&&(n.activeTexture(nt),j=nt),n.bindTexture(z,At||tt[z]),lt.type=z,lt.texture=At)}function k(){const z=Z[j];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function O(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ut(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function mt(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function wt(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(z){vt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),vt.copy(z))}function yt(z){B.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),B.copy(z))}function Zt(z,At){let nt=c.get(At);nt===void 0&&(nt=new WeakMap,c.set(At,nt));let lt=nt.get(z);lt===void 0&&(lt=n.getUniformBlockIndex(At,z.name),nt.set(z,lt))}function Yt(z,At){const lt=c.get(At).get(z);l.get(At)!==lt&&(n.uniformBlockBinding(At,lt,z.__bindingPointIndex),l.set(At,lt))}function se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},j=null,Z={},u={},p=new WeakMap,f=[],v=null,x=!1,m=null,d=null,S=null,y=null,_=null,N=null,E=null,T=new jt(0,0,0),R=0,b=!1,M=null,D=null,F=null,U=null,I=null,vt.set(0,0,n.canvas.width,n.canvas.height),B.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:gt,bindFramebuffer:Ot,drawBuffers:Ft,useProgram:Bt,setBlending:L,setMaterial:Tt,setFlipSided:ht,setCullFace:Pt,setLineWidth:_t,setPolygonOffset:bt,setScissorTest:Nt,activeTexture:P,bindTexture:w,unbindTexture:k,compressedTexImage2D:q,compressedTexImage3D:et,texImage2D:mt,texImage3D:wt,updateUBOMapping:Zt,uniformBlockBinding:Yt,texStorage2D:ut,texStorage3D:rt,texSubImage2D:K,texSubImage3D:xt,compressedTexSubImage2D:dt,compressedTexSubImage3D:O,scissor:Dt,viewport:yt,reset:se}}function lc(n,t,e,i){const s=N0(i);switch(e){case $c:return n*t;case qc:return n*t;case Zc:return n*t*2;case Kc:return n*t/s.components*s.byteLength;case Wa:return n*t/s.components*s.byteLength;case jc:return n*t*2/s.components*s.byteLength;case Xa:return n*t*2/s.components*s.byteLength;case Yc:return n*t*3/s.components*s.byteLength;case vn:return n*t*4/s.components*s.byteLength;case $a:return n*t*4/s.components*s.byteLength;case Tr:case Ar:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cr:case Pr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sa:case oa:return Math.max(n,16)*Math.max(t,8)/4;case ia:case ra:return Math.max(n,8)*Math.max(t,8)/2;case aa:case la:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case da:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ua:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case fa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case pa:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ma:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ga:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case va:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _a:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case xa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ya:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ma:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sa:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ba:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Rr:case wa:case Ea:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Jc:case Ta:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Aa:case Ca:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function N0(n){switch(n){case Yn:case Gc:return{byteLength:1,components:1};case ks:case Wc:case Ws:return{byteLength:2,components:1};case Va:case Ga:return{byteLength:2,components:4};case Ci:case Ha:case Gn:return{byteLength:4,components:1};case Xc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function U0(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap;let u;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,w){return f?new OffscreenCanvas(P,w):Br("canvas")}function x(P,w,k){let q=1;const et=Nt(P);if((et.width>k||et.height>k)&&(q=k/Math.max(et.width,et.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const K=Math.floor(q*et.width),xt=Math.floor(q*et.height);u===void 0&&(u=v(K,xt));const dt=w?v(K,xt):u;return dt.width=K,dt.height=xt,dt.getContext("2d").drawImage(P,0,0,K,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+K+"x"+xt+")."),dt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){n.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(P,w,k,q,et=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=w;if(w===n.RED&&(k===n.FLOAT&&(K=n.R32F),k===n.HALF_FLOAT&&(K=n.R16F),k===n.UNSIGNED_BYTE&&(K=n.R8)),w===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.R8UI),k===n.UNSIGNED_SHORT&&(K=n.R16UI),k===n.UNSIGNED_INT&&(K=n.R32UI),k===n.BYTE&&(K=n.R8I),k===n.SHORT&&(K=n.R16I),k===n.INT&&(K=n.R32I)),w===n.RG&&(k===n.FLOAT&&(K=n.RG32F),k===n.HALF_FLOAT&&(K=n.RG16F),k===n.UNSIGNED_BYTE&&(K=n.RG8)),w===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RG8UI),k===n.UNSIGNED_SHORT&&(K=n.RG16UI),k===n.UNSIGNED_INT&&(K=n.RG32UI),k===n.BYTE&&(K=n.RG8I),k===n.SHORT&&(K=n.RG16I),k===n.INT&&(K=n.RG32I)),w===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGB8UI),k===n.UNSIGNED_SHORT&&(K=n.RGB16UI),k===n.UNSIGNED_INT&&(K=n.RGB32UI),k===n.BYTE&&(K=n.RGB8I),k===n.SHORT&&(K=n.RGB16I),k===n.INT&&(K=n.RGB32I)),w===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),k===n.UNSIGNED_INT&&(K=n.RGBA32UI),k===n.BYTE&&(K=n.RGBA8I),k===n.SHORT&&(K=n.RGBA16I),k===n.INT&&(K=n.RGBA32I)),w===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),w===n.RGBA){const xt=et?$r:oe.getTransfer(q);k===n.FLOAT&&(K=n.RGBA32F),k===n.HALF_FLOAT&&(K=n.RGBA16F),k===n.UNSIGNED_BYTE&&(K=xt===pe?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(P,w){let k;return P?w===null||w===Ci||w===cs?k=n.DEPTH24_STENCIL8:w===Gn?k=n.DEPTH32F_STENCIL8:w===ks&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ci||w===cs?k=n.DEPTH_COMPONENT24:w===Gn?k=n.DEPTH_COMPONENT32F:w===ks&&(k=n.DEPTH_COMPONENT16),k}function N(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==_n&&P.minFilter!==Cn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function E(P){const w=P.target;w.removeEventListener("dispose",E),R(w),w.isVideoTexture&&h.delete(w)}function T(P){const w=P.target;w.removeEventListener("dispose",T),M(w)}function R(P){const w=i.get(P);if(w.__webglInit===void 0)return;const k=P.source,q=p.get(k);if(q){const et=q[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(P),Object.keys(q).length===0&&p.delete(k)}i.remove(P)}function b(P){const w=i.get(P);n.deleteTexture(w.__webglTexture);const k=P.source,q=p.get(k);delete q[w.__cacheKey],o.memory.textures--}function M(P){const w=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(w.__webglFramebuffer[q]))for(let et=0;et<w.__webglFramebuffer[q].length;et++)n.deleteFramebuffer(w.__webglFramebuffer[q][et]);else n.deleteFramebuffer(w.__webglFramebuffer[q]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[q])}else{if(Array.isArray(w.__webglFramebuffer))for(let q=0;q<w.__webglFramebuffer.length;q++)n.deleteFramebuffer(w.__webglFramebuffer[q]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let q=0;q<w.__webglColorRenderbuffer.length;q++)w.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[q]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const k=P.textures;for(let q=0,et=k.length;q<et;q++){const K=i.get(k[q]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(k[q])}i.remove(P)}let D=0;function F(){D=0}function U(){const P=D;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function I(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function V(P,w){const k=i.get(P);if(P.isVideoTexture&&_t(P),P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){const q=P.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(k,P,w);return}}e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+w)}function H(P,w){const k=i.get(P);if(P.version>0&&k.__version!==P.version){B(k,P,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+w)}function $(P,w){const k=i.get(P);if(P.version>0&&k.__version!==P.version){B(k,P,w);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+w)}function G(P,w){const k=i.get(P);if(P.version>0&&k.__version!==P.version){Y(k,P,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+w)}const j={[ea]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[na]:n.MIRRORED_REPEAT},Z={[_n]:n.NEAREST,[yd]:n.NEAREST_MIPMAP_NEAREST,[Ks]:n.NEAREST_MIPMAP_LINEAR,[Cn]:n.LINEAR,[io]:n.LINEAR_MIPMAP_NEAREST,[Ti]:n.LINEAR_MIPMAP_LINEAR},ot={[wd]:n.NEVER,[Rd]:n.ALWAYS,[Ed]:n.LESS,[th]:n.LEQUAL,[Td]:n.EQUAL,[Pd]:n.GEQUAL,[Ad]:n.GREATER,[Cd]:n.NOTEQUAL};function ft(P,w){if(w.type===Gn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Cn||w.magFilter===io||w.magFilter===Ks||w.magFilter===Ti||w.minFilter===Cn||w.minFilter===io||w.minFilter===Ks||w.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,j[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,j[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,j[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Z[w.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Z[w.minFilter]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ot[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_n||w.minFilter!==Ks&&w.minFilter!==Ti||w.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function vt(P,w){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",E));const q=w.source;let et=p.get(q);et===void 0&&(et={},p.set(q,et));const K=I(w);if(K!==P.__cacheKey){et[K]===void 0&&(et[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),et[K].usedTimes++;const xt=et[P.__cacheKey];xt!==void 0&&(et[P.__cacheKey].usedTimes--,xt.usedTimes===0&&b(w)),P.__cacheKey=K,P.__webglTexture=et[K].texture}return k}function B(P,w,k){let q=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(q=n.TEXTURE_3D);const et=vt(P,w),K=w.source;e.bindTexture(q,P.__webglTexture,n.TEXTURE0+k);const xt=i.get(K);if(K.version!==xt.__version||et===!0){e.activeTexture(n.TEXTURE0+k);const dt=oe.getPrimaries(oe.workingColorSpace),O=w.colorSpace===li?null:oe.getPrimaries(w.colorSpace),ut=w.colorSpace===li||dt===O?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let rt=x(w.image,!1,s.maxTextureSize);rt=bt(w,rt);const mt=r.convert(w.format,w.colorSpace),wt=r.convert(w.type);let Dt=y(w.internalFormat,mt,wt,w.colorSpace,w.isVideoTexture);ft(q,w);let yt;const Zt=w.mipmaps,Yt=w.isVideoTexture!==!0,se=xt.__version===void 0||et===!0,z=K.dataReady,At=N(w,rt);if(w.isDepthTexture)Dt=_(w.format===hs,w.type),se&&(Yt?e.texStorage2D(n.TEXTURE_2D,1,Dt,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,Dt,rt.width,rt.height,0,mt,wt,null));else if(w.isDataTexture)if(Zt.length>0){Yt&&se&&e.texStorage2D(n.TEXTURE_2D,At,Dt,Zt[0].width,Zt[0].height);for(let nt=0,lt=Zt.length;nt<lt;nt++)yt=Zt[nt],Yt?z&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,yt.width,yt.height,mt,wt,yt.data):e.texImage2D(n.TEXTURE_2D,nt,Dt,yt.width,yt.height,0,mt,wt,yt.data);w.generateMipmaps=!1}else Yt?(se&&e.texStorage2D(n.TEXTURE_2D,At,Dt,rt.width,rt.height),z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,rt.width,rt.height,mt,wt,rt.data)):e.texImage2D(n.TEXTURE_2D,0,Dt,rt.width,rt.height,0,mt,wt,rt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Yt&&se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Dt,Zt[0].width,Zt[0].height,rt.depth);for(let nt=0,lt=Zt.length;nt<lt;nt++)if(yt=Zt[nt],w.format!==vn)if(mt!==null)if(Yt){if(z)if(w.layerUpdates.size>0){const Lt=lc(yt.width,yt.height,w.format,w.type);for(const Ct of w.layerUpdates){const qt=yt.data.subarray(Ct*Lt/yt.data.BYTES_PER_ELEMENT,(Ct+1)*Lt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,Ct,yt.width,yt.height,1,mt,qt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,yt.width,yt.height,rt.depth,mt,yt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,Dt,yt.width,yt.height,rt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,yt.width,yt.height,rt.depth,mt,wt,yt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,Dt,yt.width,yt.height,rt.depth,0,mt,wt,yt.data)}else{Yt&&se&&e.texStorage2D(n.TEXTURE_2D,At,Dt,Zt[0].width,Zt[0].height);for(let nt=0,lt=Zt.length;nt<lt;nt++)yt=Zt[nt],w.format!==vn?mt!==null?Yt?z&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,yt.width,yt.height,mt,yt.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,Dt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?z&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,yt.width,yt.height,mt,wt,yt.data):e.texImage2D(n.TEXTURE_2D,nt,Dt,yt.width,yt.height,0,mt,wt,yt.data)}else if(w.isDataArrayTexture)if(Yt){if(se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Dt,rt.width,rt.height,rt.depth),z)if(w.layerUpdates.size>0){const nt=lc(rt.width,rt.height,w.format,w.type);for(const lt of w.layerUpdates){const Lt=rt.data.subarray(lt*nt/rt.data.BYTES_PER_ELEMENT,(lt+1)*nt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,rt.width,rt.height,1,mt,wt,Lt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,mt,wt,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,rt.width,rt.height,rt.depth,0,mt,wt,rt.data);else if(w.isData3DTexture)Yt?(se&&e.texStorage3D(n.TEXTURE_3D,At,Dt,rt.width,rt.height,rt.depth),z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,mt,wt,rt.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,rt.width,rt.height,rt.depth,0,mt,wt,rt.data);else if(w.isFramebufferTexture){if(se)if(Yt)e.texStorage2D(n.TEXTURE_2D,At,Dt,rt.width,rt.height);else{let nt=rt.width,lt=rt.height;for(let Lt=0;Lt<At;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,Dt,nt,lt,0,mt,wt,null),nt>>=1,lt>>=1}}else if(Zt.length>0){if(Yt&&se){const nt=Nt(Zt[0]);e.texStorage2D(n.TEXTURE_2D,At,Dt,nt.width,nt.height)}for(let nt=0,lt=Zt.length;nt<lt;nt++)yt=Zt[nt],Yt?z&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,mt,wt,yt):e.texImage2D(n.TEXTURE_2D,nt,Dt,mt,wt,yt);w.generateMipmaps=!1}else if(Yt){if(se){const nt=Nt(rt);e.texStorage2D(n.TEXTURE_2D,At,Dt,nt.width,nt.height)}z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,wt,rt)}else e.texImage2D(n.TEXTURE_2D,0,Dt,mt,wt,rt);m(w)&&d(q),xt.__version=K.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Y(P,w,k){if(w.image.length!==6)return;const q=vt(P,w),et=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+k);const K=i.get(et);if(et.version!==K.__version||q===!0){e.activeTexture(n.TEXTURE0+k);const xt=oe.getPrimaries(oe.workingColorSpace),dt=w.colorSpace===li?null:oe.getPrimaries(w.colorSpace),O=w.colorSpace===li||xt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);const ut=w.isCompressedTexture||w.image[0].isCompressedTexture,rt=w.image[0]&&w.image[0].isDataTexture,mt=[];for(let lt=0;lt<6;lt++)!ut&&!rt?mt[lt]=x(w.image[lt],!0,s.maxCubemapSize):mt[lt]=rt?w.image[lt].image:w.image[lt],mt[lt]=bt(w,mt[lt]);const wt=mt[0],Dt=r.convert(w.format,w.colorSpace),yt=r.convert(w.type),Zt=y(w.internalFormat,Dt,yt,w.colorSpace),Yt=w.isVideoTexture!==!0,se=K.__version===void 0||q===!0,z=et.dataReady;let At=N(w,wt);ft(n.TEXTURE_CUBE_MAP,w);let nt;if(ut){Yt&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,Zt,wt.width,wt.height);for(let lt=0;lt<6;lt++){nt=mt[lt].mipmaps;for(let Lt=0;Lt<nt.length;Lt++){const Ct=nt[Lt];w.format!==vn?Dt!==null?Yt?z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt,0,0,Ct.width,Ct.height,Dt,Ct.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt,Zt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt,0,0,Ct.width,Ct.height,Dt,yt,Ct.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt,Zt,Ct.width,Ct.height,0,Dt,yt,Ct.data)}}}else{if(nt=w.mipmaps,Yt&&se){nt.length>0&&At++;const lt=Nt(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,Zt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(rt){Yt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,mt[lt].width,mt[lt].height,Dt,yt,mt[lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Zt,mt[lt].width,mt[lt].height,0,Dt,yt,mt[lt].data);for(let Lt=0;Lt<nt.length;Lt++){const qt=nt[Lt].image[lt].image;Yt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt+1,0,0,qt.width,qt.height,Dt,yt,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt+1,Zt,qt.width,qt.height,0,Dt,yt,qt.data)}}else{Yt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Dt,yt,mt[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Zt,Dt,yt,mt[lt]);for(let Lt=0;Lt<nt.length;Lt++){const Ct=nt[Lt];Yt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt+1,0,0,Dt,yt,Ct.image[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt+1,Zt,Dt,yt,Ct.image[lt])}}}m(w)&&d(n.TEXTURE_CUBE_MAP),K.__version=et.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function tt(P,w,k,q,et,K){const xt=r.convert(k.format,k.colorSpace),dt=r.convert(k.type),O=y(k.internalFormat,xt,dt,k.colorSpace),ut=i.get(w),rt=i.get(k);if(rt.__renderTarget=w,!ut.__hasExternalTextures){const mt=Math.max(1,w.width>>K),wt=Math.max(1,w.height>>K);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,K,O,mt,wt,w.depth,0,xt,dt,null):e.texImage2D(et,K,O,mt,wt,0,xt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Pt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,et,rt.__webglTexture,0,ht(w)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,et,rt.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function it(P,w,k){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){const q=w.depthTexture,et=q&&q.isDepthTexture?q.type:null,K=_(w.stencilBuffer,et),xt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=ht(w);Pt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,K,w.width,w.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,K,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,K,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,P)}else{const q=w.textures;for(let et=0;et<q.length;et++){const K=q[et],xt=r.convert(K.format,K.colorSpace),dt=r.convert(K.type),O=y(K.internalFormat,xt,dt,K.colorSpace),ut=ht(w);k&&Pt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,O,w.width,w.height):Pt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,O,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,O,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function gt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(w.depthTexture);q.__renderTarget=w,(!q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);const et=q.__webglTexture,K=ht(w);if(w.depthTexture.format===ss)Pt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(w.depthTexture.format===hs)Pt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ot(P){const w=i.get(P),k=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const q=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),q){const et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,q.removeEventListener("dispose",et)};q.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=q}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");gt(w.__webglFramebuffer,P)}else if(k){w.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[q]),w.__webglDepthbuffer[q]===void 0)w.__webglDepthbuffer[q]=n.createRenderbuffer(),it(w.__webglDepthbuffer[q],P,!1);else{const et=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,K)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),it(w.__webglDepthbuffer,P,!1);else{const q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(P,w,k){const q=i.get(P);w!==void 0&&tt(q.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Ot(P)}function Bt(P){const w=P.texture,k=i.get(P),q=i.get(w);P.addEventListener("dispose",T);const et=P.textures,K=P.isWebGLCubeRenderTarget===!0,xt=et.length>1;if(xt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=w.version,o.memory.textures++),K){k.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[dt]=[];for(let O=0;O<w.mipmaps.length;O++)k.__webglFramebuffer[dt][O]=n.createFramebuffer()}else k.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let dt=0;dt<w.mipmaps.length;dt++)k.__webglFramebuffer[dt]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(xt)for(let dt=0,O=et.length;dt<O;dt++){const ut=i.get(et[dt]);ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Pt(P)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let dt=0;dt<et.length;dt++){const O=et[dt];k.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[dt]);const ut=r.convert(O.format,O.colorSpace),rt=r.convert(O.type),mt=y(O.internalFormat,ut,rt,O.colorSpace,P.isXRRenderTarget===!0),wt=ht(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,mt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,k.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),it(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),ft(n.TEXTURE_CUBE_MAP,w);for(let dt=0;dt<6;dt++)if(w.mipmaps&&w.mipmaps.length>0)for(let O=0;O<w.mipmaps.length;O++)tt(k.__webglFramebuffer[dt][O],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,O);else tt(k.__webglFramebuffer[dt],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(w)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let dt=0,O=et.length;dt<O;dt++){const ut=et[dt],rt=i.get(ut);e.bindTexture(n.TEXTURE_2D,rt.__webglTexture),ft(n.TEXTURE_2D,ut),tt(k.__webglFramebuffer,P,ut,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,0),m(ut)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,q.__webglTexture),ft(dt,w),w.mipmaps&&w.mipmaps.length>0)for(let O=0;O<w.mipmaps.length;O++)tt(k.__webglFramebuffer[O],P,w,n.COLOR_ATTACHMENT0,dt,O);else tt(k.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,dt,0);m(w)&&d(dt),e.unbindTexture()}P.depthBuffer&&Ot(P)}function st(P){const w=P.textures;for(let k=0,q=w.length;k<q;k++){const et=w[k];if(m(et)){const K=S(P),xt=i.get(et).__webglTexture;e.bindTexture(K,xt),d(K),e.unbindTexture()}}}const ct=[],L=[];function Tt(P){if(P.samples>0){if(Pt(P)===!1){const w=P.textures,k=P.width,q=P.height;let et=n.COLOR_BUFFER_BIT;const K=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(P),dt=w.length>1;if(dt)for(let O=0;O<w.length;O++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let O=0;O<w.length;O++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[O]);const ut=i.get(w[O]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ut,0)}n.blitFramebuffer(0,0,k,q,0,0,k,q,et,n.NEAREST),l===!0&&(ct.length=0,L.length=0,ct.push(n.COLOR_ATTACHMENT0+O),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ct.push(K),L.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let O=0;O<w.length;O++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,xt.__webglColorRenderbuffer[O]);const ut=i.get(w[O]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.TEXTURE_2D,ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ht(P){return Math.min(s.maxSamples,P.samples)}function Pt(P){const w=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _t(P){const w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function bt(P,w){const k=P.colorSpace,q=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==fs&&k!==li&&(oe.getTransfer(k)===pe?(q!==vn||et!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),w}function Nt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=F,this.setTexture2D=V,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=Ft,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Pt}function O0(n,t){function e(i,s=li){let r;const o=oe.getTransfer(s);if(i===Yn)return n.UNSIGNED_BYTE;if(i===Va)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ga)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gc)return n.BYTE;if(i===Wc)return n.SHORT;if(i===ks)return n.UNSIGNED_SHORT;if(i===Ha)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===Gn)return n.FLOAT;if(i===Ws)return n.HALF_FLOAT;if(i===$c)return n.ALPHA;if(i===Yc)return n.RGB;if(i===vn)return n.RGBA;if(i===qc)return n.LUMINANCE;if(i===Zc)return n.LUMINANCE_ALPHA;if(i===ss)return n.DEPTH_COMPONENT;if(i===hs)return n.DEPTH_STENCIL;if(i===Kc)return n.RED;if(i===Wa)return n.RED_INTEGER;if(i===jc)return n.RG;if(i===Xa)return n.RG_INTEGER;if(i===$a)return n.RGBA_INTEGER;if(i===Tr||i===Ar||i===Cr||i===Pr)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ia||i===sa||i===ra||i===oa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ia)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===aa||i===la||i===ca)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===aa||i===la)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ca)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ha||i===da||i===ua||i===fa||i===pa||i===ma||i===ga||i===va||i===_a||i===xa||i===ya||i===Ma||i===Sa||i===ba)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ha)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===da)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ua)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ma)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ga)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===va)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_a)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ya)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ma)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ba)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rr||i===wa||i===Ea)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Rr)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ea)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jc||i===Ta||i===Aa||i===Ca)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Rr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ta)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class F0 extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class $t extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const B0={type:"move"};class Lo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,v=.005;c.inputState.pinching&&p>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(B0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new $t;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const k0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z0=`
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

}`;class H0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new je,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ui({vertexShader:k0,fragmentShader:z0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Rt(new gs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class V0 extends Li{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,v=null;const x=new H0,m=e.getContextAttributes();let d=null,S=null;const y=[],_=[],N=new at;let E=null;const T=new Ze;T.viewport=new ge;const R=new Ze;R.viewport=new ge;const b=[T,R],M=new F0;let D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Y=y[B];return Y===void 0&&(Y=new Lo,y[B]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(B){let Y=y[B];return Y===void 0&&(Y=new Lo,y[B]=Y),Y.getGripSpace()},this.getHand=function(B){let Y=y[B];return Y===void 0&&(Y=new Lo,y[B]=Y),Y.getHandSpace()};function U(B){const Y=_.indexOf(B.inputSource);if(Y===-1)return;const tt=y[Y];tt!==void 0&&(tt.update(B.inputSource,B.frame,c||o),tt.dispatchEvent({type:B.type,data:B.inputSource}))}function I(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",V);for(let B=0;B<y.length;B++){const Y=_[B];Y!==null&&(_[B]=null,y[B].disconnect(Y))}D=null,F=null,x.reset(),t.setRenderTarget(d),f=null,p=null,u=null,s=null,S=null,vt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",I),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){const Y={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new di(f.framebufferWidth,f.framebufferHeight,{format:vn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Y=null,tt=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=m.stencil?hs:ss,tt=m.stencil?cs:Ci);const gt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(gt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new di(p.textureWidth,p.textureHeight,{format:vn,type:Yn,depthTexture:new uh(p.textureWidth,p.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),vt.setContext(s),vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(B){for(let Y=0;Y<B.removed.length;Y++){const tt=B.removed[Y],it=_.indexOf(tt);it>=0&&(_[it]=null,y[it].disconnect(tt))}for(let Y=0;Y<B.added.length;Y++){const tt=B.added[Y];let it=_.indexOf(tt);if(it===-1){for(let Ot=0;Ot<y.length;Ot++)if(Ot>=_.length){_.push(tt),it=Ot;break}else if(_[Ot]===null){_[Ot]=tt,it=Ot;break}if(it===-1)break}const gt=y[it];gt&&gt.connect(tt)}}const H=new C,$=new C;function G(B,Y,tt){H.setFromMatrixPosition(Y.matrixWorld),$.setFromMatrixPosition(tt.matrixWorld);const it=H.distanceTo($),gt=Y.projectionMatrix.elements,Ot=tt.projectionMatrix.elements,Ft=gt[14]/(gt[10]-1),Bt=gt[14]/(gt[10]+1),st=(gt[9]+1)/gt[5],ct=(gt[9]-1)/gt[5],L=(gt[8]-1)/gt[0],Tt=(Ot[8]+1)/Ot[0],ht=Ft*L,Pt=Ft*Tt,_t=it/(-L+Tt),bt=_t*-L;if(Y.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(bt),B.translateZ(_t),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),gt[10]===-1)B.projectionMatrix.copy(Y.projectionMatrix),B.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const Nt=Ft+_t,P=Bt+_t,w=ht-bt,k=Pt+(it-bt),q=st*Bt/P*Nt,et=ct*Bt/P*Nt;B.projectionMatrix.makePerspective(w,k,q,et,Nt,P),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function j(B,Y){Y===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Y.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let Y=B.near,tt=B.far;x.texture!==null&&(x.depthNear>0&&(Y=x.depthNear),x.depthFar>0&&(tt=x.depthFar)),M.near=R.near=T.near=Y,M.far=R.far=T.far=tt,(D!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,F=M.far),T.layers.mask=B.layers.mask|2,R.layers.mask=B.layers.mask|4,M.layers.mask=T.layers.mask|R.layers.mask;const it=B.parent,gt=M.cameras;j(M,it);for(let Ot=0;Ot<gt.length;Ot++)j(gt[Ot],it);gt.length===2?G(M,T,R):M.projectionMatrix.copy(T.projectionMatrix),Z(B,M,it)};function Z(B,Y,tt){tt===null?B.matrix.copy(Y.matrixWorld):(B.matrix.copy(tt.matrixWorld),B.matrix.invert(),B.matrix.multiply(Y.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Y.projectionMatrix),B.projectionMatrixInverse.copy(Y.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Fr*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(B){l=B,p!==null&&(p.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let ot=null;function ft(B,Y){if(h=Y.getViewerPose(c||o),v=Y,h!==null){const tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let it=!1;tt.length!==M.cameras.length&&(M.cameras.length=0,it=!0);for(let Ot=0;Ot<tt.length;Ot++){const Ft=tt[Ot];let Bt=null;if(f!==null)Bt=f.getViewport(Ft);else{const ct=u.getViewSubImage(p,Ft);Bt=ct.viewport,Ot===0&&(t.setRenderTargetTextures(S,ct.colorTexture,p.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(S))}let st=b[Ot];st===void 0&&(st=new Ze,st.layers.enable(Ot),st.viewport=new ge,b[Ot]=st),st.matrix.fromArray(Ft.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Ft.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Ot===0&&(M.matrix.copy(st.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),it===!0&&M.cameras.push(st)}const gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")){const Ot=u.getDepthInformation(tt[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(t,Ot,s.renderState)}}for(let tt=0;tt<y.length;tt++){const it=_[tt],gt=y[tt];it!==null&&gt!==void 0&&gt.update(it,Y,c||o)}ot&&ot(B,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),v=null}const vt=new hh;vt.setAnimationLoop(ft),this.setAnimationLoop=function(B){ot=B},this.dispose=function(){}}}const yi=new Rn,G0=new ve;function W0(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,ah(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,S,y,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),v(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,S,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ke&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ke&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const S=t.get(d),y=S.envMap,_=S.envMapRotation;y&&(m.envMap.value=y,yi.copy(_),yi.x*=-1,yi.y*=-1,yi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),m.envMapRotation.value.setFromMatrix4(G0.makeRotationFromEuler(yi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,S,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*S,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,S){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ke&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){const S=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function X0(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){const _=y.program;i.uniformBlockBinding(S,_)}function c(S,y){let _=s[S.id];_===void 0&&(v(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",m));const N=y.program;i.updateUBOMapping(S,N);const E=t.render.frame;r[S.id]!==E&&(p(S),r[S.id]=E)}function h(S){const y=u();S.__bindingPointIndex=y;const _=n.createBuffer(),N=S.__size,E=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,N,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){const y=s[S.id],_=S.uniforms,N=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,T=_.length;E<T;E++){const R=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,M=R.length;b<M;b++){const D=R[b];if(f(D,E,b,N)===!0){const F=D.__offset,U=Array.isArray(D.value)?D.value:[D.value];let I=0;for(let V=0;V<U.length;V++){const H=U[V],$=x(H);typeof H=="number"||typeof H=="boolean"?(D.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,F+I,D.__data)):H.isMatrix3?(D.__data[0]=H.elements[0],D.__data[1]=H.elements[1],D.__data[2]=H.elements[2],D.__data[3]=0,D.__data[4]=H.elements[3],D.__data[5]=H.elements[4],D.__data[6]=H.elements[5],D.__data[7]=0,D.__data[8]=H.elements[6],D.__data[9]=H.elements[7],D.__data[10]=H.elements[8],D.__data[11]=0):(H.toArray(D.__data,I),I+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,y,_,N){const E=S.value,T=y+"_"+_;if(N[T]===void 0)return typeof E=="number"||typeof E=="boolean"?N[T]=E:N[T]=E.clone(),!0;{const R=N[T];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return N[T]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function v(S){const y=S.uniforms;let _=0;const N=16;for(let T=0,R=y.length;T<R;T++){const b=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,D=b.length;M<D;M++){const F=b[M],U=Array.isArray(F.value)?F.value:[F.value];for(let I=0,V=U.length;I<V;I++){const H=U[I],$=x(H),G=_%N,j=G%$.boundary,Z=G+j;_+=j,Z!==0&&N-Z<$.storage&&(_+=N-Z),F.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=$.storage}}}const E=_%N;return E>0&&(_+=N-E),S.__size=_,S.__cache={},this}function x(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){const y=S.target;y.removeEventListener("dispose",m);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(const S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class $0{constructor(t={}){const{canvas:e=Id(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const v=new Uint32Array(4),x=new Int32Array(4);let m=null,d=null;const S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=Xn,this.toneMappingExposure=1;const _=this;let N=!1,E=0,T=0,R=null,b=-1,M=null;const D=new ge,F=new ge;let U=null;const I=new jt(0);let V=0,H=e.width,$=e.height,G=1,j=null,Z=null;const ot=new ge(0,0,H,$),ft=new ge(0,0,H,$);let vt=!1;const B=new qa;let Y=!1,tt=!1;const it=new ve,gt=new ve,Ot=new C,Ft=new ge,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function ct(){return R===null?G:1}let L=i;function Tt(A,W){return e.getContext(A,W)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${za}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),L===null){const W="webgl2";if(L=Tt(W,A),L===null)throw Tt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ht,Pt,_t,bt,Nt,P,w,k,q,et,K,xt,dt,O,ut,rt,mt,wt,Dt,yt,Zt,Yt,se,z;function At(){ht=new jp(L),ht.init(),Yt=new O0(L,ht),Pt=new Xp(L,ht,t,Yt),_t=new I0(L,ht),Pt.reverseDepthBuffer&&p&&_t.buffers.depth.setReversed(!0),bt=new tm(L),Nt=new _0,P=new U0(L,ht,_t,Nt,Pt,Yt,bt),w=new Yp(_),k=new Kp(_),q=new ou(L),se=new Gp(L,q),et=new Jp(L,q,bt,se),K=new nm(L,et,q,bt),Dt=new em(L,Pt,P),rt=new $p(Nt),xt=new v0(_,w,k,ht,Pt,se,rt),dt=new W0(_,Nt),O=new y0,ut=new T0(ht),wt=new Vp(_,w,k,_t,K,f,l),mt=new D0(_,K,Pt),z=new X0(L,bt,Pt,_t),yt=new Wp(L,ht,bt),Zt=new Qp(L,ht,bt),bt.programs=xt.programs,_.capabilities=Pt,_.extensions=ht,_.properties=Nt,_.renderLists=O,_.shadowMap=mt,_.state=_t,_.info=bt}At();const nt=new V0(_,L);this.xr=nt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const A=ht.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ht.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(H,$,!1))},this.getSize=function(A){return A.set(H,$)},this.setSize=function(A,W,J=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,$=W,e.width=Math.floor(A*G),e.height=Math.floor(W*G),J===!0&&(e.style.width=A+"px",e.style.height=W+"px"),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(H*G,$*G).floor()},this.setDrawingBufferSize=function(A,W,J){H=A,$=W,G=J,e.width=Math.floor(A*J),e.height=Math.floor(W*J),this.setViewport(0,0,A,W)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(ot)},this.setViewport=function(A,W,J,Q){A.isVector4?ot.set(A.x,A.y,A.z,A.w):ot.set(A,W,J,Q),_t.viewport(D.copy(ot).multiplyScalar(G).round())},this.getScissor=function(A){return A.copy(ft)},this.setScissor=function(A,W,J,Q){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,W,J,Q),_t.scissor(F.copy(ft).multiplyScalar(G).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(A){_t.setScissorTest(vt=A)},this.setOpaqueSort=function(A){j=A},this.setTransparentSort=function(A){Z=A},this.getClearColor=function(A){return A.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor.apply(wt,arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha.apply(wt,arguments)},this.clear=function(A=!0,W=!0,J=!0){let Q=0;if(A){let X=!1;if(R!==null){const Mt=R.texture.format;X=Mt===$a||Mt===Xa||Mt===Wa}if(X){const Mt=R.texture.type,Ut=Mt===Yn||Mt===Ci||Mt===ks||Mt===cs||Mt===Va||Mt===Ga,zt=wt.getClearColor(),Ht=wt.getClearAlpha(),Kt=zt.r,te=zt.g,Vt=zt.b;Ut?(v[0]=Kt,v[1]=te,v[2]=Vt,v[3]=Ht,L.clearBufferuiv(L.COLOR,0,v)):(x[0]=Kt,x[1]=te,x[2]=Vt,x[3]=Ht,L.clearBufferiv(L.COLOR,0,x))}else Q|=L.COLOR_BUFFER_BIT}W&&(Q|=L.DEPTH_BUFFER_BIT),J&&(Q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),O.dispose(),ut.dispose(),Nt.dispose(),w.dispose(),k.dispose(),K.dispose(),se.dispose(),z.dispose(),xt.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",he),nt.removeEventListener("sessionend",Jt),_e.stop()};function lt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const A=bt.autoReset,W=mt.enabled,J=mt.autoUpdate,Q=mt.needsUpdate,X=mt.type;At(),bt.autoReset=A,mt.enabled=W,mt.autoUpdate=J,mt.needsUpdate=Q,mt.type=X}function Ct(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function qt(A){const W=A.target;W.removeEventListener("dispose",qt),ye(W)}function ye(A){Te(A),Nt.remove(A)}function Te(A){const W=Nt.get(A).programs;W!==void 0&&(W.forEach(function(J){xt.releaseProgram(J)}),A.isShaderMaterial&&xt.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,J,Q,X,Mt){W===null&&(W=Bt);const Ut=X.isMesh&&X.matrixWorld.determinant()<0,zt=fi(A,W,J,Q,X);_t.setMaterial(Q,Ut);let Ht=J.index,Kt=1;if(Q.wireframe===!0){if(Ht=et.getWireframeAttribute(J),Ht===void 0)return;Kt=2}const te=J.drawRange,Vt=J.attributes.position;let le=te.start*Kt,xe=(te.start+te.count)*Kt;Mt!==null&&(le=Math.max(le,Mt.start*Kt),xe=Math.min(xe,(Mt.start+Mt.count)*Kt)),Ht!==null?(le=Math.max(le,0),xe=Math.min(xe,Ht.count)):Vt!=null&&(le=Math.max(le,0),xe=Math.min(xe,Vt.count));const Se=xe-le;if(Se<0||Se===1/0)return;se.setup(X,Q,zt,J,Ht);let Je,de=yt;if(Ht!==null&&(Je=q.get(Ht),de=Zt,de.setIndex(Je)),X.isMesh)Q.wireframe===!0?(_t.setLineWidth(Q.wireframeLinewidth*ct()),de.setMode(L.LINES)):de.setMode(L.TRIANGLES);else if(X.isLine){let Gt=Q.linewidth;Gt===void 0&&(Gt=1),_t.setLineWidth(Gt*ct()),X.isLineSegments?de.setMode(L.LINES):X.isLineLoop?de.setMode(L.LINE_LOOP):de.setMode(L.LINE_STRIP)}else X.isPoints?de.setMode(L.POINTS):X.isSprite&&de.setMode(L.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)de.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))de.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Gt=X._multiDrawStarts,Ln=X._multiDrawCounts,ue=X._multiDrawCount,dn=Ht?q.get(Ht).bytesPerElement:1,Ii=Nt.get(Q).currentProgram.getUniforms();for(let en=0;en<ue;en++)Ii.setValue(L,"_gl_DrawID",en),de.render(Gt[en]/dn,Ln[en])}else if(X.isInstancedMesh)de.renderInstances(le,Se,X.count);else if(J.isInstancedBufferGeometry){const Gt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ln=Math.min(J.instanceCount,Gt);de.renderInstances(le,Se,Ln)}else de.render(le,Se)};function ae(A,W,J){A.transparent===!0&&A.side===mn&&A.forceSinglePass===!1?(A.side=Ke,A.needsUpdate=!0,yn(A,W,J),A.side=hi,A.needsUpdate=!0,yn(A,W,J),A.side=mn):yn(A,W,J)}this.compile=function(A,W,J=null){J===null&&(J=A),d=ut.get(J),d.init(W),y.push(d),J.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),A!==J&&A.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),d.setupLights();const Q=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Mt=X.material;if(Mt)if(Array.isArray(Mt))for(let Ut=0;Ut<Mt.length;Ut++){const zt=Mt[Ut];ae(zt,J,X),Q.add(zt)}else ae(Mt,J,X),Q.add(Mt)}),y.pop(),d=null,Q},this.compileAsync=function(A,W,J=null){const Q=this.compile(A,W,J);return new Promise(X=>{function Mt(){if(Q.forEach(function(Ut){Nt.get(Ut).currentProgram.isReady()&&Q.delete(Ut)}),Q.size===0){X(A);return}setTimeout(Mt,10)}ht.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let It=null;function Qt(A){It&&It(A)}function he(){_e.stop()}function Jt(){_e.start()}const _e=new hh;_e.setAnimationLoop(Qt),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(A){It=A,nt.setAnimationLoop(A),A===null?_e.stop():_e.start()},nt.addEventListener("sessionstart",he),nt.addEventListener("sessionend",Jt),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(W),W=nt.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,W,R),d=ut.get(A,y.length),d.init(W),y.push(d),gt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),B.setFromProjectionMatrix(gt),tt=this.localClippingEnabled,Y=rt.init(this.clippingPlanes,tt),m=O.get(A,S.length),m.init(),S.push(m),nt.enabled===!0&&nt.isPresenting===!0){const Mt=_.xr.getDepthSensingMesh();Mt!==null&&Xt(Mt,W,-1/0,_.sortObjects)}Xt(A,W,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(j,Z),st=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,st&&wt.addToRenderList(m,A),this.info.render.frame++,Y===!0&&rt.beginShadows();const J=d.state.shadowsArray;mt.render(J,A,W),Y===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=m.opaque,X=m.transmissive;if(d.setupLights(),W.isArrayCamera){const Mt=W.cameras;if(X.length>0)for(let Ut=0,zt=Mt.length;Ut<zt;Ut++){const Ht=Mt[Ut];re(Q,X,A,Ht)}st&&wt.render(A);for(let Ut=0,zt=Mt.length;Ut<zt;Ut++){const Ht=Mt[Ut];Oe(m,A,Ht,Ht.viewport)}}else X.length>0&&re(Q,X,A,W),st&&wt.render(A),Oe(m,A,W);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,W),se.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(d=y[y.length-1],Y===!0&&rt.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Xt(A,W,J,Q){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||B.intersectsSprite(A)){Q&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(gt);const Ut=K.update(A),zt=A.material;zt.visible&&m.push(A,Ut,zt,J,Ft.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||B.intersectsObject(A))){const Ut=K.update(A),zt=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Ft.copy(Ut.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(gt)),Array.isArray(zt)){const Ht=Ut.groups;for(let Kt=0,te=Ht.length;Kt<te;Kt++){const Vt=Ht[Kt],le=zt[Vt.materialIndex];le&&le.visible&&m.push(A,Ut,le,J,Ft.z,Vt)}}else zt.visible&&m.push(A,Ut,zt,J,Ft.z,null)}}const Mt=A.children;for(let Ut=0,zt=Mt.length;Ut<zt;Ut++)Xt(Mt[Ut],W,J,Q)}function Oe(A,W,J,Q){const X=A.opaque,Mt=A.transmissive,Ut=A.transparent;d.setupLightsView(J),Y===!0&&rt.setGlobalState(_.clippingPlanes,J),Q&&_t.viewport(D.copy(Q)),X.length>0&&Me(X,W,J),Mt.length>0&&Me(Mt,W,J),Ut.length>0&&Me(Ut,W,J),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function re(A,W,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Q.id]===void 0&&(d.state.transmissionRenderTarget[Q.id]=new di(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Ws:Yn,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const Mt=d.state.transmissionRenderTarget[Q.id],Ut=Q.viewport||D;Mt.setSize(Ut.z,Ut.w);const zt=_.getRenderTarget();_.setRenderTarget(Mt),_.getClearColor(I),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),st&&wt.render(J);const Ht=_.toneMapping;_.toneMapping=Xn;const Kt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),d.setupLightsView(Q),Y===!0&&rt.setGlobalState(_.clippingPlanes,Q),Me(A,J,Q),P.updateMultisampleRenderTarget(Mt),P.updateRenderTargetMipmap(Mt),ht.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Vt=0,le=W.length;Vt<le;Vt++){const xe=W[Vt],Se=xe.object,Je=xe.geometry,de=xe.material,Gt=xe.group;if(de.side===mn&&Se.layers.test(Q.layers)){const Ln=de.side;de.side=Ke,de.needsUpdate=!0,Ge(Se,J,Q,Je,de,Gt),de.side=Ln,de.needsUpdate=!0,te=!0}}te===!0&&(P.updateMultisampleRenderTarget(Mt),P.updateRenderTargetMipmap(Mt))}_.setRenderTarget(zt),_.setClearColor(I,V),Kt!==void 0&&(Q.viewport=Kt),_.toneMapping=Ht}function Me(A,W,J){const Q=W.isScene===!0?W.overrideMaterial:null;for(let X=0,Mt=A.length;X<Mt;X++){const Ut=A[X],zt=Ut.object,Ht=Ut.geometry,Kt=Q===null?Ut.material:Q,te=Ut.group;zt.layers.test(J.layers)&&Ge(zt,W,J,Ht,Kt,te)}}function Ge(A,W,J,Q,X,Mt){A.onBeforeRender(_,W,J,Q,X,Mt),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(_,W,J,Q,A,Mt),X.transparent===!0&&X.side===mn&&X.forceSinglePass===!1?(X.side=Ke,X.needsUpdate=!0,_.renderBufferDirect(J,W,Q,X,A,Mt),X.side=hi,X.needsUpdate=!0,_.renderBufferDirect(J,W,Q,X,A,Mt),X.side=mn):_.renderBufferDirect(J,W,Q,X,A,Mt),A.onAfterRender(_,W,J,Q,X,Mt)}function yn(A,W,J){W.isScene!==!0&&(W=Bt);const Q=Nt.get(A),X=d.state.lights,Mt=d.state.shadowsArray,Ut=X.state.version,zt=xt.getParameters(A,X.state,Mt,W,J),Ht=xt.getProgramCacheKey(zt);let Kt=Q.programs;Q.environment=A.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(A.isMeshStandardMaterial?k:w).get(A.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Kt===void 0&&(A.addEventListener("dispose",qt),Kt=new Map,Q.programs=Kt);let te=Kt.get(Ht);if(te!==void 0){if(Q.currentProgram===te&&Q.lightsStateVersion===Ut)return xs(A,zt),te}else zt.uniforms=xt.getUniforms(A),A.onBeforeCompile(zt,_),te=xt.acquireProgram(zt,Ht),Kt.set(Ht,te),Q.uniforms=zt.uniforms;const Vt=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Vt.clippingPlanes=rt.uniform),xs(A,zt),Q.needsLights=Mn(A),Q.lightsStateVersion=Ut,Q.needsLights&&(Vt.ambientLightColor.value=X.state.ambient,Vt.lightProbe.value=X.state.probe,Vt.directionalLights.value=X.state.directional,Vt.directionalLightShadows.value=X.state.directionalShadow,Vt.spotLights.value=X.state.spot,Vt.spotLightShadows.value=X.state.spotShadow,Vt.rectAreaLights.value=X.state.rectArea,Vt.ltc_1.value=X.state.rectAreaLTC1,Vt.ltc_2.value=X.state.rectAreaLTC2,Vt.pointLights.value=X.state.point,Vt.pointLightShadows.value=X.state.pointShadow,Vt.hemisphereLights.value=X.state.hemi,Vt.directionalShadowMap.value=X.state.directionalShadowMap,Vt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Vt.spotShadowMap.value=X.state.spotShadowMap,Vt.spotLightMatrix.value=X.state.spotLightMatrix,Vt.spotLightMap.value=X.state.spotLightMap,Vt.pointShadowMap.value=X.state.pointShadowMap,Vt.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=te,Q.uniformsList=null,te}function qs(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=Lr.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function xs(A,W){const J=Nt.get(A);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function fi(A,W,J,Q,X){W.isScene!==!0&&(W=Bt),P.resetTextureUnits();const Mt=W.fog,Ut=Q.isMeshStandardMaterial?W.environment:null,zt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:fs,Ht=(Q.isMeshStandardMaterial?k:w).get(Q.envMap||Ut),Kt=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,te=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Vt=!!J.morphAttributes.position,le=!!J.morphAttributes.normal,xe=!!J.morphAttributes.color;let Se=Xn;Q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Se=_.toneMapping);const Je=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,de=Je!==void 0?Je.length:0,Gt=Nt.get(Q),Ln=d.state.lights;if(Y===!0&&(tt===!0||A!==M)){const on=A===M&&Q.id===b;rt.setState(Q,A,on)}let ue=!1;Q.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Ln.state.version||Gt.outputColorSpace!==zt||X.isBatchedMesh&&Gt.batching===!1||!X.isBatchedMesh&&Gt.batching===!0||X.isBatchedMesh&&Gt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Gt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Gt.instancing===!1||!X.isInstancedMesh&&Gt.instancing===!0||X.isSkinnedMesh&&Gt.skinning===!1||!X.isSkinnedMesh&&Gt.skinning===!0||X.isInstancedMesh&&Gt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Gt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Gt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Gt.instancingMorph===!1&&X.morphTexture!==null||Gt.envMap!==Ht||Q.fog===!0&&Gt.fog!==Mt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==rt.numPlanes||Gt.numIntersection!==rt.numIntersection)||Gt.vertexAlphas!==Kt||Gt.vertexTangents!==te||Gt.morphTargets!==Vt||Gt.morphNormals!==le||Gt.morphColors!==xe||Gt.toneMapping!==Se||Gt.morphTargetsCount!==de)&&(ue=!0):(ue=!0,Gt.__version=Q.version);let dn=Gt.currentProgram;ue===!0&&(dn=yn(Q,W,X));let Ii=!1,en=!1,ys=!1;const be=dn.getUniforms(),Sn=Gt.uniforms;if(_t.useProgram(dn.program)&&(Ii=!0,en=!0,ys=!0),Q.id!==b&&(b=Q.id,en=!0),Ii||M!==A){_t.buffers.depth.getReversed()?(it.copy(A.projectionMatrix),Ud(it),Od(it),be.setValue(L,"projectionMatrix",it)):be.setValue(L,"projectionMatrix",A.projectionMatrix),be.setValue(L,"viewMatrix",A.matrixWorldInverse);const jn=be.map.cameraPosition;jn!==void 0&&jn.setValue(L,Ot.setFromMatrixPosition(A.matrixWorld)),Pt.logarithmicDepthBuffer&&be.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&be.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,en=!0,ys=!0)}if(X.isSkinnedMesh){be.setOptional(L,X,"bindMatrix"),be.setOptional(L,X,"bindMatrixInverse");const on=X.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),be.setValue(L,"boneTexture",on.boneTexture,P))}X.isBatchedMesh&&(be.setOptional(L,X,"batchingTexture"),be.setValue(L,"batchingTexture",X._matricesTexture,P),be.setOptional(L,X,"batchingIdTexture"),be.setValue(L,"batchingIdTexture",X._indirectTexture,P),be.setOptional(L,X,"batchingColorTexture"),X._colorsTexture!==null&&be.setValue(L,"batchingColorTexture",X._colorsTexture,P));const Ms=J.morphAttributes;if((Ms.position!==void 0||Ms.normal!==void 0||Ms.color!==void 0)&&Dt.update(X,J,dn),(en||Gt.receiveShadow!==X.receiveShadow)&&(Gt.receiveShadow=X.receiveShadow,be.setValue(L,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Sn.envMap.value=Ht,Sn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&W.environment!==null&&(Sn.envMapIntensity.value=W.environmentIntensity),en&&(be.setValue(L,"toneMappingExposure",_.toneMappingExposure),Gt.needsLights&&to(Sn,ys),Mt&&Q.fog===!0&&dt.refreshFogUniforms(Sn,Mt),dt.refreshMaterialUniforms(Sn,Q,G,$,d.state.transmissionRenderTarget[A.id]),Lr.upload(L,qs(Gt),Sn,P)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Lr.upload(L,qs(Gt),Sn,P),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&be.setValue(L,"center",X.center),be.setValue(L,"modelViewMatrix",X.modelViewMatrix),be.setValue(L,"normalMatrix",X.normalMatrix),be.setValue(L,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const on=Q.uniformsGroups;for(let jn=0,Jn=on.length;jn<Jn;jn++){const ll=on[jn];z.update(ll,dn),z.bind(ll,dn)}}return dn}function to(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function Mn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,W,J){Nt.get(A.texture).__webglTexture=W,Nt.get(A.depthTexture).__webglTexture=J;const Q=Nt.get(A);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=J===void 0,Q.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,W){const J=Nt.get(A);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,J=0){R=A,E=W,T=J;let Q=!0,X=null,Mt=!1,Ut=!1;if(A){const Ht=Nt.get(A);if(Ht.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(L.FRAMEBUFFER,null),Q=!1;else if(Ht.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(Ht.__hasExternalTextures)P.rebindTextures(A,Nt.get(A.texture).__webglTexture,Nt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Vt=A.depthTexture;if(Ht.__boundDepthTexture!==Vt){if(Vt!==null&&Nt.has(Vt)&&(A.width!==Vt.image.width||A.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}const Kt=A.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Ut=!0);const te=Nt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(te[W])?X=te[W][J]:X=te[W],Mt=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?X=Nt.get(A).__webglMultisampledFramebuffer:Array.isArray(te)?X=te[J]:X=te,D.copy(A.viewport),F.copy(A.scissor),U=A.scissorTest}else D.copy(ot).multiplyScalar(G).floor(),F.copy(ft).multiplyScalar(G).floor(),U=vt;if(_t.bindFramebuffer(L.FRAMEBUFFER,X)&&Q&&_t.drawBuffers(A,X),_t.viewport(D),_t.scissor(F),_t.setScissorTest(U),Mt){const Ht=Nt.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ht.__webglTexture,J)}else if(Ut){const Ht=Nt.get(A.texture),Kt=W||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ht.__webglTexture,J||0,Kt)}b=-1},this.readRenderTargetPixels=function(A,W,J,Q,X,Mt,Ut){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(zt=zt[Ut]),zt){_t.bindFramebuffer(L.FRAMEBUFFER,zt);try{const Ht=A.texture,Kt=Ht.format,te=Ht.type;if(!Pt.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-Q&&J>=0&&J<=A.height-X&&L.readPixels(W,J,Q,X,Yt.convert(Kt),Yt.convert(te),Mt)}finally{const Ht=R!==null?Nt.get(R).__webglFramebuffer:null;_t.bindFramebuffer(L.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(A,W,J,Q,X,Mt,Ut){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(zt=zt[Ut]),zt){const Ht=A.texture,Kt=Ht.format,te=Ht.type;if(!Pt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=A.width-Q&&J>=0&&J<=A.height-X){_t.bindFramebuffer(L.FRAMEBUFFER,zt);const Vt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Vt),L.bufferData(L.PIXEL_PACK_BUFFER,Mt.byteLength,L.STREAM_READ),L.readPixels(W,J,Q,X,Yt.convert(Kt),Yt.convert(te),0);const le=R!==null?Nt.get(R).__webglFramebuffer:null;_t.bindFramebuffer(L.FRAMEBUFFER,le);const xe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Nd(L,xe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Vt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Mt),L.deleteBuffer(Vt),L.deleteSync(xe),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,W=null,J=0){A.isTexture!==!0&&(Is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,A=arguments[1]);const Q=Math.pow(2,-J),X=Math.floor(A.image.width*Q),Mt=Math.floor(A.image.height*Q),Ut=W!==null?W.x:0,zt=W!==null?W.y:0;P.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,J,0,0,Ut,zt,X,Mt),_t.unbindTexture()},this.copyTextureToTexture=function(A,W,J=null,Q=null,X=0){A.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,A=arguments[1],W=arguments[2],X=arguments[3]||0,J=null);let Mt,Ut,zt,Ht,Kt,te,Vt,le,xe;const Se=A.isCompressedTexture?A.mipmaps[X]:A.image;J!==null?(Mt=J.max.x-J.min.x,Ut=J.max.y-J.min.y,zt=J.isBox3?J.max.z-J.min.z:1,Ht=J.min.x,Kt=J.min.y,te=J.isBox3?J.min.z:0):(Mt=Se.width,Ut=Se.height,zt=Se.depth||1,Ht=0,Kt=0,te=0),Q!==null?(Vt=Q.x,le=Q.y,xe=Q.z):(Vt=0,le=0,xe=0);const Je=Yt.convert(W.format),de=Yt.convert(W.type);let Gt;W.isData3DTexture?(P.setTexture3D(W,0),Gt=L.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(P.setTexture2DArray(W,0),Gt=L.TEXTURE_2D_ARRAY):(P.setTexture2D(W,0),Gt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment);const Ln=L.getParameter(L.UNPACK_ROW_LENGTH),ue=L.getParameter(L.UNPACK_IMAGE_HEIGHT),dn=L.getParameter(L.UNPACK_SKIP_PIXELS),Ii=L.getParameter(L.UNPACK_SKIP_ROWS),en=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Se.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Se.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ht),L.pixelStorei(L.UNPACK_SKIP_ROWS,Kt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,te);const ys=A.isDataArrayTexture||A.isData3DTexture,be=W.isDataArrayTexture||W.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const Sn=Nt.get(A),Ms=Nt.get(W),on=Nt.get(Sn.__renderTarget),jn=Nt.get(Ms.__renderTarget);_t.bindFramebuffer(L.READ_FRAMEBUFFER,on.__webglFramebuffer),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let Jn=0;Jn<zt;Jn++)ys&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Nt.get(A).__webglTexture,X,te+Jn),A.isDepthTexture?(be&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Nt.get(W).__webglTexture,X,xe+Jn),L.blitFramebuffer(Ht,Kt,Mt,Ut,Vt,le,Mt,Ut,L.DEPTH_BUFFER_BIT,L.NEAREST)):be?L.copyTexSubImage3D(Gt,X,Vt,le,xe+Jn,Ht,Kt,Mt,Ut):L.copyTexSubImage2D(Gt,X,Vt,le,xe+Jn,Ht,Kt,Mt,Ut);_t.bindFramebuffer(L.READ_FRAMEBUFFER,null),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else be?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Gt,X,Vt,le,xe,Mt,Ut,zt,Je,de,Se.data):W.isCompressedArrayTexture?L.compressedTexSubImage3D(Gt,X,Vt,le,xe,Mt,Ut,zt,Je,Se.data):L.texSubImage3D(Gt,X,Vt,le,xe,Mt,Ut,zt,Je,de,Se):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,X,Vt,le,Mt,Ut,Je,de,Se.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,X,Vt,le,Se.width,Se.height,Je,Se.data):L.texSubImage2D(L.TEXTURE_2D,X,Vt,le,Mt,Ut,Je,de,Se);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ln),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ue),L.pixelStorei(L.UNPACK_SKIP_PIXELS,dn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ii),L.pixelStorei(L.UNPACK_SKIP_IMAGES,en),X===0&&W.generateMipmaps&&L.generateMipmap(Gt),_t.unbindTexture()},this.copyTextureToTexture3D=function(A,W,J=null,Q=null,X=0){return A.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,Q=arguments[1]||null,A=arguments[2],W=arguments[3],X=arguments[4]||0),Is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,W,J,Q,X)},this.initRenderTarget=function(A){Nt.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),_t.unbindTexture()},this.resetState=function(){E=0,T=0,R=null,_t.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}class Ka{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=i}clone(){return new Ka(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class vh extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class _h extends ms{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const kr=new C,zr=new C,cc=new ve,Cs=new Xs,vr=new Yr,Io=new C,hc=new C;class Y0 extends Ee{constructor(t=new Ve,e=new _h){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)kr.fromBufferAttribute(e,s-1),zr.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=kr.distanceTo(zr);t.setAttribute("lineDistance",new ce(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vr.copy(i.boundingSphere),vr.applyMatrix4(s),vr.radius+=r,t.ray.intersectsSphere(vr)===!1)return;cc.copy(s).invert(),Cs.copy(t.ray).applyMatrix4(cc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){const f=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let x=f,m=v-1;x<m;x+=c){const d=h.getX(x),S=h.getX(x+1),y=_r(this,t,Cs,l,d,S);y&&e.push(y)}if(this.isLineLoop){const x=h.getX(v-1),m=h.getX(f),d=_r(this,t,Cs,l,x,m);d&&e.push(d)}}else{const f=Math.max(0,o.start),v=Math.min(p.count,o.start+o.count);for(let x=f,m=v-1;x<m;x+=c){const d=_r(this,t,Cs,l,x,x+1);d&&e.push(d)}if(this.isLineLoop){const x=_r(this,t,Cs,l,v-1,f);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function _r(n,t,e,i,s,r){const o=n.geometry.attributes.position;if(kr.fromBufferAttribute(o,s),zr.fromBufferAttribute(o,r),e.distanceSqToSegment(kr,zr,Io,hc)>i)return;Io.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Io);if(!(l<t.near||l>t.far))return{distance:l,point:hc.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const dc=new C,uc=new C;class q0 extends Y0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)dc.fromBufferAttribute(e,s),uc.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+dc.distanceTo(uc);t.setAttribute("lineDistance",new ce(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _s extends je{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],p=i[s+1]-h,f=(o-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new at:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new C,s=[],r=[],o=[],a=new C,l=new ve;for(let f=0;f<=t;f++){const v=f/t;s[f]=this.getTangentAt(v,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Ie(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,v))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ie(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],f*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ja extends Dn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Z0 extends ja{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ja(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,f*=h,s(o,a,p,f)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const xr=new C,No=new Ja,Uo=new Ja,Oo=new Ja;class xh extends Dn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new C){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(xr.subVectors(s[0],s[1]).add(s[0]),c=xr);const u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);x<1e-4&&(x=1),v<1e-4&&(v=x),m<1e-4&&(m=x),No.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,v,x,m),Uo.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,v,x,m),Oo.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,v,x,m)}else this.curveType==="catmullrom"&&(No.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Uo.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Oo.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return i.set(No.calc(l),Uo.calc(l),Oo.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function fc(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function K0(n,t){const e=1-n;return e*e*t}function j0(n,t){return 2*(1-n)*n*t}function J0(n,t){return n*n*t}function Os(n,t,e,i){return K0(n,t)+j0(n,e)+J0(n,i)}function Q0(n,t){const e=1-n;return e*e*e*t}function tg(n,t){const e=1-n;return 3*e*e*n*t}function eg(n,t){return 3*(1-n)*n*n*t}function ng(n,t){return n*n*n*t}function Fs(n,t,e,i,s){return Q0(n,t)+tg(n,e)+eg(n,i)+ng(n,s)}class yh extends Dn{constructor(t=new at,e=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new at){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fs(t,s.x,r.x,o.x,a.x),Fs(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ig extends Dn{constructor(t=new C,e=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new C){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fs(t,s.x,r.x,o.x,a.x),Fs(t,s.y,r.y,o.y,a.y),Fs(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Mh extends Dn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Da extends Dn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sh extends Dn{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Os(t,s.x,r.x,o.x),Os(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qa extends Dn{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Os(t,s.x,r.x,o.x),Os(t,s.y,r.y,o.y),Os(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bh extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(fc(a,l.x,c.x,h.x,u.x),fc(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new at().fromArray(s))}return this}}var Hr=Object.freeze({__proto__:null,ArcCurve:Z0,CatmullRomCurve3:xh,CubicBezierCurve:yh,CubicBezierCurve3:ig,EllipseCurve:ja,LineCurve:Mh,LineCurve3:Da,QuadraticBezierCurve:Sh,QuadraticBezierCurve3:Qa,SplineCurve:bh});class wh extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hr[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Hr[s.type]().fromJSON(s))}return this}}class pc extends wh{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Mh(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Sh(this.currentPoint.clone(),new at(t,e),new at(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new yh(this.currentPoint.clone(),new at(t,e),new at(i,s),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new bh(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new ja(t,e,i,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Zr extends Ve{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ie(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new C,p=new at,f=new C,v=new C,x=new C;let m=0,d=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,d=t[S+1].y-t[S].y,f.x=d*1,f.y=-m,f.z=d*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[S+1].x-t[S].x,d=t[S+1].y-t[S].y,f.x=d*1,f.y=-m,f.z=d*0,v.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(v)}for(let S=0;S<=e;S++){const y=i+S*h*s,_=Math.sin(y),N=Math.cos(y);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*_,u.y=t[E].y,u.z=t[E].x*N,o.push(u.x,u.y,u.z),p.x=S/e,p.y=E/(t.length-1),a.push(p.x,p.y);const T=l[3*E+0]*_,R=l[3*E+1],b=l[3*E+0]*N;c.push(T,R,b)}}for(let S=0;S<e;S++)for(let y=0;y<t.length-1;y++){const _=y+S*t.length,N=_,E=_+t.length,T=_+t.length+1,R=_+1;r.push(N,E,R),r.push(T,R,E)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zr(t.points,t.segments,t.phiStart,t.phiLength)}}class Kr extends Ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new C,h=new at;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){const f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class xn extends Ve{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],p=[],f=[];let v=0;const x=[],m=i/2;let d=0;S(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(p,3)),this.setAttribute("uv",new ce(f,2));function S(){const _=new C,N=new C;let E=0;const T=(e-t)/i;for(let R=0;R<=r;R++){const b=[],M=R/r,D=M*(e-t)+t;for(let F=0;F<=s;F++){const U=F/s,I=U*l+a,V=Math.sin(I),H=Math.cos(I);N.x=D*V,N.y=-M*i+m,N.z=D*H,u.push(N.x,N.y,N.z),_.set(V,T,H).normalize(),p.push(_.x,_.y,_.z),f.push(U,1-M),b.push(v++)}x.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){const M=x[b][R],D=x[b+1][R],F=x[b+1][R+1],U=x[b][R+1];(t>0||b!==0)&&(h.push(M,D,U),E+=3),(e>0||b!==r-1)&&(h.push(D,F,U),E+=3)}c.addGroup(d,E,0),d+=E}function y(_){const N=v,E=new at,T=new C;let R=0;const b=_===!0?t:e,M=_===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*M,0),p.push(0,M,0),f.push(.5,.5),v++;const D=v;for(let F=0;F<=s;F++){const I=F/s*l+a,V=Math.cos(I),H=Math.sin(I);T.x=b*H,T.y=m*M,T.z=b*V,u.push(T.x,T.y,T.z),p.push(0,M,0),E.x=V*.5+.5,E.y=H*.5*M+.5,f.push(E.x,E.y),v++}for(let F=0;F<s;F++){const U=N+F,I=D+F;_===!0?h.push(I,I+1,U):h.push(I+1,I,U),R+=3}c.addGroup(d,R,_===!0?1:2),d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class jr extends xn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new jr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tl extends pc{constructor(t){super(t),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new pc().fromJSON(s))}return this}}const sg={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Eh(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,p,f;if(i&&(r=cg(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let v=e;v<s;v+=e)u=n[v],p=n[v+1],u<a&&(a=u),p<l&&(l=p),u>c&&(c=u),p>h&&(h=p);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return zs(r,o,e,a,l,f,0),o}};function Eh(n,t,e,i,s){let r,o;if(s===yg(n,t,e,i)>0)for(r=t;r<e;r+=i)o=mc(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=mc(r,n[r],n[r+1],o);return o&&Jr(o,o.next)&&(Vs(o),o=o.next),o}function Pi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Jr(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Vs(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function zs(n,t,e,i,s,r,o){if(!n)return;!o&&r&&pg(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?og(n,i,s,r):rg(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Vs(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=ag(Pi(n),t,e),zs(n,t,e,i,s,r,2)):o===2&&lg(n,t,e,i,s,r):zs(Pi(n),t,e,i,s,r,1);break}}}function rg(n){const t=n.prev,e=n,i=n.next;if(Ce(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,p=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let v=i.next;for(;v!==t;){if(v.x>=h&&v.x<=p&&v.y>=u&&v.y<=f&&ts(s,a,r,l,o,c,v.x,v.y)&&Ce(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function og(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Ce(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,p=o.y,f=a<l?a<c?a:c:l<c?l:c,v=h<u?h<p?h:p:u<p?u:p,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>p?h:p:u>p?u:p,d=La(f,v,t,e,i),S=La(x,m,t,e,i);let y=n.prevZ,_=n.nextZ;for(;y&&y.z>=d&&_&&_.z<=S;){if(y.x>=f&&y.x<=x&&y.y>=v&&y.y<=m&&y!==s&&y!==o&&ts(a,h,l,u,c,p,y.x,y.y)&&Ce(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=v&&_.y<=m&&_!==s&&_!==o&&ts(a,h,l,u,c,p,_.x,_.y)&&Ce(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=f&&y.x<=x&&y.y>=v&&y.y<=m&&y!==s&&y!==o&&ts(a,h,l,u,c,p,y.x,y.y)&&Ce(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=S;){if(_.x>=f&&_.x<=x&&_.y>=v&&_.y<=m&&_!==s&&_!==o&&ts(a,h,l,u,c,p,_.x,_.y)&&Ce(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ag(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!Jr(s,r)&&Th(s,i,i.next,r)&&Hs(s,r)&&Hs(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Vs(i),Vs(i.next),i=n=r),i=i.next}while(i!==n);return Pi(i)}function lg(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vg(o,a)){let l=Ah(o,a);o=Pi(o,o.next),l=Pi(l,l.next),zs(o,t,e,i,s,r,0),zs(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function cg(n,t,e,i){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Eh(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(gg(c));for(s.sort(hg),r=0;r<s.length;r++)e=dg(s[r],e);return e}function hg(n,t){return n.x-t.x}function dg(n,t){const e=ug(n,t);if(!e)return t;const i=Ah(e,n);return Pi(i,i.next),Pi(e,e.next)}function ug(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>i&&(i=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ts(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Hs(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&fg(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function fg(n,t){return Ce(n.prev,n,t.prev)<0&&Ce(t.next,n,n.next)<0}function pg(n,t,e,i){let s=n;do s.z===0&&(s.z=La(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,mg(s)}function mg(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function La(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function gg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ts(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function vg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!_g(n,t)&&(Hs(n,t)&&Hs(t,n)&&xg(n,t)&&(Ce(n.prev,n,t.prev)||Ce(n,t.prev,t))||Jr(n,t)&&Ce(n.prev,n,n.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Jr(n,t){return n.x===t.x&&n.y===t.y}function Th(n,t,e,i){const s=Mr(Ce(n,t,e)),r=Mr(Ce(n,t,i)),o=Mr(Ce(e,i,n)),a=Mr(Ce(e,i,t));return!!(s!==r&&o!==a||s===0&&yr(n,e,t)||r===0&&yr(n,i,t)||o===0&&yr(e,n,i)||a===0&&yr(e,t,i))}function yr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Mr(n){return n>0?1:n<0?-1:0}function _g(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Th(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Hs(n,t){return Ce(n.prev,n,n.next)<0?Ce(n,t,n.next)>=0&&Ce(n,n.prev,t)>=0:Ce(n,t,n.prev)<0||Ce(n,n.next,t)<0}function xg(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ah(n,t){const e=new Ia(n.i,n.x,n.y),i=new Ia(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function mc(n,t,e,i){const s=new Ia(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Vs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ia(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function yg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class Bs{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Bs.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];gc(t),vc(i,t);let o=t.length;e.forEach(gc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,vc(i,e[l]);const a=sg.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function gc(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function vc(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class $s extends Ve{constructor(t=new tl([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Mg;let y,_=!1,N,E,T,R;d&&(y=d.getSpacedPoints(h),_=!0,p=!1,N=d.computeFrenetFrames(h,!1),E=new C,T=new C,R=new C),p||(m=0,f=0,v=0,x=0);const b=a.extractPoints(c);let M=b.shape;const D=b.holes;if(!Bs.isClockWise(M)){M=M.reverse();for(let st=0,ct=D.length;st<ct;st++){const L=D[st];Bs.isClockWise(L)&&(D[st]=L.reverse())}}const U=Bs.triangulateShape(M,D),I=M;for(let st=0,ct=D.length;st<ct;st++){const L=D[st];M=M.concat(L)}function V(st,ct,L){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(ct,L)}const H=M.length,$=U.length;function G(st,ct,L){let Tt,ht,Pt;const _t=st.x-ct.x,bt=st.y-ct.y,Nt=L.x-st.x,P=L.y-st.y,w=_t*_t+bt*bt,k=_t*P-bt*Nt;if(Math.abs(k)>Number.EPSILON){const q=Math.sqrt(w),et=Math.sqrt(Nt*Nt+P*P),K=ct.x-bt/q,xt=ct.y+_t/q,dt=L.x-P/et,O=L.y+Nt/et,ut=((dt-K)*P-(O-xt)*Nt)/(_t*P-bt*Nt);Tt=K+_t*ut-st.x,ht=xt+bt*ut-st.y;const rt=Tt*Tt+ht*ht;if(rt<=2)return new at(Tt,ht);Pt=Math.sqrt(rt/2)}else{let q=!1;_t>Number.EPSILON?Nt>Number.EPSILON&&(q=!0):_t<-Number.EPSILON?Nt<-Number.EPSILON&&(q=!0):Math.sign(bt)===Math.sign(P)&&(q=!0),q?(Tt=-bt,ht=_t,Pt=Math.sqrt(w)):(Tt=_t,ht=bt,Pt=Math.sqrt(w/2))}return new at(Tt/Pt,ht/Pt)}const j=[];for(let st=0,ct=I.length,L=ct-1,Tt=st+1;st<ct;st++,L++,Tt++)L===ct&&(L=0),Tt===ct&&(Tt=0),j[st]=G(I[st],I[L],I[Tt]);const Z=[];let ot,ft=j.concat();for(let st=0,ct=D.length;st<ct;st++){const L=D[st];ot=[];for(let Tt=0,ht=L.length,Pt=ht-1,_t=Tt+1;Tt<ht;Tt++,Pt++,_t++)Pt===ht&&(Pt=0),_t===ht&&(_t=0),ot[Tt]=G(L[Tt],L[Pt],L[_t]);Z.push(ot),ft=ft.concat(ot)}for(let st=0;st<m;st++){const ct=st/m,L=f*Math.cos(ct*Math.PI/2),Tt=v*Math.sin(ct*Math.PI/2)+x;for(let ht=0,Pt=I.length;ht<Pt;ht++){const _t=V(I[ht],j[ht],Tt);it(_t.x,_t.y,-L)}for(let ht=0,Pt=D.length;ht<Pt;ht++){const _t=D[ht];ot=Z[ht];for(let bt=0,Nt=_t.length;bt<Nt;bt++){const P=V(_t[bt],ot[bt],Tt);it(P.x,P.y,-L)}}}const vt=v+x;for(let st=0;st<H;st++){const ct=p?V(M[st],ft[st],vt):M[st];_?(T.copy(N.normals[0]).multiplyScalar(ct.x),E.copy(N.binormals[0]).multiplyScalar(ct.y),R.copy(y[0]).add(T).add(E),it(R.x,R.y,R.z)):it(ct.x,ct.y,0)}for(let st=1;st<=h;st++)for(let ct=0;ct<H;ct++){const L=p?V(M[ct],ft[ct],vt):M[ct];_?(T.copy(N.normals[st]).multiplyScalar(L.x),E.copy(N.binormals[st]).multiplyScalar(L.y),R.copy(y[st]).add(T).add(E),it(R.x,R.y,R.z)):it(L.x,L.y,u/h*st)}for(let st=m-1;st>=0;st--){const ct=st/m,L=f*Math.cos(ct*Math.PI/2),Tt=v*Math.sin(ct*Math.PI/2)+x;for(let ht=0,Pt=I.length;ht<Pt;ht++){const _t=V(I[ht],j[ht],Tt);it(_t.x,_t.y,u+L)}for(let ht=0,Pt=D.length;ht<Pt;ht++){const _t=D[ht];ot=Z[ht];for(let bt=0,Nt=_t.length;bt<Nt;bt++){const P=V(_t[bt],ot[bt],Tt);_?it(P.x,P.y+y[h-1].y,y[h-1].x+L):it(P.x,P.y,u+L)}}}B(),Y();function B(){const st=s.length/3;if(p){let ct=0,L=H*ct;for(let Tt=0;Tt<$;Tt++){const ht=U[Tt];gt(ht[2]+L,ht[1]+L,ht[0]+L)}ct=h+m*2,L=H*ct;for(let Tt=0;Tt<$;Tt++){const ht=U[Tt];gt(ht[0]+L,ht[1]+L,ht[2]+L)}}else{for(let ct=0;ct<$;ct++){const L=U[ct];gt(L[2],L[1],L[0])}for(let ct=0;ct<$;ct++){const L=U[ct];gt(L[0]+H*h,L[1]+H*h,L[2]+H*h)}}i.addGroup(st,s.length/3-st,0)}function Y(){const st=s.length/3;let ct=0;tt(I,ct),ct+=I.length;for(let L=0,Tt=D.length;L<Tt;L++){const ht=D[L];tt(ht,ct),ct+=ht.length}i.addGroup(st,s.length/3-st,1)}function tt(st,ct){let L=st.length;for(;--L>=0;){const Tt=L;let ht=L-1;ht<0&&(ht=st.length-1);for(let Pt=0,_t=h+m*2;Pt<_t;Pt++){const bt=H*Pt,Nt=H*(Pt+1),P=ct+Tt+bt,w=ct+ht+bt,k=ct+ht+Nt,q=ct+Tt+Nt;Ot(P,w,k,q)}}}function it(st,ct,L){l.push(st),l.push(ct),l.push(L)}function gt(st,ct,L){Ft(st),Ft(ct),Ft(L);const Tt=s.length/3,ht=S.generateTopUV(i,s,Tt-3,Tt-2,Tt-1);Bt(ht[0]),Bt(ht[1]),Bt(ht[2])}function Ot(st,ct,L,Tt){Ft(st),Ft(ct),Ft(Tt),Ft(ct),Ft(L),Ft(Tt);const ht=s.length/3,Pt=S.generateSideWallUV(i,s,ht-6,ht-3,ht-2,ht-1);Bt(Pt[0]),Bt(Pt[1]),Bt(Pt[3]),Bt(Pt[1]),Bt(Pt[2]),Bt(Pt[3])}function Ft(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function Bt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Sg(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Hr[s.type]().fromJSON(s)),new $s(i,t.options)}}const Mg={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new at(r,o),new at(a,l),new at(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],p=t[s*3],f=t[s*3+1],v=t[s*3+2],x=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-u),new at(p,1-v),new at(x,1-d)]:[new at(a,1-l),new at(h,1-u),new at(f,1-v),new at(m,1-d)]}};function Sg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ai extends Ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new C,p=new C,f=[],v=[],x=[],m=[];for(let d=0;d<=i;d++){const S=[],y=d/i;let _=0;d===0&&o===0?_=.5/e:d===i&&l===Math.PI&&(_=-.5/e);for(let N=0;N<=e;N++){const E=N/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+y*a),v.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),m.push(E+_,1-y),S.push(c++)}h.push(S)}for(let d=0;d<i;d++)for(let S=0;S<e;S++){const y=h[d][S+1],_=h[d][S],N=h[d+1][S],E=h[d+1][S+1];(d!==0||o>0)&&f.push(y,_,E),(d!==i-1||l<Math.PI)&&f.push(_,N,E)}this.setIndex(f),this.setAttribute("position",new ce(v,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ai(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Gs extends Ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new C,u=new C,p=new C;for(let f=0;f<=i;f++)for(let v=0;v<=s;v++){const x=v/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(v/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let v=1;v<=s;v++){const x=(s+1)*f+v-1,m=(s+1)*(f-1)+v-1,d=(s+1)*(f-1)+v,S=(s+1)*f+v;o.push(x,m,S),o.push(m,d,S)}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Vr extends Ve{constructor(t=new Qa(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new C,l=new C,c=new at;let h=new C;const u=[],p=[],f=[],v=[];x(),this.setIndex(v),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(p,3)),this.setAttribute("uv",new ce(f,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),S(),d()}function m(y){h=t.getPointAt(y/e,h);const _=o.normals[y],N=o.binormals[y];for(let E=0;E<=s;E++){const T=E/s*Math.PI*2,R=Math.sin(T),b=-Math.cos(T);l.x=b*_.x+R*N.x,l.y=b*_.y+R*N.y,l.z=b*_.z+R*N.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){const N=(s+1)*(y-1)+(_-1),E=(s+1)*y+(_-1),T=(s+1)*y+_,R=(s+1)*(y-1)+_;v.push(N,E,R),v.push(E,T,R)}}function S(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Vr(new Hr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Wt extends ms{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class el extends Wt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Qr extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class bg extends Qr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Fo=new ve,_c=new C,xc=new C;class nl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qa,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;_c.setFromMatrixPosition(t.matrixWorld),e.position.copy(_c),xc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xc),e.updateMatrixWorld(),Fo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class wg extends nl{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=Fr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Eg extends Qr{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new wg}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const yc=new ve,Ps=new C,Bo=new C;class Tg extends nl{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ps.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ps),Bo.copy(i.position),Bo.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Bo),i.updateMatrixWorld(),s.makeTranslation(-Ps.x,-Ps.y,-Ps.z),yc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yc)}}class Ch extends Qr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Tg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ag extends nl{constructor(){super(new dh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ko extends Qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new Ag}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Mc=new ve;class Cg{constructor(t,e,i=0,s=1/0){this.ray=new Xs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ya,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Mc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mc),this}intersectObject(t,e=!0,i=[]){return Na(t,this,i,e),i.sort(Sc),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Na(t[s],this,i,e);return i.sort(Sc),i}}function Sc(n,t){return n.distance-t.distance}function Na(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Na(r[o],t,e,!0)}}class bc{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class wc extends q0{constructor(t=10,e=10,i=4473924,s=8947848){i=new jt(i),s=new jt(s);const r=e/2,o=t/e,a=t/2,l=[],c=[];for(let p=0,f=0,v=-a;p<=e;p++,v+=o){l.push(-a,0,v,a,0,v),l.push(v,0,-a,v,0,a);const x=p===r?i:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}const h=new Ve;h.setAttribute("position",new ce(l,3)),h.setAttribute("color",new ce(c,3));const u=new _h({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Pg extends Li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:za}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=za);const Ec={type:"change"},il={type:"start"},Ph={type:"end"},Sr=new Xs,Tc=new ai,Rg=Math.cos(70*Ld.DEG2RAD),Le=new C,tn=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zo=1e-6;class Dg extends Pg{constructor(t,e=null){super(t,e),this.state=me.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ns.ROTATE,MIDDLE:ns.DOLLY,RIGHT:ns.PAN},this.touches={ONE:Ji.ROTATE,TWO:Ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new qn,this._lastTargetPosition=new C,this._quat=new qn().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bc,this._sphericalDelta=new bc,this._scale=1,this._panOffset=new C,this._rotateStart=new at,this._rotateEnd=new at,this._rotateDelta=new at,this._panStart=new at,this._panEnd=new at,this._panDelta=new at,this._dollyStart=new at,this._dollyEnd=new at,this._dollyDelta=new at,this._dollyDirection=new C,this._mouse=new at,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ig.bind(this),this._onPointerDown=Lg.bind(this),this._onPointerUp=Ng.bind(this),this._onContextMenu=Hg.bind(this),this._onMouseWheel=Fg.bind(this),this._onKeyDown=Bg.bind(this),this._onTouchStart=kg.bind(this),this._onTouchMove=zg.bind(this),this._onMouseDown=Ug.bind(this),this._onMouseMove=Og.bind(this),this._interceptControlDown=Vg.bind(this),this._interceptControlUp=Gg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ec),this.update(),this.state=me.NONE}update(t=null){const e=this.object.position;Le.copy(e).sub(this.target),Le.applyQuaternion(this._quat),this._spherical.setFromVector3(Le),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=tn:i>Math.PI&&(i-=tn),s<-Math.PI?s+=tn:s>Math.PI&&(s-=tn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Le.setFromSpherical(this._spherical),Le.applyQuaternion(this._quatInverse),e.copy(this.target).add(Le),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Le.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new C(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Le.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Sr.origin.copy(this.object.position),Sr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Sr.direction))<Rg?this.object.lookAt(this.target):(Tc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Sr.intersectPlane(Tc,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>zo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zo||this._lastTargetPosition.distanceToSquared(this.target)>zo?(this.dispatchEvent(Ec),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?tn/60*this.autoRotateSpeed*t:tn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Le.setFromMatrixColumn(e,0),Le.multiplyScalar(-t),this._panOffset.add(Le)}_panUp(t,e){this.screenSpacePanning===!0?Le.setFromMatrixColumn(e,1):(Le.setFromMatrixColumn(e,0),Le.crossVectors(this.object.up,Le)),Le.multiplyScalar(t),this._panOffset.add(Le)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Le.copy(s).sub(this.target);let r=Le.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new at,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Lg(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Ig(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Ng(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ph),this.state=me.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ug(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ns.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=me.DOLLY;break;case ns.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=me.ROTATE}break;case ns.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(il)}function Og(n){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Fg(n){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(n.preventDefault(),this.dispatchEvent(il),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Ph))}function Bg(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function kg(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=me.TOUCH_ROTATE;break;case Ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case Ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=me.TOUCH_DOLLY_PAN;break;case Ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(il)}function zg(n){switch(this._trackPointer(n),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=me.NONE}}function Hg(n){this.enabled!==!1&&n.preventDefault()}function Vg(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Gg(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Wg extends vh{constructor(){super();const t=new hn;t.deleteAttribute("uv");const e=new Wt({side:Ke}),i=new Wt,s=new Ch(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Rt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Rt(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Rt(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new Rt(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Rt(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new Rt(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new Rt(t,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const p=new Rt(t,qi(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);const f=new Rt(t,qi(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const v=new Rt(t,qi(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const x=new Rt(t,qi(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);const m=new Rt(t,qi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const d=new Rt(t,qi(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function qi(n){const t=new Kn;return t.color.setScalar(n),t}const Rs=new C;function ln(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Rs.copy(t),Rs[i]=0,Rs.normalize();const c=.5*o/(o+a),h=1-Rs.angleTo(n)/l;return Math.sign(Rs[e])===1?h*c:a/(o+a)+c+c*(1-h)}class $e extends hn{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new C,l=new C,c=new C(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,f=h.length/6,v=new C,x=.5/s;for(let m=0,d=0;m<h.length;m+=3,d+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:v.set(1,0,0),p[d+0]=ln(v,l,"z","y",r,i),p[d+1]=1-ln(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),p[d+0]=1-ln(v,l,"z","y",r,i),p[d+1]=1-ln(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),p[d+0]=1-ln(v,l,"x","z",r,t),p[d+1]=ln(v,l,"z","x",r,i);break;case 3:v.set(0,-1,0),p[d+0]=1-ln(v,l,"x","z",r,t),p[d+1]=1-ln(v,l,"z","x",r,i);break;case 4:v.set(0,0,1),p[d+0]=1-ln(v,l,"x","y",r,t),p[d+1]=1-ln(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),p[d+0]=ln(v,l,"x","y",r,t),p[d+1]=1-ln(v,l,"y","x",r,e);break}}}function Xg(){const n=document.createElement("canvas");n.width=1472,n.height=1024;const t=n.getContext("2d");t.fillStyle="#317660",t.fillRect(0,0,n.width,n.height);const e=36,i=46,s=32,r=(n.width-e*2)/i,o=(n.height-e*2)/s;t.strokeStyle="rgba(235, 245, 240, 0.22)",t.lineWidth=1;for(let l=0;l<=i;l++){const c=e+l*r;t.beginPath(),t.moveTo(c,e),t.lineTo(c,n.height-e),t.stroke()}for(let l=0;l<=s;l++){const c=e+l*o;t.beginPath(),t.moveTo(e,c),t.lineTo(n.width-e,c),t.stroke()}t.strokeStyle="rgba(245, 250, 248, 0.45)",t.lineWidth=2;for(let l=0;l<=i;l+=5){const c=e+l*r;t.beginPath(),t.moveTo(c,e),t.lineTo(c,n.height-e),t.stroke()}for(let l=0;l<=s;l+=5){const c=e+l*o;t.beginPath(),t.moveTo(e,c),t.lineTo(n.width-e,c),t.stroke()}t.strokeStyle="rgba(255, 255, 255, 0.65)",t.lineWidth=3,t.strokeRect(e,e,n.width-e*2,n.height-e*2),t.fillStyle="rgba(245, 252, 248, 0.85)",t.font='bold 20px "Oswald", sans-serif',t.textAlign="center",t.textBaseline="middle";for(let l=5;l<=40;l+=5)t.fillText(String(l),e+l*r,n.height-e/2);t.font='bold 16px "JetBrains Mono", monospace',t.textAlign="left",t.fillText("HAKIMI · NIGHT VISION MAT · CM",e+8,e-16);const a=new _s(n);return a.colorSpace=Be,a.anisotropy=8,a}function $g(){const n=document.createElement("canvas");n.width=256,n.height=128;const t=n.getContext("2d"),e=new _s(n);e.colorSpace=Be;let i="";function s(r="happy",o=!1){const a=`${r}:${o?1:0}`;if(a===i)return;i=a;const l=t.createRadialGradient(128,64,16,128,64,140);l.addColorStop(0,"#0c182c"),l.addColorStop(1,"#060c17"),t.fillStyle=l,t.fillRect(0,0,256,128),t.fillStyle="rgba(120, 235, 255, 0.04)";for(let h=0;h<128;h+=3)t.fillRect(0,h,256,1);t.strokeStyle="#7ef9ff",t.fillStyle="#7ef9ff",t.lineCap="round",t.lineJoin="round",t.shadowColor="#3de8ff",t.shadowBlur=10;const c=o&&r!=="sleep"&&r!=="alert"?"blink":r;if(c==="blink")t.lineWidth=8,t.beginPath(),t.moveTo(46,58),t.lineTo(96,58),t.moveTo(160,58),t.lineTo(210,58),t.stroke(),t.lineWidth=5,t.beginPath(),t.arc(128,86,14,.15*Math.PI,.85*Math.PI),t.stroke();else if(c==="mambo"){const h=(u,p,f)=>{t.beginPath(),t.moveTo(u,p+f*.35),t.bezierCurveTo(u-f,p-f*.3,u-f*.5,p-f,u,p-f*.35),t.bezierCurveTo(u+f*.5,p-f,u+f,p-f*.3,u,p+f*.35),t.fill()};t.fillStyle="#ff7eb6",t.shadowColor="#ff5ea3",h(72,54,24),h(184,54,24),t.fillStyle="rgba(255, 126, 182, 0.45)",t.shadowBlur=0,t.beginPath(),t.ellipse(42,82,13,6,0,0,Math.PI*2),t.ellipse(214,82,13,6,0,0,Math.PI*2),t.fill(),t.strokeStyle="#7ef9ff",t.shadowColor="#3de8ff",t.shadowBlur=8,t.lineWidth=5,t.beginPath(),t.arc(120,88,9,0,Math.PI),t.arc(138,88,9,0,Math.PI),t.stroke()}else c==="pet"?(t.lineWidth=8,t.beginPath(),t.moveTo(52,40),t.lineTo(86,56),t.lineTo(52,72),t.moveTo(204,40),t.lineTo(170,56),t.lineTo(204,72),t.stroke(),t.fillStyle="rgba(255, 126, 182, 0.72)",t.shadowBlur=0,t.beginPath(),t.ellipse(44,84,14,7,0,0,Math.PI*2),t.ellipse(212,84,14,7,0,0,Math.PI*2),t.fill(),t.lineWidth=5,t.shadowBlur=8,t.beginPath(),t.arc(128,84,16,.1*Math.PI,.9*Math.PI),t.stroke()):c==="alert"?(t.lineWidth=7,t.strokeStyle="#ffd166",t.shadowColor="#ffb703",t.beginPath(),t.arc(72,54,22,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(184,54,22,0,Math.PI*2),t.stroke(),t.fillStyle="#ffd166",t.beginPath(),t.arc(72,54,8,0,Math.PI*2),t.arc(184,54,8,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.shadowBlur=0,t.beginPath(),t.arc(68,49,3,0,Math.PI*2),t.arc(180,49,3,0,Math.PI*2),t.fill(),t.strokeStyle="#ffd166",t.beginPath(),t.arc(128,94,8,0,Math.PI*2),t.stroke()):c==="sleep"?(t.lineWidth=6,t.beginPath(),t.arc(72,56,18,.1*Math.PI,.9*Math.PI),t.stroke(),t.beginPath(),t.arc(184,56,18,.1*Math.PI,.9*Math.PI),t.stroke(),t.shadowBlur=0,t.font='bold 24px "JetBrains Mono", monospace',t.fillText("Zzz",194,30)):(t.lineWidth=8,t.beginPath(),t.arc(72,62,22,1.12*Math.PI,1.88*Math.PI),t.stroke(),t.beginPath(),t.arc(184,62,22,1.12*Math.PI,1.88*Math.PI),t.stroke(),t.fillStyle="rgba(255, 130, 175, 0.42)",t.shadowBlur=0,t.beginPath(),t.ellipse(44,82,13,6,0,0,Math.PI*2),t.ellipse(212,82,13,6,0,0,Math.PI*2),t.fill(),t.strokeStyle="#7ef9ff",t.shadowColor="#3de8ff",t.shadowBlur=8,t.lineWidth=5,t.beginPath(),t.arc(120,86,8,.05*Math.PI,.95*Math.PI),t.arc(136,86,8,.05*Math.PI,.95*Math.PI),t.stroke());t.shadowBlur=0,e.needsUpdate=!0}return s("happy",!1),{canvas:n,texture:e,draw:s}}function Ys(n="esp32"){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),i=(r,o,a=5)=>{e.fillStyle="#e6bd53",e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.fill(),e.fillStyle="#1b2028",e.beginPath(),e.arc(r,o,a*.42,0,Math.PI*2),e.fill()};if(n==="esp32"){e.fillStyle="#1d232f",e.fillRect(0,0,512,256),e.strokeStyle="rgba(95, 112, 138, 0.35)",e.lineWidth=2;for(let r=0;r<15;r++){const o=46+r*28;i(o,18,6),i(o,238,6)}e.strokeStyle="#e5b84b",e.lineWidth=4,e.beginPath(),e.moveTo(46,60),e.lineTo(46,196),e.lineTo(66,196),e.lineTo(66,80),e.lineTo(86,80),e.lineTo(86,196),e.stroke(),e.fillStyle="#dbe4f0",e.font='bold 15px "JetBrains Mono", monospace',e.fillText("ESP32-DEVKIT V1",112,62),e.font='bold 11px "JetBrains Mono", monospace',e.fillStyle="#ffd166",e.fillText("VIN  GND  IO25  IO26  IO27  EN",112,40),e.fillStyle="#7ef9ff",e.fillText("3V3  GND  IO22  IO21  IO19  IO18  IO4  IO2",112,214)}else if(n==="pca9685"){e.fillStyle="#143c70",e.fillRect(0,0,512,256);for(const[r,o]of[[20,20],[492,20],[20,236],[492,236]])i(r,o,10);e.strokeStyle="rgba(255,255,255,0.22)",e.lineWidth=2,e.strokeRect(10,10,492,236),e.fillStyle="#ffffff",e.font='bold 18px "JetBrains Mono", monospace',e.fillText("PCA9685 16-CH 12-BIT PWM",110,224),e.font='13px "JetBrains Mono", monospace',e.fillText("V+  GND",22,165),e.fillText("PWM  V+  GND",380,145)}else if(n==="hcsr04"){e.fillStyle="#165a9c",e.fillRect(0,0,512,256);for(const[r,o]of[[22,22],[490,22],[22,234],[490,234]])i(r,o,9);e.fillStyle="#ffffff",e.font='bold 20px "JetBrains Mono", monospace',e.fillText("HC-SR04",214,34),e.font='14px "JetBrains Mono", monospace',e.fillText("VCC  TRIG  ECHO  GND",168,236)}else n==="buck"?(e.fillStyle="#1a5a92",e.fillRect(0,0,512,256),i(24,24,9),i(488,232,9),e.fillStyle="#ffffff",e.font='bold 18px "JetBrains Mono", monospace',e.fillText("LM2596 BUCK · REF.",142,34),e.font='14px "JetBrains Mono", monospace',e.fillText("IN+  IN-",24,230),e.fillText("OUT+ OUT-",390,230)):(e.fillStyle="#b93232",e.fillRect(0,0,512,256),e.strokeStyle="#e5b84b",e.lineWidth=6,e.beginPath(),e.arc(256,128,72,0,Math.PI*2),e.stroke(),e.fillStyle="#ffffff",e.font='bold 18px "JetBrains Mono", monospace',e.fillText("TTP223 TOUCH",188,236));const s=new _s(t);return s.colorSpace=Be,s.anisotropy=4,s}function Yg(){const n=document.createElement("canvas");n.width=256,n.height=256;const t=n.getContext("2d");t.fillStyle="#2563d4",t.fillRect(0,0,256,256);const e=t.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,255,255,0.05)"),e.addColorStop(.35,"rgba(255,255,255,0.22)"),e.addColorStop(.7,"rgba(0,0,0,0.12)"),e.addColorStop(1,"rgba(0,0,0,0.04)"),t.fillStyle=e,t.fillRect(0,0,256,256),t.fillStyle="#13203a",t.fillRect(0,28,256,36),t.fillStyle="#ffffff",t.font='bold 18px "JetBrains Mono", monospace',t.fillText("18650 3.7V 2600mAh",24,52),t.font='bold 15px "Roboto Condensed", sans-serif',t.fillText("LI-ION · PROTECTED",58,138);const i=new _s(n);return i.colorSpace=Be,i}function qg(){const n=document.createElement("canvas");n.width=128,n.height=128;const t=n.getContext("2d");t.fillStyle="#1f2633",t.fillRect(0,0,128,128),t.fillStyle="#8b95a5";for(let i=12;i<120;i+=12)for(let s=12;s<120;s+=12)Math.hypot(s-64,i-64)<52&&(t.beginPath(),t.arc(s,i,2.5,0,Math.PI*2),t.fill());t.strokeStyle="#c8d0dc",t.lineWidth=6,t.beginPath(),t.arc(64,64,58,0,Math.PI*2),t.stroke();const e=new _s(n);return e.colorSpace=Be,e}function Zg(n,t,e){const i=[],s=new ve;function r(o){var a,l;if(!(o===t||(a=o.userData)!=null&&a.isShell||(l=o.userData)!=null&&l.isCone)){if(o.isMesh&&o.geometry){o.geometry.boundingBox||o.geometry.computeBoundingBox();const c=o.geometry.boundingBox.clone().applyMatrix4(s.multiplyMatrices(e,o.matrixWorld)),h=c.getSize(new C),u=[h.x,h.y,h.z].sort((p,f)=>p-f);u[1]>.22&&u[2]>.38&&i.push(c.expandByScalar(.075))}o.children.forEach(r)}}return r(n),i}function Kg(n){const e=new C(-9,-10,-11),i=new C(9,8,12),s=Math.ceil((i.x-e.x)/.45)+1,r=Math.ceil((i.y-e.y)/.45)+1,o=Math.ceil((i.z-e.z)/.45)+1,a=s*r*o,l=new Uint8Array(a),c=(_,N,E)=>(E*r+N)*s+_,h=(_,N)=>Math.max(0,Math.min(N-1,_)),u=_=>[h(Math.round((_.x-e.x)/.45),s),h(Math.round((_.y-e.y)/.45),r),h(Math.round((_.z-e.z)/.45),o)],p=_=>[_%s,Math.floor(_/s)%r,Math.floor(_/(s*r))],f=(_,N,E)=>new C(e.x+_*.45,e.y+N*.45,e.z+E*.45);for(const _ of n){const N=u(_.min.clone().addScalar(-.2025)),E=u(_.max.clone().addScalar(.45*.45));for(let T=N[2];T<=E[2];T++)for(let R=N[1];R<=E[1];R++)for(let b=N[0];b<=E[0];b++)_.distanceToPoint(f(b,R,T))<.45*.46&&(l[c(b,R,T)]=1)}const v=new Xs,x=new C,m=new C;function d(_,N){const E=m.subVectors(N,_).length();return E<1e-5?!0:(v.set(_,m.normalize()),!n.some(T=>v.intersectBox(T,x)&&x.distanceTo(_)<E-.025))}function S(_){const[N,E,T]=u(_);let R=-1,b=1/0;for(let M=0;M<=3;M++){for(let D=-M;D<=M;D++)for(let F=-M;F<=M;F++)for(let U=-M;U<=M;U++){const I=N+U,V=E+F,H=T+D;if(I<0||I>=s||V<0||V>=r||H<0||H>=o)continue;const $=c(I,V,H);if(l[$])continue;const G=f(I,V,H),j=G.distanceToSquared(_);j<b&&d(_,G)&&(b=j,R=$)}if(R>=0)return R}return-1}function y(_,N){const E=S(_),T=S(N);if(E<0||T<0)return null;const R=new Float32Array(a);R.fill(1/0),R[E]=0;const b=new Int32Array(a);b.fill(-1);const[M,D,F]=p(T),U=(Y,tt,it)=>Math.abs(Y-M)+Math.abs(tt-D)+Math.abs(it-F),I=[];function V(Y){let tt=I.length;for(I.push(Y);tt;){let it=tt-1>>1;if(I[it][0]<=Y[0])break;I[tt]=I[it],tt=it}I[tt]=Y}function H(){const Y=I[0],tt=I.pop();if(I.length){let it=0;for(;it*2+1<I.length;){let gt=it*2+1;if(gt+1<I.length&&I[gt+1][0]<I[gt][0]&&gt++,I[gt][0]>=tt[0])break;I[it]=I[gt],it=gt}I[it]=tt}return Y}const[$,G,j]=p(E);V([U($,G,j),E,0]);const Z=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];let ot=0,ft=!1;for(;I.length&&ot++<2e4;){const[,Y,tt]=H();if(tt>R[Y])continue;if(Y===T){ft=!0;break}const[it,gt,Ot]=p(Y);for(const[Ft,Bt,st]of Z){const ct=it+Ft,L=gt+Bt,Tt=Ot+st;if(ct<0||ct>=s||L<0||L>=r||Tt<0||Tt>=o)continue;const ht=c(ct,L,Tt);l[ht]||tt+1>=R[ht]||(R[ht]=tt+1,b[ht]=Y,V([tt+1+U(ct,L,Tt),ht,tt+1]))}}if(!ft)return null;const vt=[N];for(let Y=T;Y>=0&&(vt.push(f(...p(Y))),Y!==E);Y=b[Y]);vt.push(_),vt.reverse();const B=[vt[0]];for(let Y=0;Y<vt.length-1;){let tt=vt.length-1;for(;tt>Y+1&&!d(vt[Y],vt[tt]);)tt--;B.push(vt[tt]),Y=tt}return B}return{clear:d,plan:y}}const St={cream:new Wt({color:16052192,roughness:.36,metalness:.04}),creamWarm:new Wt({color:15459537,roughness:.42,metalness:.04}),amber:new Wt({color:16171079,roughness:.32,metalness:.06}),amberDeep:new Wt({color:14918955,roughness:.35,metalness:.08}),navy:new Wt({color:1981020,roughness:.4,metalness:.12}),servoBlue:new Wt({color:1590136,roughness:.32,metalness:.08}),brass:new Wt({color:13936196,roughness:.25,metalness:.85}),gold:new Wt({color:15253076,roughness:.22,metalness:.9}),silver:new Wt({color:14015459,roughness:.22,metalness:.88}),darkSteel:new Wt({color:3883597,roughness:.35,metalness:.72}),darkPlastic:new Wt({color:2106671,roughness:.55,metalness:.1}),rubber:new Wt({color:1777188,roughness:.82,metalness:.02}),greenTerm:new Wt({color:2071160,roughness:.38,metalness:.05}),whiteHorn:new Wt({color:16250350,roughness:.3,metalness:.02})};function kt(n,t,e,i,s,r=3){const o=new Rt(new $e(n,t,e,r,i),s.clone());return o.castShadow=!0,o.receiveShadow=!0,o}function fe(n,t,e,i,s){const r=new Rt(new xn(n,t,e,i),s.clone());return r.castShadow=!0,r.receiveShadow=!0,r}function Ri(n=.16){const t=new $t,e=fe(n,n,n*.65,12,St.silver);t.add(e);const i=kt(n*1.15,n*.22,n*.22,.02,St.darkSteel,1);i.position.y=n*.3;const s=kt(n*.22,n*.22,n*1.15,.02,St.darkSteel,1);return s.position.y=n*.3,t.add(i,s),t}function An(n,t=.22,e=2106671,i=.42){var a;const s=new $t,r=kt(n*t,.2,t,.03,new Wt({color:e,roughness:.5}),1);r.position.y=.1,s.add(r);const o=new hn(.055,i,.055);for(let l=0;l<n;l++){const c=new Rt(o,St.gold.clone());c.position.set((l-(n-1)/2)*t,.1+i/2,0),c.castShadow=!0,s.add(c);const h=new Ee;h.position.set(c.position.x,.1+i,0),s.add(h),((a=s.userData).pins||(a.pins=[])).push({anchor:h,axis:new C(0,1,0),plug:!0})}return s}function ze(n,t,e=[0,1,0],i=13937237){const s=new C(...e).normalize(),r=fe(.075,.075,.24,10,new Wt({color:i,metalness:.55,roughness:.35}));r.quaternion.setFromUnitVectors(new C(0,1,0),s),r.position.set(...t).addScaledVector(s,.12),n.add(r);const o=new Ee;return o.position.set(...t).addScaledVector(s,.24),n.add(o),{anchor:o,axis:s,plug:!1}}function Di(n,t){return Object.fromEntries(t.map((e,i)=>[e,n.userData.pins[i]]))}function Ua(n=.34,t=.78){const e=new $t,i=fe(n,n,t,18,St.darkPlastic);i.position.y=t/2;const s=fe(n*.88,n*.88,.04,18,St.silver);s.position.y=t+.01;const r=kt(n*.3,t*.92,.06,.01,St.whiteHorn,1);return r.position.set(0,t/2,n*.96),e.add(i,s,r),e}function Rh(n,t){const e=t/2,i=new tl;return i.absarc(0,0,e,0,Math.PI,!1),i.lineTo(-e,-n),i.absarc(0,-n,e,Math.PI,Math.PI*2,!1),i.lineTo(e,0),i}function jg(){const n=new $t,t=kt(8.2,.34,13.8,.14,St.cream,3);n.add(t);const e=kt(4.8,.06,8.6,.06,St.creamWarm,2);e.position.y=.16,n.add(e);const i=[];for(const h of[-1,1]){const u=kt(.42,.48,12.6,.14,St.amber,2);u.position.set(h*4.05,.1,0),u.userData.baseX=h*4.05,u.userData.side=h,n.add(u),i.push(u)}const s=[[-3.4,5.6],[3.4,5.6],[-3.4,1.5],[3.4,1.5],[-3.4,-2.5],[3.4,-2.5],[-3.4,-5.8],[3.4,-5.8]],r=[],o=[];for(const[h,u]of s){const p=fe(.22,.22,1.8,6,St.brass);p.position.set(h,1.05,u),p.userData.baseY=1.05;const f=Ri(.16);f.position.set(h,1.98,u),f.userData.baseY=1.98,n.add(p,f),r.push(p),o.push(f)}const a=new $t;a.position.set(0,.55,-6.75);const l=kt(.62,1.3,.62,.22,St.cream,2);l.position.set(0,.55,-.25),l.rotation.x=-.38;const c=kt(.72,1.15,.72,.28,St.amber,2);return c.position.set(0,1.48,-.72),c.rotation.x=-.62,a.add(l,c),n.add(a),{group:n,tailPivot:a,rails:i,standoffs:r,screws:o}}function Jg(){const n=new $t,t=kt(7.8,2.35,11.4,.95,St.cream,4);t.position.set(0,2.55,-.45),n.add(t);const e=kt(2.2,.22,9.4,.1,St.amber,2);e.position.set(0,3.68,-.5),n.add(e);for(const r of[-1,1]){const o=kt(.55,1.35,8.8,.25,St.creamWarm,3);o.position.set(r*3.85,2.05,-.4),n.add(o);for(let a=0;a<3;a++){const l=kt(.14,.55,.34,.05,St.navy,1);l.position.set(r*4.12,2.1,1.6-a*.9),l.rotation.x=.25,n.add(l)}}const i=fe(.42,.42,.08,16,St.amberDeep);i.position.set(0,3.79,-3.2),n.add(i);for(const[r,o]of[[-.45,-3.72],[-.16,-3.88],[.16,-3.88],[.45,-3.72]]){const a=fe(.14,.14,.08,12,St.amberDeep);a.position.set(r,3.79,o),n.add(a)}const s=kt(5.6,.7,1.2,.3,St.navy,3);return s.position.set(0,2.05,5.25),n.add(s),n}function Ac(){const n=new $t,t=kt(1.22,2.22,2.26,.12,St.servoBlue,2);n.add(t);const e=kt(1.26,.24,3.24,.06,St.servoBlue,2);e.position.y=.56,n.add(e);for(const c of[-1.42,1.42]){const h=Ri(.12);h.position.set(0,.7,c),n.add(h)}const i=fe(.56,.58,.48,20,St.servoBlue);i.position.set(0,1.28,.45);const s=fe(.28,.28,.48,14,St.servoBlue);s.position.set(0,1.28,-.15),n.add(i,s);const r=fe(.22,.22,.28,16,St.brass);r.position.set(0,1.62,.45);const o=kt(.45,.16,1.4,.07,St.whiteHorn,2);o.position.set(0,1.72,.15);const a=Ri(.11);return a.position.set(0,1.82,.45),n.add(r,o,a),[4861467,14034984,16219904].forEach((c,h)=>{var f;const u=fe(.055,.055,.55,8,new Wt({color:c,roughness:.5}));u.rotation.x=Math.PI/2,u.position.set((h-1)*.12,-.75,-1.35),n.add(u);const p=new Ee;p.position.set((h-1)*.12,-.75,-1.625),n.add(p),((f=n.userData).pins||(f.pins=[])).push({anchor:p,axis:new C(0,0,-1),plug:!1})}),n}function Qg(n){const t=new $t,e=Rh(Vn,1.38),i=new $s(e,{depth:.44,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:2,curveSegments:14});i.rotateY(Math.PI/2),i.translate(-.22,0,0);const s=new Rt(i,St.cream.clone());s.castShadow=!0,s.receiveShadow=!0,t.add(s);const r=kt(.08,Vn*.56,.44,.04,St.amber,2);r.position.set(n*.25,-Vn*.5,0),t.add(r);const o=fe(.24,.24,.86,12,St.brass);o.rotation.z=Math.PI/2,o.position.set(0,0,0),t.add(o);const a=fe(.24,.24,1.48,12,St.brass);return a.rotation.z=Math.PI/2,a.position.set(n*.08,-Vn,0),t.add(a),t}function tv(n){const t=new $t,e=Us-.96,i=Rh(e,.86),s=new $s(i,{depth:.38,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2,curveSegments:14});s.rotateY(Math.PI/2),s.translate(-.19,0,0);const r=new Rt(s,St.navy.clone());r.castShadow=!0,r.receiveShadow=!0,t.add(r);const o=kt(.94,.74,1.38,.26,St.rubber,3);o.position.set(0,-Us+.37,.14),t.add(o);const a=kt(.58,.22,.3,.08,St.amber,2);a.position.set(0,-Us+.25,.74),t.add(a);const l=Ri(.15);return l.rotation.z=n>0?-Math.PI/2:Math.PI/2,l.position.set(n*.28,0,0),t.add(l),t}const ev=n=>-1.24+n*.88,Ho=.18;function nv(){var h;const n=new $t,t=kt(4.8,.2,2.6,.06,new Wt({map:Ys("pca9685"),roughness:.42}),2);n.add(t);const e=[];for(const[u,p]of[[-2.15,-1.05],[2.15,-1.05],[-2.15,1.05],[2.15,1.05]]){const f=Ri(.13);f.position.set(u,.14,p),f.userData.baseY=.14,n.add(f),e.push(f)}const i=kt(.82,.68,1.16,.08,St.greenTerm,2);i.position.set(-1.68,.44,0),n.add(i);for(const u of[-.28,.28]){const p=Ri(.14);p.position.set(-1.68,.79,u),n.add(p)}const s=Ua(.32,.75);s.position.set(-1.1,.1,-.55),n.add(s);const r=kt(.75,.14,.55,.02,St.darkPlastic,1);r.position.set(.25,.16,-.35),n.add(r);const o=[];for(let u=0;u<4;u++){const p=new $t,f=ev(u),v=An(4,Ho,16171079,.36);v.position.set(f,.1,.45);const x=An(4,Ho,13187899,.36);x.position.set(f,.1,.68);const m=An(4,Ho,2106671,.36);m.position.set(f,.1,.91),p.add(v,x,m),n.add(p),o.push(p);for(let d=0;d<4;d++){const S=u*4+d;((h=n.userData).servoPorts||(h.servoPorts=[]))[S]=[v.userData.pins[d],x.userData.pins[d],m.userData.pins[d]]}}const a=An(6,.18,2106671,.38);a.rotation.y=Math.PI/2,a.position.set(2.25,.1,0),n.add(a);const l=An(6,.18,2106671,.38);l.rotation.y=Math.PI/2,l.position.set(-2.38,.1,0),n.add(l);const c=["GND","OE","SCL","SDA","VCC","V+"];return n.userData.ports={...Di(a,c),...Object.fromEntries(Object.entries(Di(l,c)).map(([u,p])=>["pass_"+u,p])),powerPlus:ze(n,[-2.09,.43,-.28],[-1,0,0],12953946),powerMinus:ze(n,[-2.09,.43,.28],[-1,0,0],12953946)},{group:n,screws:e,headerBanks:o}}function iv(){const n=new $t,t=kt(5.4,.22,2.8,.07,new Wt({map:Ys("esp32"),roughness:.42}),2);n.add(t);const e=kt(1.75,.34,1.75,.06,St.silver,2);e.position.set(.9,.28,0),n.add(e);const i=kt(.5,.12,.5,.02,St.darkPlastic,1);i.position.set(-1.35,.16,.2);const s=kt(.55,.16,.42,.02,St.darkPlastic,1);s.position.set(-.6,.18,-.55),n.add(i,s);for(const l of[-.75,.75]){const c=kt(.36,.16,.28,.03,St.silver,1);c.position.set(-2.15,.18,l),n.add(c)}const r=kt(.7,.34,.84,.07,St.silver,2);r.position.set(-2.5,.26,0);const o=An(15,.26,2106671,.4);o.position.set(0,.11,-1.18);const a=An(15,.26,2106671,.4);return a.position.set(0,.11,1.18),n.add(r,o,a),n.userData.ports={...Di(o,["VIN","GND","13","12","14","27","26","25","33","32","35","34","VN","VP","EN"]),...Di(a,["3V3","GND2","15","2","4","16","17","5","18","19","21","RX0","TX0","22","23"])},n}function sv(){const n=new $t,t=kt(6.4,3.8,1.8,.55,St.cream,4);n.add(t);const e=kt(5.2,1.55,.75,.35,St.creamWarm,3);e.position.set(0,-1.05,.65),n.add(e);const i=new tl;i.moveTo(-.55,0),i.quadraticCurveTo(-.7,1.35,0,1.95),i.quadraticCurveTo(.7,1.35,.55,0),i.closePath();const s=new $s(i,{depth:.5,bevelEnabled:!0,bevelThickness:.14,bevelSize:.14,bevelSegments:3}),r=new $t,o=new Rt(s,St.cream.clone());o.castShadow=!0;const a=kt(.55,1.15,.16,.15,St.amber,2);a.position.set(0,.9,.54),r.add(o,a),r.position.set(2.55,1.6,-.25),r.rotation.z=-.24;const l=new $t,c=new Rt(s,St.cream.clone());c.castShadow=!0;const h=kt(.55,1.15,.16,.15,St.amber,2);h.position.set(0,.9,.54),l.add(c,h),l.position.set(-2.55,1.6,-.25),l.rotation.z=.24,n.add(r,l);const u=$g(),p=kt(4.5,2.35,.3,.14,St.darkPlastic,2);p.position.set(0,.45,.85);const f=new Rt(new gs(3.95,1.98),new Kn({map:u.texture}));f.position.set(0,.45,1.01);const v=kt(4.3,2.25,.15,.04,St.servoBlue,1);v.position.set(0,.45,-.82);const x=An(4,.2,2106671,.34);x.rotation.x=-Math.PI/2,x.position.set(0,-.58,-.92),n.add(p,f,v,x),n.userData.ports=Di(x,["VCC","GND","SCL","SDA"]);for(const[m,d]of[[-1.9,1.35],[1.9,1.35],[-1.9,-.45],[1.9,-.45]]){const S=Ri(.11);S.rotation.x=Math.PI/2,S.position.set(m,d,1),n.add(S)}return{group:n,earL:r,earR:l,oledFace:u,oledScreen:f}}function rv(){const n=new $t,t=kt(4.4,1.5,.22,.05,new Wt({map:Ys("hcsr04"),roughness:.42}),2);n.add(t);const e=qg();for(const l of[-1,1]){const c=fe(.58,.58,.95,24,St.silver);c.rotation.x=Math.PI/2,c.position.set(l*1.25,0,.48);const h=new Rt(new Kr(.49,20),new Kn({map:e}));h.position.set(l*1.25,0,.96),n.add(c,h)}const i=kt(.75,.28,.22,.1,St.silver,2);i.position.set(0,.48,.18),n.add(i);const s=An(4,.22,2106671,.36);s.rotation.x=Math.PI,s.position.set(0,-.76,.02),n.add(s),n.userData.ports=Di(s,["VCC","Trig","Echo","GND"]);const r=new jr(4.2,22,24,1,!0);r.translate(0,-11,0),r.rotateX(-Math.PI/2);const o=new Kn({color:15297357,transparent:!0,opacity:.22,side:mn,depthWrite:!1}),a=new Rt(r,o);return a.position.set(0,0,.95),a.userData.isCone=!0,a.visible=!1,n.add(a),{group:n,beamCone:a}}function ov(){const n=new $t,t=kt(1.6,.2,1.6,.06,new Wt({map:Ys("ttp223"),roughness:.4}),2),e=fe(.55,.55,.06,20,St.gold);e.position.y=.11;const i=kt(.28,.1,.2,.02,St.darkPlastic,1);i.position.set(0,.12,.55);const s=An(3,.2,2106671,.3);return s.rotation.x=-Math.PI/2,s.position.set(0,0,-.78),n.add(t,e,i,s),n.userData.ports=Di(s,["VCC","SIG","GND"]),n}function av(){const n=new $t,t=new $t;t.position.set(-1.1,0,1.05),t.userData.basePos=t.position.clone();const e=fe(.66,.66,.92,24,St.darkPlastic);e.position.set(0,.68,0);const i=fe(.52,.52,.04,20,St.darkSteel);i.position.set(0,1.15,0);const s=fe(.13,.13,.06,12,St.rubber);s.position.set(0,1.16,0),t.add(e,i,s),t.userData.ports={plus:ze(t,[-.32,.26,.54],[0,0,1]),minus:ze(t,[.32,.26,.54],[0,0,1])};const r=new $t;r.position.set(3.54,0,3.44),r.userData.basePos=r.position.clone();const o=new Wt({color:14690344,emissive:0,emissiveIntensity:0,roughness:.18,metalness:.05}),a=new Rt(new Ai(.42,18,18),o);a.position.set(0,.8,0);const l=fe(.46,.46,.26,18,o);l.position.set(0,.54,0);const c=fe(.48,.52,.25,16,St.darkPlastic);c.position.set(0,.35,0);const h=kt(.22,.22,.65,.08,new Wt({color:14600348,roughness:.5}),2);h.position.set(-.55,.35,-.5);const u=kt(.24,.24,.07,.02,new Wt({color:13183530}),1);u.position.set(-.55,.35,-.65);const p=kt(.24,.24,.07,.02,new Wt({color:13183530}),1);p.position.set(-.55,.35,-.52);const f=kt(.24,.24,.07,.02,new Wt({color:7028251}),1);return f.position.set(-.55,.35,-.39),r.add(a,l,c,h,u,p,f),r.userData.ports={resIn:ze(r,[-.55,.35,-.825],[0,0,-1]),resOut:ze(r,[-.55,.35,-.175],[0,0,1]),anode:ze(r,[-.25,.35,.38],[0,0,1]),cathode:ze(r,[.25,.35,.38],[0,0,1])},n.add(t,r),{group:n,ledMat:o,buzzerSub:t,ledSub:r}}function lv(){const n=new $t,t=kt(4.35,1.55,7.25,.18,St.darkPlastic,3);t.position.set(0,2.52,-3.6),t.userData.baseY=2.52;const e=fe(.14,.14,.26,12,new Wt({color:14034984,roughness:.35}));e.position.set(-1.5,-.52,3.6);const i=fe(.14,.14,.26,12,St.darkPlastic);i.position.set(-1.1,-.52,3.6),t.add(e,i),t.userData.ports={plus:ze(t,[-1.5,-.52,3.65],[0,0,1],14034984),minus:ze(t,[-1.1,-.52,3.65],[0,0,1],2106671)},n.add(t);const s=new Wt({map:Yg(),roughness:.28,metalness:.12}),r=[];for(const _ of[-1.02,1.02]){const N=new $t,E=fe(.9,.9,6.5,22,s);E.rotation.x=Math.PI/2;const T=fe(.45,.45,.14,16,St.silver);T.rotation.x=Math.PI/2,T.position.set(0,0,3.28);const R=fe(.84,.84,.08,18,St.whiteHorn);R.rotation.x=Math.PI/2,R.position.set(0,0,3.24),N.add(E,T,R),N.position.set(_,2.84,-3.6),N.userData.baseY=2.84,n.add(N),r.push(N)}const o=new $t,a=kt(2.5,.18,1.8,.05,new Wt({map:Ys("buck"),roughness:.42}),2),l=kt(.82,.56,.82,.08,St.darkSteel,2);l.position.set(.1,.36,.15);const c=kt(.48,.48,.36,.04,St.servoBlue,1);c.position.set(-.68,.32,-.45);const h=fe(.11,.11,.1,12,St.brass);h.position.set(-.68,.58,-.45);const u=Ua(.24,.55);u.position.set(.82,.09,-.48);const p=Ua(.24,.55);p.position.set(.82,.09,.48),o.add(a,l,c,h,u,p),o.userData.ports={inPlus:ze(o,[-1.28,.12,-.6],[-1,0,0]),inMinus:ze(o,[-1.28,.12,.6],[-1,0,0]),outPlus:ze(o,[1.28,.12,-.6],[1,0,0]),outMinus:ze(o,[1.28,.12,.6],[1,0,0])},o.position.set(-2.45,.36,-4.15),o.userData.baseY=.36,n.add(o);const f=new $t;f.position.set(-3.75,.44,-1.8),f.userData.baseY=.44;const v=kt(.82,.52,1.42,.08,St.darkPlastic,2),x=kt(.42,.35,.45,.06,St.silver,1);x.position.set(0,.34,.18),f.add(v,x),f.userData.ports={in:ze(f,[0,.05,.72],[0,0,1]),out:ze(f,[0,.05,-.72],[0,0,-1])};const m=new $t,d=kt(1.42,.15,3.2,.05,St.greenTerm,2);m.add(d),m.position.set(2.72,.34,-1.2),n.add(m);const S=["5V_IN","5V_A","5V_B","GND_IN","GND_A","GND_B","GND_C","GND_D","GND_E","3V3_IN","3V3_A","3V3_B","ECHO_IN","ECHO_OUT","TRIG_IN","TRIG_OUT","BUZ_IN","BUZ_OUT"];m.userData.ports={};for(let _=0;_<S.length;_++){const N=_<9?-1:1,E=(_%9-4)*.34;m.userData.ports[S[_]]=ze(m,[N*.62,.1,E],[0,1,0])}for(const _ of[.5,.86]){const N=kt(.42,.14,.16,.04,St.cream,1);N.position.set(0,.15,_),m.add(N)}const y=kt(.36,.22,.38,.04,St.darkPlastic,1);return y.position.set(0,.19,1.24),m.add(y),n.userData.aux=m,n.add(f),{group:n,holder:t,cells:r,buckGroup:o,swGroup:f,swKnob:x}}function cv(n,t){const e=new $t,i={},s=[],r={power:14034984,ground:2106671,scl:16032353,sda:2792847,signal:3835647,pwm:16219904},o=new ve;new C,new C;function a(j){return j.anchor.updateWorldMatrix(!0,!1),j.anchor.getWorldPosition(new C).applyMatrix4(o)}function l(j,Z,ot=.68){const ft=j.axis.clone().transformDirection(j.anchor.matrixWorld).transformDirection(o);return Z.clone().addScaledVector(ft,ot)}function c(j,Z,ot,ft,vt={}){if(!Z||!ot)throw Error("Missing electrical terminal: "+j);let B=i[j];B||(B=new $t,B.userData.wireId=j,i[j]=B,e.add(B));const Y=new Rt(new Ve,new Wt({color:ft,roughness:.45}));Y.userData.isWireTube=!0,Y.userData.fullDrawCount=0,B.add(Y);const tt=[Z,ot].map(it=>{if(!it.plug)return null;const gt=kt(.14,.2,.14,.025,St.darkPlastic,1);return B.add(gt),gt});s.push({wid:j,from:Z,to:ot,mesh:Y,plugs:tt,opts:vt,last:null})}const{esp:h,pca:u,servos:p,holder:f,buck:v,sw:x,aux:m,oled:d,us:S,touch:y,buzzer:_,led:N}=n,E=(j,Z,ot,ft,vt)=>c(j,Z,ot,r[ft]??ft,vt),T="wire_power",R="wire_i2c_driver",b="wire_i2c_oled";E(T,f.plus,x.in,"power",{lane:-4.7,height:2.5}),E(T,x.out,v.inPlus,"power",{lane:-4.8,height:1.05}),E(T,f.minus,v.inMinus,"ground",{lane:-4.5,height:2.4}),E(T,v.outPlus,u.powerPlus,"power",{lane:-3.05,height:1.8}),E(T,v.outMinus,u.powerMinus,"ground",{lane:-3.16,height:1.95}),E(T,v.outPlus,h.VIN,"power",{lane:-1.7,height:3.7}),E(T,v.outMinus,h.GND,"ground",{lane:-1.52,height:3.85}),E(T,v.outPlus,m["5V_IN"],"power",{lane:-3,height:4.25}),E(T,v.outMinus,m.GND_IN,"ground",{lane:-3.1,height:4.4}),E(T,h["3V3"],m["3V3_IN"],"power",{lane:2,height:3.6}),E(R,m["3V3_A"],u.VCC,"power",{lane:2.85,height:2}),E(R,m.GND_A,u.GND,"ground",{lane:2.99,height:2.14}),E(R,h[22],u.SCL,"scl",{lane:2,height:3.5}),E(R,h[21],u.SDA,"sda",{lane:2.17,height:3.65});for(const[j,[Z,ot]]of[["VCC","power"],["GND","ground"],["SCL","scl"],["SDA","sda"]].entries())E(b,u["pass_"+Z],d[Z],ot,{lane:-2.95-j*.17,height:2.5+j*.15,head:!0});p.forEach(({pins:j,side:Z,rear:ot,channel:ft,joint:vt},B)=>{const Y="wire_servos";for(let tt=0;tt<3;tt++)E(Y,u.servoPorts[ft][tt],j[2-tt],["pwm","power",4861467][tt],{servo:!0,side:Z,rear:ot,joint:vt,channel:ft,k:tt})}),E("wire_us",m["5V_A"],S.VCC,"power",{head:!0,lane:3.3,height:2.45}),E("wire_us",h[18],m.TRIG_IN,"signal",{lane:2,height:3.4}),E("wire_us",m.TRIG_OUT,S.Trig,"signal",{head:!0,lane:3.48,height:2.6}),E("wire_us",S.Echo,m.ECHO_IN,16171079,{head:!0,lane:3.65,height:2.75}),E("wire_us",m.ECHO_OUT,h[19],16171079,{lane:2.2,height:3.55}),E("wire_us",m.GND_B,S.GND,"ground",{head:!0,lane:3.8,height:2.9}),E("wire_touch",m["3V3_B"],y.VCC,"power",{head:!0,lane:3,height:4.5}),E("wire_touch",h[4],y.SIG,"signal",{head:!0,lane:2.8,height:4.65}),E("wire_touch",m.GND_C,y.GND,"ground",{head:!0,lane:3.2,height:4.8}),E("wire_buzzer",h[25],m.BUZ_IN,"signal",{lane:-2,height:3.9}),E("wire_buzzer",m["5V_B"],_.plus,"power",{lane:1.8,height:1.7}),E("wire_buzzer",m.BUZ_OUT,_.minus,"ground",{lane:1.7,height:1.9}),E("wire_led",h[2],N.resIn,16171079,{lane:3.2,height:3.8}),E("wire_led",N.resOut,N.anode,16171079,{short:!0}),E("wire_led",m.GND_D,N.cathode,"ground",{lane:3.4,height:2.1});function M(j,Z,ot,ft,vt){const B=[j,ot];if(vt.short)B.push(new C(ot.x,Math.max(ot.y,ft.y)+.24,ot.z),new C(ft.x,Math.max(ot.y,ft.y)+.24,ft.z));else if(vt.servo){const Y=vt.side*(5.25+vt.joint*.28+vt.k*.11),tt=2.02+vt.channel*.13+vt.k*.07,it=4.65+vt.channel*.08+vt.k*.05;B.push(new C(ot.x,tt,ot.z),new C(ot.x,tt,it),new C(Y,tt,it),new C(Y,tt,ft.z),new C(Y,ft.y,ft.z),new C(ft.x,ft.y,ft.z))}else{const Y=vt.lane??3,tt=Math.max(vt.height??2.6,ot.y,ft.y);B.push(new C(ot.x,tt,ot.z),new C(Y,tt,ot.z),new C(Y,tt,ft.z),new C(ft.x,tt,ft.z))}return B.push(ft,Z),B.filter((Y,tt)=>tt===0||Y.distanceToSquared(B[tt-1])>1e-4)}function D(j){let Z=j[0];const ot=new wh;for(let ft=1;ft<j.length-1;ft++){const vt=j[ft-1],B=j[ft],Y=j[ft+1],tt=Math.min(.18,vt.distanceTo(B)*.31,Y.distanceTo(B)*.31),it=B.clone().lerp(vt,tt/vt.distanceTo(B)),gt=B.clone().lerp(Y,tt/B.distanceTo(Y));ot.add(new Da(Z,it)),ot.add(new Qa(it,B,gt)),Z=gt}return ot.add(new Da(Z,j.at(-1))),ot}let F=null;function U(j=!1){t.updateWorldMatrix(!0,!0),o.copy(e.matrixWorld).invert(),(j||!F)&&(F=Kg(Zg(t,e,o)));for(const Z of s){if(!j&&!i[Z.wid].visible)continue;const ot=a(Z.from),ft=a(Z.to);if(!j&&Z.last&&ot.distanceToSquared(Z.last[0])<.0036&&ft.distanceToSquared(Z.last[1])<.0036)continue;const vt=l(Z.from,ot,Z.opts.short?.25:.65),B=l(Z.to,ft,Z.opts.short?.25:.65);let Y=M(ot,ft,vt,B,Z.opts);if(Z.middle)Z.middle.length&&(Y=[ot,vt,...Z.middle.map(Bt=>Bt.clone()),B,ft].filter((Bt,st,ct)=>!st||Bt.distanceToSquared(ct[st-1])>1e-5));else{const Bt=Y.slice(1,-2).some((L,Tt)=>!F.clear(L,Y[Tt+2])),st=F.plan(vt,B),ct=L=>L.slice(1).reduce((Tt,ht,Pt)=>Tt+ht.distanceTo(L[Pt]),0);st&&(Bt||ct(st)+1.3<ct(Y))&&(Y=[ot,...st,ft]),Z.middle=Y.slice(2,-2).map(L=>L.clone())}Y=Y.filter((Bt,st,ct)=>!st||Bt.distanceToSquared(ct[st-1])>1e-6);const tt=D(Y),it=new Vr(tt,Math.min(90,Math.max(20,Math.ceil(tt.getLength()*3))),Z.opts.servo?.034:.047,6,!1),gt=Z.mesh.geometry,Ot=Z.mesh.userData.fullDrawCount,Ft=Ot?Math.min(1,gt.drawRange.count/Ot):1;gt.dispose(),Z.mesh.geometry=it,Z.mesh.userData.fullDrawCount=it.index.count,it.setDrawRange(0,Math.floor(it.index.count*Ft/6)*6),[ot,ft].forEach((Bt,st)=>{const ct=Z.plugs[st];if(ct){const L=(st?B:vt).clone().sub(Bt).normalize();ct.position.copy(Bt).addScaledVector(L,-.075),ct.quaternion.setFromUnitVectors(new C(0,1,0),L)}}),Z.last=[ot,ft]}}const I=new $t,V=[16032353,2792847,14034984,3835647,16171079,10182117,15087942,2106671],H=.36,$=6.6;V.forEach((j,Z)=>{const ot=(Z-(V.length-1)/2)*H,ft=Math.sin(Z*.85)*.14,vt=new xh([new C(-$/2,.08,ot),new C(-$*.18,.08,ot+ft),new C($*.18,.08,ot-ft),new C($/2,.08,ot)]),B=new Rt(new Vr(vt,20,.065,8,!1),new Wt({color:j,roughness:.45}));B.castShadow=!0,I.add(B)});const G=V.length*H+.12;for(const j of[-$/2,$/2]){const Z=kt(.54,.28,G,.05,St.darkPlastic,1);Z.position.set(j,.14,0),I.add(Z);for(let ot=0;ot<V.length;ot++){const ft=(ot-(V.length-1)/2)*H,vt=kt(.24,.05,.05,.01,St.gold,1);vt.position.set(j+(j<0?-.34:.34),.14,ft),I.add(vt)}}return I.visible=!1,e.add(I),{wiresGroup:e,wireGroups:i,matHarness:I,syncWires:U}}function hv(){const n=new $t,t=kt(1.65,.32,.92,.08,St.navy,2);t.position.set(0,-.46,0);const e=kt(1.88,1.05,.88,.18,St.darkSteel,3);e.position.set(0,.08,0);const i=kt(1.72,.14,.72,.05,St.amber,2);i.position.set(0,.62,0);const s=kt(1.7,.88,.12,.03,St.servoBlue,1);s.position.set(0,.06,-.48);const r=kt(.95,.18,.18,.02,St.darkPlastic,1);r.position.set(0,-.22,-.52);const o=fe(.47,.51,.42,28,St.darkPlastic);o.rotation.x=Math.PI/2,o.position.set(0,.08,.54);const a=fe(.43,.43,.07,28,St.gold);a.rotation.x=Math.PI/2,a.position.set(0,.08,.74);const l=fe(.36,.39,.18,28,St.darkSteel);l.rotation.x=Math.PI/2,l.position.set(0,.08,.78);const c=new Wt({color:730432,emissive:671074,emissiveIntensity:.45,roughness:.08,metalness:.92}),h=new Rt(new Ai(.31,24,16,0,Math.PI*2,0,Math.PI*.42),c);h.rotation.x=Math.PI/2,h.position.set(0,.08,.74);const u=new Rt(new Kr(.08,16),new Kn({color:9684477,transparent:!0,opacity:.65}));u.position.set(.11,.19,.98);const p=new Wt({color:4132888,emissive:16723532,emissiveIntensity:.55,roughness:.2,metalness:.1}),f=[[-.64,.28],[.64,.28],[-.64,-.14],[.64,-.14]];for(const[y,_]of f){const N=fe(.11,.12,.08,14,St.darkPlastic);N.rotation.x=Math.PI/2,N.position.set(y,_,.45);const E=new Rt(new Ai(.08,12,12),p);E.position.set(y,_,.48),n.add(N,E)}const v=new Wt({color:16171079,emissive:16171079,emissiveIntensity:.8,roughness:.18,metalness:.1}),x=new Rt(new Ai(.095,12,12),v);x.position.set(.62,.69,.16);const m=new jr(5.6,18,32,1,!0);m.translate(0,-9,0),m.rotateX(-Math.PI/2);const d=new Kn({color:16633954,transparent:!0,opacity:.16,side:mn,depthWrite:!1}),S=new Rt(m,d);return S.position.set(0,.08,.96),S.userData.isCone=!0,S.visible=!1,n.add(t,e,i,s,r,o,a,l,h,u,x,S),{group:n,fovCone:S,statusLedMat:v,irMat:p}}const us=n=>Math.max(0,Math.min(1,n)),ri=n=>1-Math.pow(1-us(n),3),Cc=n=>{const t=us(n);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},Bn=n=>{const t=us(n),e=1.70158;return 1+(e+1)*Math.pow(t-1,3)+e*Math.pow(t-1,2)},we=(n,t,e)=>us((n-t)/Math.max(1e-4,e-t));function cn(n,t,e){return n+(t-n)*e}const zn=.16;function oi(n,t=zn){n.updateMatrixWorld(!0);const e=new Zn,i=new Zn;if(n.traverse(s=>{var r;!s.isMesh||!s.visible||(r=s.userData)!=null&&r.isCone||(s.geometry.boundingBox||s.geometry.computeBoundingBox(),i.copy(s.geometry.boundingBox).applyMatrix4(s.matrixWorld),e.union(i))}),!e.isEmpty()){const s=t-e.min.y;return n.position.y+=s,n.updateMatrixWorld(!0),s}return 0}function dv(){const n=new $t,t=new $t;t.position.set(0,qe,0),n.add(t);const e={},{group:i,tailPivot:s,rails:r,standoffs:o,screws:a}=jg();i.userData={partId:"chassis",step:2,assembledPos:new C(0,0,0),matPos:new C(-14.8,0,-3.5),explodeOffset:new C(0,0,0)},t.add(i),e.chassis=i;const l=new $t,c=[{key:"fl",x:4.35,z:4.8,side:1},{key:"fr",x:-4.35,z:4.8,side:-1},{key:"rl",x:4.35,z:-4.8,side:1},{key:"rr",x:-4.35,z:-4.8,side:-1}],h=[],u=[];for(const O of c){const ut=Ac();ut.rotation.z=O.side>0?-Math.PI/2:Math.PI/2;const rt=O.x-O.side*.65;ut.position.set(rt,-.15,O.z),ut.userData.baseX=rt,ut.userData.basePos=ut.position.clone(),ut.userData.baseRot=ut.rotation.clone(),ut.userData.side=O.side,l.add(ut),h.push(ut),u.push({pins:ut.userData.pins,side:O.side,rear:O.z<0,channel:c.indexOf(O)*2,joint:0})}l.userData={partId:"servos_hip",step:2,assembledPos:new C(0,0,0),matPos:new C(-3.2,0,.4),explodeOffset:new C(0,0,0)},t.add(l),e.servos_hip=l;const p=new $t,f={};for(const O of c){const ut=new $t,rt=O.x+O.side*.45;ut.position.set(rt,-.15,O.z),ut.userData.baseX=rt,ut.userData.basePos=ut.position.clone(),ut.userData.baseRot=ut.rotation.clone(),ut.userData.side=O.side;const mt=new $t,wt=Qg(O.side);mt.add(wt);const Dt=Ac();Dt.scale.setScalar(.76),Dt.rotation.z=O.side>0?-Math.PI/2:Math.PI/2,Dt.position.set(-O.side*.88,-Vn,0),mt.add(Dt),u.push({pins:Dt.userData.pins,side:O.side,rear:O.z<0,channel:c.indexOf(O)*2+1,joint:1});const yt=new $t,Zt=O.side*.62;yt.position.set(Zt,-Vn,0),yt.userData.baseX=Zt,yt.userData.side=O.side;const Yt=tv(O.side);yt.add(Yt),mt.add(yt),ut.add(mt),p.add(ut),f[O.key]={hipPivot:ut,thighGroup:mt,shinGroup:yt}}p.userData={partId:"legs",step:2,assembledPos:new C(0,0,0),matPos:new C(-3.2,0,9.5),explodeOffset:new C(0,0,0)},t.add(p),e.legs=p;const{group:v,screws:x,headerBanks:m}=nv();v.position.set(0,.48,3.2),v.userData={...v.userData,partId:"driver",step:3,assembledPos:new C(0,.48,3.2),matPos:new C(6.5,0,-9.8),explodeOffset:new C(0,4.5,2.5)},t.add(v),e.driver=v;const d=new $t,S=iv();d.add(S),d.rotation.y=Math.PI/2,d.position.set(0,1.95,-.2),d.userData={partId:"controller",step:3,assembledPos:new C(0,1.95,-.2),matPos:new C(15.5,0,-9.5),explodeOffset:new C(0,7.6,0)},t.add(d),e.controller=d;const y=new $t;y.position.set(0,1.45,6.4);const{group:_,earL:N,earR:E,oledFace:T,oledScreen:R}=sv();_.userData={..._.userData,partId:"oled",step:4,assembledPos:new C(0,0,0),matPos:new C(15.5,0,-.5),explodeOffset:new C(0,2,6)},y.add(_),e.oled=_;const{group:b,beamCone:M}=rv();b.position.set(0,-1.05,.95),b.userData={...b.userData,partId:"ultrasonic",step:4,assembledPos:new C(0,-1.05,.95),matPos:new C(15.5,0,8.8),explodeOffset:new C(0,-.5,9.2)},y.add(b),e.ultrasonic=b;const D=ov();D.position.set(0,1.96,-.38),D.userData={...D.userData,partId:"touch",step:4,assembledPos:new C(0,1.96,-.38),matPos:new C(6.5,0,9.8),explodeOffset:new C(-3,8,4)},y.add(D),e.touch=D;const{group:F,fovCone:U,statusLedMat:I,irMat:V}=hv();F.position.set(0,2.38,.38),F.userData={partId:"camera",step:4,assembledPos:new C(0,2.38,.38),matPos:new C(6.5,0,-2.5),explodeOffset:new C(2.5,6,8)};const H=new Ee;H.position.set(0,.08,1.05),F.add(H),y.add(F),e.camera=F;const $=new Wt({color:6758436,roughness:.38}),G=new Rt(new Ai(.29,16,12),$);G.position.set(2.4,-1.34,1.02),G.scale.setScalar(1.25),G.visible=!1;const j=new Ch(16721700,0,4.2);j.position.copy(G.position),j.position.z+=.43;const Z=new $t;Z.position.set(2.5,2.4,1.45),Z.rotation.y=.65;for(const O of[.66,1.02,1.39]){const ut=new Kn({color:16764772,transparent:!0,depthWrite:!1}),rt=new Rt(new Gs(O,.065,6,22,.95),ut);rt.rotation.z=.5,Z.add(rt)}Z.visible=!1,y.add(G,j,Z),t.add(y);const{group:ot,ledMat:ft,buzzerSub:vt,ledSub:B}=av();ot.userData={partId:"audio_led",step:4,assembledPos:new C(0,0,0),matPos:new C(6.5,0,3.8),explodeOffset:new C(4.5,3.5,2.5)},t.add(ot),e.audio_led=ot;const{group:Y,holder:tt,cells:it,buckGroup:gt,swGroup:Ot,swKnob:Ft}=lv();tt.userData.basePos=tt.position.clone(),it.forEach(O=>O.userData.basePos=O.position.clone()),gt.userData.basePos=gt.position.clone(),Ot.userData.basePos=Ot.position.clone(),Y.userData={...Y.userData,partId:"power",step:3,assembledPos:new C(0,0,0),matPos:new C(-3.2,0,-8.2),explodeOffset:new C(0,10,-4)},t.add(Y),e.power=Y;const{wiresGroup:Bt,wireGroups:st,matHarness:ct,syncWires:L}=cv({esp:S.userData.ports,pca:{...v.userData.ports,servoPorts:v.userData.servoPorts},servos:u,holder:tt.userData.ports,buck:gt.userData.ports,sw:Ot.userData.ports,aux:Y.userData.aux.userData.ports,oled:_.userData.ports,us:b.userData.ports,touch:D.userData.ports,buzzer:vt.userData.ports,led:B.userData.ports},t);Bt.userData={partId:"wires",step:3,assembledPos:new C(0,0,0),matPos:new C(-14.8,0,9.5),explodeOffset:new C(0,2.2,0)},t.add(Bt),e.wires=Bt,L(!0);const Tt=Jg();Tt.userData={partId:"shell",step:4,isShell:!0,assembledPos:new C(0,0,0),matPos:new C(0,0,0),explodeOffset:new C(0,14,-.5)},t.add(Tt),e.shell=Tt,n.traverse(O=>{O.isMesh&&O.material&&(O.userData.origMat={opacity:O.material.opacity??1,transparent:!!O.material.transparent,emissive:O.material.emissive?O.material.emissive.clone():null,emissiveIntensity:O.material.emissiveIntensity??0})});let ht=0;function Pt(O=.016){ht+=O,!(ht<.1)&&(ht=0,L())}let _t=0;const bt={bodyY:qe,bodyPitch:0,bodyRoll:0,bodyYaw:0,tailWag:0,headPitch:0,headYaw:0,earWiggle:0,joints:{fl:{hipRad:0,kneeRad:0},fr:{hipRad:0,kneeRad:0},rl:{hipRad:0,kneeRad:0},rr:{hipRad:0,kneeRad:0}}};function Nt(O,ut=!1){ft.emissive.setHex(O?16722474:0),ft.emissiveIntensity=O?2:0,G.visible=ut,$.color.setHex(O?16729152:6758436),$.emissive.setHex(O?16720158:0),$.emissiveIntensity=O?2.6:0,j.intensity=ut&&O?7:0}function P(O,ut){Z.visible=O,O&&Z.children.forEach((rt,mt)=>{rt.material.opacity=.34+.6*(.5+Math.sin(ut/74-mt*.74)*.5)})}function w(O,ut=120){if(M.visible=O,O){const rt=Math.max(4,Math.min(28,ut*.42));M.scale.set(rt/22,rt/22,rt/22)}}function k(O,ut=!1){U.visible=O,U.material.color.setHex(ut?3126159:16633954),U.material.opacity=ut?.2:.14,I.color.setHex(ut?3126159:16171079),I.emissive.setHex(ut?3126159:16171079),I.emissiveIntensity=ut?1.8:.85,V.emissiveIntensity=O||ut?1.35:.45}let q=null;function et(O){O?(q={fov:U.visible,beam:M.visible},U.visible=!1,M.visible=!1):q&&(U.visible=q.fov,M.visible=q.beam,q=null)}function K(O,ut=.016,rt=!1){const mt=rt?1:1-Math.exp(-12*Math.max(.001,ut));bt.bodyY=cn(bt.bodyY,O.bodyY,mt),bt.bodyPitch=cn(bt.bodyPitch,O.bodyPitch,mt),bt.bodyRoll=cn(bt.bodyRoll,O.bodyRoll,mt),bt.bodyYaw=cn(bt.bodyYaw,O.bodyYaw,mt),bt.tailWag=cn(bt.tailWag,O.tailWag,mt),bt.headPitch=cn(bt.headPitch,O.headPitch,mt),bt.headYaw=cn(bt.headYaw,O.headYaw,mt),bt.earWiggle=cn(bt.earWiggle,O.earWiggle,mt),t.position.y=bt.bodyY,t.rotation.set(bt.bodyPitch,bt.bodyYaw,bt.bodyRoll),s.rotation.z=bt.tailWag,y.rotation.set(bt.headPitch,bt.headYaw,0),N.rotation.z=-.24-bt.earWiggle,E.rotation.z=.24+bt.earWiggle;for(const[yt,Zt]of Object.entries(O.joints)){const Yt=f[yt],se=bt.joints[yt];!Yt||!se||(se.hipRad=cn(se.hipRad,Zt.hipRad,mt),se.kneeRad=cn(se.kneeRad,Zt.kneeRad,mt),Yt.thighGroup.rotation.x=se.hipRad,Yt.shinGroup.rotation.x=se.kneeRad)}n.updateMatrixWorld(!0);const wt=new C;let Dt=1/0;for(const yt of Object.values(f))wt.set(0,-4.6,.14),yt.shinGroup.localToWorld(wt),wt.y<Dt&&(Dt=wt.y),wt.set(0,-Vn-.55,0),yt.thighGroup.localToWorld(wt),wt.y<Dt&&(Dt=wt.y);wt.set(0,-.95,0),t.localToWorld(wt),wt.y<Dt&&(Dt=wt.y),Number.isFinite(Dt)&&Dt<.02&&(t.position.y+=.02-Dt)}function xt(){i.rotation.set(0,0,0),r.forEach(O=>O.position.x=O.userData.baseX),o.forEach(O=>O.position.y=O.userData.baseY),a.forEach(O=>{O.position.y=O.userData.baseY,O.rotation.y=0}),h.forEach(O=>{O.position.copy(O.userData.basePos),O.rotation.copy(O.userData.baseRot)});for(const O of Object.values(f))O.hipPivot.position.copy(O.hipPivot.userData.basePos),O.hipPivot.rotation.copy(O.hipPivot.userData.baseRot),O.shinGroup.position.x=O.shinGroup.userData.baseX;v.rotation.set(0,0,0),x.forEach(O=>{O.position.y=O.userData.baseY,O.rotation.y=0}),d.rotation.set(0,Math.PI/2,0),tt.position.copy(tt.userData.basePos),it.forEach(O=>O.position.copy(O.userData.basePos)),gt.position.copy(gt.userData.basePos),Ot.position.copy(Ot.userData.basePos),Ft.position.z=.18,vt.position.copy(vt.userData.basePos),B.position.copy(B.userData.basePos);for(const O of Object.values(st))O.visible=!0,O.traverse(ut=>{ut.userData.isWireTube&&ut.geometry&&ut.geometry.setDrawRange(0,1/0),ut.userData.plugRole&&ut.scale.setScalar(1)});ct.visible=!1}function dt({stepNum:O,isMatLayout:ut,separated:rt=!1,explodeAmt:mt,highlightPartId:wt,highlightWireId:Dt,animPhase:yt,isPlaying:Zt=!1,shellXray:Yt=!1,dt:se=.016}){const z=ut,At=1-Math.exp(-8.5*Math.max(.001,se));if(_t=cn(_t,mt,At),xt(),z){t.position.set(0,0,0),t.rotation.set(0,0,0),y.position.set(0,0,0),y.rotation.set(0,0,0),s.rotation.set(0,0,0);for(const It of Object.values(f))It.thighGroup.rotation.set(0,0,0),It.shinGroup.rotation.set(0,0,0)}else y.position.set(0,1.45,6.4);for(const[It,Qt]of Object.entries(e)){const he=Qt.userData;if(z)Qt.visible=!he.isShell,Qt.position.copy(he.matPos);else{Qt.visible=he.step<=O;const Jt=he.assembledPos.clone().addScaledVector(he.explodeOffset,_t);Qt.position.copy(Jt)}}if(!z&&_t>.001){const It=_t;for(let Qt=0;Qt<h.length;Qt++){const he=h[Qt],Jt=c[Qt];he.position.x+=Jt.side*3*It,he.position.z+=Math.sign(Jt.z)*1.4*It;const _e=f[Jt.key];_e.hipPivot.position.x+=Jt.side*7*It,_e.hipPivot.position.z+=Math.sign(Jt.z)*1.4*It,_e.hipPivot.position.y+=1*It,_e.shinGroup.position.x+=Jt.side*2.8*It}y.rotation.set(0,0,0),t.rotation.set(0,0,0),t.position.set(0,qe,0)}if(z){d.rotation.set(0,0,0);for(const Jt of Object.values(st))Jt.visible=!1;ct.visible=!0;const It=[[-2.2,0,-1.9],[1.8,0,-1.9],[-2.2,0,1.9],[1.8,0,1.9]];h.forEach((Jt,_e)=>{const[Xt,Oe,re]=It[_e];Jt.position.set(Xt,Oe,re),Jt.rotation.set(0,0,-Math.PI/2)}),["fl","fr","rl","rr"].forEach((Jt,_e)=>{const Xt=f[Jt];Xt.hipPivot.position.set(-4.2,0,-3+_e*2),Xt.hipPivot.rotation.set(0,0,Math.PI/2),Xt.thighGroup.rotation.set(0,0,0),Xt.shinGroup.rotation.set(-.32,0,0)}),tt.position.set(1.4,.775,0),it[0].position.set(.38,1.095,0),it[1].position.set(2.42,1.095,0),gt.position.set(-2.5,.09,-1.2),Ot.position.set(-2.5,.26,1.4),vt.position.set(-1.1,0,0),B.position.set(1.1,0,0),n.updateMatrixWorld(!0);for(const Jt of["chassis","wires","driver","camera","touch","controller","oled","ultrasonic"])oi(e[Jt],zn);h.forEach(Jt=>oi(Jt,zn)),Object.values(f).forEach(Jt=>oi(Jt.hipPivot,zn));const he=oi(tt,zn);it.forEach(Jt=>{Jt.position.y+=he}),oi(gt,zn),oi(Ot,zn),oi(vt,zn),oi(B,zn)}let nt=-1,lt=null,Lt=null,Ct=null;if(!z&&!rt&&(Zt||yt<.999)){const It=us(yt);if(O===2){const Qt=ri(we(It,0,.22));i.position.y+=(1-Qt)*2.8,r.forEach(re=>{re.position.x=re.userData.baseX+re.userData.side*(1-Qt)*1.6});const he=we(It,.16,.42);o.forEach((re,Me)=>{const Ge=Bn(we(he,Me*.05,Me*.05+.45));re.position.y=re.userData.baseY+(1-Ge)*2.2}),a.forEach((re,Me)=>{const Ge=ri(we(he,Me*.05+.12,Me*.05+.55));re.position.y=re.userData.baseY+(1-Ge)*2.4,re.rotation.y=(1-Ge)*Math.PI*2});const Jt=we(It,.36,.62);h.forEach((re,Me)=>{const Ge=Bn(we(Jt,Me*.12,Me*.12+.5));re.position.x=re.userData.baseX+re.userData.side*(1-Ge)*2.4});const _e=we(It,.56,.82),Xt=we(It,.72,.96);Object.values(f).forEach((re,Me)=>{const Ge=Bn(we(_e,Me*.12,Me*.12+.52));re.hipPivot.position.x=re.hipPivot.userData.baseX+re.hipPivot.userData.side*(1-Ge)*2.5;const yn=Bn(we(Xt,Me*.12,Me*.12+.52));re.shinGroup.position.x=re.shinGroup.userData.baseX+re.shinGroup.userData.side*(1-yn)*2});const Oe=we(It,.88,1);Oe>0&&(Ct={flex:Math.sin(Oe*Math.PI*2)*.12}),nt=It<.38?0:It<.65?1:2}else if(O===3){const Qt=ri(we(It,0,.25));v.position.y+=(1-Qt)*2.8,v.rotation.x=(1-Qt)*.18;const he=Bn(we(It,.18,.44));d.position.y+=(1-he)*3;const Jt=ri(we(It,.34,.56));tt.position.y=tt.userData.baseY+(1-Jt)*2.5,it.forEach((Me,Ge)=>{const yn=Bn(we(It,.42+Ge*.08,.62+Ge*.08));Me.position.y=Me.userData.baseY+(1-yn)*2.2});const _e=ri(we(It,.48,.68));gt.position.y=gt.userData.baseY+(1-_e)*2;const Xt=Cc(we(It,.64,.78));Ft.position.z=cn(-.22,.18,Xt);const Oe=we(It,.78,1),re=["wire_power","wire_i2c_driver","wire_servos"];if(Oe>0){const Me=1/re.length,Ge=Math.min(re.length-1,Math.floor(Oe/Me));lt=re[Ge],re.forEach((yn,qs)=>{const xs=st[yn];if(!xs)return;const fi=us((Oe-qs*Me)/Me),to=Cc(fi);xs.traverse(Mn=>{if(Mn.userData.isWireTube&&Mn.geometry){const A=Math.floor(Mn.userData.fullDrawCount*to/48)*48;Mn.geometry.setDrawRange(0,A)}Mn.userData.plugRole==="start"?Mn.scale.setScalar(fi>.02?Math.min(1,fi*6):.001):Mn.userData.plugRole==="end"&&Mn.scale.setScalar(fi>.82?Math.min(1,(fi-.82)*6):.001)})})}nt=It<.28?0:It<.56?1:2}else if(O===4){const Qt=Bn(we(It,0,.28));_.position.z+=(1-Qt)*2.8,N.rotation.z=-.24-Math.sin(Qt*Math.PI)*.2,E.rotation.z=.24+Math.sin(Qt*Math.PI)*.2;const he=Bn(we(It,.22,.44));b.position.z+=(1-he)*2.4;const Jt=ri(we(It,.36,.54));D.position.y+=(1-Jt)*2.2;const _e=Bn(we(It,.46,.72));F.position.y+=(1-_e)*3,F.position.z+=(1-_e)*1.4;const Xt=ri(we(It,.68,.9));Tt.position.y+=(1-Xt)*4.2;const Oe=ri(we(It,.6,.85));ot.position.y+=(1-Oe)*1.8,It>.72&&(Lt=!0);const re=we(It,.76,1);re>0&&(Ct={headYaw:Math.sin(re*Math.PI*2)*.34,tailWag:Math.sin(re*Math.PI*5)*.45}),nt=It<.45?0:It<.72?1:2}}if(!z&&O===3&&Dt){const It={wire_i2c_oled:"oled",wire_us:"ultrasonic",wire_touch:"touch",wire_buzzer:"audio_led",wire_led:"audio_led"}[Dt];It&&e[It]&&(e[It].visible=!0)}const qt=Dt||lt,ye=!!wt,Te=!!qt;for(const[It,Qt]of Object.entries(e)){if(It==="wires"&&Te)continue;const he=ye&&It===wt,Jt=ye&&!he||Te,_e=Qt.userData.isShell&&Yt;Qt.traverse(Xt=>{if(!Xt.isMesh||!Xt.userData.origMat||Xt===M||Xt===U||Xt===R)return;const Oe=Xt.userData.origMat;_e?(Xt.material.transparent=!0,Xt.material.opacity=.24,Xt.material.depthWrite=!1,Xt.material.emissive&&(Xt.material.emissiveIntensity=0)):Jt?(Xt.material.transparent=!0,Xt.material.opacity=.22,Xt.material.depthWrite=!1,Xt.material.emissive&&(Xt.material.emissiveIntensity=0)):(Xt.material.transparent=Oe.transparent,Xt.material.opacity=Oe.opacity,Xt.material.depthWrite=!0,Xt.material.depthTest=!0,Xt.renderOrder=0,Xt.material.emissive&&(Xt.material.emissive.copy(he?new jt(16633954):Oe.emissive),Xt.material.emissiveIntensity=he?.35:Oe.emissiveIntensity))})}if(O===3&&(Zt||yt<.999)&&yt<.4){const It=Math.min(3,Math.floor(yt/.4*4));m.forEach((Qt,he)=>{Qt.traverse(Jt=>{Jt.isMesh&&Jt.material&&Jt.material.emissive&&(Jt.material.emissive.setHex(he===It?16633954:0),Jt.material.emissiveIntensity=he===It?.5:0)})})}const ae=new Set(["wire_i2c_oled","wire_us","wire_touch","wire_buzzer","wire_led"]);for(const[It,Qt]of Object.entries(st)){if(z||_t>.04||O!==3){Qt.visible=!1;continue}const he=!Te||It===qt,Jt=O>=4||!ae.has(It)||qt===It,_e=O===3?yt>=.78:!ae.has(It)||O>4||yt>=.92;Qt.visible=Jt&&(_e||It===Dt)&&(!Dt||It===Dt),Qt.visible&&Qt.traverse(Xt=>{!Xt.isMesh||!Xt.userData.origMat||(Xt.material.depthTest=!0,Xt.material.depthWrite=!(Te&&It===qt),Xt.renderOrder=0,Xt.material.transparent=!he||!!Te,Xt.material.opacity=he?1:.14,Xt.material.emissive&&(Xt.material.emissive.copy(Te&&It===qt?Xt.material.color:new jt(0)),Xt.material.emissiveIntensity=Te&&It===qt?.26:0))})}return{activeTaskIndex:nt,activeAutoWireId:lt,stepSelfTestLed:Lt,stepSelfTestPose:Ct}}return{root:n,bodyRoot:t,partGroups:e,cameraGroup:F,fpvAnchor:H,oledFace:T,setLedState:Nt,setBuzzerFeedback:P,setBeamVisible:w,setFovVisible:k,setConesTemporaryHidden:et,applyPose:K,applyBuildState:dt,syncWires:Pt}}const Si=55,Oa=[{kind:"bottle_wine",x:-37,z:9,r:2,h:12,color:"#75401f",label:"琥珀瓶"},{kind:"chair",x:35,z:32,w:8.5,d:8.5,h:12.6,rot:-.65,color:"#c48a4e",label:"椅子"},{kind:"cup",x:-32,z:32,r:2.7,h:5.6,rot:.6,color:"#f4f1ea",label:"杯子"},{kind:"car",x:-28,z:-16,w:7.4,d:14.5,h:5.6,rot:.4,color:"#c83430",label:"汽车"},{kind:"bottle",x:-4.2,z:22,r:2.2,h:10.6,color:"#58b4d1",label:"瓶子"},{kind:"cup",x:3.85,z:19.75,r:2.8,h:5.8,rot:-1.05,color:"#f4f1ea",label:"杯子"},{kind:"bottle_wine",x:-19,z:14,r:1.9,h:11.4,color:"#2b6e44",label:"酒瓶"},{kind:"chair",x:-22,z:25.5,w:8.5,d:8.5,h:12.6,rot:.72,color:"#c48a4e",label:"椅子"},{kind:"car",x:23,z:22.5,w:7.4,d:14.5,h:5.6,rot:-1.88,color:"#c83430",label:"汽车"},{kind:"table",x:0,z:-24,w:15,d:10,h:8.4,rot:.08,color:"#b8834b",label:"餐桌"}];function uv(){const n=document.createElement("canvas");n.width=256,n.height=96;const t=n.getContext("2d");t.fillStyle="#f8f6ee",t.fillRect(0,0,256,96),t.fillStyle="#1e3a5c",t.fillRect(0,0,256,16),t.fillRect(0,80,256,16),t.fillStyle="#3b82b6",t.fillRect(16,30,120,12),t.fillStyle="#8cb4d0",t.fillRect(16,50,88,7),t.fillRect(16,62,68,7),t.fillStyle="#e6b843",t.beginPath(),t.arc(204,48,18,0,Math.PI*2),t.fill();const e=new _s(n);return e.colorSpace=Be,e}function Pc(n,t,e,i=!1){const s=new $t,r=new el({color:e,roughness:.14,metalness:.06,transparent:!0,opacity:i?.92:.78,clearcoat:.9,clearcoatRoughness:.12}),o=i?[new at(0,0),new at(n,0),new at(n*1.02,t*.56),new at(n*.92,t*.64),new at(n*.42,t*.74),new at(n*.34,t*.94),new at(n*.38,t*.96),new at(n*.34,t),new at(0,t)]:[new at(0,0),new at(n*.96,0),new at(n,t*.08),new at(n,t*.58),new at(n*.94,t*.66),new at(n*.55,t*.78),new at(n*.34,t*.85),new at(n*.34,t*.95),new at(0,t*.95)],a=new Rt(new Zr(o,32),r);if(a.castShadow=!0,a.receiveShadow=!0,s.add(a),!i){const u=new Wt({color:3907010,roughness:.25,transparent:!0,opacity:.52}),p=new Rt(new xn(n*.88,n*.88,t*.52,24),u);p.position.y=t*.265,s.add(p)}const l=new Wt({map:uv(),roughness:.68,metalness:0}),c=new Rt(new xn(n+.05,n+.05,t*.24,28,1,!0),l);c.position.y=i?t*.3:t*.36,s.add(c);const h=new Rt(new xn(n*.39,n*.39,t*.095,24),new Wt({color:i?6035995:1454676,roughness:.36}));return h.position.y=i?t*.96:t*.955,h.castShadow=!0,s.add(h),s}function Dh(n,t){const e=new $t,i=new el({color:16250093,roughness:.18,metalness:.04,clearcoat:.8,clearcoatRoughness:.15}),s=new Rt(new xn(n*1.48,n*1,.42,32),i);s.position.y=.21,s.castShadow=!0,s.receiveShadow=!0,e.add(s);const r=[new at(0,.38),new at(n*.82,.38),new at(n*.96,t*.55),new at(n,t),new at(n*.88,t),new at(n*.84,t*.55),new at(n*.72,.72),new at(0,.72)],o=new Rt(new Zr(r,32),i);o.castShadow=!0,o.receiveShadow=!0,e.add(o);const a=new Rt(new xn(n*.86,n*.86,.18,28),new Wt({color:3875090,roughness:.18}));a.position.y=t-.55,e.add(a);const l=new Rt(new Gs(n*.99,.09,10,32),new Wt({color:1981020,roughness:.35}));l.rotation.x=Math.PI/2,l.position.y=t-.1,e.add(l);const c=new Rt(new Gs(t*.3,.34,14,28,Math.PI*1.15),i);return c.rotation.z=-Math.PI*.57,c.position.set(n*.92,t*.54,0),c.castShadow=!0,e.add(c),e}function fv(){const n=new $t,t=new Wt({color:13143376,roughness:.52}),e=new Wt({color:10184756,roughness:.58}),i=6,s=6.4,r=6;for(const[c,h]of[[-2.7,-2.5],[2.7,-2.5],[-2.7,2.5],[2.7,2.5]]){const u=new Rt(new $e(.68,i,.68,2,.1),e);u.position.set(c,i/2,h),u.castShadow=!0,u.receiveShadow=!0,n.add(u)}for(const c of[-2.5,2.5]){const h=new Rt(new $e(5.2,.38,.38,1,.06),e);h.position.set(0,1.9,c),n.add(h)}const o=new Rt(new $e(s,.58,r,2,.14),t);o.position.y=i+.25,o.castShadow=!0,o.receiveShadow=!0,n.add(o);for(const c of[-2.7,2.7]){const h=new Rt(new $e(.66,6.4,.66,2,.1),t);h.position.set(c,i+3.5,-2.6),h.castShadow=!0,n.add(h)}const a=new Rt(new $e(6.2,.9,.62,2,.14),t);a.position.set(0,i+6.4,-2.6),a.castShadow=!0,n.add(a);const l=new Rt(new $e(5.2,.5,.44,1,.08),e);l.position.set(0,i+2.1,-2.6),n.add(l);for(const c of[-1.4,0,1.4]){const h=new Rt(new $e(.45,4.1,.34,1,.06),t);h.position.set(c,i+4.2,-2.6),h.castShadow=!0,n.add(h)}return n}function pv(){const n=new $t,t=new el({color:13381164,roughness:.24,metalness:.42,clearcoat:.95,clearcoatRoughness:.12}),e=new Wt({color:1451062,roughness:.08,metalness:.85}),i=new Wt({color:1448223,roughness:.85}),s=new Wt({color:14278888,roughness:.22,metalness:.88}),r=new Rt(new $e(6.8,2.2,13.8,3,.55),t);r.position.y=2.05,r.castShadow=!0,r.receiveShadow=!0,n.add(r);const o=new Rt(new $e(5.8,2.1,6.8,3,.6),t);o.position.set(0,3.85,-.5),o.castShadow=!0,n.add(o);const a=new Rt(new hn(5.1,1.65,.2),e);a.position.set(0,3.7,2.9),a.rotation.x=-.35;const l=new Rt(new hn(5,1.55,.2),e);l.position.set(0,3.65,-3.9),l.rotation.x=.38,n.add(a,l);for(const p of[-1,1]){const f=new Rt(new hn(.16,1.35,5.2),e);f.position.set(p*2.86,3.85,-.5),n.add(f)}for(const[p,f]of[[-3.35,4.1],[3.35,4.1],[-3.35,-4.1],[3.35,-4.1]]){const v=new Rt(new xn(1.42,1.42,.95,24),i);v.rotation.z=Math.PI/2,v.position.set(p,1.42,f),v.castShadow=!0;const x=new Rt(new xn(.86,.86,1,18),s);x.rotation.z=Math.PI/2,x.position.set(p,1.42,f),n.add(v,x)}const c=new Wt({color:16775388,emissive:16770206,emissiveIntensity:1.8});for(const p of[-2.2,2.2]){const f=new Rt(new $e(1.25,.6,.26,1,.1),c);f.position.set(p,2.15,6.86),n.add(f)}const h=new Rt(new $e(2.6,.72,.2,1,.08),i);h.position.set(0,1.72,6.86),n.add(h);const u=new Wt({color:16726832,emissive:16722464,emissiveIntensity:1.2});for(const p of[-2.3,2.3]){const f=new Rt(new $e(1.2,.52,.22,1,.08),u);f.position.set(p,2.25,-6.86),n.add(f)}return n}function mv(){const n=new $t,t=new Wt({color:12749394,roughness:.56}),e=new Wt({color:9396274,roughness:.6}),i=7.4;for(const[o,a]of[[-6.2,-4],[6.2,-4],[-6.2,4],[6.2,4]]){const l=new Rt(new $e(.85,i,.85,2,.12),e);l.position.set(o,i/2,a),l.castShadow=!0,l.receiveShadow=!0,n.add(l)}const s=new Rt(new $e(14.8,.85,9.8,2,.2),t);s.position.y=i+.4,s.castShadow=!0,s.receiveShadow=!0,n.add(s);const r=Dh(1.5,3.2);return r.position.set(-2.5,i+.82,.8),r.rotation.y=.5,n.add(r),n}function gv(n){let t;if(n.kind==="bottle")t=Pc(n.r,n.h,n.color,!1);else if(n.kind==="bottle_wine")t=Pc(n.r,n.h,n.color,!0);else if(n.kind==="cup")t=Dh(n.r,n.h);else if(n.kind==="chair")t=fv();else if(n.kind==="car")t=pv();else if(n.kind==="table")t=mv();else{t=new $t;const e=new Rt(new $e(n.w||6,n.h||6,n.d||6,3,.5),new Wt({color:n.color||"#d49a5a",roughness:.58}));e.position.y=(n.h||6)/2,t.add(e)}return t.rotation.y=n.rot||0,t.position.set(n.x,0,n.z),t}const Ir=new Uint8ClampedArray(256);for(let n=0;n<256;n++)Ir[n]=Math.min(255,Math.round(Math.pow(n/255,1/2.2)*255));function vv(n,t){const e=new vh,i=new jt(16184296),s=new jt(329745);e.background=i.clone(),e.fog=new Ka(16184296,85,190);const r=new Ze(40,1,.5,400);r.position.set(16,15,22);const o=640,a=400,l=new Ze(50,o/a,.35,150),c=new di(o,a),h=new Uint8Array(o*a*4);let u=null;const p=new $0({antialias:!0,powerPreference:"high-performance"});p.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),p.shadowMap.enabled=!0,p.shadowMap.type=kc,p.toneMapping=Hc,p.toneMappingExposure=1.05,n.appendChild(p.domElement);const f=new Pa(p);e.environment=f.fromScene(new Wg,.04).texture,e.environmentIntensity=.62;const v=new Dg(r,p.domElement);v.enableDamping=!0,v.dampingFactor=.08,v.maxPolarAngle=Math.PI/2-.04,v.minDistance=8,v.maxDistance=95,v.target.set(0,3.2,0);const x={active:!1,pos:new C,target:new C};v.addEventListener("start",()=>{x.active=!1});const m=new bg(16776693,14209214,.9);e.add(m);const d=new ko(16775402,1.45);d.position.set(22,38,24),d.castShadow=!0,d.shadow.mapSize.set(2048,2048),d.shadow.camera.near=5,d.shadow.camera.far=120,d.shadow.camera.left=-45,d.shadow.camera.right=45,d.shadow.camera.top=45,d.shadow.camera.bottom=-45,d.shadow.bias=-5e-4,e.add(d);const S=new ko(15660543,.42);S.position.set(-20,18,-18),e.add(S);const y=new ko(10207487,0);y.position.set(-18,22,32),e.add(y);const _=new Eg(16773590,0,58,Math.PI/3.4,.65,1.15);_.castShadow=!1;const N=new Ee;e.add(_,N),_.target=N;const E=new gs(320,320),T=new Wt({color:16052452,roughness:.92,metalness:0}),R=new Rt(E,T);R.rotation.x=-Math.PI/2,R.receiveShadow=!0,e.add(R);const b=new wc(240,48,14736075,15328470);b.position.y=.01,e.add(b);const M=new wc(240,48,2504788,1582394);M.position.y=.012,M.visible=!1,e.add(M);const D=new Rt(new hn(46,.16,32),new Wt({map:Xg(),roughness:.78}));D.position.set(0,.08,0),D.receiveShadow=!0,e.add(D);const F=new $t,U=[];for(const k of Oa){const q=gv(k);F.add(q),q.traverse(et=>{et.isMesh&&U.push(et)})}F.visible=!1,e.add(F);const I=dv();e.add(I.root);let V=!1,H=!1;function $(){H&&V?(e.background.copy(s),e.fog.color.copy(s),m.color.setHex(5929384),m.groundColor.setHex(593432),m.intensity=.07,d.intensity=.04,S.intensity=.02,y.intensity=.09,e.environmentIntensity=.05,T.color.setHex(791070),b.visible=!1,M.visible=!0,_.intensity=3.8,p.toneMappingExposure=1.35):(e.background.copy(i),e.fog.color.copy(i),m.color.setHex(16776693),m.groundColor.setHex(14209214),m.intensity=.9,d.intensity=1.45,S.intensity=.42,y.intensity=0,e.environmentIntensity=.62,T.color.setHex(16052452),b.visible=!0,M.visible=!1,_.intensity=0,p.toneMappingExposure=1.05)}function G(k){V=!!k,$()}function j(k){k.updateMatrixWorld(!0);const q=new Zn,et=new Zn;return k.traverse(K=>{var xt;!K.isMesh||!K.visible||(xt=K.userData)!=null&&xt.isCone||(K.geometry.boundingBox||K.geometry.computeBoundingBox(),et.copy(K.geometry.boundingBox).applyMatrix4(K.matrixWorld),q.union(et))}),q}const Z=new Map;function ot(k,q,et){if(!t)return;if(!q){t.innerHTML="",Z.clear();return}const K=n.clientWidth,xt=n.clientHeight;if(K===0||xt===0)return;const dt=new C;for(const O of k){const ut=I.partGroups[O.id];if(!ut)continue;if(!ut.visible){const Zt=Z.get(O.id);Zt&&(Zt.style.display="none");continue}let rt=Z.get(O.id);rt||(rt=document.createElement("button"),rt.type="button",rt.className="mat-label",rt.textContent=O.matLabel,rt.dataset.partId=O.id,t.appendChild(rt),Z.set(O.id,rt));const mt=j(ut);mt.isEmpty()?(ut.getWorldPosition(dt),dt.y+=1.4):(mt.getCenter(dt),dt.y=mt.max.y+.55),dt.project(r);const wt=(dt.x*.5+.5)*K,Dt=(-dt.y*.5+.5)*xt,yt=dt.z<1&&wt>28&&wt<K-28&&Dt>26&&Dt<xt-24;rt.style.display=yt?"block":"none",rt.style.left=`${wt}px`,rt.style.top=`${Dt}px`,rt.classList.toggle("is-active",et===O.id)}}function ft(k){H=!!k,v.enabled=!0,D.visible=!k,F.visible=k,k||(I.root.position.set(0,0,0),I.root.rotation.set(0,0,0)),$()}const vt={parts:{pos:[0,39,27],target:[0,.4,0]},chassis:{pos:[15.5,11.5,18],target:[0,3.6,.2]},electronics:{pos:[13,14.5,13.5],target:[0,5.2,.6]},vision:{pos:[14.5,11.8,22.5],target:[0,6.2,8.2]},deploy:{pos:[15.5,12.2,23.5],target:[0,5.8,7.2]}};function B(k,q=null,et=null,K=!1){let xt,dt;if(q&&I.partGroups[q]){const O=j(I.partGroups[q]),ut=new C;O.isEmpty()?I.partGroups[q].getWorldPosition(ut):O.getCenter(ut),xt=ut,dt=new C(ut.x+11,ut.y+8,ut.z+13)}else if(k==="separated")xt=et==="chassis"?new C(0,4,0):new C(0,10,1.5),dt=et==="chassis"?new C(30,24,34):new C(39,33,45);else if(k==="mat")xt=new C(0,.4,0),dt=new C(0,39,27);else if(k==="arena"){const O=I.root.position.x,ut=I.root.position.z;xt=new C(O,4.2,ut+10),dt=new C(O+22,17,ut-15)}else et&&vt[et]?(xt=new C(...vt[et].target),dt=new C(...vt[et].pos)):(xt=new C(0,4.2,.5),dt=new C(16,14,19));K?(x.active=!1,v.target.copy(xt),r.position.copy(dt)):(x.target.copy(xt),x.pos.copy(dt),x.active=!0)}const Y=new C,tt=new C,it=new qn,gt=new C,Ot=new C;function Ft(k,q=!1){if(!k){v.enabled=!0,q&&B("arena");return}x.active=!1,v.enabled=!1,I.root.updateMatrixWorld(!0),I.fpvAnchor.getWorldPosition(tt),I.cameraGroup.getWorldQuaternion(it),gt.set(0,0,1).applyQuaternion(it),Ot.set(1,0,0).applyQuaternion(it),Y.copy(tt).addScaledVector(gt,20).addScaledVector(Ot,9),Y.y+=8,tt.y-=2,tt.addScaledVector(Ot,3.1),r.position.lerp(Y,q?1:.12),v.target.lerp(tt,q?1:.16)}const Bt=new C,st=new qn,ct=new C,L=new C;function Tt(){I.root.updateMatrixWorld(!0),I.fpvAnchor.getWorldPosition(Bt),I.cameraGroup.getWorldQuaternion(st),ct.set(0,-.14,1).applyQuaternion(st).normalize(),L.copy(Bt).addScaledVector(ct,18),_.position.copy(Bt),N.position.copy(L),l.position.copy(Bt),l.lookAt(L)}function ht(k){if(!k)return;Tt();const q=p.getRenderTarget(),et=p.toneMapping;I.setConesTemporaryHidden(!0),p.toneMapping=Xn,p.setRenderTarget(c),p.render(e,l),p.readRenderTargetPixels(c,0,0,o,a,h),p.setRenderTarget(q),p.toneMapping=et,I.setConesTemporaryHidden(!1),k.width!==o&&(k.width=o),k.height!==a&&(k.height=a);const K=k.getContext("2d");u||(u=K.createImageData(o,a));const xt=u.data;for(let dt=0;dt<a;dt++){const O=(a-1-dt)*o*4,ut=dt*o*4;for(let rt=0;rt<o*4;rt+=4){const mt=O+rt,wt=ut+rt;xt[wt]=Ir[h[mt]],xt[wt+1]=Ir[h[mt+1]],xt[wt+2]=Ir[h[mt+2]],xt[wt+3]=255}}K.putImageData(u,0,0)}const Pt=new Cg;function _t(k=0){const q=I.root.rotation.y+k,et=new C(Math.sin(q),0,Math.cos(q)).normalize(),K=new C(I.root.position.x+et.x*7.2,4.5,I.root.position.z+et.z*7.2);Pt.set(K,et),Pt.far=140;const xt=Pt.intersectObjects(U,!1);let dt=140;if(xt.length>0&&(dt=Math.min(dt,xt[0].distance)),Math.abs(et.x)>1e-4){const O=((et.x>0?Si:-Si)-K.x)/et.x;O>0&&(dt=Math.min(dt,O))}if(Math.abs(et.z)>1e-4){const O=((et.z>0?Si:-Si)-K.z)/et.z;O>0&&(dt=Math.min(dt,O))}return Math.max(2,dt)}function bt(k,q){if(Math.abs(k)>Si-8||Math.abs(q)>Si-8)return!0;const et=6.8;for(const K of Oa){const xt=K.r?K.r:Math.max(K.w,K.d)*.46;if(Math.hypot(k-K.x,q-K.z)<et+xt)return!0}return!1}function Nt(){const k=n.clientWidth,q=n.clientHeight;k<=0||q<=0||(r.aspect=k/q,r.updateProjectionMatrix(),p.setSize(k,q,!1))}new ResizeObserver(Nt).observe(n),Nt();function w(k=.016){if(x.active){const q=1-Math.exp(-6.5*Math.max(.001,k));r.position.lerp(x.pos,q),v.target.lerp(x.target,q),r.position.distanceTo(x.pos)<.08&&v.target.distanceTo(x.target)<.08&&(x.active=!1)}Tt(),v.update(),p.render(e,r)}return{scene:e,camera:r,controls:v,dog:I,setMode:ft,setNightMode:G,frameCamera:B,updateChaseCamera:Ft,renderFpvToCanvas:ht,measureDistanceCm:_t,checkCollision:bt,syncMatLabels:ot,render:w}}function _v(n,{dogX:t,dogZ:e,dogYaw:i,obstacles:s,arenaHalfSize:r}){if(!n)return;const o=n.getContext("2d"),a=n.width,l=n.height;o.clearRect(0,0,a,l),o.fillStyle="#f8f5ea",o.fillRect(0,0,a,l),o.strokeStyle="#e4dfd1",o.lineWidth=1;const c=a/8;for(let f=1;f<8;f++)o.beginPath(),o.moveTo(f*c,0),o.lineTo(f*c,l),o.stroke(),o.beginPath(),o.moveTo(0,f*c),o.lineTo(a,f*c),o.stroke();const h=f=>(f+r)/(r*2)*a;for(const f of s){const v=h(f.x),x=h(f.z);if(o.fillStyle=f.color||"#d59f63",f.kind==="cylinder"){const m=f.r/(r*2)*a;o.beginPath(),o.arc(v,x,Math.max(4,m),0,Math.PI*2),o.fill()}else{const m=f.w/(r*2)*a,d=f.d/(r*2)*l;o.save(),o.translate(v,x),o.rotate(-(f.rot||0)),o.fillRect(-m/2,-d/2,m,d),o.restore()}}const u=h(t),p=h(e);o.save(),o.translate(u,p),o.rotate(-i),o.fillStyle="rgba(235, 112, 82, 0.22)",o.beginPath(),o.moveTo(0,4),o.lineTo(-10,26),o.lineTo(10,26),o.closePath(),o.fill(),o.fillStyle="#1e3a5c",o.beginPath(),o.roundRect(-6,-8,12,16,3),o.fill(),o.fillStyle="#fdd062",o.beginPath(),o.arc(0,6,4,0,Math.PI*2),o.fill(),o.restore()}let Zi=null;function xv(){if(!Zi&&typeof window<"u"){const n=window.AudioContext||window.webkitAudioContext;n&&(Zi=new n)}return Zi&&Zi.state==="suspended"&&Zi.resume().catch(()=>{}),Zi}function Gr(n=880,t=.09,e="sine",i=.08){const s=xv();if(!s)return;const r=s.currentTime,o=s.createOscillator(),a=s.createGain();o.type=e,o.frequency.setValueAtTime(n,r),a.gain.setValueAtTime(i,r),a.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(a),a.connect(s.destination),o.start(r),o.stop(r+t+.02)}function Wr(n=!0){n&&(Gr(980,.07,"triangle",.07),setTimeout(()=>Gr(1320,.09,"triangle",.07),75))}function Lh(n=!0,t=.11){n&&Gr(620,t,"square",.05)}function Ih(n=!0){if(!n)return;[659,784,987,1318].forEach((e,i)=>{setTimeout(()=>Gr(e,.08,"triangle",.065),i*95)})}const Nh="hakimi_vision_state_v3";function yv(){try{return JSON.parse(localStorage.getItem(Nh)||"{}")}catch{return{}}}const Ds=yv(),g={stepIdx:0,activeView:"platform",workbenchHash:"#detection",arenaTab:"vision",lang:Ds.lang==="en"?"en":"zh",partDetailId:null,hoveredPartId:null,hoveredWireId:null,isPlaying:!1,playSpeed:1,animPhase:1,exploded:!1,shellXray:!1,showFov:!0,nightMode:Ds.nightMode??!0,settingsOpen:!1,flowModalOpen:!1,selectedFlowId:"way_clear",deploy:{status:"idle",models:Object.fromEntries(ji.map(n=>[n.file,{state:"pending",sizeMB:null}])),logs:[]},vision:{mode:"auto",view:"raw",live:!0,running:!1,boxes:[],hasEnhanced:!1,enhancing:!1,summaryText:"",progressText:"",provider:"",lastElapsedMs:0,lastModeLabel:"",lastTargetLabel:"—",lastLuma:null,lastEnhancedLuma:null,lastEnhancedRescued:0},simConfig:{target:"sim",buzzerAudio:Ds.buzzerAudio??!0,showBeam:Ds.showBeam??!1,chaseCam:Ds.chaseCam??!1},drive:{mode:"manual",speedPct:70,pitchDeg:0,action:"stand",ledOn:!1,buzzerUntil:0,patStartedAt:-1/0,mood:"happy",gaitLabel:"STAND",frontDistCm:null,keys:{up:!1,down:!1,left:!1,right:!1},dpad:{throttle:0,turn:0},serialLines:[]}};function Hn(){try{localStorage.setItem(Nh,JSON.stringify({lang:g.lang,buzzerAudio:g.simConfig.buzzerAudio,showBeam:g.simConfig.showBeam,showFov:g.showFov,nightMode:g.nightMode,chaseCam:g.simConfig.chaseCam}))}catch{}}function rn(n){return String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")}function Pe(){var n;return((n=es[g.stepIdx])==null?void 0:n.id)||"parts"}function Uh(){const n=window.location.hash||"#parts",t=es.findIndex(e=>e.hash===n);g.stepIdx=t>=0?t:0,g.partDetailId=null,g.hoveredPartId=null,g.hoveredWireId=null,g.isPlaying=!1,g.animPhase=1,g.exploded=!1}function Oh(){return g.drive.serialLines.map(n=>`<div class="${n.level==="warn"?"serial-line--warn":n.level==="ok"?"serial-line--ok":""}">[${n.ts}] ${rn(n.msg)}</div>`).join("")}function Fh(){return g.deploy.logs.length===0?`<div>${g.lang==="zh"?"可选检查：确认模型文件能否访问，无需先检查即可使用功能。":"Optional: check model file availability. Inference loads models on demand."}</div>`:g.deploy.logs.map(n=>`<div class="${n.level==="warn"?"serial-line--warn":n.level==="ok"?"serial-line--ok":""}">[${n.ts}] ${rn(n.msg)}</div>`).join("")}function Ae(n,t=""){const i=new Date().toTimeString().slice(0,8);g.drive.serialLines.push({ts:i,msg:n,level:t}),g.drive.serialLines.length>60&&g.drive.serialLines.shift();const s=document.getElementById("serial-log");s&&(s.innerHTML=Oh(),s.scrollTop=s.scrollHeight)}function Ki(n,t=""){const i=new Date().toTimeString().slice(0,8);g.deploy.logs.push({ts:i,msg:n,level:t}),g.deploy.logs.length>40&&g.deploy.logs.shift();const s=document.getElementById("deploy-log");s&&(s.innerHTML=Fh(),s.scrollTop=s.scrollHeight)}const Mv="modulepreload",Sv=function(n,t){return new URL(n,t).href},Rc={},bv=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let o=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=o(e.map(h=>{if(h=Sv(h,i),h in Rc)return;Rc[h]=!0;const u=h.endsWith(".css"),p=u?'[rel="stylesheet"]':"";if(!!i)for(let x=a.length-1;x>=0;x--){const m=a[x];if(m.href===h&&(!u||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${p}`))return;const v=document.createElement("link");if(v.rel=u?"stylesheet":Mv,u||(v.as="script"),v.crossOrigin="",v.href=h,c&&v.setAttribute("nonce",c),document.head.appendChild(v),u)return new Promise((x,m)=>{v.addEventListener("load",x),v.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})},Fa=["自行车","船","瓶子","公交车","汽车","猫","椅子","杯子","狗","摩托车","人","餐桌"],ke=256,Dc=.85;function Nr(n){return new URL(n,window.location.href).href}const wv={B:"B_original_finetuned.onnx",C:"best_unet.onnx + C_mixed_finetuned.onnx"},sl=document.createElement("canvas");sl.width=32;sl.height=32;const Lc=sl.getContext("2d",{willReadFrequently:!0});function Ba(n){Lc.drawImage(n,0,0,32,32);const t=Lc.getImageData(0,0,32,32).data;let e=0;for(let i=0;i<t.length;i+=4)e+=.2126*t[i]+.7152*t[i+1]+.0722*t[i+2];return e/(1024*255)}function Ev(){if(typeof Worker!="function"||typeof OffscreenCanvas!="function"||typeof createImageBitmap!="function")return null;let n;try{n=new Worker(Nr("./workbench/detection-live-worker.js?v=hakimi-5"),{type:"module"})}catch{return null}let t=0,e=null,i=!1,s=!1,r=null;function o(l){l&&(l.timer&&clearTimeout(l.timer),l.capTimer&&clearTimeout(l.capTimer))}function a(l,c,h=!1){if(h&&!i&&(i=!0,n.terminate()),!e)return;const u=e;e=null,o(u),l?u.reject(l):u.resolve(c)}return n.onmessage=({data:l})=>{var c,h;if((e==null?void 0:e.id)===l.id){if(l.progress){(c=e.resetTimer)==null||c.call(e),(h=e.onProgress)==null||h.call(e,l.progress);return}a(l.error?new Error(l.error):null,l.result)}},n.onerror=l=>{l.preventDefault(),r=new Error(l.message||"后台检测线程不可用"),a(r,null,!0)},n.onmessageerror=()=>{r=new Error("后台检测结果读取失败"),a(r,null,!0)},{async run(l,c="auto",h=.8,u=null){if(r)throw r;if(i||e||s)return null;s=!0;const p=performance.now();try{const f=Ba(l),v=await createImageBitmap(l);if(i||r)throw v.close(),r||new DOMException("已停止检测","AbortError");const x=++t,m=await new Promise((T,R)=>{const b={id:x,onProgress:u,resolve:T,reject:R,timer:null,capTimer:setTimeout(()=>{r=new Error("后台检测超时，请重试"),a(r,null,!0)},24e4),resetTimer(){b.timer&&clearTimeout(b.timer),b.timer=setTimeout(()=>{r=new Error("后台检测无响应，请重试"),a(r,null,!0)},45e3)}};b.resetTimer(),e=b;try{n.postMessage({id:x,bitmap:v,requested:c},[v])}catch(M){v.close(),a(M)}}),d=Math.round(performance.now()-p),y=(m.fused||m.raw||[]).filter(T=>T.score>=h),_=y.filter(T=>T.source==="enhanced").length,N=m.model||c,E=wv[N]||"ONNX";return{boxes:y,elapsedMs:d,provider:String(m.provider||"wasm").toUpperCase(),modelUsed:N,modeLabel:E,luma:f,reason:m.reason||null,enhancedRescued:_}}finally{s=!1}},close(){i||(i=!0,n.terminate(),a(new DOMException("已停止检测","AbortError")))}}}let br=null;async function Tv(){return br||(br=(async()=>{const n=Nr("./workbench/vendor/"),t=await import(Nr("./workbench/asset-loader.js?v=hakimi-5")),e=await bv(()=>import(`${n}ort.all.min.mjs`),[],import.meta.url);await t.prepareOrtRuntime(e,n);const i=await t.loadModelBytes("nightvision_live.onnx",Nr("./workbench/"),"实时增强模型"),s=["webgpu","webgl","wasm"];let r=null,o="wasm";for(const a of s){if(a==="webgpu")try{if(!navigator.gpu||!await navigator.gpu.requestAdapter())continue}catch{continue}try{r=await e.InferenceSession.create(i,{executionProviders:[a]}),o=a;break}catch{}}if(!r)throw new Error("无法初始化增强推理会话");return{ort:e,session:r,provider:o}})().catch(n=>{throw br=null,n})),br}const rl=document.createElement("canvas");rl.width=ke;rl.height=ke;const Ic=rl.getContext("2d",{willReadFrequently:!0}),Ls=new Float32Array(3*ke*ke);function Nc(n){const t=new Uint16Array(n),e=new Uint16Array(n),i=new Float32Array(n);for(let s=0;s<n;s++){const r=Math.max(0,Math.min(ke-1,(s+.5)*ke/n-.5));t[s]=Math.floor(r),e[s]=Math.min(ke-1,t[s]+1),i[s]=r-t[s]}return{start:t,end:e,frac:i}}async function Av(n,t){const{ort:e,session:i}=await Tv(),s=Ba(n),r=ke*ke;Ic.drawImage(n,0,0,ke,ke);const o=Ic.getImageData(0,0,ke,ke).data;for(let y=0,_=0;y<r;y++,_+=4)Ls[y]=o[_]/255,Ls[r+y]=o[_+1]/255,Ls[2*r+y]=o[_+2]/255;const a=new e.Tensor("float32",Ls,[1,3,ke,ke]);let l,c;try{l=await i.run({photo:a});const y=l.enhanced||l[i.outputNames[0]];c=Float32Array.from(await y.getData())}finally{a.dispose(),l&&Object.values(l).forEach(y=>y.dispose())}const h=new Float32Array(3*r);for(let y=0;y<h.length;y++)h[y]=(c[y]-Ls[y])*255;const u=n.width,p=n.height;t.width!==u&&(t.width=u),t.height!==p&&(t.height=p);const f=t.getContext("2d",{willReadFrequently:!0});f.drawImage(n,0,0);const v=f.getImageData(0,0,u,p),x=v.data,m=Nc(u),d=Nc(p);for(let y=0;y<p;y++){const _=d.start[y]*ke,N=d.end[y]*ke,E=d.frac[y];for(let T=0;T<u;T++){const R=m.start[T],b=m.end[T],M=m.frac[T],D=(y*u+T)*4;for(let F=0;F<3;F++){const U=F*r+_,I=F*r+N,V=h[U+R]*(1-M)+h[U+b]*M,H=h[I+R]*(1-M)+h[I+b]*M,$=x[D+F],G=Math.max(0,Math.min(255,$+V*(1-E)+H*E));x[D+F]=Math.round((1-Dc)*$+Dc*G)}}}f.putImageData(v,0,0);const S=Ba(t);return{rawLuma:s,enhancedLuma:S}}const Uc=["#e7c85b","#65dbd4","#c7a8ff","#f6a06a","#79c5ff","#f6a6cb","#9de47c","#e5d5a0","#adbbff","#f08f81","#68dfbf","#9bd3ec"];function Cv(n,t,e,i){const s=n.width,r=n.height,o=n.getContext("2d");if(o.clearRect(0,0,s,r),!t||t.length===0)return;const a=s/e,l=r/i,c=Math.max(12,Math.round(s/32));o.font=`700 ${c}px "Microsoft YaHei UI", system-ui, sans-serif`,o.lineWidth=Math.max(2,Math.round(s/240));for(const h of[...t].reverse()){const u=h.x1*a,p=h.y1*l,f=Math.max(6,(h.x2-h.x1)*a),v=Math.max(6,(h.y2-h.y1)*l),x=Uc[h.cls%Uc.length];o.strokeStyle=x,o.strokeRect(u,p,f,v);const m=`${Fa[h.cls]} ${Math.round(h.score*100)}%`,d=Math.min(s,o.measureText(m).width+12),S=c+8,y=Math.max(0,Math.min(u,s-d)),_=Math.max(0,p-S);o.fillStyle=x,o.fillRect(y,_,d,S),o.fillStyle="#0e1932",o.fillText(m,y+6,_+c+2,d-8)}}function Pv({workbench:n}){let t=null,e=null,i="",s=!1,r=!1,o=!1,a=0,l=0,c="",h="",u="",p=null,f=0;function v(I,V){let H=I-V;for(;H>Math.PI;)H-=Math.PI*2;for(;H<-Math.PI;)H+=Math.PI*2;return H}function x(){const I=n.dog.root.position;return{step:Pe(),night:g.nightMode?1:0,mode:g.vision.mode,x:I.x,z:I.z,yaw:n.dog.root.rotation.y,pitch:g.drive.pitchDeg}}function m(I,V){return!I||I.step!==V.step||I.night!==V.night||I.mode!==V.mode||Math.abs(I.pitch-V.pitch)>2||Math.hypot(V.x-I.x,V.z-I.z)>2.2||Math.abs(v(V.yaw,I.yaw))>.14}function d(){const I=n.dog.root.position,V=n.dog.root.rotation.y;return[Pe(),g.nightMode?1:0,g.vision.mode,Math.round(I.x*10),Math.round(I.z*10),Math.round(V*20),Math.round(g.drive.pitchDeg)].join("|")}function S(){const I=document.getElementById("fpv-overlay");if(!I)return;const V=I.getContext("2d");V&&V.clearRect(0,0,I.width,I.height)}function y(I=!0){l++,h="",u="",p=null,I&&(g.vision.boxes=[],g.vision.hasEnhanced=!1,g.vision.lastTargetLabel="—",S(),E())}function _(){return t||(t=Ev()),t}function N(){e&&(clearTimeout(e),e=null),y(!0)}function E(){const I=Pe()==="arena"&&g.activeView!=="workbench",V=document.getElementById("fpv-card");if(!V||(V.style.display=I?"block":"none",!I))return;const H=document.getElementById("fpv-title-txt"),$=V.querySelector(".fpv-live-dot"),G=document.getElementById("fpv-tab-raw"),j=document.getElementById("fpv-tab-enh"),Z=document.getElementById("fpv-canvas"),ot=document.getElementById("fpv-enhanced"),ft=document.getElementById("fpv-status"),vt=document.getElementById("btn-fpv-quick-detect"),B=document.getElementById("btn-detect-fpv"),Y=document.getElementById("vision-summary"),tt=document.getElementById("hud-target"),it=g.vision.view==="enhanced"&&g.vision.hasEnhanced&&u===d();H&&(H.textContent=pt(g.lang,"fpvTitle")),$&&$.classList.toggle("is-paused",!g.vision.live),G&&(G.textContent=pt(g.lang,"fpvRaw"),G.classList.toggle("is-active",g.vision.view==="raw")),j&&(j.textContent=pt(g.lang,"fpvEnhanced"),j.disabled=!1,j.classList.toggle("is-active",g.vision.view==="enhanced")),Z&&ot&&(Z.hidden=it,ot.hidden=!it),vt&&(vt.disabled=!1,vt.textContent=g.vision.live?pt(g.lang,"fpvQuickDetect"):pt(g.lang,"fpvQuickResume")),B&&(B.textContent=s?g.lang==="zh"?"检测中…":"Detecting…":pt(g.lang,"singleDetectBtn"),B.disabled=s);const gt=g.vision.provider?`${g.vision.provider} · ${g.vision.lastElapsedMs}ms`:"",Ot=g.vision.lastLuma!==null?g.vision.lastEnhancedLuma!==null&&g.vision.view==="enhanced"?g.lang==="zh"?`亮度 ${g.vision.lastLuma.toFixed(2)} → ${g.vision.lastEnhancedLuma.toFixed(2)}`:`Luma ${g.vision.lastLuma.toFixed(2)} → ${g.vision.lastEnhancedLuma.toFixed(2)}`:g.lang==="zh"?`亮度 ${g.vision.lastLuma.toFixed(2)}`:`Luma ${g.vision.lastLuma.toFixed(2)}`:"";ft&&(ft.textContent=g.vision.running&&g.vision.progressText?g.vision.progressText:g.vision.summaryText?`${Ot?Ot+" · ":""}${gt?gt+" · ":""}${g.vision.summaryText}`:g.vision.running?g.lang==="zh"?"正在检测当前视野…":"Detecting current view…":g.lang==="zh"?"实时检测已暂停":"Live paused"),Y&&(g.vision.running&&g.vision.progressText&&!g.vision.summaryText?Y.innerHTML=`<div class="vision-summary__body">${rn(g.vision.progressText)}</div>`:g.vision.running&&g.vision.progressText&&g.vision.progressText.includes("下载")?Y.innerHTML=`<div class="vision-summary__body">${rn(g.vision.progressText)}</div>`:g.vision.summaryText?Y.innerHTML=`
          <div class="vision-summary__top">
            <span>${rn(g.vision.lastModeLabel||"ONNX")}</span>
            ${gt?`<span class="vision-summary__badge">${rn(gt)}</span>`:""}
          </div>
          <div class="vision-summary__body">${rn(g.vision.summaryText)}${Ot?` · ${rn(Ot)}`:""}</div>
        `:g.vision.running&&(Y.innerHTML=`<div class="vision-summary__body">${g.lang==="zh"?"正在后台 Web Worker 中初始化 WebGPU / WASM 模型（不卡顿 3D 画面）…":"Initializing WebGPU / WASM model in background Worker…"}</div>`)),tt&&(tt.textContent=g.vision.lastTargetLabel)}function T(I=!1){if(Pe()!=="arena"||g.activeView==="workbench"||g.vision.view!=="enhanced")return;const V=d();if(!I&&u===V&&g.vision.hasEnhanced)return;if(r){o=!0;return}const H=document.getElementById("fpv-canvas"),$=document.getElementById("fpv-enhanced");if(!H||!$)return;const G=l,j=V;r=!0,o=!1,n.renderFpvToCanvas(H),Av(H,$).then(Z=>{if(G!==l||Pe()!=="arena"||g.activeView==="workbench"){o=!0;return}u=j,Z&&(g.vision.lastLuma=Z.rawLuma,g.vision.lastEnhancedLuma=Z.enhancedLuma),g.vision.hasEnhanced||(g.vision.hasEnhanced=!0,Ae(`FPV live U-Net enhancement active (${Z?`${Z.rawLuma.toFixed(2)} -> ${Z.enhancedLuma.toFixed(2)}`:"ready"})`,"ok")),E()}).catch(Z=>{g.vision.view="raw",Ae(`Enhance error: ${(Z==null?void 0:Z.message)||Z}`,"warn"),E()}).finally(()=>{r=!1,o&&Pe()==="arena"&&g.activeView!=="workbench"&&g.vision.view==="enhanced"&&(o=!1,T(!0))})}function R(I=80){e&&(clearTimeout(e),e=null),!(Pe()!=="arena"||g.activeView==="workbench"||!g.vision.live&&!s)&&(e=setTimeout(()=>{e=null,Pe()==="arena"&&g.activeView!=="workbench"&&!g.vision.running&&(s?D(!1):g.vision.live&&(d()!==h?D(!0):R(1200)))},I))}function b(){R(30)}function M(){Pe()!=="arena"||g.activeView==="workbench"||(s=!0,h="",E(),Ae("Manual single-frame detect queued…"),g.vision.running||(e&&(clearTimeout(e),e=null),D(!1)))}async function D(I=!1){if(g.vision.running||Pe()!=="arena"||g.activeView==="workbench")return;const V=document.getElementById("fpv-canvas"),H=document.getElementById("fpv-overlay");if(!V||!H)return;const $=_();if(!$){s=!1,g.vision.summaryText="当前浏览器不支持后台 Web Worker 检测",E();return}const G=s||!I;s=!1;const j=l,Z=d(),ot=x();n.renderFpvToCanvas(V),g.vision.running=!0,(G||!g.vision.summaryText)&&E();let ft=!1,vt=!1;try{const B=await $.run(V,g.vision.mode,.8,Y=>{g.vision.progressText=Y,E()});if(!B)return;if(g.vision.progressText="",j!==l||Pe()!=="arena"||g.activeView==="workbench"){ft=!0;return}if(h=Z,p=ot,g.vision.boxes=B.boxes,g.vision.lastElapsedMs=B.elapsedMs,g.vision.provider=B.provider,g.vision.lastModeLabel=B.modeLabel,g.vision.lastLuma=B.luma,g.vision.lastEnhancedRescued=B.enhancedRescued||0,Cv(H,B.boxes,V.width,V.height),B.boxes.length>0){const Y=new Map;for(const Ft of B.boxes){const Bt=Fa[Ft.cls];Y.set(Bt,(Y.get(Bt)||0)+1)}const tt=B.boxes[0],it=`${Fa[tt.cls]} ${Math.round(tt.score*100)}%`,gt=[...Y.entries()].map(([Ft,Bt])=>`${Ft}×${Bt}`).join(" "),Ot=g.vision.lastEnhancedRescued>0?g.lang==="zh"?`（含增强路 ${g.vision.lastEnhancedRescued} 个）`:` (${g.vision.lastEnhancedRescued} enhanced)`:"";g.vision.summaryText=`检出 ${B.boxes.length} 个：${gt}${Ot}`,g.vision.lastTargetLabel=it,(G||i!==`${B.provider}:${B.modelUsed}:${it}`)&&(Ae(`FPV [${B.modeLabel} · ${B.provider}] ${it} (${B.elapsedMs}ms)`,"ok"),i=`${B.provider}:${B.modelUsed}:${it}`)}else g.vision.summaryText=g.lang==="zh"?"当前视野未检出目标":"No detections",g.vision.lastTargetLabel=g.lang==="zh"?"无":"None",G&&Ae(`FPV [${B.modeLabel} · ${B.provider}] no detections (${B.elapsedMs}ms)`,"warn")}catch(B){(B==null?void 0:B.name)!=="AbortError"&&(vt=!0,g.vision.summaryText=(B==null?void 0:B.message)||"后台推理失败",g.vision.lastTargetLabel="ERR",Ae(`FPV worker error: ${(B==null?void 0:B.message)||B}`,"warn"),t&&(t.close(),t=null))}finally{g.vision.progressText="",g.vision.running=!1,E(),Pe()==="arena"&&g.activeView!=="workbench"&&(s||g.vision.live)&&R(vt?4e3:s||ft?25:1200)}}function F(){const I=g.vision.view==="enhanced"&&g.vision.hasEnhanced&&u===d(),V=document.getElementById(I?"fpv-enhanced":"fpv-canvas"),H=document.getElementById("fpv-overlay");if(!V)return;const $=document.createElement("canvas");$.width=V.width,$.height=V.height;const G=$.getContext("2d");G.drawImage(V,0,0),H&&G.drawImage(H,0,0);const j=document.createElement("a");j.href=$.toDataURL("image/png"),j.download=`hakimi-fpv-${g.nightMode?"night":"day"}.png`,j.click(),Ae("Saved FPV snapshot PNG","ok")}function U(I){const V=d(),H=x();if(V!==c){c=V,m(p,H)?(l++,p=H,h="",u="",g.vision.boxes=[],g.vision.hasEnhanced=!1,S(),f=.14,E()):(u="",f=.25);const G=document.getElementById("fpv-canvas");G&&n.renderFpvToCanvas(G)}else if(a+=I,a>=.055){a=0;const $=document.getElementById("fpv-canvas");$&&n.renderFpvToCanvas($)}f>0?(f-=I,f<=0&&(f=0,g.vision.view==="enhanced"&&T(!0),g.vision.live&&!g.vision.running&&R(15))):g.vision.view==="enhanced"&&u!==V&&!r&&T(!1)}return{updateFpvCardState:E,scheduleEnhancedRefresh:T,triggerLiveLoop:b,stopLiveLoop:N,requestManualDetect:M,saveFpvSnapshot:F,invalidateScene:y,tickFpv:U,isRunning:()=>g.vision.running}}const wn=150,En=44,Rv=[["capture","route"],["route","fast","快速","Fast"],["route","precision","高精度","Precision"],["fast","display"],["precision","display"],["mode","manual"],["mode","measure","自动","Auto"],["measure","way_clear"],["way_clear","drive_on","是","Yes"],["way_clear","stop_beep","否","No"],["stop_beep","stuck_check"],["stuck_check","back_off","是","Yes"],["stuck_check","look_around","否","No"],["back_off","look_around"],["look_around","room_to_turn"],["room_to_turn","back_again","否","No"],["room_to_turn","pick_clear_side","是","Yes"]];function Dv(n,t,e="zh",i=!1){const s=e==="zh",r=Object.fromEntries(Ur.map(c=>[c.id,c])),o={same_way:"pick_clear_side",do_turn:"pick_clear_side"}[n]||n,a=Rv.map(([c,h,u,p])=>{const f=r[c],v=r[h],x=v.x-f.x,m=v.y-f.y;let d,S,y,_,N;if(Math.abs(x)<30)d=f.x+wn/2,S=f.y+(m>0?En:0),y=v.x+wn/2,_=v.y+(m>0?0:En),N=`M${d} ${S} V${_}`;else{d=f.x+(x>0?wn:0),S=f.y+En/2,y=v.x+(x>0?0:wn),_=v.y+En/2;const b=(d+y)/2;N=`M${d} ${S} H${b} V${_} H${y}`}if(c==="route"||c==="mode"||c==="way_clear"||c==="stuck_check"){const b=m<0,M=c==="route"?b?-12:12:b?-10:10;d=f.x+wn,S=f.y+En/2+M,y=v.x,_=v.y+En/2;const D=d+Math.max(9,(y-d)*.38);N=`M${d} ${S} H${D} V${_} H${y}`}if(c==="look_around"&&h==="room_to_turn"){d=f.x+wn/2,S=f.y+En,y=v.x+wn/2,_=v.y;const b=(S+_)/2;N=`M${d} ${S} V${b} H${y} V${_}`}c==="room_to_turn"&&x<0&&(d=f.x,S=f.y+En/2,y=v.x+wn,_=v.y+En/2,N=`M${d} ${S} H${y}`);const E=c==="route"?(d+y)/2+9:(d+y)/2,T=c==="route"?_-7:Math.abs(S-_)>15?_-6:S-7,R=u?`<text x="${E}" y="${T}" text-anchor="middle" font-size="11" fill="#536275" paint-order="stroke" stroke="#f5f1e4" stroke-width="4">${s?u:p}</text>`:"";return`<path d="${N}" fill="none" stroke="#8b96a2" stroke-width="1.6" marker-end="url(#flow-arrow)"/>${R}`}).join(""),l=Ur.map(c=>{const h=c.id===t,u=c.id===o,p=c.type==="start"?"#1e3a5c":c.type==="decision"?"#ffda7d":u?"#e0f5e9":"#fffdf5",f=h?"#18253d":u?"#1f9a78":"#c4bba5";return`<g data-flow-id="${c.id}" class="flow-node ${u?"is-active":""}" style="cursor:${i?"default":"pointer"}"><rect x="${c.x}" y="${c.y}" width="${wn}" height="${En}" rx="${c.type==="start"?22:9}" fill="${p}" stroke="${f}" stroke-width="${h||u?3:1.5}"/><text x="${c.x+wn/2}" y="${c.y+27}" text-anchor="middle" font-size="13" font-weight="600" fill="${c.type==="start"?"white":"#18253d"}">${s?c.labelZh:c.labelEn}</text></g>`}).join("");return`<svg viewBox="0 0 1160 405" class="flow-svg" xmlns="http://www.w3.org/2000/svg" aria-label="${s?"视觉感知与自主巡航并行流程":"Parallel vision and motion flow"}"><defs><marker id="flow-arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#8b96a2"/></marker></defs><text x="18" y="18" fill="#1e3a5c" font-size="15" font-weight="700">${s?"视觉感知（独立运行）":"Vision (independent)"}</text><path d="M18 148H1140" stroke="#cfc7b2" stroke-dasharray="5 5"/><text x="18" y="182" fill="#1e3a5c" font-size="15" font-weight="700">${s?"运动控制":"Motion control"}</text>${a}${l}<text x="18" y="395" fill="#536275" font-size="13">${s?"前进、后退或转向结束后重新测距；目标检测结果目前不参与避障控制。":"Measure again after moving or turning; detections do not currently control avoidance."}</text></svg>`}async function Lv({onUpdate:n}){if(g.deploy.status==="running")return;g.deploy.status="running",g.deploy.logs=[],g.showFov=!0,Hn(),Ki("Checking access to published model files…");for(const e of ji)g.deploy.models[e.file]={state:"checking",sizeMB:null};n();let t=0;for(const e of ji){g.deploy.models[e.file]={state:"checking",sizeMB:null},n();const i=`./workbench/model/${e.file}`;try{let s=await fetch(i,{method:"HEAD"}).catch(()=>null),r=s!=null&&s.ok?Number(s.headers.get("content-length")||0):0;if(!s||!s.ok){s=await fetch(i,{headers:{Range:"bytes=0-0"}});const o=s.headers.get("content-range")||"",a=/\/(\d+)$/.exec(o);r=Number(a?a[1]:s.headers.get("content-length")||0)}if(s.ok){const o=r>0?(r/1048576).toFixed(1):null;g.deploy.models[e.file]={state:"ready",sizeMB:o},t++,Ki(`OK  ${e.file}${o?` (${o} MB)`:""}`,"ok")}else g.deploy.models[e.file]={state:"missing",sizeMB:null},Ki(`ERR ${e.file} -> HTTP ${s.status}`,"warn")}catch(s){g.deploy.models[e.file]={state:"missing",sizeMB:null},Ki(`ERR ${e.file} -> ${(s==null?void 0:s.message)||"network error"}`,"warn")}await new Promise(s=>setTimeout(s,200)),n()}g.deploy.status="done",t===ji.length?(Ki("All 4 ONNX files are accessible. Models load when used.","ok"),Wr(g.simConfig.buzzerAudio)):Ki(`Accessible: ${t}/${ji.length} model files.`,"warn"),n(!0)}function Iv({workbench:n,autoController:t,vision:e,goToStep:i,openPlatform:s,openWorkbench:r}){function o(){const m=document.getElementById("lesson-card");if(!m||Pe()!=="arena")return;const d=g.drive,S=g.vision;m.querySelectorAll("[data-vmode]").forEach(R=>{R.classList.toggle("is-active",R.dataset.vmode===S.mode)});const y=document.getElementById("btn-toggle-live");y&&(y.textContent=S.live?pt(g.lang,"liveOnBtn"):pt(g.lang,"liveOffBtn")),m.querySelectorAll("[data-mode]").forEach(R=>{R.classList.toggle("is-active",R.dataset.mode===d.mode)}),m.querySelectorAll("[data-pet-act]").forEach(R=>{R.classList.toggle("is-active",R.dataset.petAct===d.action)});const _=document.getElementById("tgl-led");_&&(_.classList.toggle("is-on",d.ledOn),_.setAttribute("aria-pressed",String(d.ledOn)));const N=document.getElementById("tgl-buzzer");N&&(N.textContent=pt(g.lang,g.simConfig.buzzerAudio?"buzzerPreview":"buzzerMuted"));const E=document.getElementById("hud-mode");E&&(E.textContent=Er(d.mode,g.lang));const T=document.getElementById("hud-gait");T&&(T.textContent=Go(d.gaitLabel,g.lang)),e.updateFpvCardState()}function a(){const m=document.getElementById("topbar"),d=g.activeView!=="workbench";m.innerHTML=`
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
        <button type="button" class="${d?"is-active":""}" id="nav-tab-platform">${pt(g.lang,"navPlatform")}</button>
        <button type="button" class="${d?"":"is-active"}" id="nav-tab-workbench">${pt(g.lang,"navWorkbench")}</button>
      </nav>
      <div class="topbar__right">
        <button type="button" class="icon-pill" id="btn-lang">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>
          </svg>
          <span>${g.lang==="zh"?"中文":"EN"}</span>
        </button>
        <button type="button" class="icon-pill icon-pill--sq" id="btn-settings" title="${pt(g.lang,"settingsTitle")}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.2.64.78 1.08 1.45 1.09H21a2 2 0 1 1 0 4h-.09c-.67.01-1.25.45-1.51 1z"/>
          </svg>
        </button>
      </div>
    `,document.getElementById("brand-home").onclick=S=>{S.preventDefault(),s()},document.getElementById("nav-tab-platform").onclick=()=>s(),document.getElementById("nav-tab-workbench").onclick=()=>r("#detection"),document.getElementById("btn-lang").onclick=()=>{g.lang=g.lang==="zh"?"en":"zh",Hn(),x()},document.getElementById("btn-settings").onclick=()=>{g.settingsOpen=!0,v()}}function l(){g.exploded=!g.exploded,g.isPlaying=!1,g.animPhase=1,g.hoveredWireId=null,n.frameCamera(g.exploded?"separated":"bench",null,Pe()),c()}function c(){const m=Pe(),d=m==="arena",S=m==="deploy",y=document.getElementById("bench-card"),_=document.getElementById("bench-top-left"),N=document.getElementById("bench-tools"),E=document.getElementById("minimap-wrap");if(y&&y.classList.toggle("is-night",d&&g.nightMode),n.setNightMode(d&&g.nightMode),d)_.innerHTML=`
        <div class="bench__title-row">
          <div class="badge-circle">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <circle cx="12" cy="12" r="9"/><path d="M12 3v4M3 12h4M21 12h-4M12 21v-4"/>
            </svg>
          </div>
          <div class="bench__heading">${g.nightMode?pt(g.lang,"arenaTitle"):pt(g.lang,"arenaTitleDay")}</div>
          <div class="night-pill-toggle">
            <button type="button" class="night-pill-btn ${g.nightMode?"is-active":""}" id="btn-mode-night">🌙 ${pt(g.lang,"nightModeBtn")}</button>
            <button type="button" class="night-pill-btn ${g.nightMode?"":"is-active"}" id="btn-mode-day">☀ ${pt(g.lang,"dayModeBtn")}</button>
          </div>
        </div>
        <div class="hud-row">
          <div class="hud__item"><div class="hud__k">${pt(g.lang,"hudDistance")}</div><div class="hud__v" id="hud-dist">${g.drive.frontDistCm===null?"—":g.drive.frontDistCm.toFixed(1)+" cm"}</div></div>
          <div class="hud__item"><div class="hud__k">${pt(g.lang,"hudGait")}</div><div class="hud__v" id="hud-gait">${Go(g.drive.gaitLabel,g.lang)}</div></div>
          <div class="hud__item"><div class="hud__k">${pt(g.lang,"hudMode")}</div><div class="hud__v" id="hud-mode">${Er(g.drive.mode,g.lang)}</div></div>
          <div class="hud__item"><div class="hud__k">${pt(g.lang,"hudTarget")}</div><div class="hud__v" id="hud-target">${rn(g.vision.lastTargetLabel)}</div></div>
        </div>
      `,N.innerHTML=`
        <button type="button" class="tool ${g.nightMode?"is-active":""}" id="tool-night" title="${pt(g.lang,"nightTitle")}">
          ${g.nightMode?"🌙":"☀"}
        </button>
        <button type="button" class="tool ${g.simConfig.chaseCam?"is-active":""}" id="tool-chase" aria-pressed="${g.simConfig.chaseCam}" title="${pt(g.lang,"chaseTitle")}">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>
          </svg>
        </button>
        <button type="button" class="tool" id="tool-flow" title="${pt(g.lang,"flowTitle")}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h6v9M6 9v6h9"/>
          </svg>
        </button>
      `,document.getElementById("btn-mode-night").onclick=()=>{g.nightMode=!0,Hn(),e.invalidateScene(!0),c(),g.vision.live&&e.triggerLiveLoop()},document.getElementById("btn-mode-day").onclick=()=>{g.nightMode=!1,Hn(),e.invalidateScene(!0),c(),g.vision.live&&e.triggerLiveLoop()},document.getElementById("tool-night").onclick=()=>{g.nightMode=!g.nightMode,Hn(),e.invalidateScene(!0),c(),g.vision.live&&e.triggerLiveLoop()},document.getElementById("tool-chase").onclick=()=>{g.simConfig.chaseCam=!g.simConfig.chaseCam,n.updateChaseCamera(g.simConfig.chaseCam,!0),Hn(),c()},document.getElementById("tool-flow").onclick=()=>{g.flowModalOpen=!0,v()},E.style.display="block";else{_.innerHTML=`
        <div class="bench__title-row">
          <div class="badge-circle">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              ${S?'<path d="M4 9V5h4M16 5h4v4M20 15v4h-4M8 19H4v-4"/><circle cx="12" cy="12" r="3"/>':'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'}
            </svg>
          </div>
          <div class="bench__heading">${g.exploded?g.lang==="zh"?"爆炸视图":"EXPLODED VIEW":S?pt(g.lang,"deployTitle"):pt(g.lang,"workbenchTitle")}</div>
          ${S&&g.deploy.status==="done"&&Object.values(g.deploy.models).every(b=>b.state==="ready")?`<div class="pill--status"><span class="status-dot"></span><span>${g.lang==="zh"?"模型文件可访问":"Files Accessible"}</span></div>`:""}
        </div>
      `;const T=g.stepIdx>=1&&g.stepIdx<=3,R=g.stepIdx>=1;N.innerHTML=`
        ${T?`<button type="button" class="tool tool--primary" id="tool-play" title="${pt(g.lang,"playTitle")}">
                ${g.isPlaying?'<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>':'<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>'}
               </button>
               <button type="button" class="tool" id="tool-speed" title="${pt(g.lang,"speedTitle")}">${g.playSpeed}×</button>`:""}
        ${R?`<button type="button" class="tool ${g.exploded?"is-active":""}" id="tool-explode" title="${pt(g.lang,"explodeTitle")}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
               </button>`:""}
      `,T&&(document.getElementById("tool-play").onclick=()=>{g.exploded&&(g.exploded=!1,n.frameCamera("bench",null,m)),g.isPlaying=!g.isPlaying,g.isPlaying&&g.animPhase>=1&&(g.animPhase=0),c()},document.getElementById("tool-speed").onclick=()=>{g.playSpeed=g.playSpeed===1?2:g.playSpeed===2?.5:1,c()}),R&&(document.getElementById("tool-explode").onclick=()=>{l()}),E.style.display="none"}e.updateFpvCardState()}function h(){const m=cl(g.lang),d=document.getElementById("timeline"),S=m.map((N,E)=>{const T=E<g.stepIdx||N.id==="deploy"&&g.deploy.status==="done";return`
          <button type="button" class="stepcard ${E===g.stepIdx?"is-active":""} ${T?"is-done":""}" data-step-idx="${E}">
            <div class="stepcard__icon">${zh(N.id)}</div>
            <div class="stepcard__meta">
              <span class="stepcard__num">${T&&E!==g.stepIdx?"✓ ":""}${N.num}</span>
              <span class="stepcard__name">${N.short}</span>
            </div>
          </button>
        `}).join(""),y='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><path d="m10 5 7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';d.innerHTML=`
      <button type="button" class="nav-arrow nav-arrow--prev" id="tl-prev" aria-label="${pt(g.lang,"timelinePrev")}" title="${pt(g.lang,"timelinePrev")}" ${g.stepIdx===0?"disabled":""}>${y}</button>
      <div class="timeline-track" id="tl-track">${S}</div>
      <button type="button" class="nav-arrow" id="tl-next" aria-label="${pt(g.lang,"timelineNext")}" title="${pt(g.lang,"timelineNext")}" ${g.stepIdx===m.length-1?"disabled":""}>${y}</button>
    `,d.querySelectorAll("[data-step-idx]").forEach(N=>{N.onclick=()=>i(Number(N.dataset.stepIdx))}),document.getElementById("tl-prev").onclick=()=>i(g.stepIdx-1),document.getElementById("tl-next").onclick=()=>i(g.stepIdx+1);const _=d.querySelector(".stepcard.is-active");_&&_.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}function u(){const m=g.drive,d=g.vision,S=`
      <div class="arena-tabs" role="tablist">
        <button type="button" class="arena-tab ${g.arenaTab==="vision"?"is-active":""}" data-arena-tab="vision" role="tab" aria-selected="${g.arenaTab==="vision"}">${pt(g.lang,"arenaTabVision")}</button>
        <button type="button" class="arena-tab ${g.arenaTab==="control"?"is-active":""}" data-arena-tab="control" role="tab" aria-selected="${g.arenaTab==="control"}">${pt(g.lang,"arenaTabControl")}</button>
      </div>
    `;return g.arenaTab==="control"?`
        ${S}
        <div class="section-bar" style="margin-top:10px;"><span class="section-bar__title">${pt(g.lang,"driveHeading")}</span></div>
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
              <div class="slider-row__head"><span>${pt(g.lang,"speedLabel")}</span><span id="val-speed">${m.speedPct}%</span></div>
              <input type="range" min="20" max="100" value="${m.speedPct}" class="slider" id="rng-speed" />
            </div>
            <div>
              <div style="font-size:12.5px;font-weight:600;margin-bottom:4px;">${pt(g.lang,"modeLabel")}</div>
              <div class="seg" style="width:100%;justify-content:space-between;">
                <button type="button" class="seg__btn ${m.mode==="manual"?"is-active":""}" data-mode="manual" style="flex:1;justify-content:center;">${pt(g.lang,"modeManual")}</button>
                <button type="button" class="seg__btn ${m.mode==="auto"?"is-active":""}" data-mode="auto" style="flex:1;justify-content:center;">${pt(g.lang,"modeAuto")}</button>
                <button type="button" class="seg__btn ${m.mode==="stop"?"is-active":""}" data-mode="stop" style="flex:1;justify-content:center;">${pt(g.lang,"modeStop")}</button>
              </div>
            </div>
          </div>
        </div>

        <div class="section-bar"><span class="section-bar__title">${pt(g.lang,"petActionsHeading")}</span></div>
        <div class="pet-actions">
          ${[["stand","actStand"],["sit","actSit"],["wave","actWave"],["mambo","actMambo"],["stretch","actStretch"],["sleep","actSleep"]].map(([y,_])=>`<button type="button" class="pet-btn ${m.action===y?"is-active":""}" data-pet-act="${y}">${pt(g.lang,_)}</button>`).join("")}
          <button type="button" class="pet-btn" id="btn-head-pat">🐾 ${pt(g.lang,"actPet")}</button>
        </div>

        <div class="section-bar"><span class="section-bar__title">${pt(g.lang,"actuatorsHeading")}</span></div>
        <div class="actuators-row">
          <div class="switch-tile">
            <span>${pt(g.lang,"ledLabel")}</span>
            <button type="button" class="toggle ${m.ledOn?"is-on":""}" id="tgl-led" aria-label="${pt(g.lang,"ledLabel")}" aria-pressed="${m.ledOn}"></button>
          </div>
          <div class="switch-tile">
            <span>${pt(g.lang,"buzzerLabel")}</span>
            <button type="button" class="pet-btn" id="tgl-buzzer">${pt(g.lang,g.simConfig.buzzerAudio?"buzzerPreview":"buzzerMuted")}</button>
          </div>
        </div>
        <div class="slider-row" style="margin-top:10px;">
          <div class="slider-row__head"><span>${pt(g.lang,"pitchLabel")}</span><span id="val-pitch">${m.pitchDeg}°</span></div>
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
      ${S}
      <div class="section-bar" style="margin-top:10px;"><span class="section-bar__title">${pt(g.lang,"visionHeading")}</span></div>
      <div class="vision-panel">
        <div class="seg" style="width:100%;">
          <button type="button" class="seg__btn ${d.mode==="auto"?"is-active":""}" data-vmode="auto" style="flex:1;justify-content:center;">${pt(g.lang,"detectModeAuto")}</button>
          <button type="button" class="seg__btn ${d.mode==="B"?"is-active":""}" data-vmode="B" style="flex:1;justify-content:center;">${pt(g.lang,"detectModeFast")}</button>
          <button type="button" class="seg__btn ${d.mode==="C"?"is-active":""}" data-vmode="C" style="flex:1;justify-content:center;">${pt(g.lang,"detectModePrecision")}</button>
        </div>
        <div class="vision-model-note">
          ${g.lang==="zh"?"快速：<code>B_original_finetuned.onnx</code> · 自动：暗光(&lt;0.20)或低置信度切高精度 · 高精度：<code>best_unet.onnx</code> + <code>C_mixed_finetuned.onnx</code> 双路融合 · 显示阈值 80%":"Fast: <code>B_original_finetuned.onnx</code> · Auto: dark(&lt;0.20) or weak det routes to Precision · Precision: <code>best_unet.onnx</code> + <code>C_mixed_finetuned.onnx</code> dual-branch fusion · Display threshold 80%"}
        </div>
        <div class="vision-btn-row">
          <button type="button" class="btn-primary" id="btn-toggle-live">
            ${d.live?pt(g.lang,"liveOnBtn"):pt(g.lang,"liveOffBtn")}
          </button>
          <button type="button" class="pet-btn" id="btn-detect-fpv">${pt(g.lang,"singleDetectBtn")}</button>
          <button type="button" class="pet-btn" id="btn-save-fpv">${pt(g.lang,"saveFpvBtn")}</button>
        </div>
        <div class="vision-summary" id="vision-summary">
          ${d.summaryText?`<strong>${rn(d.lastModeLabel||"ONNX")}</strong>${d.provider?` · <strong>${rn(d.provider)} · ${d.lastElapsedMs}ms</strong>`:""} · ${rn(d.summaryText)}`:g.lang==="zh"?"进入仿真后自动在后台 Web Worker（WebGPU 优先）连续实时检测，不卡顿 3D 画面。":"Continuous off-thread Worker detection (WebGPU-first) runs automatically in #arena."}
        </div>
        <button type="button" class="btn-deploy-wb" data-open-wb="#detection" style="width:100%;">${pt(g.lang,"openVisionBtn")}</button>
      </div>

      <div class="section-bar">
        <span class="section-bar__title">${pt(g.lang,"serialHeading")}</span>
        <button type="button" class="term-btn" id="btn-clear-serial" style="background:#edeae0;color:var(--ink);">${pt(g.lang,"clearBtn")}</button>
      </div>
      <div class="terminal">
        <div class="serial-log" id="serial-log">${Oh()}</div>
      </div>
    `}function p(){var D;const m=Fc(g.lang),d=cl(g.lang),S=d[g.stepIdx],y=document.getElementById("lesson-card"),_=g.partDetailId?`part:${g.partDetailId}`:S.id==="arena"?`step:arena:${g.arenaTab}`:`step:${S.id}`,N=y.dataset.viewKey===_&&((D=y.querySelector(".lesson__body"))==null?void 0:D.scrollTop)||0;if(g.partDetailId){const F=m.find(U=>U.id===g.partDetailId);if(F){const U=d[F.step-1]||S;y.dataset.viewKey=_,y.innerHTML=`
          <div class="lesson__body">
            <div class="partview__top">
              <button type="button" class="pill-back" id="btn-part-back">${pt(g.lang,"backToStep",{n:S.num,short:S.short})}</button>
              <span class="kbd">${pt(g.lang,"escBadge")}</span>
            </div>
            <div class="lesson__kicker">${F.category}</div>
            <h2 class="lesson__title">${F.name}</h2>
            <p class="lesson__intro" style="margin-top:10px;">${F.desc}</p>
            <div class="section-bar"><span class="section-bar__title">${pt(g.lang,"specsHeading")}</span></div>
            <div class="tile-list">
              ${F.specs.map(I=>`<div class="spec-row"><span class="spec-row__k">${I.k}</span><span class="spec-row__v">${I.v}</span></div>`).join("")}
            </div>
            ${S.id==="parts"?`<div class="note-box">${pt(g.lang,"fittedInStep",{n:U.num,short:U.short})}</div>`:""}
          </div>
        `,document.getElementById("btn-part-back").onclick=()=>{g.partDetailId=null,g.hoveredPartId=null,n.frameCamera(S.id==="parts"?"mat":g.exploded?"separated":"bench",null,S.id),p()};return}}let E="";if(S.id==="parts")E=`
        <p class="lesson__intro">${S.intro}</p>
        <div class="section-bar">
          <span class="section-bar__title">${pt(g.lang,"partsHeading")}</span>
          <span class="section-bar__count">${m.length} 项</span>
        </div>
        <div class="tile-list">
          ${m.map(F=>`
              <button type="button" class="need-chip" data-part-open="${F.id}" data-part-hover="${F.id}">
                <span class="qty-pill">${F.qty}</span>
                <span class="bom-row__name">${F.name}</span>
              </button>`).join("")}
        </div>
        ${S.note?`<div class="note-box">${S.note}</div>`:""}
      `;else if(S.id==="arena")E=u();else if(S.id==="deploy"){const F=g.lang==="zh",U=g.deploy.status==="running",I=g.deploy.status==="done";E=`
        <p class="lesson__intro">${S.intro}</p>
        <div class="deploy-actions-bar">
          <button type="button" class="btn-primary" id="btn-run-deploy" ${U?"disabled":""}>
            ${U?pt(g.lang,"deployingBtn"):I?pt(g.lang,"deployedBtn"):pt(g.lang,"deployBtn")}
          </button>
          <button type="button" class="btn-deploy-wb ${I?"is-ready":""}" data-open-wb="#detection">${pt(g.lang,"enterWorkbench")}</button>
        </div>

        <div class="section-bar"><span class="section-bar__title">${pt(g.lang,"deployFeaturesHeading")}</span></div>
        <div class="feature-grid">
          ${Hh.map(V=>`
            <a href="./workbench/${V.hash}" data-open-wb="${V.hash}" class="feature-card">
              <div class="feature-card__body">
                <div class="feature-card__head">
                  <span class="feature-card__title">${F?V.titleZh:V.titleEn}</span>
                  <span class="feature-card__badge">${F?V.badgeZh:V.badgeEn}</span>
                </div>
                <div class="feature-card__desc">${F?V.descZh:V.descEn}</div>
              </div>
              <span class="feature-card__arrow">→</span>
            </a>`).join("")}
        </div>

        <div class="section-bar"><span class="section-bar__title">${pt(g.lang,"deployModelsHeading")}</span></div>
        <div class="tile-list">
          ${ji.map(V=>{const H=g.deploy.models[V.file]||{state:"pending",sizeMB:null},$=H.state==="checking"?"is-checking":H.state==="ready"?"is-ready":H.state==="missing"?"is-missing":"",G=H.state==="checking"?pt(g.lang,"modelChecking"):H.state==="ready"?H.sizeMB?`${pt(g.lang,"modelReady")} · ${H.sizeMB} MB`:pt(g.lang,"modelReady"):H.state==="missing"?pt(g.lang,"modelMissing"):pt(g.lang,"modelPending");return`
              <div class="model-row">
                <div class="model-row__meta">
                  <div class="model-row__file">${V.file}</div>
                  <div class="model-row__desc">${F?`${V.roleZh} · ${V.descZh}`:`${V.roleEn} · ${V.descEn}`}</div>
                </div>
                <span class="model-status ${$}">${G}</span>
              </div>`}).join("")}
        </div>

        <div class="section-bar"><span class="section-bar__title">${pt(g.lang,"deployLogHeading")}</span></div>
        <div class="terminal">
          <div class="serial-log" id="deploy-log">${Fh()}</div>
        </div>
      `}else{const F=(S.need||[]).map(U=>m.find(I=>I.id===U)).filter(Boolean);E=`
        <p class="lesson__intro">${S.intro}</p>
        <div class="section-bar"><span class="section-bar__title">${pt(g.lang,"modulesHeading")}</span></div>
        <div class="tile-list">
          ${F.map(U=>`
              <button type="button" class="need-chip" data-part-open="${U.id}" data-part-hover="${U.id}">
                <span class="qty-pill">${U.qty}</span>
                <span class="bom-row__name">${U.name}</span>
              </button>`).join("")}
        </div>
        ${S.pins?`
          <div class="section-bar">
            <span class="section-bar__title">${pt(g.lang,"pinMapHeading")}</span>
          </div>
          <div class="tile-list">
            ${S.pins.map(U=>`
                <button type="button" class="pin-row" data-wire-hover="${U.id}" aria-pressed="false">
                  <span class="pin-row__label">${U.label}</span>
                  <span class="pin-badge">${U.pin}</span>
                </button>`).join("")}
          </div>`:""}
        ${S.highlights?`
          <div class="section-bar"><span class="section-bar__title">${pt(g.lang,"highlightsHeading")}</span></div>
          <div class="highlight-list">
            ${S.highlights.map((U,I)=>`
                <div class="highlight-row">
                  <span class="highlight-dot">${I+1}</span>
                  <span>${U}</span>
                </div>`).join("")}
          </div>`:""}
        ${S.note?`<div class="note-box">${S.note}</div>`:""}
      `}const T=d[g.stepIdx+1];y.dataset.viewKey=_,y.innerHTML=`
      <div class="lesson__head">
        <div class="badge-circle badge-circle--lg">${S.num}</div>
        <div>
          <div class="lesson__kicker">${S.kicker}</div>
          <h1 class="lesson__title">${S.title}</h1>
        </div>
      </div>
      <div class="lesson__body">${E}</div>
      <div class="lesson__foot">
        <button type="button" class="btn-ghost" id="btn-prev-step" ${g.stepIdx===0?"disabled":""}>${pt(g.lang,"backBtn")}</button>
        ${T?`<button type="button" class="btn-primary" id="btn-next-step">${pt(g.lang,"nextPrefix")}${T.short} →</button>`:`<button type="button" class="btn-primary" data-open-wb="#detection">${pt(g.lang,"enterWorkbench")}</button>`}
      </div>
    `;const R=y.querySelector(".lesson__body");R&&N>0&&(R.scrollTop=N);const b=document.getElementById("serial-log");b&&(b.scrollTop=b.scrollHeight);const M=document.getElementById("deploy-log");M&&(M.scrollTop=M.scrollHeight),f(S),S.id==="arena"&&e.updateFpvCardState()}function f(m){const d=document.getElementById("lesson-card");d.querySelectorAll("[data-open-wb]").forEach(T=>{T.onclick=R=>{R.preventDefault(),r(T.dataset.openWb||"#detection")}}),d.querySelectorAll("[data-part-open]").forEach(T=>{T.onclick=()=>{g.partDetailId=T.dataset.partOpen,g.hoveredPartId=T.dataset.partOpen,n.frameCamera("bench",g.partDetailId),p()}}),d.querySelectorAll("[data-part-hover]").forEach(T=>{T.onmouseenter=()=>{g.hoveredPartId=T.dataset.partHover},T.onmouseleave=()=>{g.partDetailId||(g.hoveredPartId=null)}});let S=null;const y=[...d.querySelectorAll("[data-wire-hover]")];function _(T){T&&g.exploded&&(g.exploded=!1,n.frameCamera("bench",null,m.id),c()),T&&(g.isPlaying||g.animPhase<1)&&(g.isPlaying=!1,g.animPhase=1,c()),g.hoveredWireId=T,y.forEach(R=>R.setAttribute("aria-pressed",String(R.dataset.wireHover===T)))}y.forEach(T=>{T.onmouseenter=()=>_(T.dataset.wireHover),T.onmouseleave=()=>_(S),T.onclick=()=>{S=S===T.dataset.wireHover?null:T.dataset.wireHover,_(S)},T.onfocus=()=>_(T.dataset.wireHover),T.onblur=()=>_(S)});const N=document.getElementById("btn-run-deploy");if(N&&(N.onclick=()=>Lv({onUpdate:T=>{T&&(c(),h()),p()}})),m.id==="arena"){d.querySelectorAll("[data-arena-tab]").forEach($=>{$.onclick=()=>{const G=$.dataset.arenaTab;g.arenaTab!==G&&(g.arenaTab=G,p())}}),d.querySelectorAll("[data-vmode]").forEach($=>{$.onclick=()=>{g.vision.mode=$.dataset.vmode,e.invalidateScene(!0),g.vision.mode==="C"?(g.vision.view="enhanced",e.scheduleEnhancedRefresh(!0)):g.vision.mode==="B"&&(g.vision.view="raw"),Ae(`FPV mode -> ${g.vision.mode}`),o(),g.vision.live&&e.triggerLiveLoop()}});const T=document.getElementById("btn-toggle-live");T&&(T.onclick=()=>{g.vision.live=!g.vision.live,Ae(`Live FPV detection -> ${g.vision.live?"ON":"PAUSED"}`),o(),g.vision.live?e.triggerLiveLoop():e.stopLiveLoop()});const R=document.getElementById("btn-detect-fpv");R&&(R.onclick=()=>e.requestManualDetect());const b=document.getElementById("btn-save-fpv");b&&(b.onclick=()=>e.saveFpvSnapshot());const M=($,G)=>{if($==="stop"){g.drive.mode="stop",g.drive.dpad={throttle:0,turn:0},Ae("EMERGENCY STOP"),o();return}G&&(g.drive.mode="manual"),g.drive.dpad=G?{throttle:$==="up"?1:$==="down"?-1:0,turn:$==="left"?1:$==="right"?-1:0}:{throttle:0,turn:0}};d.querySelectorAll("[data-dpad]").forEach($=>{const G=$.dataset.dpad;$.onpointerdown=j=>{j.preventDefault(),M(G,!0)},$.onpointerup=()=>M(G,!1),$.onpointerleave=()=>M(G,!1),$.onpointercancel=()=>M(G,!1)});const D=document.getElementById("rng-speed");D&&(D.oninput=()=>{g.drive.speedPct=Number(D.value),document.getElementById("val-speed").textContent=`${g.drive.speedPct}%`});const F=document.getElementById("rng-pitch");F&&(F.oninput=()=>{g.drive.pitchDeg=Number(F.value),document.getElementById("val-pitch").textContent=`${g.drive.pitchDeg}°`}),d.querySelectorAll("[data-mode]").forEach($=>{$.onclick=()=>{g.drive.mode=$.dataset.mode,g.drive.mode==="auto"?(t.reset(),Ae("Mode -> AUTO (Obstacle avoider active)","ok")):Ae(`Mode -> ${Er(g.drive.mode,g.lang)}`),o()}}),d.querySelectorAll("[data-pet-act]").forEach($=>{$.onclick=()=>{const G=$.dataset.petAct;g.drive.mode="manual",g.drive.action=G,g.drive.mood=G==="mambo"?"mambo":G==="sleep"?"sleep":"happy",G==="mambo"?Ih(g.simConfig.buzzerAudio):Wr(g.simConfig.buzzerAudio),Ae(`Pet Action -> ${G.toUpperCase()}`,"ok"),o()}});const U=document.getElementById("btn-head-pat");U&&(U.onclick=()=>{g.drive.patStartedAt=performance.now(),Wr(g.simConfig.buzzerAudio),Ae("Head touch · ears perk and tail wag","ok"),o()});const I=document.getElementById("tgl-led");I&&(I.onclick=()=>{g.drive.ledOn=!g.drive.ledOn,Ae(`Collar LED: ${g.drive.ledOn?"ON":"OFF"}`),o()});const V=document.getElementById("tgl-buzzer");V&&(V.onclick=()=>{g.drive.buzzerUntil=performance.now()+850,Lh(g.simConfig.buzzerAudio,.52),Ae(g.simConfig.buzzerAudio?"Buzzer preview":"Buzzer preview · visual only"),o()});const H=document.getElementById("btn-clear-serial");H&&(H.onclick=()=>{g.drive.serialLines=[];const $=document.getElementById("serial-log");$&&($.innerHTML="")})}document.getElementById("btn-prev-step").onclick=()=>i(g.stepIdx-1);const E=document.getElementById("btn-next-step");E&&(E.onclick=()=>i(g.stepIdx+1))}function v(){const m=document.getElementById("modal-root");if(!g.settingsOpen&&!g.flowModalOpen){m.innerHTML="";return}if(g.settingsOpen)m.innerHTML=`
        <div class="modal-backdrop" id="modal-bg">
          <div class="modal-card">
            <div class="modal-head">
              <div class="modal-title">${pt(g.lang,"settingsTitle")}</div>
              <button type="button" class="icon-pill icon-pill--sq" id="btn-close-modal">✕</button>
            </div>
            <div class="section-bar"><span class="section-bar__title">${pt(g.lang,"connectLabel")}</span></div>
            <div class="seg" style="width:100%;">
              <button type="button" class="seg__btn ${g.simConfig.target==="sim"?"is-active":""}" data-target="sim" style="flex:1;justify-content:center;">${pt(g.lang,"simPill")}</button>
              <button type="button" class="seg__btn ${g.simConfig.target==="real"?"is-active":""}" data-target="real" style="flex:1;justify-content:center;">${pt(g.lang,"realPill")}</button>
            </div>
            <p style="font-size:13px;color:var(--muted);margin:8px 0 12px;">
              ${g.simConfig.target==="sim"?pt(g.lang,"connectSimDesc"):pt(g.lang,"connectRealDesc")}
            </p>
            <div class="section-bar"><span class="section-bar__title">${pt(g.lang,"displaySoundHeading")}</span></div>
            <div class="tile-list">
              <div class="switch-tile"><span>${pt(g.lang,"optNight")}</span><button type="button" class="toggle ${g.nightMode?"is-on":""}" id="set-night"></button></div>
              <div class="switch-tile"><span>${pt(g.lang,"optBuzzer")}</span><button type="button" class="toggle ${g.simConfig.buzzerAudio?"is-on":""}" id="set-buzzer"></button></div>
              <div class="switch-tile"><span>${pt(g.lang,"optBeam")}</span><button type="button" class="toggle ${g.simConfig.showBeam?"is-on":""}" id="set-beam"></button></div>
              <div class="switch-tile"><span>${pt(g.lang,"optChase")}</span><button type="button" class="toggle ${g.simConfig.chaseCam?"is-on":""}" id="set-chase"></button></div>
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:16px;">
              <button type="button" class="btn-ghost" id="btn-reset-sim">${pt(g.lang,"resetSimBtn")}</button>
              <button type="button" class="btn-primary" id="btn-apply-settings">${pt(g.lang,"applyBtn")}</button>
            </div>
          </div>
        </div>
      `,m.querySelectorAll("[data-target]").forEach(d=>{d.onclick=()=>{g.simConfig.target=d.dataset.target,v()}}),document.getElementById("set-night").onclick=()=>{g.nightMode=!g.nightMode,v()},document.getElementById("set-buzzer").onclick=()=>{g.simConfig.buzzerAudio=!g.simConfig.buzzerAudio,v()},document.getElementById("set-beam").onclick=()=>{g.simConfig.showBeam=!g.simConfig.showBeam,v()},document.getElementById("set-chase").onclick=()=>{g.simConfig.chaseCam=!g.simConfig.chaseCam,v()},document.getElementById("btn-reset-sim").onclick=()=>{n.dog.root.position.set(0,0,0),n.dog.root.rotation.set(0,0,0),t.reset(),Ae("Simulation pose reset to origin"),g.settingsOpen=!1,v()},document.getElementById("btn-close-modal").onclick=document.getElementById("btn-apply-settings").onclick=()=>{Hn(),g.settingsOpen=!1,v(),c()},document.getElementById("modal-bg").onclick=d=>{d.target.id==="modal-bg"&&(g.settingsOpen=!1,v())};else if(g.flowModalOpen){const d=Ur.find(_=>_.id===g.selectedFlowId)||Ur[1],S=g.drive.mode==="auto"?t.activeNode:null,y=g.lang==="zh";m.innerHTML=`
        <div class="modal-backdrop" id="modal-bg">
          <div class="modal-card modal-card--wide">
            <div class="modal-head">
              <div>
                <span class="modal-title">${pt(g.lang,"flowModalTitle")}</span>
                <span style="margin-left:10px;font-size:13px;color:var(--muted);">${pt(g.lang,"flowModalSub")}</span>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <span style="font-size:12.5px;color:var(--muted);">${pt(g.lang,"flowPickHint")}</span>
                <button type="button" class="icon-pill icon-pill--sq" id="btn-close-modal">✕</button>
              </div>
            </div>
            <div class="flow-svg-box" id="flow-modal-svg">${Dv(S,g.selectedFlowId,g.lang,!1)}</div>
            <div class="flow-detail-grid">
              <div class="card" style="padding:12px 14px;">
                <span class="qty-pill" style="background:var(--yellow);color:var(--yellow-ink);">${d.type.toUpperCase()}</span>
                <h3 style="margin:8px 0 6px;color:var(--ink);">${y?d.labelZh:d.labelEn}</h3>
                <p style="margin:0;font-size:13.5px;color:var(--ink-soft);">${y?d.descZh:d.descEn}</p>
              </div>
              <div class="terminal">
                <div class="terminal__bar"><span>${pt(g.lang,"flowCodeCaption")}</span></div>
                <pre class="terminal__pre"><code>${rn(d.code)}</code></pre>
              </div>
            </div>
          </div>
        </div>
      `,m.querySelectorAll("[data-flow-id]").forEach(_=>{_.onclick=()=>{g.selectedFlowId=_.dataset.flowId,v()}}),document.getElementById("btn-close-modal").onclick=()=>{g.flowModalOpen=!1,v()},document.getElementById("modal-bg").onclick=_=>{_.target.id==="modal-bg"&&(g.flowModalOpen=!1,v())}}}function x(){a(),c(),h(),p(),v()}return{renderTopbar:a,renderBenchOverlays:c,renderTimeline:h,renderLessonCard:p,renderModals:v,renderAll:x,syncArenaControlsDom:o,toggleSeparated:l}}Uh();const Nv=document.getElementById("app");Nv.innerHTML=`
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
`;const ie=vv(document.getElementById("canvas-wrap"),document.getElementById("label-layer")),Bh=new Xh,De=Pv({workbench:ie});let He;function Uv(){g.activeView="platform";const n=document.getElementById("platform-workspace"),t=document.getElementById("workbench-pane");n&&(n.hidden=!1),t&&(t.hidden=!0),He.renderTopbar(),De.updateFpvCardState(),Pe()==="arena"&&g.vision.live&&(De.invalidateScene(!0),De.triggerLiveLoop())}function Ov(n="#detection"){g.activeView="workbench",g.workbenchHash=n,De.stopLiveLoop();const t=document.getElementById("platform-workspace"),e=document.getElementById("workbench-pane"),i=document.getElementById("workbench-frame");if(t&&(t.hidden=!0),e&&(e.hidden=!1),i)if(!i.dataset.loaded)i.src=`./workbench/?embed=1${n}`,i.dataset.loaded="1";else try{i.contentWindow&&i.contentWindow.location.hash!==n&&(i.contentWindow.location.hash=n)}catch{i.src=`./workbench/?embed=1${n}`}He.renderTopbar()}function ka(n,t=!0){g.activeView==="workbench"&&(g.activeView="platform",document.getElementById("platform-workspace").hidden=!1,document.getElementById("workbench-pane").hidden=!0);const e=Math.max(0,Math.min(es.length-1,n));g.stepIdx=e,g.partDetailId=null,g.hoveredPartId=null,g.hoveredWireId=null,g.exploded=!1;const i=es[e].id,s=e>=1&&e<=3;t&&s?(g.isPlaying=!0,g.animPhase=0):(g.isPlaying=!1,g.animPhase=1),i!=="arena"?De.stopLiveLoop():De.invalidateScene(!0),t&&i==="arena"&&(g.drive.mode="manual",g.drive.action="stand",g.drive.mood="happy",Wr(g.simConfig.buzzerAudio));const r=es[e].hash;window.location.hash!==r&&(window.location.hash=r);const o=i==="arena",a=i==="parts";ie.setMode(o),ie.frameCamera(a?"mat":o?"arena":"bench",null,i,!1),He.renderAll(),o&&g.vision.live&&De.triggerLiveLoop()}He=Iv({workbench:ie,autoController:Bh,vision:De,goToStep:ka,openPlatform:Uv,openWorkbench:Ov});Ae("Hakimi Vision 3D Simulator ready","ok");Ae("Simulated motion control · Inference: Browser ONNX");Ae("Virtual camera and scene lighting ready","ok");document.getElementById("fpv-tab-raw").onclick=()=>{g.vision.view="raw",De.updateFpvCardState()};document.getElementById("fpv-tab-enh").onclick=()=>{g.vision.view="enhanced",De.updateFpvCardState(),De.scheduleEnhancedRefresh(!0)};document.getElementById("btn-fpv-quick-detect").onclick=()=>{g.vision.live=!g.vision.live,Ae(`Live FPV detection -> ${g.vision.live?"ON":"PAUSED"}`),He.syncArenaControlsDom(),g.vision.live?De.triggerLiveLoop():De.stopLiveLoop()};window.addEventListener("hashchange",()=>{if(window.location.hash===es[g.stepIdx].hash)return;const n=g.stepIdx;Uh(),n!==g.stepIdx&&g.stepIdx>=1&&g.stepIdx<=3&&(g.isPlaying=!0,g.animPhase=0);const t=Pe();t!=="arena"?De.stopLiveLoop():De.invalidateScene(!0);const e=t==="arena",i=t==="parts";ie.setMode(e),ie.frameCamera(i?"mat":e?"arena":"bench",null,t,!1),He.renderAll(),e&&g.vision.live&&De.triggerLiveLoop()});window.addEventListener("keydown",n=>{if(g.activeView==="workbench"||n.target.tagName==="INPUT"||n.target.tagName==="TEXTAREA")return;const t=n.key.toLowerCase();if(n.key==="Escape"){if(g.settingsOpen||g.flowModalOpen){g.settingsOpen=!1,g.flowModalOpen=!1,He.renderModals();return}if(g.partDetailId){g.partDetailId=null,g.hoveredPartId=null,ie.frameCamera(Pe()==="parts"?"mat":g.exploded?"separated":"bench",null,Pe()),He.renderLessonCard();return}}if(Pe()!=="arena"){n.key==="ArrowRight"?ka(g.stepIdx+1):n.key==="ArrowLeft"?ka(g.stepIdx-1):t==="e"&&g.stepIdx>=1&&He.toggleSeparated();return}t==="n"?(g.nightMode=!g.nightMode,Hn(),De.invalidateScene(!0),He.renderBenchOverlays(),g.vision.live&&De.triggerLiveLoop()):t==="w"||n.key==="ArrowUp"?(g.drive.mode="manual",g.drive.keys.up=!0):t==="s"||n.key==="ArrowDown"?(g.drive.mode="manual",g.drive.keys.down=!0):t==="a"||n.key==="ArrowLeft"?(g.drive.mode="manual",g.drive.keys.left=!0):t==="d"||n.key==="ArrowRight"?(g.drive.mode="manual",g.drive.keys.right=!0):n.code==="Space"?(n.preventDefault(),g.drive.mode="stop",Ae("EMERGENCY STOP"),He.syncArenaControlsDom()):t==="l"?(g.drive.ledOn=!g.drive.ledOn,He.syncArenaControlsDom()):t==="m"?(g.drive.mode="manual",g.drive.action="mambo",g.drive.mood="mambo",Ih(g.simConfig.buzzerAudio),Ae("Pet Action -> MAMBO!","ok"),He.syncArenaControlsDom()):t==="c"&&(g.simConfig.chaseCam=!g.simConfig.chaseCam,ie.updateChaseCamera(g.simConfig.chaseCam,!0),Hn(),He.renderBenchOverlays())});window.addEventListener("keyup",n=>{const t=n.key.toLowerCase();(t==="w"||n.key==="ArrowUp")&&(g.drive.keys.up=!1),(t==="s"||n.key==="ArrowDown")&&(g.drive.keys.down=!1),(t==="a"||n.key==="ArrowLeft")&&(g.drive.keys.left=!1),(t==="d"||n.key==="ArrowRight")&&(g.drive.keys.right=!1)});function Fv(){g.drive.dpad={throttle:0,turn:0},g.drive.keys={up:!1,down:!1,left:!1,right:!1}}window.addEventListener("pointerup",()=>{g.drive.dpad={throttle:0,turn:0}});window.addEventListener("blur",Fv);document.getElementById("label-layer").addEventListener("click",n=>{const t=n.target.closest("[data-part-id]");t&&(g.partDetailId=t.dataset.partId,g.hoveredPartId=t.dataset.partId,He.renderLessonCard())});const ol=Pe(),al=ol==="arena",Bv=ol==="parts";ie.setMode(al);ie.frameCamera(Bv?"mat":al?"arena":"bench",null,ol,!0);He.renderAll();al&&g.vision.live&&De.triggerLiveLoop();let Oc=performance.now(),wr=0,Vo=0;const kv=Oa.map(n=>({kind:n.r?"cylinder":"box",x:n.x,z:n.z,w:n.w||4,d:n.d||4,r:n.r||4,rot:n.rot||0,color:n.color||"#d49a5a"}));function kh(n){var u,p;requestAnimationFrame(kh);const t=Math.min(.05,(n-Oc)/1e3);if(Oc=n,g.activeView==="workbench")return;wr+=t;const e=Pe(),i=e==="arena",s=e==="deploy",r=e==="parts";if(g.isPlaying){const f=e==="electronics"?3.8:2.8;g.animPhase+=t/f*g.playSpeed,g.animPhase>=1&&(g.animPhase=1,g.isPlaying=!1,He.renderBenchOverlays())}else g.animPhase=1;const o=document.getElementById("bench-progress"),a=document.getElementById("bench-progress-fill");o&&a&&(o.classList.toggle("is-visible",g.isPlaying),a.style.width=`${Math.round(g.animPhase*100)}%`);const l=Math.min(4,g.stepIdx+1),c=ie.dog.applyBuildState({stepNum:l,isMatLayout:r,separated:g.exploded&&!i&&!r,explodeAmt:g.exploded&&!i&&!r?1:0,highlightPartId:g.hoveredPartId,highlightWireId:g.hoveredWireId,animPhase:Math.min(1,g.animPhase),isPlaying:g.isPlaying,shellXray:!i&&g.shellXray,dt:t}),h=document.getElementById("lesson-card");if(h&&h.querySelectorAll(".pin-row").forEach(v=>{v.classList.toggle("is-animating",g.isPlaying&&v.dataset.wireHover===c.activeAutoWireId)}),!r&&!g.exploded){let f=0,v=0,x=0,m="stand",d="happy",S=!1;if(i){const R=ie.measureDistanceCm(0),b=ie.measureDistanceCm(Math.PI/4),M=ie.measureDistanceCm(-Math.PI/4);if(g.drive.frontDistCm=R,g.drive.mode==="auto"){const D=Bh.step(t,{frontDistCm:R,leftDistCm:b,rightDistCm:M});f=D.throttle,v=D.turn,x=D.headYawDeg,m=D.action,d=D.mood,S=D.ledAlert||g.drive.ledOn,D.beep&&(g.drive.buzzerUntil=performance.now()+420,Lh(g.simConfig.buzzerAudio),Ae(D.statusText,"warn"))}else g.drive.mode==="manual"?(f=(g.drive.keys.up?1:0)-(g.drive.keys.down?1:0)+g.drive.dpad.throttle,v=(g.drive.keys.left?1:0)-(g.drive.keys.right?1:0)+g.drive.dpad.turn,f=Math.max(-1,Math.min(1,f)),v=Math.max(-1,Math.min(1,v)),m=g.drive.action,d=g.drive.mood,S=g.drive.ledOn):(m="stand",d="alert",S=!0);if(Math.abs(v)>.02&&(ie.dog.root.rotation.y+=v*t*2.1*(.5+g.drive.speedPct/100)),Math.abs(f)>.02){const D=f*t*14*(.4+g.drive.speedPct/120),F=ie.dog.root.rotation.y,U=ie.dog.root.position.x+Math.sin(F)*D,I=ie.dog.root.position.z+Math.cos(F)*D;ie.checkCollision(U,I)||(ie.dog.root.position.x=U,ie.dog.root.position.z=I)}ie.dog.setBeamVisible(g.simConfig.showBeam,R),_v(document.getElementById("minimap-canvas"),{dogX:ie.dog.root.position.x,dogZ:ie.dog.root.position.z,dogYaw:ie.dog.root.rotation.y,obstacles:kv,arenaHalfSize:Si})}else ie.dog.setBeamVisible(!1),s&&(x=Math.sin(wr*.9)*18);ie.dog.setFovVisible(g.stepIdx>=3,!0);const y=Wh({action:m,time:wr,moveThrottle:f,moveTurn:v,speedPct:g.drive.speedPct,pitchDeg:i?g.drive.pitchDeg:0,headYawDeg:x});if(!i&&c.stepSelfTestPose&&(typeof c.stepSelfTestPose.headYaw=="number"&&(y.headYaw=c.stepSelfTestPose.headYaw),typeof c.stepSelfTestPose.tailWag=="number"&&(y.tailWag=c.stepSelfTestPose.tailWag),typeof c.stepSelfTestPose.flex=="number"))for(const R of["fl","fr","rl","rr"])y.joints[R].hipRad+=c.stepSelfTestPose.flex,y.joints[R].kneeRad-=c.stepSelfTestPose.flex*1.4;const _=performance.now(),N=(_-g.drive.patStartedAt)/1250,E=i&&N<1;if(E){const R=Math.sin(N*Math.PI);y.headPitch-=.29*R,y.headYaw+=.14*R,y.earWiggle+=Math.sin(N*Math.PI*4)*.25*R,y.tailWag+=Math.sin(N*Math.PI*9)*.68*R}ie.dog.applyPose(y,t,!1),i&&ie.updateChaseCamera(g.simConfig.chaseCam),(p=(u=ie.dog).syncWires)==null||p.call(u,t),ie.dog.setLedState(!!c.stepSelfTestLed||S,i),ie.dog.setBuzzerFeedback(i&&_<g.drive.buzzerUntil,_),g.drive.gaitLabel=y.gaitLabel,g.drive.mood=d;const T=E?N<.15:wr%4.2>4.02;if(ie.dog.oledFace.draw(E?"pet":d,T),i&&De.tickFpv(t),Vo+=t,i&&Vo>.1){Vo=0;const R=document.getElementById("hud-dist"),b=document.getElementById("hud-gait"),M=document.getElementById("hud-mode"),D=document.getElementById("hud-target");R&&(R.textContent=`${g.drive.frontDistCm.toFixed(1)} cm`,R.classList.toggle("is-alert",g.drive.frontDistCm<24)),b&&(b.textContent=Go(g.drive.gaitLabel,g.lang)),M&&(M.textContent=Er(g.drive.mode,g.lang)),D&&(D.textContent=g.vision.lastTargetLabel)}}else ie.dog.setBeamVisible(!1),ie.dog.setFovVisible(!1,!1),ie.dog.oledFace.draw("happy",!1);ie.render(t),ie.syncMatLabels(Fc(g.lang),r&&!g.partDetailId,g.hoveredPartId)}requestAnimationFrame(kh);
