/**
 * 性格与职业板块的图鉴数据（大五人格 / DISC / 霍兰德）
 *
 * MBTI 使用独立的 16 型人格数据与插画形象；
 * 其余三个测评没有插画，就在同一套图鉴版式里用「字母徽章 + 图标 + 分区底色」呈现，
 * 让用户点开详情页的图鉴入口后，能用和 MBTI 图鉴一致的浏览、筛选、点卡看详情的方式认识每一种类型或维度。
 */

/** 卡片图标键名：数据层只存字符串，由页面组件映射成具体图标，避免数据文件依赖 React 组件 */
export type AtlasIconKey =
  | 'compass'      // 探索 / 开放
  | 'list-checks'  // 条理 / 尽责
  | 'megaphone'    // 表达 / 影响
  | 'heart'        // 共情 / 友善
  | 'waves'        // 情绪 / 稳定
  | 'target'       // 目标 / 支配
  | 'shield'       // 稳健 / 守护
  | 'search'       // 谨慎 / 分析
  | 'wrench'       // 现实 / 动手
  | 'microscope'   // 研究 / 钻研
  | 'palette'      // 艺术 / 创意
  | 'users'        // 社会 / 助人
  | 'trending-up'  // 企业 / 进取
  | 'clipboard';   // 常规 / 规范

/** 图鉴里的一个分区（对应 MBTI 图鉴里的一个家族） */
export interface CareerAtlasGroup {
  /** 分区唯一键，卡片通过 group 字段归属到分区 */
  key: string;
  /** 顶部筛选按钮上的短名称 */
  tab: string;
  /** 分区标题左侧的色块标签文字 */
  label: string;
  /** 分区标题右侧的大字名称 */
  name: string;
  /** 分区右上角的浅色水印英文 */
  ghost: string;
  /** 分区主色，用于标题文字与色块 */
  color: string;
  /** 分区浅底色，用于整块分区背景 */
  soft: string;
}

/** 图鉴里的一张卡片（一种类型，或某个连续维度的一端） */
export interface CareerAtlasCard {
  /** 卡片唯一键，用于 React key 与弹窗选中 */
  id: string;
  /** 所属分区 key */
  group: string;
  /** 卡片正面的大号字母 / 单字徽章，如 O、D、R、稳 */
  code: string;
  /** 卡片标题右侧的小词，如「偏高」「敢拍板」 */
  badge: string;
  /** 卡片主名称，如「好奇探索」「支配型」 */
  name: string;
  /** 英文原名或高低端说明，如 HIGH OPENNESS */
  en: string;
  /** 卡片正面封面上的短句 */
  tagline: string;
  /** 点开弹窗后的完整解读 */
  desc: string;
  /** 常见优势（弹窗左栏） */
  strengths: string[];
  /** 容易踩的坑 / 过度使用的表现（弹窗右栏） */
  watch: string[];
  /** 弹窗底部的一句话适配建议 */
  fit: string;
  /** 卡片封面图标 */
  icon: AtlasIconKey;
  /** 单卡主色（比分区色略细，便于同分区内两张卡有区分） */
  color: string;
  /** 单卡浅底色 */
  soft: string;
}

/** 一套完整图鉴的配置 */
export interface CareerAtlas {
  /** 图鉴自己的路由参数，同时对应测评 id */
  id: string;
  /** 对应的测评 id，用于详情页与结果页回跳 */
  testId: string;
  /** 对应测评的短名，用于「去测一测 XX」按钮 */
  shortName: string;
  /** 图鉴页大标题 */
  title: string;
  /** 测评详情页入口卡片的小标题 */
  entryKicker: string;
  /** 测评详情页入口卡片的主文案 */
  entrySubtitle: string;
  /** 分区列表（顺序即页面展示顺序与筛选按钮顺序） */
  groups: CareerAtlasGroup[];
  /** 全部卡片（顺序即各分区内的展示顺序） */
  cards: CareerAtlasCard[];
}

/*
 * 大五人格图鉴：五个连续维度，每个维度拆成「偏高 / 偏低」两张卡片。
 * 不把连续特质说成固定人格类型，因此卡片 badge 用「偏高 / 偏低」，而不是把人分门别类。
 */
