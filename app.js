const cityData = {
  losangeles: { name: "洛杉矶", weather: "31°C · 晴 · 午后较热", heat: true, humid: false },
  shanghai: { name: "上海", weather: "33°C · 多云 · 湿热", heat: true, humid: true },
  beijing: { name: "北京", weather: "29°C · 晴 · 干热", heat: true, humid: false },
  guangzhou: { name: "广州", weather: "32°C · 阵雨 · 闷热", heat: true, humid: true }
};

const termData = {
  xiaoshu: {
    name: "小暑",
    range: "7月6日 - 7月21日",
    theme: "清爽补水，避开暑热峰值",
    humidFoods: ["冬瓜", "绿豆", "番茄", "黄瓜", "莲子", "丝瓜"],
    dryFoods: ["番茄", "豆腐", "苦瓜", "小米", "梨", "杂粮"],
    recipe: [
      ["早餐", "小米粥 + 水煮蛋 + 黄瓜"],
      ["午餐", "番茄牛肉杂粮饭 + 清炒时蔬"],
      ["晚餐", "冬瓜番茄豆腐汤 + 少量主食"]
    ],
    shopping: ["冬瓜", "番茄", "豆腐", "黄瓜", "鸡蛋", "杂粮饭"]
  },
  dashu: {
    name: "大暑",
    range: "7月22日 - 8月6日",
    theme: "降低高温负担，稳定水分和电解质",
    humidFoods: ["冬瓜", "丝瓜", "绿豆", "莲藕", "海带", "番茄"],
    dryFoods: ["莲藕", "番茄", "梨", "豆腐", "鸡肉", "燕麦"],
    recipe: [
      ["早餐", "燕麦酸奶杯 + 梨"],
      ["午餐", "鸡丝凉面 + 番茄海带汤"],
      ["晚餐", "莲藕豆腐汤 + 清炒丝瓜"]
    ],
    shopping: ["莲藕", "丝瓜", "海带", "鸡胸肉", "燕麦", "酸奶"]
  },
  liqiu: {
    name: "立秋",
    range: "8月7日 - 8月22日",
    theme: "从暑热过渡到润养，避免突然大补",
    humidFoods: ["百合", "山药", "银耳", "南瓜", "莲子", "鸭肉"],
    dryFoods: ["银耳", "梨", "山药", "南瓜", "百合", "芝麻"],
    recipe: [
      ["早餐", "南瓜山药粥 + 鸡蛋"],
      ["午餐", "鸭肉冬瓜汤 + 米饭 + 青菜"],
      ["晚餐", "银耳百合羹 + 豆腐蔬菜"]
    ],
    shopping: ["山药", "南瓜", "银耳", "百合", "鸭肉", "青菜"]
  },
  chushu: {
    name: "处暑",
    range: "8月23日 - 9月6日",
    theme: "暑气渐退，恢复规律作息和轻力量",
    humidFoods: ["莲藕", "山药", "百合", "梨", "胡萝卜", "鱼肉"],
    dryFoods: ["梨", "百合", "芝麻", "山药", "鱼肉", "小米"],
    recipe: [
      ["早餐", "小米百合粥 + 坚果"],
      ["午餐", "清蒸鱼 + 莲藕胡萝卜汤"],
      ["晚餐", "山药蔬菜碗 + 梨"]
    ],
    shopping: ["小米", "百合", "鱼肉", "莲藕", "胡萝卜", "山药"]
  }
};

const termKnowledge = {
  xiaoshu: {
    origin: "小暑是二十四节气中的第十一个节气，表示暑热正式登场但还未到一年最热。",
    phenology: "小暑三候常写作：一候温风至，二候蟋蟀居宇，三候鹰始鸷。它把热风、昆虫活动和动物行为变化，转成可感知的时间信号。",
    story: "民间常说“小暑大暑，上蒸下煮”。很多地方会在这段时间吃新米、喝消暑汤、晒伏姜，用饮食和生活仪式回应暑热。",
    practice: "今日做法：午后避开高温户外运动，晚餐选择清爽汤菜，睡前减少冰饮和屏幕刺激。"
  },
  dashu: {
    origin: "大暑通常是一年中暑热最盛的阶段，产品上适合把它作为“降负担、稳补水、避高温”的强提醒节点。",
    phenology: "大暑三候常写作：腐草为萤，土润溽暑，大雨时行。它提示湿热、雷雨和闷热感会更明显。",
    story: "不少地方有大暑喝伏茶、吃仙草、晒伏姜等习俗，本质都是用饮食和节律来应对暑湿。",
    practice: "今日做法：减少午后户外训练，补水分次少量，饮食避免过甜过油。"
  },
  liqiu: {
    origin: "立秋是秋季的开始，但很多地区暑热未退，适合作为“从清暑转向润养”的过渡节点。",
    phenology: "立秋三候常写作：凉风至，白露生，寒蝉鸣。它强调暑热开始松动，早晚体感逐渐变化。",
    story: "民间有贴秋膘、啃秋等习俗。产品中可提醒用户不要突然大补，而是先观察天气和身体状态。",
    practice: "今日做法：晚餐从冰冷转向温和，运动从避暑恢复到规律低强度训练。"
  },
  chushu: {
    origin: "处暑有“出暑”之意，表示暑热开始退场，适合引导用户恢复规律作息和轻力量训练。",
    phenology: "处暑三候常写作：鹰乃祭鸟，天地始肃，禾乃登。它提示暑气收束、秋收将近。",
    story: "处暑前后常有开渔节、吃鸭子等民俗，反映出从盛夏转向秋季饮食的变化。",
    practice: "今日做法：恢复睡眠节律，增加轻力量和拉伸，饮食上减少冷饮并增加温和食材。"
  }
};

