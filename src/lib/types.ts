export type SectionKey = 'quotient' | 'career' | 'study' | 'social';
export type QuestionKind = 'quotient' | 'assess';
export type Tier = 'basic' | 'detail';

export interface QuestionOption {
  label: string;
  value: string;
}

export interface Question {
  id: string;
  text: string;
  reverse?: boolean;
  sub?: string;
  trait?: string;
  axis?: string;
  options?: QuestionOption[];
  /** 客观题正确选项序号（1 起始），仅专业测评方法题库使用 */
  correct?: number;
}

export interface Level {
  min?: number;
  max?: number;
  label: string;
  text: string;
  advice?: string;
}

export interface IntroDim {
  name: string;
  high: string;
  low: string;
}

export interface IntroLevel {
  label: string;
  text: string;
  advice?: string;
}

export interface IntroAxis {
  axis: string;
  left: string;
  right: string;
  leftName: string;
  rightName: string;
  desc: string;
}

export interface AssessmentIntro {
  kind: string;
  id: string;
  name: string;
  code: string;
  tag: string;
  mode: string;
  what: string;
  read: string;
  fit: string;
  note: string;
  dims: IntroDim[];
  levels: IntroLevel[];
  axes: IntroAxis[];
}

export interface BasisReference {
  authors: string;
  year: string;
  title: string;
  source: string;
}

export interface AssessmentBasis {
  theory: string;
  references: BasisReference[];
  caveat: string;
}

export interface ProMethodTool {
  /** 工具缩写，如 WAIS、WISC、EIS */
  abbr?: string;
  /** 工具全称 */
  name: string;
  /** 适用人群或版本说明 */
  audience?: string;
  /** 工具的一句话说明 */
  note?: string;
}

export interface ProScoreBand {
  /** 分数区间，如 90–109 */
  range: string;
  /** 对应水平，如 平均 */
  label: string;
  /** 区间补充说明 */
  desc: string;
}

export interface ProMethodInfo {
  /** 常用专业测评工具 */
  tools: ProMethodTool[];
  /** 量表分数说明 */
  scoreNote: string;
  /** 测评方法介绍 */
  intro: string;
  /** 专业量表分数区间（目前用于智商韦氏量表） */
  bandsTitle?: string;
  bands?: ProScoreBand[];
  bandsNote?: string;
  /** 线上测评与专业施测的边界说明 */
  disclaimer?: string;
}

export interface ProScoringBand {
  min: number;
  max: number;
  label: string;
  text: string;
  advice?: string;
}

export interface ProScoringConfig {
  /** percent：百分制；linear：线性换算总分（如 ARP 0–200）；iq：韦氏标准分映射 */
  mode: 'percent' | 'linear' | 'iq';
  max?: number;
  label?: string;
  bands: ProScoringBand[];
}

export interface ProVariant {
  key: string;
  name: string;
  tool?: string;
  audience?: string;
  description: string;
  questionType: 'likert' | 'choice';
  allowAi: boolean;
  scoring: ProScoringConfig;
}

export interface QuotientMeta {
  key: string;
  basis?: AssessmentBasis;
  /** 该商值的专业测评方法与分数说明 */
  method?: ProMethodInfo;
  scoring?: ProScoringConfig;
  variants?: ProVariant[];
  name: string;
  code: string;
  tagline: string;
  desc: string;
  subs: { key: string; name: string }[];
  suggestions: Record<string, { low?: string; up?: string }>;
  actionBank: {
    subs: Record<string, string>;
    common: string[];
  } | null;
  intro: AssessmentIntro;
}

export interface TraitMeta {
  key: string;
  name: string;
  high: string;
  low: string;
  adviceHigh: string;
  adviceLow: string;
}

export interface AssessmentMeta {
  id: string;
  basis?: AssessmentBasis;
  section: Exclude<SectionKey, 'quotient'>;
  name: string;
  code: string;
  tag: string;
  minutes: number;
  mode: 'trait' | 'scale' | 'mbti';
  disclaimer: string;
  traits: TraitMeta[];
  levels: Level[];
  letters: Record<string, { name: string; desc: string; strength: string; weakness: string }> | null;
  advice: string;
  tip: string;
  styleNote: string;
  matchNote: string;
  intro: AssessmentIntro;
}

