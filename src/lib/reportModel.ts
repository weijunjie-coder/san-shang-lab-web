/**
 * 长图内容模型：把一条记录转成 reportDraw 能绘制的结构。
 * 测评类（商值 / 特质 / 量表 / 四轴）沿用小程序 lib/share-report.js 的结构；
 * 训练结果与自主练习卷没有现成格式，按各自结果页的内容组织。
 */
import { cleanAiText } from '../components/AiText';
import { SECTION_MAP, getAssessmentQuestions, getQuotient, getTrainingItem, mbtiTypeOf } from './data';
import type { ReportAction, ReportInsight, ReportModel, ReportSection, ReportSectionItem } from './reportDraw';
import { quotientActions } from './scoring';
import type {
  AnyRecord,
  AssessmentRecord,
  MbtiResult,
  PaperRecord,
  PracticeRecord,
  QuotientResult,
  ScaleResult,
  TraitResult,
} from './types';

interface Behavior {
  answered: number;
  total: number;
  maxOption: number;
  counts: number[];
  choiceText: string;
  consistencyPct: number;
  consistencyLabel: string;
}

function longestRun(values: number[]): number {
  let run = 0;
  let best = 0;
  let prev = 0;
  values.forEach((v) => {
    if (v === prev) run += 1;
    else {
      prev = v;
      run = 1;
    }
    if (run > best) best = run;
  });
  return best;
}

/** 答题速写：选项分布与前后一致性。网页版没有记录答题时长，所以不写用时。 */
function behaviorOf(record: AssessmentRecord): Behavior {
  const questions = getAssessmentQuestions(record.kind, record.assessmentId, record.tier, record.setIndex);
  const maxOption = questions.reduce((max, q) => Math.max(max, q.options?.length || 0), 0) || (record.result.mode === 'mbti' ? 2 : 5);
  const values = questions.map((q) => Number(record.answers[q.id])).filter((v) => v >= 1);
  const counts = Array.from({ length: maxOption + 1 }, () => 0);
  values.forEach((v) => {
    if (v <= maxOption) counts[v] += 1;
  });
  const answered = values.length;

  let choiceText = '作答样本太少，先看结构就好。';
  if (answered >= 3) {
    if (maxOption <= 2) {
      const minority = Math.min(counts[1] || 0, counts[2] || 0) / answered;
      choiceText = minority <= 0.25 ? '二选一时很少摇摆，选择比较干脆。' : '二选一分布比较接近，你在两种方式之间来回切换。';
    } else {
      const extreme = ((counts[1] || 0) + (counts[maxOption] || 0)) / answered;
      const middle = (counts[Math.ceil(maxOption / 2)] || 0) / answered;
      if (extreme >= 0.5) choiceText = '你更愿意用“很像 / 很不像”表态，不太选中间。';
      else if (middle >= 0.4) choiceText = '你常落在中间档，对绝对化表述比较谨慎。';
      else choiceText = '选项分布比较散，没有明显的扎堆。';
    }
  }

  const consistencyPct = answered ? Math.round((longestRun(values) / answered) * 100) : 0;
  const consistencyLabel = answered < 4 ? '样本不足' : consistencyPct >= 50 ? '前后一致' : consistencyPct >= 30 ? '略有摆动' : '多次换挡';
  return { answered, total: questions.length || answered, maxOption, counts, choiceText, consistencyPct, consistencyLabel };
}

function behaviorInsight(b: Behavior): string {
  if (!b.answered) return '这次没有读到作答明细，报告只根据结果分数生成。';
  return `${b.answered} 题里，${b.choiceText}节奏上${b.consistencyLabel}。`;
}

function metricsOf(b: Behavior): ReportModel['metrics'] {
  return [
    { label: '答题', value: `${b.answered}/${b.total}` },
    { label: '一致', value: b.answered ? `${b.consistencyPct}%` : '—' },
  ];
}

function quotientModel(record: AssessmentRecord, result: QuotientResult, b: Behavior): ReportModel {
  const meta = getQuotient(record.assessmentId);
  const subs = [...result.subs].sort((a, c) => c.percent - a.percent);
  const top = subs[0];
  const low = subs[subs.length - 1];
  const gap = top.percent - low.percent;
  const insights: ReportInsight[] = [
    {
      title: '结构',
      body: `「${meta?.name || record.name}」${result.variantName ? `${result.variantName} ` : ''}总分 ${result.overall}${result.scoreMax ? `/${result.scoreMax}` : '（标准分）'}，落在${result.level.label}。${result.scoreNote || ''}子维度里「${top.name}」最靠前（${top.percent}），「${low.name}」最靠后（${low.percent}），相差 ${gap} 分。`,
    },
    { title: '答题速写', body: behaviorInsight(b) },
  ];
  const acts = meta ? quotientActions(meta, result) : [];
  if (acts[0]) insights.push({ title: '先补哪里', body: `先把「${low.name}」补起来：${acts[0].text}` });
  const actions: ReportAction[] = acts.slice(0, 2).map((a) => ({ title: a.tag, body: a.text }));

  return {
    accent: '#2F9E6B',
    title: `我的${meta?.name || record.name}画像`,
    big: String(result.overall),
    bigLabel: result.level.label,
    headline: `${top.name} ${top.percent} 领先，${low.name} ${low.percent} 待补`,
    radar: {
      title: '子维度雷达',
      items: subs.map((s) => ({ label: s.name, value: s.percent })),
      showLabels: subs.length <= 6,
      note: '角越靠外，子维度自评越高',
    },
    bars: { title: '子维度分布', items: subs.map((s) => ({ label: s.name, value: s.percent })) },
    metrics: metricsOf(b),
    insights,
    actions,
    quote: '自评不是标签，是此刻的参照。',
  };
}