const goalCopy = {
  light: [
    {
      food: ["冬瓜番茄豆腐汤", "清爽补水，搭配优质蛋白，适合高温天的轻晚餐。"],
      move: ["18 分钟室内拉伸", "避开午后高温，选择肩颈、髋部和小腿放松。"],
      rest: ["睡前 30 分钟降刺激", "减少冰饮和高强度训练，给身体一点降温时间。"]
    },
    {
      food: ["丝瓜鸡蛋汤配杂粮饭", "保留家常口味，减少油腻，用温和汤菜降低换季负担。"],
      move: ["12 分钟八段锦入门", "用慢节奏上肢伸展替代高强度训练，更适合日常坚持。"],
      rest: ["晚间热水泡脚 10 分钟", "用稳定的睡前仪式感帮助身体从工作节奏切出来。"]
    }
  ],
  weight: [
    {
      food: ["鸡胸黄瓜荞麦碗", "保留饱腹感，减少油炸和甜饮，用当季蔬菜提高纤维摄入。"],
      move: ["20 分钟低冲击燃脂", "用快走、深蹲和靠墙俯卧撑组合，控制强度但保持消耗。"],
      rest: ["晚餐后轻走 12 分钟", "帮助从久坐切换到低强度活动，避免睡前过量进食。"]
    },
    {
      food: ["豆腐虾仁蔬菜碗", "用优质蛋白和高纤维蔬菜提高满足感，减少重口味外卖。"],
      move: ["16 分钟循环力量", "选择深蹲、臀桥和跪姿俯卧撑，降低门槛但保留训练感。"],
      rest: ["记录一次饱腹感", "不只看热量，也观察饭后困倦、饥饿和睡前食欲。"]
    }
  ],
  sleep: [
    {
      food: ["莲子百合小米粥", "晚间选择温和、少油、少刺激的搭配，减轻睡前负担。"],
      move: ["12 分钟呼吸拉伸", "用胸椎打开、腿后侧拉伸和慢呼吸，让身体从工作状态降下来。"],
      rest: ["23:00 前进入暗光模式", "降低屏幕刺激和咖啡因影响，把节气计划落到睡眠节律上。"]
    },
    {
      food: ["山药南瓜粥", "用温和主食替代夜间零食，减少胃部负担。"],
      move: ["10 分钟靠墙放松", "用靠墙站立、肩颈放松和腹式呼吸降低身体紧绷。"],
      rest: ["睡前写下明日三件事", "减少反复思考，把未完成事项从脑内移到纸面。"]
    }
  ],
  energy: [
    {
      food: ["番茄牛肉杂粮饭", "补充蛋白和复合碳水，避免只喝冷饮导致下午能量下滑。"],
      move: ["15 分钟晨间唤醒", "选择动态拉伸和轻力量，让身体在上午进入清醒节奏。"],
      rest: ["午后 10 分钟闭眼休息", "短暂恢复比硬扛更稳，避免傍晚靠高糖饮料续命。"]
    },
    {
      food: ["鸡蛋牛油果全麦餐", "把早餐从纯碳水改为蛋白、脂肪和纤维组合，稳定上午精力。"],
      move: ["8 分钟工位激活", "用提踵、扩胸和髋部活动打断久坐，不需要换衣服。"],
      rest: ["下午 3 点前补水", "先补水再喝咖啡，减少把疲劳误判成饥饿或困倦。"]
    }
  ]
};

const levelAdjust = {
  beginner: { minutes: "10-18 分钟", note: "运动新手优先低冲击动作，宁可轻一点也要能坚持。" },
  casual: { minutes: "18-25 分钟", note: "偶尔运动用户适合轻力量和拉伸组合，逐步提高频率。" },
  regular: { minutes: "25-35 分钟", note: "规律运动用户可加入中等强度训练，但高温时仍建议避开户外峰值。" }
};

const practiceData = {
  baduanjin: {
    name: "八段锦",
    title: "八段锦 · 双手托天理三焦",
    meta: "12 分钟 · 低强度",
    fit: "适合久坐、运动新手和肩背紧张人群",
    desc: "用缓慢上举和下落打开肩背，适合作为高温天的低强度活动。",
    steps: [
      "双脚与肩同宽站立，膝盖微松，双手自然垂放。",
      "两手交叉从腹前缓慢上托，掌心向上，视线跟随手掌。",
      "上托到舒适高度后停留 2 秒，再缓慢从两侧下落。",
      "重复 6-8 次，全程保持自然呼吸，不憋气。"
    ],
    safety: "肩颈不适时减少上举幅度；头晕、胸闷或疼痛时立即停止。",
    moves: [
      { name: "双手托天", seconds: 20, cue: "吸气上举，呼气下落，肩膀保持放松。", pose: "pose-lift" },
      { name: "左右开弓", seconds: 20, cue: "左右缓慢展开，视线跟随手掌，不要屏息。", pose: "pose-bow" },
      { name: "调理脾胃", seconds: 20, cue: "一手上托一手下按，身体保持中正。", pose: "pose-push" }
    ]
  },
  wuqinxi: {
    name: "五禽戏",
    title: "五禽戏 · 鹿戏舒展",
    meta: "10 分钟 · 低到中强度",
    fit: "适合想提升灵活性、久坐髋部紧张的人群",
    desc: "通过轻柔转体和伸展模拟鹿的舒展感，帮助活动脊柱和髋部。",
    steps: [
      "站姿稳定，双脚略宽于肩，双手放在身体两侧。",
      "双臂向前上方画弧，身体轻轻向一侧旋转。",
      "回到中位后换另一侧，动作保持缓慢和连续。",
      "左右各做 6 次，重点感受躯干和髋部放松。"
    ],
    safety: "腰椎不适者减小转体幅度；避免快速甩动和突然下蹲。",
    moves: [
      { name: "鹿戏舒展", seconds: 20, cue: "手臂画弧，身体轻转，动作像被慢慢拉开。", pose: "pose-turn" },
      { name: "鸟戏展翅", seconds: 20, cue: "双臂展开再收回，保持胸口舒展。", pose: "pose-bow" },
      { name: "熊戏沉稳", seconds: 20, cue: "重心慢慢移动，膝盖微屈，动作稳一些。", pose: "pose-balance" }
    ]
  },
  yijinjing: {
    name: "易筋经",
    title: "易筋经 · 韦驮献杵预备式",
    meta: "15 分钟 · 中低强度",
    fit: "适合有一定运动基础、想改善体态和力量耐受的人群",
    desc: "通过稳定站姿和缓慢推掌建立身体张力，适合处暑后恢复规律训练。",
    steps: [
      "双脚站稳，脊柱自然延展，双手在胸前合抱。",
      "吸气时手掌向前缓慢推出，肩膀保持下沉。",
      "呼气时双手收回胸前，感受背部和核心轻微发力。",
      "重复 8 次，动作慢而稳，避免耸肩。"
    ],
    safety: "高血压、心血管风险或术后恢复人群应先咨询专业人士。",
    moves: [
      { name: "韦驮献杵", seconds: 20, cue: "双手向前推出，肩膀下沉，感受背部发力。", pose: "pose-push" },
      { name: "摘星换斗", seconds: 20, cue: "单侧向上延展，另一侧稳定下沉。", pose: "pose-lift" },
      { name: "倒拽九牛尾", seconds: 20, cue: "身体轻转，双手形成对拉，不要猛拧腰。", pose: "pose-turn" }
    ]
  }
};

