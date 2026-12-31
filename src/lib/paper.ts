import {
  ASSESSMENTS,
  ASSESSMENT_BANKS,
  QUOTIENTS,
  QUOTIENT_BANKS,
  SECTION_MAP,
  getAssessment,
  getQuotient,
  mbtiTypeOf,
} from './data';
import { computeAssessmentResult, computeQuotientResult } from './scoring';
import type {
  PaperDraft,
  PaperHighlight,
  PaperRecord,
  Question,
  SectionKey,
} from './types';

const PAPER_DRAFT_KEY = 'zihua-web-paper-draft-v1';

export type PaperScope = 'all' | SectionKey;

export type PaperQuestion = PaperDraft['questions'][number];

export const PAPER_SCOPES: { key: PaperScope; name: string; sub: string }[] = [
  { key: 'all', name: '综合卷', sub: '四个方向都来一点' },
  { key: 'quotient', name: '商值成长', sub: '十大商值' },
  { key: 'career', name: '性格与职业', sub: '性格与兴趣' },
  { key: 'study', name: '学习能力', sub: '学习与专注' },
  { key: 'social', name: '人际与心理', sub: '沟通与边界' },
];

/** 四个方向，顺序固定；全选即综合卷。 */
export const PAPER_SECTIONS: SectionKey[] = ['quotient', 'career', 'study', 'social'];

export function readPaperDraft(): PaperDraft | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(PAPER_DRAFT_KEY);
    return raw ? (JSON.parse(raw) as PaperDraft) : null;
  } catch {
    return null;
  }
}