export interface TrainingScene {
  key: string;
  name: string;
  hint: string;
  question: {
    title: string;
    scene: string;
    task: string;
    minutes: number;
    cues: { key: string; label: string; note: string; patterns: string[]; weight: number }[];
    risks: { key: string; label: string; note: string; patterns: string[] }[];
    model: { say?: string; think?: string; tip?: string };
    matched: boolean;
  } | null;
}

export interface TrainingItem {
  key: string;
  kind: 'quotient' | 'assess';
  section: SectionKey;
  sectionName: string;
  name: string;
  code: string;
  mode: 'talk' | 'think' | 'act';
  focus: string;
  desc: string;
  scenes: TrainingScene[];
}

export interface TrainingSectionMeta {
  key: SectionKey;
  name: string;
  en: string;
  sub: string;
  color: string;
  soft: string;
  items: { key: string; name: string; code: string; focus: string; mode: string }[];
}

/** 用户在某个训练项里自己加的情境，只存名字与提示语，题目在开练时生成。 */
export interface CustomTrainingScene {
  key: string;
  name: string;
  hint: string;
  ts: number;
}

export interface MbtiType {
  code: string;
  cn: string;
  en: string;
  group: string;
  groupName: string;
  tagline: string;
  desc: string;
  strengths: string[];
  watch: string[];
  fit: string;
  img: string;
  color: string;
  soft: string;
}

export interface TraitScore {
  key: string;
  name: string;
  percent: number;
  count: number;
  total: number;
  label: string;
  text: string;
  advice: string;
}

export interface AxisScore {
  axis: string;
  left: string;
  right: string;
  leftName: string;
  rightName: string;
  leftCount: number;
  rightCount: number;
  percentLeft: number;
  picked: string;
  pickedName: string;
  desc: string;
  strength: string;
  weakness: string;
}

export interface QuotientSubScore {
  key: string;
  name: string;
  count: number;
  percent: number;
  level: Level;
}

export interface QuotientResult {
  mode: 'quotient';
  kind: 'quotient';
  /** 展示用总分：百分制 / ARP 0–200 / 韦氏估算标准分 */
  overall: number;
  /** 归一化到 0–100，用于进度环、雷达与趋势对比 */
  percent?: number;
  /** 展示满分的分母；智商标准分不展示分母 */
  scoreMax?: number;
  scoreLabel?: string;
  scoreNote?: string;
  variantKey?: string;
  variantName?: string;
  toolName?: string;
  correctCount?: number;
  questionCount?: number;
  bandText?: string;
  bandAdvice?: string;
  level: Level;
  subs: QuotientSubScore[];
  strongest: string;
  weakest: string;
  weakestName: string;
}

export interface TraitResult {
  mode: 'trait';
  complete: boolean;
  traits: TraitScore[];
  strongest: string;
  weakest: string;
  summary: string;
  tip?: string;
  styleNote?: string;
  matchNote?: string;
}

export interface ScaleResult {
  mode: 'scale';
  complete: boolean;
  percent: number;
  level: Level;
  summary: string;
  tip?: string;
}

export interface MbtiResult {
  mode: 'mbti';
  complete: boolean;
  type: string;
  axes: AxisScore[];
  summary: string;
  advice?: string;
}

export type AssessmentResult = QuotientResult | TraitResult | ScaleResult | MbtiResult;

export interface AssessmentRecord {
  id: string;
  type: 'assessment';
  kind: QuestionKind;
  assessmentId: string;
  name: string;
  code: string;
  section: SectionKey;
  ts: number;
  tier: Tier;
  setIndex: number;
  answers: Record<string, number>;
  result: AssessmentResult;
  note?: string;
  aiInsight?: string;
}

export interface PracticeHit {
  key: string;
  label: string;
  note: string;
  evidence: string;
}

export interface PracticeEvaluation {
  tooShort: boolean;
  charCount: number;
  score: number;
  level: { label: string; text: string };
  hits: PracticeHit[];
  misses: Omit<PracticeHit, 'evidence'>[];
  risks: PracticeHit[];
  summary: string;
  model: { say?: string; think?: string; tip?: string };
  coverage: { hit: number; total: number };
}