const practiceByContext = {
  xiaoshu: { beginner: "baduanjin", casual: "baduanjin", regular: "wuqinxi" },
  dashu: { beginner: "baduanjin", casual: "wuqinxi", regular: "wuqinxi" },
  liqiu: { beginner: "baduanjin", casual: "yijinjing", regular: "yijinjing" },
  chushu: { beginner: "wuqinxi", casual: "yijinjing", regular: "yijinjing" }
};

const safetyRules = {
  neck: {
    label: "肩颈不适",
    note: "减少上举幅度，避免耸肩和头部后仰。",
    avoid: []
  },
  knee: {
    label: "膝盖不适",
    note: "避免深蹲和重心快速移动，优先站姿上肢动作。",
    avoid: ["wuqinxi"]
  },
  pressure: {
    label: "血压/心血管风险",
    note: "避免屏息、强对抗和持续用力，优先低强度八段锦。",
    avoid: ["yijinjing"]
  },
  tired: {
    label: "今天疲劳",
    note: "缩短跟练时间，动作以放松和恢复为主。",
    avoid: []
  }
};

const featureRoadmap = {
  core: {
    label: "MVP 核心",
    items: [
      {
        title: "个性化节气计划",
        level: "P0",
        reason: "市场趋势从通用建议转向按身体状态、目标和环境生成计划。",
        next: "补齐 24 节气内容库，并接入真实节气日期计算。"
      },
      {
        title: "执行打卡与历史库",
        level: "P0",
        reason: "健康产品的留存依赖行为闭环，用户需要看到自己是否真的完成。",
        next: "增加连续天数、节气周期完成率和复盘摘要。"
      },
      {
        title: "安全筛选与禁忌提示",
        level: "P0",
        reason: "运动、饮食和健康建议必须先建立风险边界，尤其是慢病和身体不适人群。",
        next: "扩展孕产、术后、慢病、用药、过敏和忌口标签。"
      }
    ]
  },
  growth: {
    label: "增长增强",
    items: [
      {
        title: "AI 健康问答与解释推荐",
        level: "P1",
        reason: "用户不只想知道做什么，也想知道为什么这样推荐。",
        next: "把规则问答升级为 RAG/大模型问答，并增加引用来源。"
      },
      {
        title: "跟练动作资产",
        level: "P1",
        reason: "短时、低门槛、可跟练内容更容易形成日常习惯。",
        next: "为八段锦、五禽戏、易筋经补动作图片、动图或视频。"
      },
      {
        title: "数据可视化复盘",
        level: "P1",
        reason: "自我追踪产品需要把执行、睡眠、运动和饮食变化展示成可理解的趋势。",
        next: "已加入节气复盘雏形；下一步扩展周视图、睡眠趋势和真实运动分钟。"
      }
    ]
  },
  moat: {
    label: "长期壁垒",
    items: [
      {
        title: "可穿戴与健康数据接入",
        level: "P2",
        reason: "未来健康助手会从静态推荐走向基于睡眠、心率、恢复状态的动态调整。",
        next: "预留 Apple Health、Fitbit、Samsung Health 等数据字段。"
      },
      {
        title: "专业内容审核体系",
        level: "P2",
        reason: "养生内容容易泛化，建立专家审核和证据分级能提高可信度。",
        next: "给每条建议增加来源、适用人群、禁忌和审核状态。"
      },
      {
        title: "社区与家庭共练",
        level: "P2",
        reason: "健康行为很受社会支持影响，家庭和小组共练能提升坚持率。",
        next: "增加家庭计划、提醒、共练房间和轻量排行榜。"
      }
    ]
  }
};

let activeRoadmapTrack = "core";

const state = {
  term: "xiaoshu",
  city: "losangeles",
  goal: "light",
  level: "beginner",
  practice: "baduanjin",
  practiceTouched: false,
  variant: 0,
  conditions: new Set(),
  medicalAck: false,
  done: new Set(),
  bought: new Set(),
  feedback: "",
  history: []
};

