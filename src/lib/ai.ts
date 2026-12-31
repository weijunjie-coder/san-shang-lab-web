import { getAssessment, getQuotient, getTrainingItem, planCount } from './data';
import { getChatEndpoint, isModelReady, type ModelConfig } from './modelConfig';
import type {
  AssessmentMeta,
  AssessmentRecord,
  PracticeRecord,
  ProVariant,
  Question,
  QuestionKind,
  QuotientMeta,
  Tier,
} from './types';

export type ChatRole = 'system' | 'user' | 'assistant';

export type ChatContentPart =
  | { type: 'text'; text: string }
  | { type: 'image_url'; image_url: { url: string } };

export interface ChatMessage {
  role: ChatRole;
  content: string | ChatContentPart[];
}

export class AiError extends Error {
  code: string;
  status?: number;
  via?: 'proxy' | 'direct';

  constructor(message: string, code = 'AI_ERROR', status?: number, via?: 'proxy' | 'direct') {
    super(message);
    this.name = 'AiError';
    this.code = code;
    this.status = status;
    this.via = via;
  }
}

function extractDirectContent(data: unknown): string {
  const root = data as { choices?: Array<{ message?: { content?: unknown }; text?: string }> } | null;
  const choice = root?.choices?.[0];
  let content: unknown = choice?.message?.content;
  if (Array.isArray(content)) {
    content = content.map((part) => (typeof part === 'string' ? part : (part as { text?: string })?.text || '')).join('');
  }
  if (!content && typeof choice?.text === 'string') content = choice.text;
  return String(content || '').trim();
}

function errorMessage(data: unknown, fallback: string): string {
  const root = data as { error?: string | { message?: string }; message?: string; msg?: string } | null;
  if (typeof root?.error === 'string') return root.error;
  if (root?.error && typeof root.error === 'object' && root.error.message) return root.error.message;
  return root?.message || root?.msg || fallback;
}

async function requestProxy(
  config: ModelConfig,
  messages: ChatMessage[],
  temperature: number,
  maxTokens: number
): Promise<{ content: string; via: 'proxy' }> {
  let response: Response;
  try {
    response = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        baseUrl: config.baseUrl,
        apiKey: config.apiKey,
        model: config.model,
        messages,
        temperature,
        max_tokens: maxTokens,
      }),
    });
  } catch {
    throw new AiError('当前站点没有可用的智能代理', 'PROXY_UNAVAILABLE');
  }

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    if (response.ok || response.status === 404 || response.status === 405) {
      throw new AiError('当前站点以静态页面托管，没有可用的智能代理', 'PROXY_UNAVAILABLE');
    }
    throw new AiError(`代理返回异常（HTTP ${response.status}）`, 'PROXY_ERROR', response.status);
  }

  let data: Record<string, unknown> = {};
  try {
    data = (await response.json()) as Record<string, unknown>;
  } catch {
    throw new AiError('代理返回了无法解析的内容', 'PROXY_ERROR', response.status);
  }
  if (!response.ok) {
    throw new AiError(
      String(data.error || `模型服务请求失败（HTTP ${response.status}）`),
      String(data.code || 'PROXY_ERROR'),
      response.status,
      'proxy'
    );
  }
  const content = String(data.content || '').trim();
  if (!content) throw new AiError('模型返回了空内容', 'EMPTY_CONTENT', 502, 'proxy');
  return { content, via: 'proxy' };
}

async function requestDirect(
  config: ModelConfig,
  messages: ChatMessage[],
  temperature: number,
  maxTokens: number
): Promise<{ content: string; via: 'direct' }> {
  let endpoint: string;
  try {
    endpoint = getChatEndpoint(config.baseUrl);
  } catch {
    throw new AiError('接口地址格式不正确，需要以 https:// 开头的完整地址', 'INVALID_BASE_URL');
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 100000);
  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        model: config.model,
        messages,
        temperature,
        max_tokens: maxTokens,
        stream: false,
      }),
      signal: controller.signal,
    });
  } catch (error) {
    window.clearTimeout(timer);
    if ((error as Error)?.name === 'AbortError') {
      throw new AiError('等待模型响应超时，请稍后再试', 'TIMEOUT', 408, 'direct');
    }
    throw new AiError(
      '浏览器直连失败，可能被接口的跨域策略拦截。请使用本站代理部署（npm start），或选择允许浏览器跨域的接口。',
      'DIRECT_FAILED',
      undefined,
      'direct'
    );
  }
  window.clearTimeout(timer);

  const text = await response.text();
  let data: unknown = null;
  try {
    data = JSON.parse(text);
  } catch {
    data = null;
  }
  if (!response.ok) {
    throw new AiError(
      errorMessage(data, `模型接口返回 ${response.status}`),
      'DIRECT_ERROR',
      response.status,
      'direct'
    );
  }
  const content = extractDirectContent(data);
  if (!content) throw new AiError('模型返回了空内容，请检查模型名是否受支持。', 'EMPTY_CONTENT', 502, 'direct');
  return { content, via: 'direct' };
}

