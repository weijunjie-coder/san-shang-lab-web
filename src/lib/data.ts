import quotientJson from '../data/quotients.json';
import quotientBankJson from '../data/quotient-banks.json';
import assessmentJson from '../data/assessments.json';
import assessmentBankJson from '../data/assessment-banks.json';
import mbtiJson from '../data/mbti-types.json';
import trainingJson from '../data/training.json';
import type {
  AssessmentMeta,
  MbtiType,
  Question,
  QuestionKind,
  QuotientMeta,
  SectionKey,
  Tier,
  TrainingItem,
  TrainingSectionMeta,
} from './types';

export const QUOTIENTS = quotientJson as unknown as QuotientMeta[];
export const ASSESSMENTS = assessmentJson as unknown as AssessmentMeta[];
export const MBTI_TYPES = mbtiJson.types as unknown as MbtiType[];
export const MBTI_GROUPS = mbtiJson.groups as Record<string, { key: string; label: string; name: string; color: string; soft: string }>;
export const TRAINING_ITEMS = trainingJson.items as unknown as TrainingItem[];
export const TRAINING_SECTIONS = trainingJson.sections as unknown as TrainingSectionMeta[];

export const QUOTIENT_BANKS = quotientBankJson as unknown as Record<string, Question[][]>;
export const ASSESSMENT_BANKS = assessmentBankJson as unknown as Record<string, Question[][]>;

export interface SectionMeta {
  key: SectionKey;
  name: string;
  short: string;
  sub: string;
  color: string;
  soft: string;
  ring: string;
}

export const SECTIONS: SectionMeta[] = [
  {
    key: 'quotient',
    name: '商值成长',
    short: '商值成长',
    sub: '十大商值 · 自评倾向',
    color: '#237653',
    soft: '#e7f1e8',
    ring: '#bfdcc9',
  },
  {
    key: 'career',
    name: '性格与职业',
    short: '性格与职业',
    sub: '性格类型与职业兴趣',
    color: '#37639c',
    soft: '#e6eef8',
    ring: '#b9cde6',
  },
  {
    key: 'study',
    name: '学习能力',
    short: '学习能力',
    sub: '学习方式与自我管理',
    color: '#95561d',
    soft: '#f8ead3',
    ring: '#e7cda6',
  },
  {
    key: 'social',
    name: '人际与心理',
    short: '人际与心理',
    sub: '沟通与关系处理',
    color: '#6b4aab',
    soft: '#eee7f8',
    ring: '#d0bfea',
  },
];

export const SECTION_MAP: Record<SectionKey, SectionMeta> = SECTIONS.reduce(
  (acc, section) => ({ ...acc, [section.key]: section }),
  {} as Record<SectionKey, SectionMeta>
);

export const INTRO_TAGS: Record<string, string> = {
  quotient: '商值成长',
  career: '性格与职业',
  study: '学习能力',
  social: '人际与心理',
};

export function getQuotient(key: string): QuotientMeta | undefined {
  return QUOTIENTS.find((q) => q.key === key);
}

export function getAssessment(id: string): AssessmentMeta | undefined {
  return ASSESSMENTS.find((a) => a.id === id);
}

export function getTrainingItem(key: string): TrainingItem | undefined {
  return TRAINING_ITEMS.find((t) => t.key === key);
}

export function getAssessmentQuestions(kind: QuestionKind, id: string, tier: Tier, setIndex: number): Question[] {
  return pickQuestions(kind, id, tier, setIndex).questions;
}

export const PLAN: Record<string, { basic: number; detail: number }> = {
  quotient: { basic: 12, detail: 24 },
  learnstyle: { basic: 12, detail: 24 },
  timemanage: { basic: 12, detail: 24 },
  communicate: { basic: 12, detail: 24 },
  conflict: { basic: 12, detail: 24 },
  focus: { basic: 12, detail: 24 },
  creativity: { basic: 12, detail: 24 },
  boundary: { basic: 12, detail: 24 },
  burnout: { basic: 12, detail: 24 },
  bigfive: { basic: 20, detail: 44 },
  disc: { basic: 12, detail: 24 },
  holland: { basic: 24, detail: 60 },
  mbti: { basic: 20, detail: 60 },
};

function groupKey(q: Question): string {
  return q.trait || q.axis || q.sub || 'scale';
}

function pickInBucket(bucket: Question[], taken: number): Question | null {
  if (taken >= bucket.length) return null;
  const normals = bucket.filter((q) => !q.reverse);
  const reverses = bucket.filter((q) => q.reverse);
  const ratio = bucket.length ? reverses.length / bucket.length : 0;
  const needReverse = Math.round(bucket.length * ratio);
  const needNormal = bucket.length - needReverse;
  const planned: Question[] = [];
  for (let i = 0; i < needNormal && i < normals.length; i += 1) planned.push(normals[i]);
  for (let i = 0; i < needReverse && i < reverses.length; i += 1) planned.push(reverses[i]);
  const order = new Set(planned.map((q) => q.id));
  const ordered = bucket.filter((q) => order.has(q.id));
  return ordered[taken] || null;
}