const els = {
  termSelect: document.querySelector("#termSelect"),
  citySelect: document.querySelector("#citySelect"),
  goalSelect: document.querySelector("#goalSelect"),
  levelSelect: document.querySelector("#levelSelect"),
  resetButton: document.querySelector("#resetButton"),
  generateButton: document.querySelector("#generateButton"),
  weatherCity: document.querySelector("#weatherCity"),
  weatherText: document.querySelector("#weatherText"),
  foodTitle: document.querySelector("#foodTitle"),
  foodDesc: document.querySelector("#foodDesc"),
  moveTitle: document.querySelector("#moveTitle"),
  moveDesc: document.querySelector("#moveDesc"),
  restTitle: document.querySelector("#restTitle"),
  restDesc: document.querySelector("#restDesc"),
  whyTitle: document.querySelector("#whyTitle"),
  whyText: document.querySelector("#whyText"),
  foodTags: document.querySelector("#foodTags"),
  scoreText: document.querySelector("#scoreText"),
  planProgress: document.querySelector("#planProgress"),
  planStrip: document.querySelector("#planStrip"),
  termName: document.querySelector("#termName"),
  termRange: document.querySelector("#termRange"),
  recipeTitle: document.querySelector("#recipeTitle"),
  recipeList: document.querySelector("#recipeList"),
  shoppingList: document.querySelector("#shoppingList"),
  feedbackRow: document.querySelector("#feedbackRow"),
  feedbackText: document.querySelector("#feedbackText"),
  practiceTabs: document.querySelector("#practiceTabs"),
  practiceMeta: document.querySelector("#practiceMeta"),
  practiceFit: document.querySelector("#practiceFit"),
  practiceTitle: document.querySelector("#practiceTitle"),
  practiceDesc: document.querySelector("#practiceDesc"),
  practiceSteps: document.querySelector("#practiceSteps"),
  practiceSafety: document.querySelector("#practiceSafety"),
  practiceFigure: document.querySelector("#practiceFigure"),
  currentMove: document.querySelector("#currentMove"),
  nextMove: document.querySelector("#nextMove"),
  cueText: document.querySelector("#cueText"),
  timerLabel: document.querySelector("#timerLabel"),
  coachStatus: document.querySelector("#coachStatus"),
  completionNote: document.querySelector("#completionNote"),
  conditionList: document.querySelector("#conditionList"),
  conditionNote: document.querySelector("#conditionNote"),
  safetyLevel: document.querySelector("#safetyLevel"),
  medicalPanel: document.querySelector(".medical-panel"),
  medicalRisk: document.querySelector("#medicalRisk"),
  medicalAdvice: document.querySelector("#medicalAdvice"),
  medicalAck: document.querySelector("#medicalAck"),
  seasonSummary: document.querySelector("#seasonSummary"),
  termDayText: document.querySelector("#termDayText"),
  statusTitle: document.querySelector("#statusTitle"),
  statusSummary: document.querySelector("#statusSummary"),
  statusSafetyText: document.querySelector("#statusSafetyText"),
  statusPracticeText: document.querySelector("#statusPracticeText"),
  knowledgeText: document.querySelector("#knowledgeText"),
  knowledgeTabs: document.querySelector(".knowledge-tabs"),
  calorieInput: document.querySelector("#calorieInput"),
  calorieResult: document.querySelector("#calorieResult"),
  historyList: document.querySelector("#historyList"),
  saveHistoryButton: document.querySelector("#saveHistoryButton"),
  assistantQuestion: document.querySelector("#assistantQuestion"),
  askAssistantButton: document.querySelector("#askAssistantButton"),
  assistantAnswer: document.querySelector("#assistantAnswer"),
  quickQuestions: document.querySelector(".quick-questions"),
  roadmapTabs: document.querySelector("#roadmapTabs"),
  roadmapGrid: document.querySelector("#roadmapGrid"),
  roadmapFocus: document.querySelector("#roadmapFocus"),
  recapScore: document.querySelector("#recapScore"),
  recapCompletion: document.querySelector("#recapCompletion"),
  recapCompletionBar: document.querySelector("#recapCompletionBar"),
  recapMinutes: document.querySelector("#recapMinutes"),
  recapMinutesBar: document.querySelector("#recapMinutesBar"),
  recapFoods: document.querySelector("#recapFoods"),
  recapFoodsBar: document.querySelector("#recapFoodsBar"),
  trendBars: document.querySelector("#trendBars"),
  recapSummary: document.querySelector("#recapSummary")
};

els.timerText = document.querySelector("#timerText");
els.timerBar = document.querySelector("#timerBar");
els.timerToggle = document.querySelector("#timerToggle");
els.timerNext = document.querySelector("#timerNext");
els.timerReset = document.querySelector("#timerReset");
els.voiceToggle = document.querySelector("#voiceToggle");

const timer = {
  total: 20,
  left: 20,
  moveIndex: 0,
  prepLeft: 3,
  mode: "idle",
  running: false,
  id: null
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem("healthAssistantDemo") || "{}");
    state.term = saved.term || state.term;
    state.city = saved.city || state.city;
    state.goal = saved.goal || state.goal;
    state.level = saved.level || state.level;
    state.practice = saved.practice || state.practice;
    state.practiceTouched = Boolean(saved.practiceTouched);
    state.variant = Number.isInteger(saved.variant) ? saved.variant : 0;
    state.conditions = new Set(saved.conditions || []);
    state.medicalAck = Boolean(saved.medicalAck);
    state.done = new Set(saved.done || []);
    state.bought = new Set(saved.bought || []);
    state.feedback = saved.feedback || "";
    state.history = Array.isArray(saved.history) ? saved.history.slice(0, 6) : [];
  } catch {
    localStorage.removeItem("healthAssistantDemo");
  }
}

function saveState() {
  localStorage.setItem("healthAssistantDemo", JSON.stringify({
    term: state.term,
    city: state.city,
    goal: state.goal,
    level: state.level,
    practice: state.practice,
    practiceTouched: state.practiceTouched,
    variant: state.variant,
    conditions: [...state.conditions],
    medicalAck: state.medicalAck,
    done: [...state.done],
    bought: [...state.bought],
    feedback: state.feedback,
    history: state.history
  }));
}