export interface PracticeRecord {
  id: string;
  type: 'practice';
  ts: number;
  dim: string;
  dimName: string;
  sceneKey: string;
  sceneName: string;
  questionTitle: string;
  /** 自定义情境的题目是开练时生成/选用的，存下快照供结果页与智能点评继续使用。 */
  questionSnapshot?: { title: string; scene: string; task: string; minutes: number };
  answer: string;
  evaluation: PracticeEvaluation;
  aiReview?: string;
}

export interface PaperHighlight {
  title: string;
  badge: string;
  text: string;
  section: SectionKey;
  /** 自定义卷用来覆盖亮点卡片的小标签（如 得分 / 错题回顾 / 下一步） */
  tag?: string;
}

export interface PaperRecord {
  id: string;
  type: 'paper';
  ts: number;
  title: string;
  count: number;
  highlights: PaperHighlight[];
  summary: string;
  /** bank = 从现有题库组卷；custom = 描述出题由智能生成的试卷 */
  mode?: 'bank' | 'custom';
  /** 自定义卷的百分制得分 */
  score?: number;
  /** 自定义卷答对的题数 */
  correctCount?: number;
  /** 自定义卷的原始描述 */
  description?: string;
  /** 自定义卷保存完整题目，供结果页导出 CSV / 试卷 PDF */
  questions?: Question[];
  /** 自定义卷保存每题作答序号，供结果页导出时标记对错 */
  answers?: Record<string, number>;
}

export type AnyRecord = AssessmentRecord | PracticeRecord | PaperRecord;

export interface DailyAnswer {
  questionId: string;
  quotientKey: string;
  value: number;
  ts: number;
}

export interface Profile {
  name: string;
  bio: string;
  color: string;
  // 每日运势所需的出生信息：只保存在本机，用于按八字日主与今日干支推算
  birthDate?: string;
  birthTime?: string;
  birthGender?: 'male' | 'female';
  birthCity?: string;
}

export type VisualStyle = 'journal' | 'custom';

export interface Settings {
  fontScale: 'standard' | 'large' | 'xlarge';
  theme: 'light' | 'dark' | 'system';
  /** 视觉风格：手账便签（固定原配色）/ 自定义模式 */
  style: VisualStyle;
  /** 自定义背景图（压缩后的 data URL），空串表示默认底色 */
  background: string;
  /** 背景明暗：由上传图片采样得出，用于自动匹配可读字色 */
  bgTone: 'light' | 'dark';
  /** 背景透明度：100 为原图，越低照片越淡 */
  bgOpacity: number;
  /** 自定义字体颜色，空串表示跟随背景/主题自动取色 */
  ink: string;
  /** 自定义框线颜色，空串表示跟随视觉风格 */
  frame: string;
  /** 自定义标签与强调色，空串表示跟随视觉风格 */
  accent: string;
}

export interface AppState {
  profile: Profile;
  records: AssessmentRecord[];
  practice: PracticeRecord[];
  papers: PaperRecord[];
  daily: Record<string, DailyAnswer>;
  customScenes: Record<string, CustomTrainingScene[]>;
  settings: Settings;
}

export interface QuizDraft {
  key: string;
  kind: QuestionKind;
  id: string;
  tier: Tier;
  /** 专业测评版本，如 wais、wisc、eis、msceit */
  variantKey?: string;
  /** 实际取题的题库键，如 iq、iq:wisc、eq:msceit */
  bankKey?: string;
  setIndex: number;
  questions: Question[];
  answers: Record<string, number>;
  index: number;
  startedAt: number;
}

export interface PaperDraft {
  title: string;
  /** bank = 从现有题库组卷；custom = 描述出题由智能生成 */
  mode?: 'bank' | 'custom';
  description?: string;
  questions: (Question & {
    source: 'quotient' | 'assess' | 'custom';
    sourceKey: string;
    sourceName: string;
    sourceSection: SectionKey;
    sourceMode: 'trait' | 'scale' | 'mbti' | 'quotient' | 'custom';
  })[];
  answers: Record<string, number>;
  index: number;
  startedAt: number;
}