export async function requestChat(
  config: ModelConfig,
  messages: ChatMessage[],
  options: { temperature?: number; maxTokens?: number } = {}
): Promise<{ content: string; via: 'proxy' | 'direct' }> {
  if (!isModelReady(config)) throw new AiError('请先填写接口地址、模型名和 API Key。', 'NOT_CONFIGURED');
  const temperature = options.temperature ?? 0.5;
  const maxTokens = options.maxTokens ?? 1200;
  let proxyError: AiError | null = null;

  if (config.connection !== 'direct') {
    try {
      return await requestProxy(config, messages, temperature, maxTokens);
    } catch (error) {
      const err = error instanceof AiError ? error : new AiError('智能代理请求失败', 'PROXY_ERROR');
      const canFallback = config.connection === 'auto' && (err.code === 'PROXY_UNAVAILABLE' || err.code === 'HOST_NOT_ALLOWED');
      if (!canFallback) throw err;
      proxyError = err;
    }
  }

  try {
    return await requestDirect(config, messages, temperature, maxTokens);
  } catch (error) {
    if (proxyError && proxyError.code === 'HOST_NOT_ALLOWED' && error instanceof AiError && error.code === 'DIRECT_FAILED') {
      throw new AiError('这个自定义接口没有被本站代理放行，浏览器直连也未成功。请联系站点部署者将该域名加入代理允许列表。', error instanceof AiError ? error.code : 'DIRECT_FAILED');
    }
    throw error;
  }
}

export async function testModelConnection(config: ModelConfig): Promise<{ content: string; via: 'proxy' | 'direct' }> {
  return requestChat(
    config,
    [
      { role: 'system', content: '你是连接测试助手。无论用户说什么，都只回复四个字：连接成功。' },
      { role: 'user', content: '请完成连接测试。' },
    ],
    { temperature: 0, maxTokens: 256 }
  );
}

export function buildAssessmentBrief(record: AssessmentRecord): string {
  const result = record.result;
  const lines = [`测评：${record.name}（${record.code}）`];
  lines.push(`作答档位：${record.tier === 'detail' ? '详尽版' : '精简版'}`);

  if (result.mode === 'quotient') {
    const methodName = result.variantName ? `（${result.variantName}${result.toolName ? ` · ${result.toolName}` : ''}）` : '';
    const scoreText = result.scoreMax ? `${result.overall}/${result.scoreMax}` : `${result.overall}（标准分）`;
    lines.push(`综合得分${methodName}：${scoreText}，落在「${result.level.label}」`);
    if (result.scoreNote) lines.push(`计分说明：${result.scoreNote}`);
    result.subs.forEach((sub) => lines.push(`- ${sub.name}：${sub.percent}/100（${sub.level.label}）`));
    lines.push(`相对最弱的子维度：${result.weakestName}`);
  } else if (result.mode === 'trait') {
    result.traits.forEach((trait) => {
      lines.push(`- ${trait.name}：${trait.percent}/100（${trait.label}）—— ${trait.text}`);
    });
    lines.push(`总结：${result.summary}`);
  } else if (result.mode === 'scale') {
    lines.push(`量表得分：${result.percent}/100，落在「${result.level.label}」`);
    lines.push(`解读：${result.level.text}`);
    if (result.level.advice) lines.push(`建议：${result.level.advice}`);
  } else if (result.mode === 'mbti') {
    lines.push(`类型：${result.type}`);
    result.axes.forEach((axis) => {
      lines.push(`- ${axis.axis}：${axis.leftName} ${axis.leftCount} / ${axis.rightName} ${axis.rightCount}，倾向${axis.pickedName}`);
    });
  }
  return lines.join('\n');
}