function render() {
  const term = termData[state.term];
  const city = cityData[state.city];
  const options = goalCopy[state.goal];
  const copy = options[state.variant % options.length];
  const level = levelAdjust[state.level];
  const foods = city.humid ? term.humidFoods : term.dryFoods;

  if (!state.practiceTouched) {
    state.practice = getRecommendedPractice();
  }

  els.termSelect.value = state.term;
  els.citySelect.value = state.city;
  els.goalSelect.value = state.goal;
  els.levelSelect.value = state.level;
  els.termName.textContent = term.name;
  els.termRange.textContent = term.range;
  els.seasonSummary.textContent = `${term.theme}，系统会结合天气、目标和身体状态生成今日计划。`;
  els.termDayText.textContent = "第 1 / 15 天";
  els.weatherCity.textContent = city.name;
  els.weatherText.textContent = city.weather;
  els.foodTitle.textContent = copy.food[0];
  els.foodDesc.textContent = city.humid ? `${copy.food[1]} 当前城市偏湿热，优先少油、清爽、足量饮水。` : copy.food[1];
  els.moveTitle.textContent = `${level.minutes} · ${copy.move[0]}`;
  els.moveDesc.textContent = buildMoveDesc(copy.move[1], level.note, city.heat);
  els.restTitle.textContent = copy.rest[0];
  els.restDesc.textContent = copy.rest[1];
  els.whyTitle.textContent = `${term.name}：${term.theme}`;
  els.whyText.textContent = `节气提供时间主题，天气决定风险边界，用户目标决定推荐重点。当前城市是“${city.name}”，目标是“${els.goalSelect.selectedOptions[0].textContent}”，运动基础是“${els.levelSelect.selectedOptions[0].textContent}”。`;

  els.foodTags.innerHTML = "";
  foods.forEach((food) => {
    const tag = document.createElement("span");
    tag.textContent = food;
    els.foodTags.appendChild(tag);
  });

  document.querySelectorAll(".action-card").forEach((card) => {
    card.classList.toggle("done", state.done.has(card.dataset.task));
  });
  els.scoreText.textContent = `${state.done.size}/3`;
  renderRecipe(term);
  renderShopping(term);
  renderFeedback();
  renderConditions();
  renderMedicalNotice();
  renderStatusSummary();
  renderKnowledge();
  renderCalorie();
  renderHistory();
  renderRecap();
  renderAssistantAnswer();
  renderRoadmap();
  renderPractice();
  renderTimer();
  renderPlan();
  saveState();
}

function renderStatusSummary() {
  const selected = [...state.conditions].map((key) => safetyRules[key].label);
  els.statusTitle.textContent = selected.length ? "保守强度" : "常规强度";
  els.statusSummary.textContent = selected.length
    ? `已选择：${selected.join("、")}。系统已降低动作幅度和跟练时长。`
    : "系统会根据身体状态、天气和运动基础调整饮食、运动和作息建议。";
  els.statusSafetyText.textContent = selected.length ? "安全筛选已开启" : "安全筛选待选择";
  els.statusPracticeText.textContent = `推荐${practiceData[state.practice].name}`;
}

function renderKnowledge(topic = getActiveKnowledgeTopic()) {
  const knowledge = termKnowledge[state.term] || termKnowledge.xiaoshu;
  els.knowledgeText.textContent = knowledge[topic] || knowledge.origin;
}

function getActiveKnowledgeTopic() {
  return els.knowledgeTabs.querySelector("button.active")?.dataset.topic || "origin";
}

function renderCalorie() {
  const kcal = Number(els.calorieInput.value) || 0;
  const walkMinutes = Math.max(0, Math.round(kcal / 8.8));
  const practiceMinutes = Math.max(0, Math.round(kcal / 19));
  els.calorieResult.textContent = `约 ${walkMinutes} 分钟快走，或 ${practiceMinutes} 分钟中等强度跟练。`;
}

function renderHistory() {
  const term = termData[state.term];
  const completed = ["food", "move", "rest"].filter((task) => state.done.has(task));
  const pending = 3 - completed.length;
  const latest = [
    `${term.name} Day 1：${completed.length === 3 ? "今日计划已完成" : "今日计划进行中"}`,
    `已完成 ${completed.length}/3 项，待完成 ${pending} 项`,
    `已购食材 ${state.bought.size} 项${state.feedback ? "，已有推荐反馈" : ""}`
  ];
  const rows = state.history.length
    ? state.history.map((item) => `${item.date} · ${item.term} · 完成 ${item.done}/3 · ${item.practice}`)
    : latest;

  els.historyList.innerHTML = "";
  rows.slice(0, 6).forEach((text) => {
    const item = document.createElement("span");
    item.textContent = text;
    els.historyList.appendChild(item);
  });
}

function saveTodayRecord() {
  const term = termData[state.term];
  const practice = practiceData[state.practice];
  const date = new Date().toLocaleDateString("zh-CN", { month: "2-digit", day: "2-digit" });
  state.history = [
    {
      date,
      term: term.name,
      done: state.done.size,
      practice: practice.name,
      feedback: state.feedback || "未反馈",
      conditions: [...state.conditions].map((key) => safetyRules[key].label)
    },
    ...state.history
  ].slice(0, 6);
  saveState();
  renderHistory();
  renderRecap();
}

function renderRecap() {
  const term = termData[state.term];
  const practice = practiceData[state.practice];
  const completion = state.done.size;
  const completionRate = Math.round((completion / 3) * 100);
  const minutes = state.done.has("move") ? sumPracticeMinutes(practice) : 0;
  const foodRate = term.shopping.length ? Math.round((state.bought.size / term.shopping.length) * 100) : 0;
  const averageHistory = getHistoryAverage();
  const overallScore = Math.round((completionRate * 0.5) + (foodRate * 0.25) + (averageHistory * 0.25));

  els.recapScore.textContent = `${overallScore}%`;
  els.recapCompletion.textContent = `${completion}/3`;
  els.recapCompletionBar.style.width = `${completionRate}%`;
  els.recapMinutes.textContent = `${minutes} 分钟`;
  els.recapMinutesBar.style.width = `${Math.min(100, Math.round((minutes / 15) * 100))}%`;
  els.recapFoods.textContent = `${state.bought.size} 项食材`;
  els.recapFoodsBar.style.width = `${foodRate}%`;
  renderTrendBars();
  els.recapSummary.textContent = buildRecapSummary(overallScore, completion, minutes, foodRate);
}

