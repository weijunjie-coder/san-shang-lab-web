import engine from '../vendor/fortune-engine.js';
import { AiError, requestChat } from './ai';
import type { ModelConfig } from './modelConfig';
import type { TrainingItem, TrainingScene } from './types';

const F: any = engine;
type TrainingQuestion = NonNullable<TrainingScene['question']>;

const MODE_TEXT = {
  talk: {
    typeLabel: '人际口语',
    taskWord: '写下你具体会怎么说',
    sceneRule: '任务要求必须是「你具体会怎么说」：让学生写出一段能直接说出口的话，不要写成分析题。',
    sceneModel: 'model.say 必须是一段可直接照着说的口语，不要写要点清单。',
  },
think: {
    typeLabel: '思维推理任务',
    taskWord: '写下你的思路与结论',
    sceneRule: '任务要求必须是「你的思路与结论」：题目要给出具体的数字、条件或材料，能做推理、计算或设计，不要写成对话题。',
    sceneModel: 'model.say 必须是可对照的参考解答，含关键步骤与结论。',
  },
  act: {
    typeLabel: '决策行动',
    taskWord: '写下你的判断与下一步',
    sceneRule: '任务要求必须是「你的判断与下一步」：题目要给出真实选项与各自代价，让学生选择并说明理由。',
    sceneModel: 'model.say 必须包含判断依据和具体的下一步动作。',
  },
} as const;

const SCENARIO_SCHEMA = {
  title: '场景标题，10~16 字，不要写成问句',
  sceneTag: '必须与「指定情境」一字不差原样填写',
  scene: '情境描述，80~140 字，写清人物、时间、地点与已经发生的事，能让人代入',
  task: '作答要求，30~60 字，明确让用户写什么',
  minutes: '建议用时，整数，取值 2 / 3 / 5',
  cueLabels: '数组，3~4 个关键动作名，每个 6~12 字',
  riskLabels: '数组，2~3 个需要避免的做法名，每个 6~12 字',
  model: {
    think: '参考思路，80~120 字，讲处理顺序与判断依据',
    say: '可直接照着说的口语或可对照的参考解答，40~100 字',
    tip: '一句可迁移的提醒，20~35 字',
  },
};

function text(value: unknown, max: number): string {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
}

function parseObject(content: string): Record<string, unknown> {
  const raw = String(content || '').replace(/```(?:json)?/gi, '').replace(/```/g, '').trim();
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start < 0 || end <= start) throw new AiError('智能出题返回格式不正确，请再试一次。', 'SCENARIO_AI_PARSE');
  try {
    const parsed = JSON.parse(raw.slice(start, end + 1));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('not object');
    return parsed as Record<string, unknown>;
  } catch {
    throw new AiError('智能出题返回格式不正确，请再试一次。', 'SCENARIO_AI_PARSE');
  }
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value ?? null)) as T;
}

function coreFor(item: TrainingItem): { cues: TrainingQuestion['cues']; risks: TrainingQuestion['risks']; think: string } | null {
  const core = F.trainCore?.coreOf?.(item.key);
  if (core?.cues?.length && core?.risks?.length) {
    return {
      cues: clone(core.cues),
      risks: clone(core.risks),
      think: String(core.think || ''),
    };
  }
  const fallback = item.scenes.find((scene) => scene.question)?.question;
  if (fallback) return { cues: clone(fallback.cues), risks: clone(fallback.risks), think: fallback.model.think || '' };
  return null;
}

/** 自定义情境在模型不可用时，使用同训练项的一道通用备用题。 */
export function fallbackCustomTrainingQuestion(item: TrainingItem, seed = ''): TrainingQuestion | null {
  const candidates = item.scenes.map((scene, index) => ({ index, question: scene.question })).filter((x) => x.question);
  if (!candidates.length) return null;
  let sum = 0;
  for (let i = 0; i < seed.length; i += 1) sum += seed.charCodeAt(i);
  return clone(candidates[sum % candidates.length].question);
}

/**
 * 按用户自己加的情境名生成一道完整题。
 * cue/risk 的本地关键词沿用该训练项的通用评分要点，和原小程序的自定义情境兜底口径一致。
 */
export async function generateCustomTrainingQuestion(item: TrainingItem, sceneName: string, config: ModelConfig): Promise<TrainingQuestion> {
  const mode = MODE_TEXT[item.mode] || MODE_TEXT.talk;
  const core = coreFor(item);
  const existingTitles = item.scenes.map((scene) => scene.question?.title).filter(Boolean).slice(0, 20);
  const system = [
    '你是「自画像」训练课的出题者，为情境训练设计 1 道新题。',
    `指定情境：「${sceneName}」（训练点：${item.focus}），这是唯一允许的情境。`,
    'title 与 scene 要写出该情境的场合、人物关系和已发生的事；sceneTag 原样填「' + sceneName + '」。',
    `题型：${mode.typeLabel}，作答要求「${mode.taskWord}」。`,
    '要求：场景具体到人物、时间、地点；贴近大学生与职场新人；有真实的两难；不写违法暴力自伤内容。',
    `关键动作名要短小可判断；${mode.sceneModel}`,
    mode.sceneRule,
    '只输出一个 JSON 对象，不要代码块，不要解释。',
  ].join('\n');
  const user = [
    `请为「${item.name}」设计 1 个${mode.typeLabel}题，作答要求是「${mode.taskWord}」。`,
    `指定情境：「${sceneName}」（${item.focus}），这是唯一允许的情境；写完自查是否换成别的情境也说得通，是就重写。sceneTag 原样填「${sceneName}」。`,
    '',
    existingTitles.length ? `避免与这些标题重复：${existingTitles.slice(0, 10).join('；')}` : '',
    '输出 JSON，字段：',
    JSON.stringify(SCENARIO_SCHEMA),
    'minutes 只能填 2/3/5；cueLabels 与 riskLabels 是中文短句数组；不要输出 id。',
  ].filter(Boolean).join('\n');

  const response = await requestChat(
    config,
    [{ role: 'system', content: system }, { role: 'user', content: user }],
    { temperature: 0.7, maxTokens: 1300 }
  );
  const raw = parseObject(response.content);
  const title = text(raw.title, 26);
  const scene = text(raw.scene, 220);
  const task = text(raw.task, 90);
  if (!title || !scene || !task) throw new AiError('智能出题返回的题目不完整，请再试一次。', 'SCENARIO_AI_INCOMPLETE');
  const model = raw.model && typeof raw.model === 'object' ? raw.model as Record<string, unknown> : {};
  const minutes = [2, 3, 5].includes(Number(raw.minutes)) ? Number(raw.minutes) : 3;
  const fallback = fallbackCustomTrainingQuestion(item, sceneName);
  const base = core || (fallback ? { cues: fallback.cues, risks: fallback.risks, think: fallback.model.think || '' } : null);
  if (!base) throw new AiError('这个训练项暂时没有可用的评分要点。', 'SCENARIO_AI_CORE');
  return {
    title,
    scene,
    task,
    minutes,
    cues: base.cues,
    risks: base.risks,
    model: {
      think: text(model.think, 200) || base.think,
      say: text(model.say, 200),
      tip: text(model.tip, 80),
    },
    matched: false,
  };
}