export async function generateAssessmentInsight(record: AssessmentRecord, config: ModelConfig): Promise<string> {
  const response = await requestChat(
    config,
    [
      {
        role: 'system',
        content:
          '你是一位温和、克制的中文自评结果解读者。请依据用户主动提供的测评数据写一段约 260 字的中文解读。结构必须为三段：第一段用一两句话概括整体画像，并说明这是“这次自评呈现出的倾向”；第二段点出一项具体优势和一项值得留意的相对短板，至少引用一个子维度或维度名称及分数；第三段给一条今天就能做的小行动，具体、可执行。不要作心理诊断或医疗建议，不要夸大为能力定论。不要使用 Markdown、标题或项目符号，只输出三段纯文本，段间空一行。',
      },
      {
        role: 'user',
        content: `【测评数据】\n${buildAssessmentBrief(record)}\n\n请写一份只针对这份结果的个性化解读。`,
      },
    ],
    { temperature: 0.55, maxTokens: 700 }
  );
  return response.content;
}

export async function generatePracticeReview(record: PracticeRecord, config: ModelConfig): Promise<string> {
  const evaluation = record.evaluation;
  const trainingItem = getTrainingItem(record.dim);
  const scene = trainingItem?.scenes.find((s) => s.key === record.sceneKey);
  const sceneQuestion = scene?.question || record.questionSnapshot;
  const cues = [...evaluation.hits.map((h) => h.label), ...evaluation.misses.map((m) => m.label)];
  const reference = evaluation.model.say || evaluation.model.think || '';
  const lines = [
    `训练项：${record.dimName}`,
    `情境：${record.sceneName}`,
    `题目：${record.questionTitle}`,
    ...(sceneQuestion ? [`情境原文：${sceneQuestion.scene}`, `你的任务：${sceneQuestion.task}`] : []),
    `我的回答：${record.answer}`,
    `本地评分要点：${cues.join('、') || '无'}`,
    `本地评分：${evaluation.score}/100（${evaluation.level.label}）`,
  ];
  if (reference) lines.push(`可参考的示范：${reference}`);
  const content = await requestChat(
    config,
    [
      {
        role: 'system',
        content:
          '你是一位务实、友善的中文情境训练教练。请评价下面这位学习者的回答。用约 220 字给出反馈，结构为：先指出一句“你具体做到了什么”（引用对方的原话或动作）；再指出“还差的关键一步”；最后给出一版更合适的示范说法或做法。不要空泛地说“多沟通”“要自信”。不要作心理诊断。不要使用 Markdown、标题或符号列表，只输出纯文本。',
      },
      {
        role: 'user',
        content: `【情境训练】\n${lines.join('\n')}\n\n请给出针对这段回答的点评和示范。`,
      },
    ],
    { temperature: 0.5, maxTokens: 650 }
  );
  return content.content;
}

function parseJsonArray(content: string): unknown[] {
  let cleaned = content.replace(/```(?:json)?/gi, '').replace(/```/g, '').trim();
  if (!cleaned) throw new AiError('智能服务返回了空内容', 'AI_EMPTY');
  let parsed: unknown = null;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf('[');
    const end = cleaned.lastIndexOf(']');
    if (start !== -1 && end > start) {
      try {
        parsed = JSON.parse(cleaned.slice(start, end + 1));
      } catch {
        parsed = null;
      }
    }
    if (parsed === null) {
      const objStart = cleaned.indexOf('{');
      const objEnd = cleaned.lastIndexOf('}');
      if (objStart !== -1 && objEnd > objStart) {
        try {
          const obj = JSON.parse(cleaned.slice(objStart, objEnd + 1)) as { questions?: unknown };
          if (Array.isArray(obj.questions)) parsed = obj.questions;
        } catch {
          parsed = null;
        }
      }
    }
  }
  if (Array.isArray(parsed)) return parsed;
  if (parsed && typeof parsed === 'object' && Array.isArray((parsed as { questions?: unknown[] }).questions)) {
    return (parsed as { questions: unknown[] }).questions;
  }
  throw new AiError('智能服务返回的题目不是有效的 JSON 数组，请再试一次。', 'AI_BAD_JSON');
}