function sumPracticeMinutes(practice) {
  const seconds = practice.moves.reduce((total, move) => total + move.seconds, 0);
  return Math.max(1, Math.round(seconds / 60));
}

function getHistoryAverage() {
  if (!state.history.length) return Math.round((state.done.size / 3) * 100);
  const total = state.history.reduce((sum, item) => sum + ((Number(item.done) || 0) / 3) * 100, 0);
  return Math.round(total / state.history.length);
}

function renderTrendBars() {
  const rows = state.history.length
    ? state.history.slice(0, 6)
    : [{ date: "今日", term: termData[state.term].name, done: state.done.size, practice: practiceData[state.practice].name }];
  els.trendBars.innerHTML = "";
  rows.forEach((row) => {
    const done = Number(row.done) || 0;
    const item = document.createElement("div");
    item.className = "trend-row";
    item.innerHTML = `
      <span>${row.date}</span>
      <div><i style="width: ${Math.round((done / 3) * 100)}%"></i></div>
      <strong>${done}/3</strong>
    `;
    els.trendBars.appendChild(item);
  });
}

function buildRecapSummary(score, completion, minutes, foodRate) {
  const parts = [];
  if (completion === 3) {
    parts.push("今日作息、饮食、运动已形成完整闭环。");
  } else if (completion > 0) {
    parts.push(`今日已完成 ${completion} 项，建议优先补齐未完成的低成本任务。`);
  } else {
    parts.push("今日还未开始执行，先选一项最容易完成的任务即可。");
  }
  if (minutes > 0) {
    parts.push(`运动跟练已沉淀约 ${minutes} 分钟。`);
  } else {
    parts.push("运动项尚未完成，可以从低强度跟练或呼吸放松开始。");
  }
  if (foodRate >= 60) {
    parts.push("当季食材准备度较好，饮食执行阻力较低。");
  } else {
    parts.push("食材准备还偏少，建议先补 2-3 个高频食材。");
  }
  parts.push(`当前节气复盘得分 ${score}%，会随历史记录持续更新。`);
  return parts.join(" ");
}

function renderAssistantAnswer() {
  const question = els.assistantQuestion.value.trim();
  els.assistantAnswer.textContent = buildAssistantAnswer(question);
}

function buildAssistantAnswer(question) {
  const term = termData[state.term];
  const city = cityData[state.city];
  const practice = practiceData[state.practice];
  const selected = [...state.conditions].map((key) => safetyRules[key].label);
  const conditionText = selected.length ? `你当前选择了${selected.join("、")}，` : "";
  const lower = question.toLowerCase();

  if (question.includes("五禽戏") || question.includes("八段锦") || question.includes("跟练") || question.includes("运动")) {
    const avoided = getAvoidedPractices();
    const risky = avoided.has("wuqinxi") ? "五禽戏当前不优先推荐，因为你选择的身体状态可能不适合较多重心移动。" : "五禽戏可以作为进阶选择，但要控制幅度和速度。";
    return `${conditionText}${term.name}主题是“${term.theme}”。今日更推荐${practice.name}：${practice.fit}。${risky}如果出现头晕、胸闷、疼痛或明显不适，应立即停止。`;
  }

  if (question.includes("饮食") || question.includes("吃") || question.includes("食谱") || question.includes("高温")) {
    const foods = city.humid ? term.humidFoods : term.dryFoods;
    return `${term.name}在${city.name}的天气提示是“${city.weather}”。饮食建议围绕${term.theme}，优先选择${foods.slice(0, 4).join("、")}，少油少甜，补水分次进行。`;
  }

  if (question.includes("睡") || question.includes("作息") || question.includes("晚上") || question.includes("疲劳")) {
    return `${conditionText}今晚建议按今日作息任务执行：${els.restTitle.textContent}。睡前 30 分钟降低屏幕、咖啡因和高强度运动刺激，如果今天疲劳，就把跟练改成低强度拉伸或呼吸放松。`;
  }

  if (lower.includes("kcal") || question.includes("热量") || question.includes("消耗")) {
    return `你可以在热量转化计算器里输入 kcal。当前数值对应${els.calorieResult.textContent}这个换算用于建立体感，不建议把每天运动只简化成热量抵消。`;
  }

  return `${term.name}今日建议围绕“${term.theme}”：饮食清爽、运动避开高温峰值、作息减少刺激。${conditionText}如果有疾病、孕产、术后恢复或正在用药，请先咨询专业人士。`;
}

function renderRoadmap() {
  const track = featureRoadmap[activeRoadmapTrack] || featureRoadmap.core;
  els.roadmapFocus.textContent = track.label;
  els.roadmapTabs.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", button.dataset.track === activeRoadmapTrack);
  });
  els.roadmapGrid.innerHTML = "";
  track.items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "roadmap-card";
    card.innerHTML = `
      <div>
        <span class="priority-badge">${item.level}</span>
        <h3>${item.title}</h3>
      </div>
      <p>${item.reason}</p>
      <strong>下一步：${item.next}</strong>
    `;
    els.roadmapGrid.appendChild(card);
  });
}

function renderMedicalNotice() {
  const highRisk = state.conditions.has("pressure");
  const moderateRisk = state.conditions.has("knee") || state.conditions.has("neck") || state.conditions.has("tired");
  els.medicalPanel.classList.toggle("high-risk", highRisk);
  els.medicalRisk.textContent = highRisk ? "需谨慎" : moderateRisk ? "保守建议" : "低风险";
  els.medicalAck.checked = state.medicalAck;

  if (highRisk) {
    els.medicalAdvice.textContent = "你选择了血压/心血管风险。跟练前建议咨询医生或康复专业人士；练习中如出现胸闷、头晕、心慌、疼痛，应立即停止。";
    return;
  }
  if (moderateRisk) {
    els.medicalAdvice.textContent = "你选择了身体不适或疲劳状态。今日建议降低强度、缩短时间，动作做到舒适范围即可。";
    return;
  }
  els.medicalAdvice.textContent = "当前建议适用于一般生活方式管理。如有疾病、孕产、术后恢复或正在用药，请先咨询医生或专业人士。";
}