const BIG_FIVE_ATLAS: CareerAtlas = {
  id: 'bigfive',
  testId: 'bigfive',
  shortName: '大五人格',
  title: '大五人格图鉴',
  entryKicker: '大五人格图鉴',
  entrySubtitle: '看看五种特质各自的两端',
  groups: [
    { key: 'openness', tab: '开放性', label: '维度 01', name: '开放性', ghost: 'OPENNESS', color: '#B07A45', soft: '#F6EBDD' },
    { key: 'conscientiousness', tab: '尽责性', label: '维度 02', name: '尽责性', ghost: 'CONSCIENTIOUSNESS', color: '#3F7C6A', soft: '#E6F1EC' },
    { key: 'extraversion', tab: '外向性', label: '维度 03', name: '外向性', ghost: 'EXTRAVERSION', color: '#C07A3E', soft: '#F8EBDD' },
    { key: 'agreeableness', tab: '宜人性', label: '维度 04', name: '宜人性', ghost: 'AGREEABLENESS', color: '#B05F78', soft: '#F7E8ED' },
    { key: 'stability', tab: '情绪稳定性', label: '维度 05', name: '情绪稳定性', ghost: 'STABILITY', color: '#587BA8', soft: '#E8EEF7' },
  ],
  cards: [
    {
      id: 'openness-high',
      group: 'openness',
      code: 'O+',
      badge: '偏高',
      name: '好奇探索',
      en: 'HIGH OPENNESS',
      tagline: '愿意尝新，对陌生事物有兴致。',
      desc: '高开放性的人喜欢变化、想象与新鲜观点，面对不熟悉的领域更愿意靠近和探索；这让你容易发现机会，也容易同时被太多方向吸引。',
      strengths: ['对新想法和不同观点保持好奇', '愿意跨出熟悉区，适应变化', '容易从阅读、艺术与旅行里获得灵感'],
      watch: ['兴趣开得太散，启动多、收尾少', '对重复和流程容易失去耐心', '把新鲜感误当成长期热情'],
      fit: '适合需要创意、探索与跨界的工作，也适合和重视执行与秩序的人搭档。',
      icon: 'compass',
      color: '#B07A45',
      soft: '#F6EBDD',
    },
    {
      id: 'openness-low',
      group: 'openness',
      code: 'O−',
      badge: '偏低',
      name: '稳妥务实',
      en: 'LOW OPENNESS',
      tagline: '偏好熟悉、具体、可预期的做法。',
      desc: '低开放性并不等于没有想法，而是更信任被验证过的经验、清晰的步骤与眼前的具体问题；你通常在稳定环境里能持续积累。',
      strengths: ['尊重经验与成熟方法，执行稳', '关注现实条件，不容易被概念带偏', '在重复中打磨细节与可靠性'],
      watch: ['面对新工具或新规则时容易先抗拒', '可能错过需要主动试错的机会', '把不熟悉误判成不值得'],
      fit: '适合流程清晰、需要长期打磨的工作，也适合和点子多、善于发散的人搭档。',
      icon: 'compass',
      color: '#8C7A62',
      soft: '#F3EEE4',
    },
    {
      id: 'conscientiousness-high',
      group: 'conscientiousness',
      code: 'C+',
      badge: '偏高',
      name: '自律有序',
      en: 'HIGH CONSCIENTIOUSNESS',
      tagline: '目标清楚，做事有计划、有收尾。',
      desc: '高尽责性的人重视承诺与标准，习惯提前计划、按步骤推进并检查结果；在需要长期投入的事情上，你往往比身边的人更能坚持。',
      strengths: ['计划性强，能把目标拆成可执行的步骤', '对承诺和截止时间负责', '细节与质量意识好，交付稳定'],
      watch: ['标准过高，容易因为不完美而拖延', '计划被打乱时容易焦虑或控制欲变强', '把休息当成偷懒，长期紧绷'],
      fit: '适合需要长期项目管理和高质量交付的岗位，也适合和灵活、善于即兴的人互补。',
      icon: 'list-checks',
      color: '#3F7C6A',
      soft: '#E6F1EC',
    },
    {
      id: 'conscientiousness-low',
      group: 'conscientiousness',
      code: 'C−',
      badge: '偏低',
      name: '随性灵活',
      en: 'LOW CONSCIENTIOUSNESS',
      tagline: '机动应变，不被计划绑得太死。',
      desc: '低尽责性的人更随性、更能接受临时变化，不太喜欢被细密计划束缚；在弹性大、变化快的场景里，你反而可能更放松、更有即兴空间。',
      strengths: ['面对临时变化调整得快', '不被完美主义卡住，敢于先开始', '能在混乱里保持轻松心态'],
      watch: ['计划容易停在脑子里，拖延到最后一刻', '同时开很多事，收尾质量不稳定', '答应太快，后来发现排不过来'],
      fit: '适合节奏弹性、需要快速试错的工作；和有条理的搭档配合时，最好用外部截止时间帮你收口。',
      icon: 'list-checks',
      color: '#6A8F7C',
      soft: '#EDF4F0',
    },
    {
      id: 'extraversion-high',
      group: 'extraversion',
      code: 'E+',
      badge: '偏高',
      name: '主动热情',
      en: 'HIGH EXTRAVERSION',
      tagline: '从互动里充电，愿意主动开口。',
      desc: '高外向性的人更容易从人群、交流和外部刺激中获得能量，表达主动、情绪外显，进入新环境时通常更快热起来。',
      strengths: ['主动破冰，容易建立新关系', '在讨论和公开表达中更有存在感', '喜欢并行处理，行动启动快'],
      watch: ['社交排满后，独处恢复时间不够', '还没想透就先说出口', '安静环境中容易觉得无聊或分心'],
      fit: '适合需要沟通、推动和面向人群的工作；重要决定前给自己留一段不被打扰的复盘时间。',
      icon: 'megaphone',
      color: '#C07A3E',
      soft: '#F8EBDD',
    },
    {
      id: 'extraversion-low',
      group: 'extraversion',
      code: 'E−',
      badge: '偏低',
      name: '安静内敛',
      en: 'LOW EXTRAVERSION',
      tagline: '偏好深度交流，先想清楚再表达。',
      desc: '低外向性的人更习惯在独处和少量深度关系中恢复能量，说话前会先在心里过一遍，对喧闹和频繁社交更容易疲惫。',
      strengths: ['专注力好，能长时间独立工作', '倾听仔细，观察细节', '表达谨慎，不轻易夸口'],
      watch: ['想法没说出来，容易被别人误判为没意见', '需要主动争取曝光时容易往后缩', '社交后消耗大，却不好意思拒绝'],
      fit: '适合需要深度思考和一对一沟通的工作；重要场合前可以准备几句开场或观点，降低临场消耗。',
      icon: 'megaphone',
      color: '#8C8F7A',
      soft: '#F2F0E6',
    },
    {
      id: 'agreeableness-high',
      group: 'agreeableness',
      code: 'A+',
      badge: '偏高',
      name: '友善合作',
      en: 'HIGH AGREEABLENESS',
      tagline: '愿意体谅别人，先找共同点。',
      desc: '高宜人性的人重视关系和谐，善于共情和照顾他人感受，团队里常是让气氛变柔和、把冲突降下来的那个人。',
      strengths: ['共情力强，容易获得信任', '愿意协作和让步，是团队黏合剂', '表达顾及他人感受，冲突少升级'],
      watch: ['不好意思拒绝，容易把别人的事揽过来', '为了不冲突而不说真实意见', '被占便宜后闷着，积累委屈'],
      fit: '适合需要协作、服务和沟通的工作；练习把「我不同意」和「我拒绝」说清楚，能保护你的善意。',
      icon: 'heart',
      color: '#B05F78',
      soft: '#F7E8ED',
    },
    {
      id: 'agreeableness-low',
      group: 'agreeableness',
      code: 'A−',
      badge: '偏低',
      name: '直接坚持',
      en: 'LOW AGREEABLENESS',
      tagline: '观点鲜明，敢质疑也敢说不。',
      desc: '低宜人性的人更直接、更看重事实与结果，不太会为了维持气氛而绕弯子；在需要指出问题、推动改变时，你往往更有棱角。',
      strengths: ['敢提不同意见，不容易被带节奏', '对事不对人，边界清晰', '在谈判和竞争场景中能坚持立场'],
      watch: ['表达太直，容易让人感到被冒犯', '对别人的情绪信号不够敏感', '为了赢争论，忽略关系成本'],
      fit: '适合需要独立判断、谈判或改革的岗位；给结论加一层语气缓冲，会让你的直接更有力量。',
      icon: 'heart',
      color: '#8D6F6A',
      soft: '#F3EAE8',
    },
    {
      id: 'stability-high',
      group: 'stability',
      code: '稳',
      badge: '偏高',
      name: '情绪稳定',
      en: 'HIGH STABILITY',
      tagline: '压力下能保持节奏，情绪回落快。',
      desc: '情绪稳定性偏高的人，面对压力和不确定时更不容易被情绪带走，能较快恢复平静并继续处理眼前的问题。',
      strengths: ['压力下能保持冷静，判断不易失焦', '情绪恢复快，不容易反复内耗', '在团队里像稳定器，让周围人更安心'],
      watch: ['容易低估别人的情绪压力', '把「我没事」当成默认，忽略自己的累', '稳定久了，可能对新风险不够敏感'],
      fit: '适合高压、需要临场稳定的岗位；也记得给自己安排主动表达和放松的出口。',
      icon: 'waves',
      color: '#587BA8',
      soft: '#E8EEF7',
    },
    {
      id: 'stability-low',
      group: 'stability',
      code: '敏',
      badge: '偏低',
      name: '敏感细腻',
      en: 'HIGH SENSITIVITY',
      tagline: '感受细，能提前察觉变化和风险。',
      desc: '情绪稳定性偏低的人对环境和他人情绪变化更敏感，内心起伏更明显；这份敏感让你更容易共情和预警风险，但也更容易消耗。',
      strengths: ['感受细腻，能捕捉别人忽略的情绪信号', '对风险敏感，考虑周全', '共情力强，能理解他人的不安'],
      watch: ['容易反复回想，事情结束之后还在内耗', '压力下容易紧张，影响睡眠和专注', '把他人的沉默误读成对自己的否定'],
      fit: '适合需要细致洞察与共情的工作；用规律作息、写下来和确认事实，帮自己把敏感变成信息而不是负担。',
      icon: 'waves',
      color: '#8B7FA8',
      soft: '#EEEAF6',
    },
  ],
};