function sampleEven(list: Question[], target: number): Question[] {
  if (list.length <= target) return list.slice();
  const step = list.length / target;
  const out: Question[] = [];
  for (let i = 0; i < target; i += 1) out.push(list[Math.min(list.length - 1, Math.floor(i * step))]);
  return out;
}

function takeByGroup(list: Question[], target: number): Question[] {
  const groups = new Map<string, Question[]>();
  list.forEach((q) => {
    const key = groupKey(q);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(q);
  });
  const keys = Array.from(groups.keys());
  if (keys.length <= 1) return sampleEven(list, target);
  const used: Record<string, number> = {};
  keys.forEach((key) => (used[key] = 0));
  const chosen = new Set<string>();
  let count = 0;
  let progressed = true;
  while (count < target && progressed) {
    progressed = false;
    for (let i = 0; i < keys.length && count < target; i += 1) {
      const key = keys[i];
      const bucket = groups.get(key)!;
      const taken = pickInBucket(bucket, used[key]);
      if (taken) {
        chosen.add(taken.id);
        used[key] += 1;
        count += 1;
        progressed = true;
      }
    }
  }
  return list.filter((q) => chosen.has(q.id));
}

export function quotientBankKey(id: string, variantKey?: string): string {
  if (!variantKey) return id;
  const candidate = `${id}:${variantKey}`;
  return QUOTIENT_BANKS[candidate] ? candidate : id;
}

/** 按商值与版本 key 找到对应的专业测评版本配置 */
export function quotientVariantOf(id: string, variantKey?: string) {
  if (!variantKey) return undefined;
  return getQuotient(id)?.variants?.find((v) => v.key === variantKey);
}

export function pickQuestions(
  kind: QuestionKind,
  id: string,
  tier: Tier,
  setIndex: number,
  bankKey?: string
) {
  // 商值可按专业版本指定独立题库（如 iq:wisc、eq:msceit），其余情况直接用 id
  const sourceKey = kind === 'quotient' ? bankKey || id : id;
  const source = kind === 'quotient' ? QUOTIENT_BANKS[sourceKey] : ASSESSMENT_BANKS[sourceKey];
  if (!source) throw new Error(`题库不存在：${sourceKey}`);
  const set = source[setIndex] || source[0];
  const plan = kind === 'quotient' ? PLAN.quotient : PLAN[id] || PLAN.quotient;
  // 商值详尽版取整套题：专业扩展题库每套 32 题时全部使用，其余 24 题题库保持原样
  const target = kind === 'quotient' && tier === 'detail' ? Math.max(plan.detail, set.length) : plan[tier];
  const questions = takeByGroup(set, target);
  return { setIndex, tier, questions, total: questions.length, bankKey: sourceKey };
}

const SET_CYCLE_KEY = 'zihua-set-cycle-v1';

// 三套本地平行题按测评分别记上次用过的套号，下次从其余两套中随机，保证连续两次不重题
export function nextSetIndex(kind: QuestionKind, id: string, count = 3, scopeKey?: string): number {
  if (count <= 1) return 0;
  try {
    const raw = window.localStorage.getItem(SET_CYCLE_KEY);
    const map: Record<string, number> = raw ? JSON.parse(raw) : {};
    // 版本题库（如 iq:wisc）独立轮换，避免和基础版互相覆盖上次套号
    const mapKey = `${kind}:${scopeKey || id}`;
    const last = typeof map[mapKey] === 'number' ? map[mapKey] : -1;
    const pool = Array.from({ length: count }, (_, i) => i).filter((i) => i !== last);
    const picked = pool[Math.floor(Math.random() * pool.length)] ?? 0;
    map[mapKey] = picked;
    window.localStorage.setItem(SET_CYCLE_KEY, JSON.stringify(map));
    return picked;
  } catch {
    return Math.floor(Math.random() * count);
  }
}

export function planCount(kind: QuestionKind, id: string) {
  return kind === 'quotient' ? PLAN.quotient : PLAN[id] || PLAN.quotient;
}

export function allQuotientQuestions(): { quotientKey: string; question: Question; subName: string }[] {
  const list: { quotientKey: string; question: Question; subName: string }[] = [];
  QUOTIENTS.forEach((q) => {
    const questions = QUOTIENT_BANKS[q.key]?.[0] || [];
    questions.forEach((question) => {
      // 每日一题只抽取 1–5 自评题，跳过四选一客观题
      if (question.options) return;
      const sub = q.subs.find((s) => s.key === question.sub);
      list.push({ quotientKey: q.key, question, subName: sub?.name || '' });
    });
  });
  return list;
}

export function mbtiTypeOf(code: string): MbtiType | undefined {
  return MBTI_TYPES.find((t) => t.code === code);
}

export function iconFor(kind: QuestionKind, id: string): string {
  if (kind === 'quotient') return `/assets/emoji/${id}.png`;
  const map: Record<string, string> = { bigfive: 'big5' };
  return `/assets/emoji/${map[id] || id}.png`;
}