function getRecommendedPractice() {
  const avoided = getAvoidedPractices();
  const base = practiceByContext[state.term][state.level];
  if (!avoided.has(base)) return base;
  if (!avoided.has("baduanjin")) return "baduanjin";
  if (!avoided.has("wuqinxi")) return "wuqinxi";
  return "baduanjin";
}

function getAvoidedPractices() {
  const avoided = new Set();
  state.conditions.forEach((condition) => {
    safetyRules[condition].avoid.forEach((practice) => avoided.add(practice));
  });
  return avoided;
}

function buildMoveDesc(base, levelNote, isHot) {
  const notes = [];
  if (isHot) notes.push(levelNote);
  if (state.conditions.has("tired")) notes.push("今天疲劳，建议把动作做到七分即可。");
  if (state.conditions.has("knee")) notes.push("膝盖不适时避免深蹲和跳跃。");
  if (state.conditions.has("pressure")) notes.push("避免屏息，出现胸闷头晕请停止。");
  return [base, ...notes].join(" ");
}

function renderConditions() {
  els.conditionList.querySelectorAll("input").forEach((input) => {
    input.checked = state.conditions.has(input.value);
  });
  const selected = [...state.conditions].map((key) => safetyRules[key].label);
  const notes = [...state.conditions].map((key) => safetyRules[key].note);
  els.safetyLevel.textContent = selected.length ? "保守强度" : "常规强度";
  els.conditionNote.textContent = notes.length ? notes.join(" ") : "未选择特殊状态时，按当前运动基础推荐。";
}

function renderRecipe(term) {
  els.recipeTitle.textContent = `${term.name}轻食菜单`;
  els.recipeList.innerHTML = "";
  term.recipe.forEach(([meal, text]) => {
    const item = document.createElement("li");
    item.innerHTML = `<strong>${meal}</strong>${text}`;
    els.recipeList.appendChild(item);
  });
}

function renderShopping(term) {
  els.shoppingList.innerHTML = "";
  term.shopping.forEach((name) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = state.bought.has(name);
    input.addEventListener("change", () => {
      if (input.checked) {
        state.bought.add(name);
      } else {
        state.bought.delete(name);
      }
      saveState();
      renderHistory();
      renderRecap();
    });
    label.append(input, document.createTextNode(name));
    els.shoppingList.appendChild(label);
  });
}

function renderFeedback() {
  const copy = {
    useful: "收到：下次会继续优先给你类似强度和口味的建议。",
    hard: "收到：下次会降低运动强度，并把菜单做得更简单。",
    swap: "已换一套：你可以继续查看新的饮食、运动和作息建议。"
  };
  els.feedbackText.textContent = copy[state.feedback] || "你的反馈会影响下一次推荐权重。";
  els.feedbackRow.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", button.dataset.feedback === state.feedback);
  });
}

function renderTimer() {
  const practice = practiceData[state.practice];
  const move = practice.moves[timer.moveIndex];
  const next = practice.moves[timer.moveIndex + 1];
  const displayLeft = timer.mode === "prep" ? timer.prepLeft : timer.left;
  const minutes = String(Math.floor(displayLeft / 60)).padStart(2, "0");
  const seconds = String(displayLeft % 60).padStart(2, "0");
  els.timerLabel.textContent = `第 ${timer.moveIndex + 1}/${practice.moves.length} 动作`;
  els.timerText.textContent = `${minutes}:${seconds}`;
  els.timerToggle.textContent = timer.running ? "暂停" : "开始";
  els.currentMove.textContent = move.name;
  els.nextMove.textContent = next ? next.name : "完成后打卡";
  els.cueText.textContent = move.cue;
  els.practiceFigure.className = `practice-figure ${move.pose}${timer.running ? " is-running" : ""}`;
  els.timerBar.style.width = `${((timer.total - timer.left) / timer.total) * 100}%`;
  els.coachStatus.textContent = getCoachStatus(move);
  els.completionNote.hidden = timer.mode !== "complete";
}

function getCoachStatus(move) {
  if (timer.mode === "prep") return `预备 ${timer.prepLeft} 秒后开始：${move.name}`;
  if (timer.mode === "active" && timer.running) return `正在跟练：${move.name}`;
  if (timer.mode === "active") return `已暂停：${move.name}`;
  if (timer.mode === "complete") return "本套功法已完成，今日运动打卡已更新。";
  return "准备好后开始，系统会先给 3 秒预备时间。";
}