function traitModel(record: AssessmentRecord, result: TraitResult, b: Behavior): ReportModel {
  const traits = [...result.traits].filter((t) => t.count !== 0).sort((a, c) => c.percent - a.percent);
  const top = traits[0];
  const low = traits[traits.length - 1];
  const gap = top.percent - low.percent;
  const insights: ReportInsight[] = [
    {
      title: '轮廓',
      body: `${result.summary || `「${top.name}」最突出（${top.percent}），「${low.name}」相对弱（${low.percent}）。`}${gap <= 8 ? '彼此差距不大，更像组合型。' : `差距 ${gap} 分，优势方向已经比较清楚。`}`,
    },
    { title: '答题速写', body: behaviorInsight(b) },
  ];
  if (top.text || top.advice) insights.push({ title: '怎么用', body: `${top.text || ''}${top.advice ? ` ${top.advice}` : ''}` });
  const actions: ReportAction[] = [];
  if (top.advice) actions.push({ title: `用足${top.name}`, body: top.advice });
  if (low.advice) actions.push({ title: `补一补${low.name}`, body: low.advice });

  return {
    accent: '#8A6FD1',
    title: record.name || '测评结果',
    big: String(top.percent),
    bigLabel: top.name,
    headline: `${top.name} ${top.percent} 最突出，${low.name} ${low.percent} 相对弱`,
    radar: { title: '特质轮廓', items: traits.map((t) => ({ label: t.name, value: t.percent })), showLabels: true, note: '越靠外，这一项的自评越高' },
    bars: { title: '强弱对照', items: traits.map((t) => ({ label: t.name, value: t.percent })) },
    metrics: metricsOf(b),
    insights,
    actions,
    quote: '特质没有好坏，只有使用场景。',
  };
}

function scaleModel(record: AssessmentRecord, result: ScaleResult, b: Behavior): ReportModel {
  const insights: ReportInsight[] = [
    { title: '总分', body: `${record.name || '这份测评'} 得分 ${result.percent}，落在「${result.level.label}」。${result.level.text}` },
    { title: '答题速写', body: behaviorInsight(b) },
  ];
  if (result.level.advice) insights.push({ title: '可以先试', body: result.level.advice });

  return {
    accent: '#D98A2B',
    title: record.name || '测评结果',
    big: String(result.percent),
    bigLabel: result.level.label,
    headline: `${result.level.label} · 总分 ${result.percent}`,
    gauge: { title: '总分刻度', value: result.percent, label: result.level.label },
    histogram: { title: '作答分布', counts: b.counts, maxOption: b.maxOption },
    metrics: metricsOf(b),
    insights,
    actions: result.level.advice ? [{ title: '可以先试', body: result.level.advice }] : [],
    quote: '分数是参照，不是结论。',
  };
}

function mbtiModel(record: AssessmentRecord, result: MbtiResult, b: Behavior): ReportModel {
  const type = mbtiTypeOf(result.type);
  const axes = result.axes
    .map((a) => ({
      axis: a.axis,
      left: a.left,
      right: a.right,
      value: Math.max(a.percentLeft, 100 - a.percentLeft),
      picked: a.pickedName || a.picked,
    }))
    .sort((a, c) => c.value - a.value);
  const strongest = axes[0];
  const weakest = axes[axes.length - 1];
  const insights: ReportInsight[] = [
    {
      title: '四轴',
      body: `你的类型是 ${type?.code || result.type}${type?.cn ? `（${type.cn}）` : ''}。${strongest.axis} 轴最明确：${strongest.picked} 占 ${strongest.value}%；${weakest.axis} 轴最接近中线。`,
    },
    { title: '答题速写', body: behaviorInsight(b) },
  ];
  if (type && (type.strengths[0] || type.watch[0])) {
    insights.push({
      title: '使用说明',
      body: `${type.strengths[0] ? `常用优势：${type.strengths[0]}。` : ''}${type.watch[0] ? `要留意：${type.watch[0]}。` : ''}`,
    });
  }
  const actions: ReportAction[] = [];
  if (type?.watch[0]) actions.push({ title: '要留意', body: type.watch[0] });
  if (type?.strengths[0]) actions.push({ title: '用足优势', body: type.strengths[0] });

  return {
    accent: '#3B7DD8',
    title: record.name || '四轴人格',
    big: type?.code || result.type || '—',
    bigLabel: type?.cn || '',
    headline: `${strongest.axis} 轴最明确：${strongest.picked} ${strongest.value}%`,
    radar: {
      title: '四轴张力',
      items: axes.map((a) => ({ label: `${a.left}/${a.right}`, value: a.value })),
      showLabels: true,
      note: '每条轴取占比更高的一侧，越靠外越明确',
    },
    bars: { title: '轴心偏向', items: axes.map((a) => ({ label: `${a.left}/${a.right}`, value: a.value })) },
    metrics: metricsOf(b),
    insights,
    actions,
    quote: '类型是偏好，不是能力上限。',
  };
}

