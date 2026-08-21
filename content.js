/* ★ 以后更新作品，优先只改这个文件。 */
const SITE = {
 hero:{title:"雷嘉",subtitle:"新媒体内容策划｜短视频编导｜内容运营",
 stats:[["800+","视频作品"],["3城","区域内容生产"],["80%+","区域视频产能"],["1000万+","账号累计播放"]]},
 about:"网络与新媒体专业本科生，具备品牌、商业、政务及个人IP等多场景内容实战经验。曾在蔚来汽车RMC部门OP岗位，独立承接珠中江3城区域新媒体内容生产，围绕车型用户与场景痛点完成选题、脚本及视频后期；同时具备政企媒联动、账号运营、短视频策划剪辑及AIGC辅助生产能力。",
 skills:[
 {title:"用户洞察",text:"从用户画像、使用场景和真实痛点出发确定内容方向。"},
 {title:"内容策划",text:"选题、Hook、脚本、分镜，兼顾创意与落地。"},
 {title:"视频制作",text:"PR、剪映、PS、醒图；覆盖剪辑、包装与视觉表达。"},
 {title:"平台运营",text:"理解抖音、视频号等平台内容节奏与传播逻辑。"},
 {title:"AIGC提效",text:"将AI用于选题、脚本、视觉素材和生产流程提效。"},
 {title:"项目统筹",text:"多项目并行、跨团队协作，推进区域内容高效交付。"}],

 works:[
 {id:"nio1",type:"nio",typeName:"蔚来汽车",title:"蔚来｜品牌质感短视频",desc:"以场景、氛围与用户情绪为核心完成品牌表达。",cover:"assets/nio-brand-01.jpg",mediaType:"video",media:"",external:"https://example.com",tags:["品牌内容","蔚来","高端质感"]},
 {id:"nio2",type:"nio",typeName:"蔚来汽车",title:"蔚来｜车型用户场景",desc:"从目标用户和使用场景出发，将产品价值转化为可感知的内容。",cover:"assets/nio-car-02.jpg",mediaType:"video",media:"",external:"https://example.com",tags:["车型内容","用户洞察"]},
 {id:"nio3",type:"nio",typeName:"蔚来汽车",title:"蔚来｜活动宣传片",desc:"围绕活动主题完成节奏、画面与信息层级设计。",cover:"assets/nio-event-03.jpg",mediaType:"video",media:"",external:"https://example.com",tags:["活动","宣传片"]},
 {id:"nio4",type:"nio",typeName:"蔚来汽车",title:"蔚来｜日常短视频",desc:"适配日常账号传播节奏，强调前3秒吸引力与信息密度。",cover:"assets/nio-daily-04.jpg",mediaType:"video",media:"",external:"https://example.com",tags:["短视频","抖音"]},
 {id:"nio5",type:"nio",typeName:"蔚来汽车",title:"蔚来｜信息流素材",desc:"以用户痛点与转化目标为导向完成快节奏信息流内容。",cover:"assets/nio-feed-05.jpg",mediaType:"video",media:"",external:"https://example.com",tags:["信息流","Hook"]},

 {id:"feed1",type:"ads",typeName:"信息流",title:"信息流｜3秒Hook",desc:"通过冲突、问题或利益点快速建立观看理由。",cover:"assets/feed-01.jpg",mediaType:"video",media:"",external:"https://example.com",tags:["Hook","信息流"]},
 {id:"feed2",type:"ads",typeName:"信息流",title:"信息流｜场景痛点",desc:"将产品卖点放进用户真实场景，而不是堆砌参数。",cover:"assets/feed-02.jpg",mediaType:"video",media:"",external:"https://example.com",tags:["场景","痛点"]},
 {id:"feed3",type:"ads",typeName:"信息流",title:"信息流｜快节奏剪辑",desc:"通过镜头、字幕、音效和信息层级提高内容密度。",cover:"assets/feed-03.jpg",mediaType:"video",media:"",external:"https://example.com",tags:["剪辑","节奏"]},
 {id:"feed4",type:"ads",typeName:"信息流",title:"信息流｜主播口播",desc:"围绕主播表达习惯优化脚本与画面节奏。",cover:"assets/feed-04.jpg",mediaType:"video",media:"",external:"https://example.com",tags:["口播","脚本"]},
 {id:"feed5",type:"ads",typeName:"信息流",title:"信息流｜品牌转化",desc:"兼顾品牌质感与信息传递效率，避免过度硬广。",cover:"assets/feed-05.jpg",mediaType:"video",media:"",external:"https://example.com",tags:["品牌","转化"]},

 {id:"ind1",type:"independent",typeName:"独立创作",title:"《林羊杰》｜百万播放案例",desc:"个人IP：抽象搞怪风格，结合AIGC完成脚本、文案与视觉特效。",cover:"assets/linyangjie-01.jpg",mediaType:"video",media:"",external:"https://example.com",tags:["个人IP","百万播放","AIGC"]},
 {id:"ind2",type:"independent",typeName:"独立创作",title:"《几分之几》｜原创翻拍MV",desc:"自主召集非专业同学完成拍摄与现场统筹。",cover:"assets/mv-02.jpg",mediaType:"video",media:"",external:"https://pan.baidu.com/",tags:["MV","统筹"]},
 {id:"ind3",type:"independent",typeName:"独立创作",title:"原创短视频｜脚本与分镜",desc:"展示从创意、脚本到镜头语言的完整设计。",cover:"assets/independent-03.jpg",mediaType:"video",media:"",external:"https://example.com",tags:["脚本","分镜"]},
 {id:"ind4",type:"independent",typeName:"独立创作",title:"个人IP｜AIGC工作流",desc:"展示AI辅助选题、脚本、视觉与后期的实际工作流。",cover:"assets/aigc-04.jpg",mediaType:"video",media:"",external:"https://example.com",tags:["AIGC","工作流"]},
 {id:"ind5",type:"independent",typeName:"独立创作",title:"原创视频｜网感与节奏",desc:"展示年轻化表达、节奏控制与视觉审美。",cover:"assets/independent-05.jpg",mediaType:"video",media:"",external:"https://example.com",tags:["网感","审美"]},

 {id:"cul1",type:"culture",typeName:"政务 / 文化",title:"《雪语甜城》｜非遗年轻化",desc:"围绕大千故里、甜城内江、非遗技艺与节气进行轻量化表达。",cover:"assets/xueyu-01.jpg",mediaType:"video",media:"",external:"https://example.com",tags:["政务","非遗"]},
 {id:"cul2",type:"culture",typeName:"政务 / 文化",title:"《小林在内江》｜非遗系列",desc:"以大学生视角探索传统文化现代化表达。",cover:"assets/xiaolin-02.jpg",mediaType:"video",media:"",external:"https://example.com",tags:["非遗","大学生视角"]},
 {id:"cul3",type:"culture",typeName:"政务 / 文化",title:"《华华小吃三代传》｜人物故事",desc:"以人物、历史与情感为线索完成地方文化故事表达。",cover:"assets/huahua-03.jpg",mediaType:"video",media:"",external:"https://example.com",tags:["人物","故事"]},
 {id:"cul4",type:"culture",typeName:"政务 / 文化",title:"城市文化｜节气内容",desc:"将地方文化信息转化为更适合短视频传播的表达。",cover:"assets/culture-04.jpg",mediaType:"video",media:"",external:"https://example.com",tags:["节气","城市传播"]},
 {id:"cul5",type:"culture",typeName:"政务 / 文化",title:"城市文化｜官方联动",desc:"政企媒资源联动内容，强调内容规范与传播质感。",cover:"assets/culture-05.jpg",mediaType:"video",media:"",external:"https://example.com",tags:["政企媒","传播"]}
 ],
 cases:[
 {title:"蔚来汽车｜珠中江区域新媒体内容项目",summary:"真实商业品牌环境中的区域内容生产案例。",kpis:[["800+","累计视频"],["3城","区域覆盖"],["80%+","区域视频产能"]],sections:[["项目背景","区域需要持续生产品牌、车型、活动及信息流内容，需要根据不同车型目标用户完成场景化内容表达。"],["我的职责","用户/车型分析 → 选题 → 脚本 → 后期剪辑 → 平台适配；同时承担品牌宣传片、活动宣传片、日常短视频和信息流素材。"],["内容方法","把产品参数转化为用户场景，用前3秒建立观看理由，再通过节奏、字幕与画面层级完成信息释放。"]]},
 {title:"《林羊杰》｜个人IP从0到1",summary:"用真实账号数据证明个人内容生产与运营能力。",kpis:[["1000万+","总播放"],["100万+","单条播放"],["4000","累计粉丝"]],sections:[["账号定位","抽象搞怪风格个人IP，记录校园生活并用年轻化语言进行内容表达。"],["我的职责","独立完成选题、脚本、AIGC辅助、视觉特效、剪辑与发布运营。"],["结果与能力","完成从0到1冷启动，并承接学校招生新媒体宣传与本地商业项目，验证内容能力向商业项目迁移。"]]},
 {title:"《雪语甜城》｜政务文化内容项目",summary:"把地方文化、非遗和节气内容做成更轻量、更年轻的短视频。",kpis:[["40+","内容产出"],["国家级","平台传播"],["政企媒","联动资源"]],sections:[["项目背景","围绕大千故里、甜城内江、非遗技艺、二十四节气等主题进行城市文化传播。"],["我的职责","创意构思、脚本、拍摄、剪辑、文案润色、发布复盘，并参与官方平台与媒体资源联动。"],["传播价值","探索传统文化的年轻化表达，优质内容登上学习强国等国家级平台。"]]}
 ],
 breakdowns:[
 {title:"百万播放｜《林羊杰》代表作",score:"100万+ PLAY",desc:"把播放量拆成可复用的内容方法：选题、Hook、结构、节奏与复盘。",steps:[["01","选题","为什么值得点开"],["02","Hook","前3秒留住用户"],["03","结构","信息分段释放"],["04","节奏","镜头字幕音效"],["05","复盘","数据指导下一条"]]},
 {title:"蔚来信息流｜高密度表达",score:"FEED CONTENT",desc:"展示如何在有限时长里兼顾品牌质感、用户痛点与信息效率。",steps:[["01","用户","明确谁最需要"],["02","痛点","找到真实场景"],["03","卖点","保留有用信息"],["04","剪辑","控制流失与密度"],["05","迭代","根据反馈调整"]]}
 ],
 scripts:[
 {no:"01",title:"车型用户痛点脚本",text:"从“谁会买”倒推“为什么看”，再把产品卖点转化成具体生活场景。"},
 {no:"02",title:"品牌宣传片脚本",text:"以品牌调性、画面情绪和核心信息为主线，避免单纯堆砌参数。"},
 {no:"03",title:"信息流口播脚本",text:"强化前3秒Hook、利益点前置和口语化信息释放，适配快节奏传播。"},
 {no:"04",title:"非遗年轻化脚本",text:"以大学生视角切入传统文化，让知识变成可观看、可讨论的内容。"},
 {no:"05",title:"个人IP脚本",text:"围绕固定人设建立可持续选题池，再通过AIGC提高创作效率。"}],
 method:{flow:["用户","场景","痛点","选题","Hook","脚本","剪辑","发布","复盘"],note:"我更关注“内容为什么成立”，而不仅是“视频好不好看”。从用户需求开始决定表达形式；发布后，通过播放、完播、互动、涨粉与转化等指标反推下一轮内容。"},
 contact:{text:"如果你正在寻找一名能够独立完成用户洞察、内容策划、脚本创作与视频落地的应届新媒体人才，欢迎通过作品集进一步了解我的项目。",email:"1321709476@qq.com",resume:"assete/雷嘉 简历.docx"}
};