/*
 * DISC 图鉴：四种行为风格，按节奏分成「快节奏 / 稳节奏」两区，每个区两张卡。
 */
const DISC_ATLAS: CareerAtlas = {
  id: 'disc',
  testId: 'disc',
  shortName: 'DISC',
  title: 'DISC 行为风格图鉴',
  entryKicker: 'DISC 风格图鉴',
  entrySubtitle: '看看四种行为风格如何配合',
  groups: [
    { key: 'fast', tab: '快节奏', label: '快节奏 · 主动出击', name: '推动事情向前', ghost: 'DRIVE', color: '#B4603F', soft: '#F7E9E0' },
    { key: 'steady', tab: '稳节奏', label: '稳节奏 · 深思熟虑', name: '把事情做稳做准', ghost: 'STEADY', color: '#3E7C7A', soft: '#E6F0EF' },
  ],
  cards: [
    {
      id: 'disc-d',
      group: 'fast',
      code: 'D',
      badge: '敢拍板',
      name: '支配型',
      en: 'DOMINANCE · 支配型',
      tagline: '目标导向，敢拍板推进。',
      desc: 'D 型关注结果和控制权，习惯快速做决定、直接推进事情；在需要破局、定方向或扛结果的时候，你的推动力很强。',
      strengths: ['目标感强，能迅速抓住重点', '敢做决定，愿意承担结果', '竞争和压力场景下更有劲'],
      watch: ['太急时容易打断别人、忽略感受', '把「快」当成唯一标准', '压力大时变得强势、控制欲过强'],
      fit: '适合需要推动项目、拿结果的岗位；和 S 型、C 型搭档时多留出解释与确认的时间。',
      icon: 'target',
      color: '#B4523F',
      soft: '#F8E8E2',
    },
    {
      id: 'disc-i',
      group: 'fast',
      code: 'I',
      badge: '会带动',
      name: '影响型',
      en: 'INFLUENCE · 影响型',
      tagline: '热情表达，善于带动他人。',
      desc: 'I 型从互动与表达中获得能量，善于讲故事、活跃气氛和影响他人；在需要传播想法、连接资源或鼓舞团队的场景里，你很有优势。',
      strengths: ['表达有感染力，容易拉近距离', '乐观，能把气氛带起来', '擅长社交、宣传与说服'],
      watch: ['兴趣来得快去得也快，虎头蛇尾', '说得比做得快，细节容易漏', '太在意认可，不敢得罪人'],
      fit: '适合需要沟通、营销、组织和激励他人的岗位；给自己配清单和截止时间，把热情落到交付上。',
      icon: 'megaphone',
      color: '#C8892F',
      soft: '#FAF0DF',
    },
    {
      id: 'disc-s',
      group: 'steady',
      code: 'S',
      badge: '能稳住',
      name: '稳健型',
      en: 'STEADINESS · 稳健型',
      tagline: '耐心稳定，重视关系与承诺。',
      desc: 'S 型节奏平缓、重视安全感与关系，做事有耐心、愿意配合，常常是团队里让人安心的稳定力量。',
      strengths: ['有耐心，能持续做细水长流的事', '重视承诺，配合度高', '善于倾听，照顾团队氛围'],
      watch: ['变化太快时容易不安，拖着不表态', '不愿冲突，把不满憋在心里', '对新事物先说不，错过机会'],
      fit: '适合需要长期服务、协作与稳定交付的岗位；面对变化时给自己设一个小的试行期限，而不是一次定终身。',
      icon: 'shield',
      color: '#2F8F6B',
      soft: '#E6F3EC',
    },
    {
      id: 'disc-c',
      group: 'steady',
      code: 'C',
      badge: '重准确',
      name: '谨慎型',
      en: 'CONSCIENTIOUSNESS · 谨慎型',
      tagline: '严谨细致，重流程和准确。',
      desc: 'C 型注重质量、规则与准确性，习惯先分析再行动，对细节和逻辑有较高标准；在需要把控风险与质量的环节里很重要。',
      strengths: ['分析细致，重视证据和标准', '风险意识强，能提前发现漏洞', '交付质量高，流程清楚'],
      watch: ['过度追求完美，迟迟不开始或不敢交', '对模糊和临时变更容忍度低', '表达偏冷静，容易被当成不近人情'],
      fit: '适合需要分析、审核、技术与质量把控的岗位；先定「足够好」的标准，能让你更快交付。',
      icon: 'search',
      color: '#4C6FA8',
      soft: '#E9EEF7',
    },
  ],
};