function roundRobin(keys: string[], count: number): string[] {
  const list: string[] = [];
  for (let i = 0; i < count; i += 1) list.push(keys[i % keys.length]);
  return list;
}

function buildQuestionPrompt(
  kind: QuestionKind,
  meta: QuotientMeta | AssessmentMeta,
  count: number,
  groups: string[],
  variant?: ProVariant
): { system: string; user: string; isMbti: boolean } {
  const isMbti = kind === 'assess' && (meta as AssessmentMeta).mode === 'mbti';
  // 所有测评都统一用同一位专业出题助手，题目要贴合当前测评方法
  const system =
    '你是一位中文专业测评出题助手，熟悉心理测量、认知能力与综合素养测评的命题原则。只输出严格合法的 JSON 数组，不要输出代码块、解释或任何额外文字。题目要具体、清楚、没有诱导性，同一份题不要重复。';
  const lines = ['【出题任务】', `测评名称：${meta.name}`, `题量：${count}`];
  let groupText = '';

  if (kind === 'quotient') {
    const qmeta = meta as QuotientMeta;
    // 选中的专业版本决定题型：choice 生成四选一客观题，likert 生成五级自评陈述
    const isChoice = variant?.questionType === 'choice';
    const names = groups.map((key) => qmeta.subs.find((s) => s.key === key)?.name || key);
    const toolNames = (qmeta.method?.tools || [])
      .map((tool) => (tool.abbr ? `${tool.abbr}（${tool.name}）` : tool.name))
      .join('、');
    const methodParts: string[] = [];
    if (variant?.tool) methodParts.push(`当前版本工具：${variant.tool}`);
    if (variant?.audience) methodParts.push(`适用人群：${variant.audience}`);
    if (toolNames) methodParts.push(`常用工具：${toolNames}`);
    if (qmeta.method?.intro) methodParts.push(`方法介绍：${qmeta.method.intro}`);
    if (variant?.description) methodParts.push(`版本结构：${variant.description}`);
    if (qmeta.method?.scoreNote) methodParts.push(`分数说明：${qmeta.method.scoreNote}`);
    lines.push(`测评方法：${methodParts.join('；')}`);

    // 按商值/版本给出具体命题蓝本，让智能题目与评分维度一一对应
    let blueprint = '';
    if (qmeta.key === 'iq') {
      blueprint = variant?.key === 'wisc'
        ? '命题蓝本：参照韦氏儿童智力量表 WISC-V 的四个公开指数结构（言语理解、视觉空间/流体推理、工作记忆、加工速度）自行编写儿童向四选一题。语言要符合 6–16 岁儿童的理解水平；verbal 考词汇、类比、常识理解；reasoning 考图形/矩阵/数列规律与空间关系；memory 考短时记忆、数字或字母序列、简单心算；speed 考快速比较、符号查找与找异同。'
        : '命题蓝本：参照韦氏成人智力量表 WAIS-IV 的四个公开指数结构（言语理解、知觉推理、工作记忆、加工速度）自行编写成人四选一题。verbal 考词义、类比与常识理解；reasoning 考图形/矩阵/数列规律与空间关系；memory 考短时记忆、数字或字母转换与心算；speed 考快速比较、符号匹配与找异同。';
    } else if (variant?.key === 'msceit') {
      blueprint = '命题蓝本：参照 MSCEIT 能力测验的四维结构（情绪觉察、情绪调节、共情理解、关系处理）编写具体情境四选一题，每题只有一个最专业、最可能有效的做法：awareness 考识别情绪线索；regulate 考压力下的情绪调节策略；empathy 考理解他人感受与视角；relation 考冲突沟通与关系修复。';
    } else if (variant?.key === 'test') {
      blueprint = '命题蓝本：参照中国公民财经素养测验的知识与风险框架（风险认知、收支预算、消费决策、财富增值）编写基础财经四选一题，覆盖复利、通胀、分散投资、借贷成本、保险与防骗等；涉及计算的题目必须验算，确保只有一个正确数值。';
    } else if (variant?.key === 'eis') {
      blueprint = '命题蓝本：参照 Schutte 情绪智力量表 EIS 的四维结构（情绪觉察、情绪调节、共情理解、关系处理）编写五级自评陈述，覆盖日常情绪识别、冲动调节、理解他人与关系维护。';
    } else if (qmeta.key === 'aq') {
      blueprint = '命题蓝本：参照 ARP 逆境反应量表 CORE 四维度（控制感 Control、担当归因 Ownership、影响范围 Reach、持续时长 Endurance）编写五级自评陈述，覆盖面对挫折时的掌控感、责任归因、是否把影响扩大到其他领域、以及低落持续多久。';
    } else if (qmeta.key === 'fq') {
      blueprint = '命题蓝本：围绕收支规划、消费决策、风险认知、财富增值四个维度编写五级自评陈述，描述日常记账、预算、消费与储蓄习惯。';
    } else {
      blueprint = `命题蓝本：依据上面列出的常用学术工具与维度结构（${names.map((name, i) => `${groups[i] || ''}=${name}`).join('、')}）自行编写五级自评陈述。`;
    }
    lines.push(blueprint);
    lines.push('注意：题目为自行编写的非官方练习/自评材料，不要照抄任何受版权保护的官方原题，也不要把结果宣称为官方常模诊断。');

    groupText = `题目按以下子维度循环排列，第 1 题属于「${names[0]}」，第 2 题属于「${names[1]}」，依次循环。\n子维度循环：${names.join(' → ')}\n维度 key 对照：${qmeta.subs.map((s) => `${s.key}=${s.name}`).join('，')}`;

    if (isChoice) {
      lines.push(
        '题型：四选一专业客观题（单选题），每题只有一个明确正确或最佳答案。',
        'JSON 的每个元素格式必须是 {"sub":"维度key","text":"题干","options":["选项A","选项B","选项C","选项D"],"answer":1}；answer 为正确选项序号 1–4。',
        '命题要求：题干具体、清晰、无歧义，难度由易到难分布；四个选项长度相近且互不重叠，不要出现“以上都对/以上都不对”这类送分或歧义选项；正确答案在 A/B/C/D 中尽量均匀分布，不要形成固定规律；不要暗示答案。'
      );
    } else {
      lines.push(
        '题型：五级自评陈述（1=很不符合，2=不太符合，3=一般，4=比较符合，5=非常符合）。',
        'JSON 的每个元素格式必须是 {"sub":"维度key","text":"第一人称自我描述陈述","reverse":false}。题干用“我”开头，只描述一个具体行为或想法，避免双重否定和“总是/从不”这类极端措辞。',
        '其中约四分之一题目为反向计分陈述（语义与所在维度相反，reverse 设为 true），其余为正向计分陈述（reverse 设为 false），正向与反向题尽量交替分布。'
      );
    }
  } else if (isMbti) {
    const ameta = meta as AssessmentMeta;
    const axes = ameta.intro.axes || [];
    const axisByKey = new Map(axes.map((a) => [a.axis, a]));
    const descriptions = groups.map((key) => {
      const axis = axisByKey.get(key);
      if (!axis) return key;
      return `${axis.axis} ${axis.leftName}(${axis.left}) ↔ ${axis.rightName}(${axis.right})`;
    });
    groupText = `题目按以下偏好轴循环排列，第 1 题测第 1 个轴，依次循环：${descriptions.join(' → ')}。`;
    lines.push('题型：MBTI 情境二选一。每个元素格式必须是 {"text":"具体生活或学习场景", "left":"更偏向左边的选项", "right":"更偏向右边的选项"}。left 对应循环中的左侧，right 对应右侧，不要写出字母，不要暗示哪边更好。');
  } else if ((meta as AssessmentMeta).mode === 'trait') {
    const ameta = meta as AssessmentMeta;
    const names = groups.map((key) => ameta.traits.find((t) => t.key === key)?.name || key);
    groupText = `题目按以下特质循环排列，第 1 题属于「${names[0]}」，依次循环：${names.join(' → ')}。`;
    lines.push('题型：五级自评陈述。JSON 的每个元素格式必须是 {"text":"第一人称自我描述陈述"}。题干用“我”开头，只描述一个具体行为或想法，避免双重否定和“总是/从不”这类极端措辞。');
  } else {
    groupText = '所有题目都围绕同一份单量表，不区分维度。';
    lines.push('题型：五级自评陈述。JSON 的每个元素格式必须是 {"text":"第一人称自我描述陈述"}。题干用“我”开头，只描述一个具体状态或行为，避免双重否定和“总是/从不”这类极端措辞。');
  }

  lines.push(groupText, `输出：恰好 ${count} 个元素的 JSON 数组，不要包含其他文字。`);
  return { system, user: lines.join('\n'), isMbti };
}