function stopTimer() {
  timer.running = false;
  if (timer.id) {
    clearInterval(timer.id);
    timer.id = null;
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  renderTimer();
}

function resetTimer() {
  stopTimer();
  timer.moveIndex = 0;
  timer.mode = "idle";
  timer.prepLeft = 3;
  setTimerForCurrentMove();
  renderTimer();
}

function setTimerForCurrentMove() {
  const practice = practiceData[state.practice];
  const move = practice.moves[timer.moveIndex];
  timer.total = move.seconds;
  timer.left = move.seconds;
}

function advanceMove(autoContinue = false) {
  const practice = practiceData[state.practice];
  stopTimer();
  if (timer.moveIndex < practice.moves.length - 1) {
    timer.moveIndex += 1;
    setTimerForCurrentMove();
    if (autoContinue) {
      timer.mode = "active";
      timer.running = true;
      timer.id = setInterval(tickTimer, 1000);
      speakCurrentMove();
    } else {
      timer.mode = "idle";
    }
  } else {
    state.done.add("move");
    timer.mode = "complete";
    timer.moveIndex = 0;
    setTimerForCurrentMove();
  }
  renderTimer();
  render();
}

function toggleTimer() {
  if (timer.running) {
    stopTimer();
    return;
  }
  if (timer.mode === "complete") {
    resetTimer();
  }
  timer.mode = "prep";
  timer.prepLeft = 3;
  timer.running = true;
  speak("准备开始");
  timer.id = setInterval(tickPrep, 1000);
  renderTimer();
}

function tickPrep() {
  timer.prepLeft = Math.max(0, timer.prepLeft - 1);
  if (timer.prepLeft === 0) {
    clearInterval(timer.id);
    timer.id = setInterval(tickTimer, 1000);
    timer.mode = "active";
    speakCurrentMove();
    renderTimer();
    return;
  }
  renderTimer();
}

function tickTimer() {
  timer.left = Math.max(0, timer.left - 1);
  if (timer.left === 0) {
    advanceMove(true);
    return;
  }
  renderTimer();
}

function speakCurrentMove() {
  const practice = practiceData[state.practice];
  const move = practice.moves[timer.moveIndex];
  speak(`${move.name}。${move.cue}`);
}

function speak(text) {
  if (!els.voiceToggle.checked || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.rate = 0.92;
  window.speechSynthesis.speak(utterance);
}

function renderPractice() {
  const practice = practiceData[state.practice];
  if (timer.moveIndex >= practice.moves.length) {
    timer.moveIndex = 0;
  }
  els.practiceMeta.textContent = practice.meta;
  els.practiceFit.textContent = practice.fit;
  els.practiceTitle.textContent = practice.title;
  els.practiceDesc.textContent = practice.desc;
  els.practiceSafety.textContent = buildSafetyText(practice);
  els.practiceSteps.innerHTML = "";
  practice.steps.forEach((step) => {
    const item = document.createElement("li");
    item.textContent = step;
    els.practiceSteps.appendChild(item);
  });
  els.practiceTabs.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", button.dataset.practice === state.practice);
    button.classList.toggle("is-risky", getAvoidedPractices().has(button.dataset.practice));
  });
  renderTimer();
}

function buildSafetyText(practice) {
  const notes = [practice.safety];
  state.conditions.forEach((condition) => {
    notes.push(safetyRules[condition].note);
  });
  if (getAvoidedPractices().has(state.practice)) {
    notes.push("当前功法与你选择的状态存在潜在冲突，建议切换到更温和的功法。");
  }
  return notes.join(" ");
}

function renderPlan() {
  els.planStrip.innerHTML = "";
  const completedDays = state.done.size === 3 ? 1 : 0;
  els.planProgress.textContent = completedDays ? "第 1 天已完成" : "第 1 天";

  for (let i = 1; i <= 15; i += 1) {
    const day = document.createElement("button");
    day.type = "button";
    day.className = "plan-day";
    day.textContent = i;
    if (i === 1) {
      day.classList.add(completedDays ? "done" : "active");
    }
    day.setAttribute("aria-label", `节气计划第 ${i} 天`);
    els.planStrip.appendChild(day);
  }
}

function bindEvents() {
  els.termSelect.addEventListener("change", (event) => {
    state.term = event.target.value;
    state.practiceTouched = false;
    state.variant = 0;
    state.done.clear();
    state.bought.clear();
    resetTimer();
    render();
  });
  els.citySelect.addEventListener("change", (event) => {
    state.city = event.target.value;
    render();
  });
  els.goalSelect.addEventListener("change", (event) => {
    state.goal = event.target.value;
    state.variant = 0;
    state.done.clear();
    render();
  });
  els.levelSelect.addEventListener("change", (event) => {
    state.level = event.target.value;
    state.practiceTouched = false;
    resetTimer();
    render();
  });
  els.conditionList.addEventListener("change", (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;
    if (input.checked) {
      state.conditions.add(input.value);
    } else {
      state.conditions.delete(input.value);
    }
    state.practiceTouched = false;
    resetTimer();
    render();
  });
  els.medicalAck.addEventListener("change", (event) => {
    state.medicalAck = event.target.checked;
    saveState();
  });
  els.knowledgeTabs.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    els.knowledgeTabs.querySelectorAll("button").forEach((item) => {
      item.classList.toggle("active", item === button);
    });
    renderKnowledge(button.dataset.topic);
  });
  els.calorieInput.addEventListener("input", renderCalorie);
  els.assistantQuestion.addEventListener("input", renderAssistantAnswer);
  els.askAssistantButton.addEventListener("click", renderAssistantAnswer);
  els.quickQuestions.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    els.assistantQuestion.value = button.dataset.question;
    renderAssistantAnswer();
  });
  els.roadmapTabs.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    activeRoadmapTrack = button.dataset.track;
    renderRoadmap();
  });
  els.saveHistoryButton.addEventListener("click", saveTodayRecord);
  document.querySelectorAll(".nav-groups a").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".nav-groups a").forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
    });
  });
  document.querySelectorAll(".action-card").forEach((card) => {
    card.addEventListener("click", () => {
      const task = card.dataset.task;
      if (state.done.has(task)) {
        state.done.delete(task);
      } else {
        state.done.add(task);
      }
      render();
    });
  });
  els.resetButton.addEventListener("click", () => {
    state.done.clear();
    state.bought.clear();
    state.feedback = "";
    state.practiceTouched = false;
    state.variant = 0;
    resetTimer();
    render();
  });
  els.generateButton.addEventListener("click", () => {
    state.variant = (state.variant + 1) % goalCopy[state.goal].length;
    state.done.clear();
    state.feedback = "";
    resetTimer();
    render();
  });
  els.feedbackRow.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.feedback === "swap") {
      state.variant = (state.variant + 1) % goalCopy[state.goal].length;
      state.done.clear();
      resetTimer();
    }
    state.feedback = state.feedback === button.dataset.feedback ? "" : button.dataset.feedback;
    render();
  });
  els.practiceTabs.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    state.practice = button.dataset.practice;
    state.practiceTouched = true;
    resetTimer();
    render();
  });
  els.timerToggle.addEventListener("click", toggleTimer);
  els.timerNext.addEventListener("click", () => advanceMove(false));
  els.timerReset.addEventListener("click", resetTimer);
}

loadState();
setTimerForCurrentMove();
bindEvents();
render();