/*
 * 霍兰德职业兴趣图鉴：六种兴趣类型，按工作对象分成三个分区，每区两张卡。
 */
const HOLLAND_ATLAS: CareerAtlas = {
  id: 'holland',
  testId: 'holland',
  shortName: '霍兰德',
  title: '霍兰德职业兴趣图鉴',
  entryKicker: '霍兰德兴趣图鉴',
  entrySubtitle: '看看六种兴趣类型各自的方向',
  groups: [
    { key: 'things', tab: '做事与钻研', label: '做事与钻研', name: '和问题、实物打交道', ghost: 'THINGS', color: '#6F8B57', soft: '#ECF2E4' },
    { key: 'people', tab: '表达与助人', label: '表达与助人', name: '和人、创意打交道', ghost: 'PEOPLE', color: '#B2677E', soft: '#F8E9EE' },
    { key: 'order', tab: '推进与秩序', label: '推进与秩序', name: '和目标、组织打交道', ghost: 'ORDER', color: '#A67A3A', soft: '#F7EFE0' },
  ],
  cards: [
    {
      id: 'holland-r',
      group: 'things',
      code: 'R',
      badge: '动手做',
      name: '现实型',
      en: 'REALISTIC · 现实型',
      tagline: '喜欢动手操作和户外现场。',
      desc: '现实型兴趣偏向具体、可见的成果，喜欢使用工具、设备或在现场解决实际问题；与其听抽象概念，不如直接上手做一遍。',
      strengths: ['动手能力强，能把想法落地', '务实，关注实际效果', '适应现场和户外环境'],
      watch: ['对长时间纯理论、纯开会容易不耐烦', '表达感受偏少，合作时显得安静', '只顾动手，忽略前期沟通'],
      fit: '适合工程、技术、户外、制造与现场执行类方向，比如机械、建筑、实验操作、运动与自然相关任务。',
      icon: 'wrench',
      color: '#7A8B4F',
      soft: '#F0F2E3',
    },
    {
      id: 'holland-i',
      group: 'things',
      code: 'I',
      badge: '爱钻研',
      name: '研究型',
      en: 'INVESTIGATIVE · 研究型',
      tagline: '好奇钻研，愿意深挖原理。',
      desc: '研究型兴趣的驱动力来自「为什么」和「还能怎样」，喜欢分析、推理、做实验或拆解复杂问题，享受把一件事弄明白的过程。',
      strengths: ['逻辑分析能力强，愿意深挖', '好奇心持久，自学能力好', '能独立处理复杂信息'],
      watch: ['容易一直研究、迟迟不行动', '对重复执行和人情应酬耐心低', '陷入细节，忘记最后要交付什么'],
      fit: '适合科研、数据分析、技术研发、医学与需要持续求解的方向；给自己设一个「先做到能交付」的节点。',
      icon: 'microscope',
      color: '#3F7C6C',
      soft: '#E6F1EC',
    },
    {
      id: 'holland-a',
      group: 'people',
      code: 'A',
      badge: '重表达',
      name: '艺术型',
      en: 'ARTISTIC · 艺术型',
      tagline: '重表达与创意，喜欢自由。',
      desc: '艺术型兴趣喜欢用文字、图像、音乐、设计或表演来表达，重视原创与自由空间，不太喜欢千篇一律的流程。',
      strengths: ['想象力和审美感受力强', '敢于表达个人风格', '能从平常事物里找到新角度'],
      watch: ['灵感型节奏，交付时间不稳定', '对规则和重复流程抵触', '过度追求独特，忽略受众需求'],
      fit: '适合设计、内容创作、影视音乐、广告与品牌策划等方向；用固定档期和反馈节点保护创作，而不是等灵感。',
      icon: 'palette',
      color: '#B25C8A',
      soft: '#F8E8F0',
    },
    {
      id: 'holland-s',
      group: 'people',
      code: 'S',
      badge: '愿助人',
      name: '社会型',
      en: 'SOCIAL · 社会型',
      tagline: '乐于助人，善于沟通陪伴。',
      desc: '社会型兴趣从帮助、教导、倾听和陪伴中获得满足，喜欢与人打交道，关注他人的成长和需要。',
      strengths: ['共情和倾听能力强', '善于讲解、培训与协调', '愿意照顾团队氛围'],
      watch: ['太顾及别人，自己的任务被挤到最后', '面对冷淡或冲突容易受伤', '容易把加班帮忙当成理所当然'],
      fit: '适合教育、咨询、心理、医疗照护、人力资源与公益服务等方向；先约定帮忙的边界，能让你走得更久。',
      icon: 'users',
      color: '#C77A5A',
      soft: '#F9ECE6',
    },
    {
      id: 'holland-e',
      group: 'order',
      code: 'E',
      badge: '善推进',
      name: '企业型',
      en: 'ENTERPRISING · 企业型',
      tagline: '有影响欲，善于组织与说服。',
      desc: '企业型兴趣喜欢定目标、带人、谈判和把事情推起来，享受竞争与影响力，也愿意为结果承担责任。',
      strengths: ['组织与统筹能力强', '敢争取资源，有说服力', '目标导向，能带动团队'],
      watch: ['太重结果，忽略过程和人的感受', '喜欢主导，不容易听进反对意见', '把忙碌当成产出'],
      fit: '适合管理、创业、市场销售、活动策划与项目推进等方向；多问一句「团队怎么看」会让推进更顺。',
      icon: 'trending-up',
      color: '#B7792F',
      soft: '#FAF0E0',
    },
    {
      id: 'holland-c',
      group: 'order',
      code: 'C',
      badge: '守规范',
      name: '常规型',
      en: 'CONVENTIONAL · 常规型',
      tagline: '条理清晰，重视准确与规范。',
      desc: '常规型兴趣喜欢清楚的任务、明确的标准和稳定的流程，擅长整理数据、文档、账目和细节，让事情有序可靠。',
      strengths: ['细致可靠，错误率低', '擅长整理、归档与按规范执行', '计划性强，守时守信'],
      watch: ['面对模糊和临时变化容易烦躁', '习惯按老流程，不轻易提改进', '太关注细节，忽略整体目标'],
      fit: '适合财务、审计、行政、数据管理、运营与文秘等方向；定期问一句「这个流程为什么存在」，能让你从执行者变成优化者。',
      icon: 'clipboard',
      color: '#5B6FA8',
      soft: '#E9EDF7',
    },
  ],
};

/** 所有性格与职业图鉴：按测评 id 索引，页面与详情页入口都从这里取配置 */
export const CAREER_ATLASES: Record<string, CareerAtlas> = {
  bigfive: BIG_FIVE_ATLAS,
  disc: DISC_ATLAS,
  holland: HOLLAND_ATLAS,
};

/** 按图鉴/测评分区 id 取一套图鉴配置；不存在时返回 undefined，由页面展示「没有找到」 */
export function getCareerAtlas(id?: string): CareerAtlas | undefined {
  return id ? CAREER_ATLASES[id] : undefined;
}

/** 按分组 key 过滤卡片，供图鉴页分区渲染使用 */
export function cardsOfGroup(atlas: CareerAtlas, groupKey: string): CareerAtlasCard[] {
  return atlas.cards.filter((card) => card.group === groupKey);
}