export interface GenerateAiQuestionsOptions {
  /** 商值专业版本 key，例如 wais、wisc、msceit */
  variantKey?: string;
  /** 实际希望生成的题量，默认取该测评当前档位的计划题量 */
  count?: number;
}

export async function generateAiQuestions(
  kind: QuestionKind,
  id: string,
  tier: Tier,
  config: ModelConfig,
  options: GenerateAiQuestionsOptions = {}
): Promise<Question[]> {
  const quotientMeta = kind === 'quotient' ? getQuotient(id) : undefined;
  const assessmentMeta = kind === 'assess' ? getAssessment(id) : undefined;
  const meta = quotientMeta || assessmentMeta;
  if (!meta) throw new AiError('没有找到这项测评', 'NOT_FOUND');

  // 智能出题支持到 60 题（如 MBTI/霍兰德详尽档），按 16 题一批分批生成
  const variant = quotientMeta?.variants?.find((v) => v.key === options.variantKey);
  const count = options.count ?? (kind === 'quotient' ? planCount('quotient', id) : planCount('assess', id))[tier];
  if (count > 64) throw new AiError('智能出题目前支持 64 题以内的档位。', 'TOO_MANY_QUESTIONS');
  if (count < 1) throw new AiError('题量配置不正确。', 'BAD_COUNT');

  let groups: string[];
  if (kind === 'quotient') {
    groups = roundRobin((meta as QuotientMeta).subs.map((s) => s.key), count);
  } else {
    const ameta = meta as AssessmentMeta;
    if (ameta.mode === 'mbti') {
      groups = roundRobin(ameta.intro.axes.map((a) => a.axis), count);
    } else if (ameta.mode === 'trait') {
      groups = roundRobin(ameta.traits.map((t) => t.key), count);
    } else {
      groups = Array.from({ length: count }, () => 'scale');
    }
  }

  const isChoice = kind === 'quotient' && variant?.questionType === 'choice';
  // 32 题拆成两批生成，降低单次输出过长导致 JSON 截断或漏题的风险
  const chunkSize = count > 16 ? 16 : count;
  const stamp = Date.now();
  const questions: Question[] = [];

  for (let offset = 0; offset < count; offset += chunkSize) {
    const chunkCount = Math.min(chunkSize, count - offset);
    const chunkGroups = groups.slice(offset, offset + chunkCount);
    const prompt = buildQuestionPrompt(kind, meta, chunkCount, chunkGroups, variant);
    const response = await requestChat(
      config,
      [
        { role: 'system', content: prompt.system },
        { role: 'user', content: prompt.user },
      ],
      { temperature: 0.72, maxTokens: Math.min(10000, 1400 + chunkCount * 280) }
    );
    const items = parseJsonArray(response.content);
    if (items.length < chunkCount) {
      throw new AiError(`智能服务只返回了 ${items.length} 道题（需要 ${chunkCount} 道），请再试一次。`, 'AI_TOO_FEW');
    }

    for (let i = 0; i < chunkCount; i += 1) {
      const item = items[i];
      const obj = typeof item === 'string' ? { text: item } : (item as Record<string, unknown>);
      const text = String(obj?.text || '').trim();
      if (text.length < 6) throw new AiError('智能服务返回的题目内容不完整，请再试一次。', 'AI_BAD_ITEM');
      const qid = `ai_${stamp}_${offset + i + 1}`;

      if (kind === 'quotient') {
        const sub = chunkGroups[i];
        if (isChoice) {
          // 四选一专业客观题：要求恰好 4 个非空不重复选项，并带 1–4 的正确选项序号
          const rawOptions = Array.isArray(obj.options) ? obj.options : [];
          const labels = rawOptions.map((opt) => {
            if (typeof opt === 'string') return opt.trim();
            if (opt && typeof opt === 'object') {
              const record = opt as { label?: unknown; text?: unknown };
              return String(record.label ?? record.text ?? '').trim();
            }
            return '';
          });
          if (labels.length !== 4 || labels.some((label) => label.length < 1) || new Set(labels).size !== 4) {
            throw new AiError('智能服务返回的选项不完整（需要 4 个互不相同的选项），请再试一次。', 'AI_BAD_OPTION');
          }
          const answer = Number(obj.answer ?? obj.correct);
          if (!Number.isInteger(answer) || answer < 1 || answer > 4) {
            throw new AiError('智能服务返回的正确答案序号不合法（需要 1–4），请再试一次。', 'AI_BAD_ANSWER');
          }
          questions.push({
            id: qid,
            sub,
            text,
            options: labels.map((label, idx) => ({ label, value: String(idx + 1) })),
            correct: answer,
          });
        } else {
          // 五级自评题：允许约四分之一反向计分，计分时由 scoreOf 自动翻转
          const reverse = obj.reverse === true || obj.reverse === 'true';
          questions.push({ id: qid, sub, text, reverse });
        }
      } else {
        const ameta = meta as AssessmentMeta;
        if (ameta.mode === 'mbti') {
          const leftText = String(obj.left || '').trim();
          const rightText = String(obj.right || '').trim();
          if (leftText.length < 2 || rightText.length < 2) {
            throw new AiError('智能服务返回的二选一选项不完整，请再试一次。', 'AI_BAD_OPTION');
          }
          const axis = ameta.intro.axes.find((a) => a.axis === chunkGroups[i]);
          if (!axis) throw new AiError('智能出题的偏好轴不完整。', 'AI_BAD_AXIS');
          questions.push({
            id: qid,
            axis: axis.axis,
            text,
            options: [
              { label: leftText, value: axis.left },
              { label: rightText, value: axis.right },
            ],
          });
        } else if (ameta.mode === 'trait') {
          questions.push({ id: qid, trait: chunkGroups[i], text, reverse: false });
        } else {
          questions.push({ id: qid, text, reverse: false });
        }
      }
    }
  }
  return questions;
}