function practiceAccent(score: number): string {
  if (score >= 80) return '#287e5d';
  if (score >= 60) return '#4d9c7a';
  if (score >= 40) return '#b77b2c';
  return '#b65e55';
}

function practiceModel(record: PracticeRecord): ReportModel {
  const ev = record.evaluation;
  const item = getTrainingItem(record.dim);
  const modelHeading = item?.mode === 'talk' ? '参考说法' : item?.mode === 'think' ? '参考解答' : '参考做法';
  const modelMain = ev.model.say || ev.model.think || '';
  const sections: ReportSection[] = [{ title: '你的回答', items: [{ body: record.answer || '（这次没有写下回答）' }] }];
  if (ev.hits.length) {
    sections.push({
      title: '做到了',
      items: ev.hits.map((h) => ({ head: h.label, body: `${h.note}${h.evidence ? `（你写到了「${h.evidence}」）` : ''}` })),
    });
  }
  if (ev.misses.length) {
    sections.push({ title: '还可以补上', items: ev.misses.map((m) => ({ head: m.label, body: m.note })) });
  }
  if (ev.risks.length) {
    sections.push({
      title: '要避开',
      items: ev.risks.map((r) => ({ head: r.label, body: `${r.note}${r.evidence ? `（你写到了「${r.evidence}」）` : ''}` })),
    });
  }
  if (modelMain) {
    const items: ReportSectionItem[] = [{ body: modelMain }];
    if (ev.model.think && ev.model.say && ev.model.think !== ev.model.say) items.push({ head: '背后的思路', body: ev.model.think });
    if (ev.model.tip) items.push({ head: '小提醒', body: ev.model.tip });
    sections.push({ title: modelHeading, items });
  }
  if (record.aiReview) sections.push({ title: 'AI 点评', items: [{ body: cleanAiText(record.aiReview) }] });

  return {
    accent: practiceAccent(ev.score),
    title: record.questionTitle,
    big: String(ev.score),
    bigLabel: ev.level.label,
    headline: ev.level.text,
    metrics: [
      { label: '覆盖要点', value: `${ev.coverage.hit}/${ev.coverage.total}` },
      { label: '回答字数', value: String(ev.charCount) },
    ],
    insights: [{ title: '点评', body: ev.summary }],
    sections,
  };
}

function paperModel(record: PaperRecord): ReportModel {
  // 描述出题的自定义卷按得分展示，其余组卷仍按题数展示
  const isCustom = record.mode === 'custom' && typeof record.score === 'number';
  return {
    accent: '#A05E45',
    title: record.title,
    big: String(isCustom ? record.score : record.count),
    bigLabel: isCustom ? '分' : '道题',
    headline: isCustom ? '这张卷的答题结果' : '这是这张卷留下的线索',
    insights: [isCustom ? { title: '结果', body: record.summary } : { title: '综合画像', body: record.summary }],
    sections: [
      {
        title: isCustom ? '得分与错题回顾' : '亮点',
        items: record.highlights.map((h) => ({ tag: h.tag || SECTION_MAP[h.section].short, head: `${h.title} · ${h.badge}`, body: h.text })),
      },
    ],
  };
}

export function buildReportModel(record: AnyRecord): ReportModel {
  if (record.type === 'practice') return practiceModel(record);
  if (record.type === 'paper') return paperModel(record);
  const b = behaviorOf(record);
  const result = record.result;
  if (result.mode === 'quotient') return quotientModel(record, result as QuotientResult, b);
  if (result.mode === 'mbti') return mbtiModel(record, result as MbtiResult, b);
  if (result.mode === 'scale') return scaleModel(record, result as ScaleResult, b);
  return traitModel(record, result as TraitResult, b);
}

/** 导出文件名（不含扩展名）：标题 + 日期，去掉文件名里不能用的字符。 */
export function reportFileName(record: AnyRecord): string {
  const d = new Date(record.ts);
  const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const title = record.type === 'practice' ? record.sceneName : record.type === 'paper' ? record.title : record.name;
  return `${String(title || '自画像').replace(/[\\/:*?"<>|]/g, '')}-${date}`;
}