export function savePaperDraft(draft: PaperDraft): void {
  try {
    window.localStorage.setItem(PAPER_DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // ignore local storage failure
  }
}

export function clearPaperDraft(): void {
  try {
    window.localStorage.removeItem(PAPER_DRAFT_KEY);
  } catch {
    // ignore
  }
}

function asPaperQuestion(q: Question, source: 'quotient' | 'assess', sourceKey: string, sourceName: string, sourceSection: SectionKey, sourceMode: PaperQuestion['sourceMode']): PaperQuestion {
  return {
    ...q,
    id: `${source}:${sourceKey}:${q.id}`,
    source,
    sourceKey,
    sourceName,
    sourceSection,
    sourceMode,
  };
}

export function buildPaperPool(scopes: readonly SectionKey[]): PaperQuestion[] {
  const pool: PaperQuestion[] = [];

  if (scopes.includes('quotient')) {
    QUOTIENTS.forEach((q) => {
      (QUOTIENT_BANKS[q.key]?.[0] || []).forEach((question) => {
        pool.push(asPaperQuestion(question, 'quotient', q.key, q.name, 'quotient', 'quotient'));
      });
    });
  }

  ASSESSMENTS.forEach((a) => {
    if (!scopes.includes(a.section)) return;
    (ASSESSMENT_BANKS[a.id]?.[0] || []).forEach((question) => {
      pool.push(asPaperQuestion(question, 'assess', a.id, a.name, a.section, a.mode));
    });
  });

  return pool;
}

export function poolCount(scopes: readonly SectionKey[]): number {
  return buildPaperPool(scopes).length;
}

/** 选中方向的名称：四个全选叫「综合卷」，单个用方向名，多个用顿号连接。 */
export function paperScopeName(scopes: readonly SectionKey[]): string {
  if (scopes.length >= PAPER_SECTIONS.length) return '综合卷';
  return PAPER_SECTIONS
    .filter((key) => scopes.includes(key))
    .map((key) => PAPER_SCOPES.find((s) => s.key === key)?.name || '')
    .join('、');
}

export function createPaperDraft(scopes: readonly SectionKey[], count: number): PaperDraft {
  const pool = buildPaperPool(scopes);
  const target = Math.max(1, Math.min(pool.length, Math.round(count)));
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return {
    title: `${paperScopeName(scopes)} · 自主练习卷`,
    mode: 'bank',
    questions: shuffled.slice(0, target),
    answers: {},
    index: 0,
    startedAt: Date.now(),
  };
}

/**
 * 判断一张卷是不是「描述出题」生成的自定义卷。
 * 优先看显式标记；旧草稿没有 mode 字段时，按题目是否全部来自 custom 兜底判断。
 */
function isCustomDraft(draft: PaperDraft): boolean {
  if (draft.mode === 'custom') return true;
  return draft.questions.length > 0 && draft.questions.every((q) => q.source === 'custom');
}

/** 截断过长的选项文本，避免错题回顾卡片里出现整段选项。 */
function shortOption(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > 28 ? `${clean.slice(0, 28)}…` : clean;
}

/**
 * 自定义卷按「答对题数 / 总题数」折算百分制得分，并生成三张结果卡片：
 * 得分概况、错题回顾（附第一道错题的正确答案）、下一步建议。
 */
function evaluateCustomPaperDraft(draft: PaperDraft): Pick<PaperRecord, 'highlights' | 'summary' | 'count'> & Partial<Pick<PaperRecord, 'mode' | 'score' | 'correctCount'>> {
  const total = draft.questions.length;
  // 逐题对照正确选项序号，统计答对题数和错题列表
  const wrong: { index: number; q: PaperQuestion }[] = [];
  let correctCount = 0;
  draft.questions.forEach((q, index) => {
    if (typeof q.correct === 'number' && draft.answers[q.id] === q.correct) correctCount += 1;
    else wrong.push({ index, q });
  });
  const score = total ? Math.round((correctCount / total) * 100) : 0;

  // 按得分档位给出一句简短评价
  const levelText = score >= 90
    ? '大部分题目都答对了，说明你对这套内容已经比较熟悉。'
    : score >= 75
      ? '整体掌握不错，个别题目还需要再确认一下。'
      : score >= 60
        ? '基础部分能答对一半以上，有几处知识点还不够稳。'
        : '这次答对的题目偏少，建议先把错题对照正确答案过一遍。';

  // 错题回顾：没有错题时直接肯定；有错题时给出第一道错题的题号与正确选项
  let wrongText = '全部答对，这张卷没有错题。';
  if (wrong.length) {
    const first = wrong[0];
    // options 的 value 是从 1 开始的序号，这里找与 correct 对应的选项文案
    const correctLabel = first.q.options?.find((_, idx) => idx + 1 === first.q.correct)?.label || '';
    const wrongNumbers = wrong.slice(0, 6).map((item) => `第 ${item.index + 1} 题`).join('、');
    const more = wrong.length > 6 ? ` 等 ${wrong.length} 道` : '';
    wrongText = `${wrongNumbers}${more}还答错了。第 ${first.index + 1} 题的正确答案是「${shortOption(correctLabel)}」。`;
  }

  // 下一步建议按得分高低区分复习力度
  const nextText = score >= 85
    ? '把这套卷里拿不准的题再回顾一次，隔一天重做一遍，会记得更牢。'
    : '先重点看错题：对照正确答案找出是知识盲区还是看错了题干，再重做这一套。';

  // 自定义卷的三张亮点卡片用 tag 覆盖默认的方向标签
  const highlights: PaperHighlight[] = [
    {
      title: `答对 ${correctCount} / ${total} 题`,
      badge: `${score} 分`,
      text: levelText,
      section: 'study',
      tag: '得分',
    },
    {
      title: wrong.length ? `${wrong.length} 道题需要再看` : '错题清零',
      badge: `${total - wrong.length} / ${total}`,
      text: wrongText,
      section: 'social',
      tag: '错题回顾',
    },
    {
      title: '下一步怎么练',
      badge: '建议',
      text: nextText,
      section: 'quotient',
      tag: '下一步',
    },
  ];

  const summary = `这张「${draft.title}」共 ${total} 题，你答对 ${correctCount} 题，得分 ${score} 分。${levelText}`;
  return { highlights, summary, count: total, mode: 'custom', score, correctCount };
}

function groupOf(q: PaperQuestion): string {
  return `${q.source}:${q.sourceKey}`;
}

export function evaluatePaperDraft(draft: PaperDraft): Pick<PaperRecord, 'highlights' | 'summary' | 'count'> & Partial<Pick<PaperRecord, 'mode' | 'score' | 'correctCount'>> {
  // 描述出题生成的自定义卷走客观题判分分支
  if (isCustomDraft(draft)) return evaluateCustomPaperDraft(draft);
  const groups = new Map<string, PaperQuestion[]>();
  draft.questions.forEach((q) => {
    const key = groupOf(q);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(q);
  });

  const highlights: PaperHighlight[] = [];
  groups.forEach((questions) => {
    const first = questions[0];
    if (first.source === 'quotient') {
      const meta = getQuotient(first.sourceKey);
      if (!meta) return;
      const result = computeQuotientResult(meta, questions, draft.answers);
      const top = result.subs.slice().sort((a, b) => b.percent - a.percent)[0];
      highlights.push({
        title: meta.name,
        badge: `${result.overall} · ${result.level.label}`,
        text: top ? `这次作答里，「${top.name}」是最鲜明的一面。${result.level.text}` : result.level.text,
        section: 'quotient',
      });
      return;
    }
    const meta = getAssessment(first.sourceKey);
    if (!meta) return;
    const result = computeAssessmentResult(meta, questions, draft.answers);
    if (result.mode === 'mbti') {
      const type = mbtiTypeOf(result.type);
      highlights.push({
        title: meta.name,
        badge: result.type || '倾向未定',
        text: type ? `${type.cn}：${type.tagline}。` : '这一次的题目还没有覆盖完整的四个轴。',
        section: meta.section,
      });
    } else if (result.mode === 'scale') {
      highlights.push({
        title: meta.name,
        badge: `${result.level.label} ${result.percent}`,
        text: result.level.text,
        section: meta.section,
      });
    } else {
      const top = [...result.traits].sort((a, b) => b.percent - a.percent)[0];
      if (top) {
        highlights.push({
          title: meta.name,
          badge: `${top.name} ${top.percent}`,
          text: top.text,
          section: meta.section,
        });
      }
    }
  });

  highlights.sort((a, b) => {
    const order: SectionKey[] = ['quotient', 'career', 'study', 'social'];
    return order.indexOf(a.section) - order.indexOf(b.section);
  });

  const quotientNames = highlights.filter((h) => h.section === 'quotient').slice(0, 2).map((h) => `「${h.title}」`);
  const typeNames = highlights.filter((h) => h.section !== 'quotient').slice(0, 2).map((h) => `「${h.title}」`);
  const names = [...quotientNames, ...typeNames].slice(0, 3);
  const summary = highlights.length
    ? `从这次 ${draft.questions.length} 道题的作答看，${names.join('、')}留下了几条清楚的线索。${highlights[0].text} 把它当作一次轻轻的自我观察，挑一句最想做的事，今天就试一试。`
    : '这张卷还没有完成，暂时看不到画像。';

  return { highlights, summary, count: draft.questions.length, mode: 'bank' };
}