/** 从智能返回文本里解析自定义试卷对象：兼容代码块、前后多余说明文字，以及只返回数组的情况。 */
function parseCustomPaperPayload(content: string): { title: string; items: unknown[] } {
  const cleaned = content.replace(/```(?:json)?/gi, '').replace(/```/g, '').trim();
  if (!cleaned) throw new AiError('智能服务返回了空内容，请再试一次。', 'AI_EMPTY');
  let parsed: unknown = null;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    // 模型偶尔会在 JSON 前后加一句说明，这里截取最外层大括号再试一次
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start !== -1 && end > start) {
      try {
        parsed = JSON.parse(cleaned.slice(start, end + 1));
      } catch {
        parsed = null;
      }
    }
  }
  // 有些模型只返回题目数组，没有包成 { title, questions }，也予以兼容
  if (Array.isArray(parsed)) return { title: '', items: parsed };
  if (parsed && typeof parsed === 'object') {
    const obj = parsed as Record<string, unknown>;
    const title = typeof obj.title === 'string' ? obj.title.trim() : '';
    const raw = Array.isArray(obj.questions) ? obj.questions : Array.isArray(obj.items) ? obj.items : null;
    if (raw) return { title, items: raw };
  }
  throw new AiError('智能服务返回的试卷格式不正确，请再试一次。', 'AI_BAD_JSON');
}

/** 把模型返回的单个选项转成纯文本：兼容字符串与 { label/text/content } 对象。 */
function normalizeCustomOption(raw: unknown): string {
  if (typeof raw === 'string') return raw.trim();
  if (raw && typeof raw === 'object') {
    const obj = raw as Record<string, unknown>;
    const value = obj.label ?? obj.text ?? obj.content;
    if (typeof value === 'string') return value.trim();
  }
  return '';
}

/**
 * 描述出题：按用户的一句话需求生成一套四选一客观题。
 * 每批最多生成 10 题，按题量拆成多次请求，降低单次输出被截断的风险；
 * onProgress(done, total) 会在每批完成后回调，供出题页显示进度。
 */
export async function generateCustomPaper(
  description: string,
  count: number,
  config: ModelConfig,
  onProgress?: (done: number, total: number) => void
): Promise<{ title: string; questions: Question[] }> {
  const promptText = description.trim();
  if (promptText.length < 2) throw new AiError('先用一句话描述你想出什么题。', 'BAD_DESCRIPTION');
  if (!Number.isInteger(count) || count < 1 || count > 50) throw new AiError('描述出题支持 1–50 题，请调整题量。', 'BAD_COUNT');

  const chunkSize = 10;
  const stamp = Date.now();
  const questions: Question[] = [];
  let title = '';
  // 系统提示词明确输出 JSON 对象结构和四选一格式，和测评出题助手区分开
  const system = '你是一位中文描述出题助手，擅长根据用户需求编写结构清晰的单项选择题试卷。只输出严格合法的 JSON 对象，不要输出代码块、解释或任何额外文字。题目要具体、专业、可判分，题干清楚无歧义，不要照抄受版权保护的现成题库，同一套卷内不要出现重复题目。';

  for (let offset = 0; offset < count; offset += chunkSize) {
    const chunkCount = Math.min(chunkSize, count - offset);
    // 在用户提示里固定写出本批题量，既方便模型控制数量，也方便模拟服务返回对应题数
    const user = [
      '【描述出题任务】',
      `用户需求：${promptText}`,
      `整套题量：${count} 题`,
      `本批题量：${chunkCount} 题（第 ${offset + 1}–${offset + chunkCount} 题）`,
      '题型：四选一单项选择题，每题只有一个明确正确答案。',
      '每道题格式：{"text":"题干","options":["选项A","选项B","选项C","选项D"],"answer":1}，answer 为正确选项序号 1–4。',
      '四个选项要完整、互不重复、长度相近，正确答案在 1–4 中分布均匀。',
      '输出 JSON 对象：{"title":"简短试卷标题（4–14 个字）","questions":[...]}。',
      `questions 必须恰好包含 ${chunkCount} 个题目对象。`,
    ].join('\n');

    const response = await requestChat(
      config,
      [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
      { temperature: 0.7, maxTokens: Math.min(8000, 1200 + chunkCount * 280) }
    );
    const parsed = parseCustomPaperPayload(response.content);
    if (parsed.title && !title) title = parsed.title.slice(0, 20);
    if (parsed.items.length < chunkCount) {
      throw new AiError(`智能服务只返回了 ${parsed.items.length} 道题（需要 ${chunkCount} 道），请再试一次。`, 'AI_TOO_FEW');
    }

    for (let i = 0; i < chunkCount; i += 1) {
      const rawItem = parsed.items[i];
      const obj = (rawItem && typeof rawItem === 'object' ? rawItem : { text: rawItem }) as Record<string, unknown>;
      const text = String(obj.text || obj.question || '').trim();
      if (text.length < 4) throw new AiError('智能服务返回的题目内容不完整，请再试一次。', 'AI_BAD_ITEM');

      // 校验四个选项：必须都有文字、互不重复，否则会影响客观判分
      const rawOptions = Array.isArray(obj.options) ? obj.options : [];
      const labels = rawOptions.map(normalizeCustomOption);
      if (labels.length !== 4 || labels.some((label) => label.length < 1) || new Set(labels).size !== 4) {
        throw new AiError('智能服务返回的选项不完整（需要 4 个互不相同的选项），请再试一次。', 'AI_BAD_OPTION');
      }
      const answer = Number(obj.answer ?? obj.correct);
      if (!Number.isInteger(answer) || answer < 1 || answer > 4) {
        throw new AiError('智能服务返回的正确答案序号不合法（需要 1–4），请再试一次。', 'AI_BAD_ANSWER');
      }
      questions.push({
        id: `ai_paper_${stamp}_${offset + i + 1}`,
        text,
        options: labels.map((label, idx) => ({ label, value: String(idx + 1) })),
        correct: answer,
      });
    }
    onProgress?.(Math.min(count, offset + chunkCount), count);
  }

  // 模型没给标题时，用描述的前 12 个字兜底
  const fallbackTitle = promptText.replace(/\s+/g, ' ').slice(0, 12) || '描述出题练习卷';
  return { title: title || fallbackTitle, questions };
}
