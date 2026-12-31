import engine from '../vendor/fortune-engine.js';
import { AiError, requestChat } from './ai';
import type { ModelConfig } from './modelConfig';
import type { FortuneItem } from './fortune';

const F: any = engine;

export interface FortuneInsightSection {
  title: string;
  body: string;
  evidence?: string;
  detail?: string[];
}

export interface FortuneInsight {
  title: string;
  summary: string;
  sections: FortuneInsightSection[];
  actions: string[];
}

/** 聊天接口的图片内容块（OpenAI 兼容的 image_url 格式）。 */
export function imageContentPart(dataUrl: string) {
  return { type: 'image_url' as const, image_url: { url: dataUrl } };
}

function cleanText(value: unknown, max = 500): string {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
}

function jsonBrief(result: unknown): string {
  try {
    const text = JSON.stringify(result, (key, value) => {
      if (key === 'binary' || key === 'seed') return undefined;
      if (typeof value === 'string' && value.length > 600) return `${value.slice(0, 600)}…`;
      return value;
    });
    return text.length > 2600 ? `${text.slice(0, 2600)}…` : text;
  } catch {
    return '';
  }
}

const MATTER_IDS = new Set(['lost', 'travel', 'exam', 'job', 'dispute', 'seek', 'datepick']);
const READING_IDS = new Set(['marriage', 'career', 'wealth', 'helper', 'children', 'compat', 'teamwork']);

/**
 * 把网页上的本地结果整理成适合交给模型的摘要。
 * 网页的大部分结果直接沿用原小程序的规则引擎，先走原版摘要适配器；
 * 适配器没有覆盖到的结构，再交回原始结果 JSON，避免摘要变空。
 */
export function buildFortuneBrief(itemId: string, result: unknown): string {
  if (!result) return '';
  let adaptedId = itemId;
  let adapted: any = result;

  if (itemId === 'bazi') adapted = (result as any)?.raw || result;
  else if (itemId === 'dayun') adapted = (result as any)?.du || result;
  else if (MATTER_IDS.has(itemId)) adaptedId = 'matter';
  else if (READING_IDS.has(itemId) && (result as any)?.main) {
    adapted = { items: [(result as any).main, ...((result as any).extras || [])] };
  }

  if (itemId === 'solar' && (result as any)?.term) {
    const r = result as any;
    const lines = [
      `节气：${r.name || r.term.name}`,
      r.hou ? `物候：${r.hou}` : '',
      r.term.farm ? `农事参考：${r.term.farm}` : '',
      r.term.note ? `节气说明：${r.term.note}` : '',
      r.daysIn ? `本节气第 ${r.daysIn} 天` : '',
    ].filter(Boolean);
    return lines.join('\n');
  }

  let brief = '';
  try {
    brief = cleanText(F.aiBrief?.build?.(adaptedId, adapted), 4000);
  } catch {
    brief = '';
  }
  if (brief) {
    if (brief.length < 80) return `${brief}\n${jsonBrief(result)}`.slice(0, 4000);
    return brief;
  }
  return jsonBrief(result);
}

function extractJsonObject(content: string): Record<string, unknown> {
  const raw = String(content || '').replace(/```(?:json)?/gi, '').replace(/```/g, '').trim();
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start < 0 || end <= start) throw new AiError('智能解读返回的格式不正确，请重试。', 'FORTUNE_AI_PARSE');
  try {
    const parsed = JSON.parse(raw.slice(start, end + 1));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('not object');
    return parsed as Record<string, unknown>;
  } catch {
    throw new AiError('智能解读返回的格式不正确，请重试。', 'FORTUNE_AI_PARSE');
  }
}

function stringList(value: unknown, limit: number, max = 120): string[] {
  return Array.isArray(value)
    ? value.map((x) => cleanText(x, max)).filter(Boolean).slice(0, limit)
    : [];
}

function parseInsight(content: string): FortuneInsight {
  const obj = extractJsonObject(content);
  const sections = Array.isArray(obj.sections)
    ? obj.sections
        .filter((x): x is Record<string, unknown> => !!x && typeof x === 'object')
        .slice(0, 8)
        .map((x) => ({
          title: cleanText(x.title, 40),
          body: cleanText(x.body, 420),
          evidence: cleanText(x.evidence, 140) || undefined,
          detail: stringList(x.detail, 3, 140),
        }))
        .filter((x) => x.title && x.body)
    : [];
  const summary = cleanText(obj.summary, 360) || sections[0]?.body || '';
  if (!summary && !sections.length) {
    throw new AiError('智能解读没有返回可用的内容，请重试。', 'FORTUNE_AI_EMPTY');
  }
  return {
    title: cleanText(obj.title, 40) || '智能解读',
    summary,
    sections,
    actions: stringList(obj.actions, 4, 120),
  };
}

const FORTUNE_AI_SYSTEM = [
  '你是占卜与术数解读助手，把盘面、卦象、牌面或签文讲成大白话。',
  '1. 只依据给出摘要，不编造未出现的星曜、卦爻、牌或数据。',
  '2. 正文少用术语，必须提及时顺手解释；可参考《渊海子平》《三命通会》《子平真诠》《梅花易数》，书名只写在 evidence 里。',
  '3. 不作绝对化吉凶断言，不涉及生死、疾病诊断、投资承诺，措辞温和。',
  '4. 本命五行、日主五行与占比最高不是一回事，严格按摘要的数据写，不要改写或混用。',
  '5. 五行占比只是数量分布，不是旺衰、喜用神或调候。只能陈述摘要中占比最高/最低和日主五行；严禁说“缺金/缺水”或“应该补金/补水”，也不要说某五行能“调候”，不要建议佩戴饰品、穿某种颜色或摆放物品来补五行/改运。',
  '6. 摘要没有给出的旺衰、喜用神、调候、大运或十神（财星/官杀/印星等）结论不要推导或补充；行动建议只写现实可做的学习、工作、沟通或生活习惯，不要和五行生克强行绑定。',
  '7. 全部简体中文，只输出一个 JSON 对象。',
].join('\n');

const FORTUNE_AI_SCHEMA = {
  title: '20 字以内总标题',
  summary: '80~120 字总述，直接称呼「你」，用大白话',
  sections: '数组，4~6 张解读卡：[{"title":"小标题","body":"60~120 字大白话正文","evidence":"30 字内简短依据，引用摘要数据或典籍","detail":["0~2 条补充短句"]}]',
  actions: '数组，2~3 条可执行建议，每条 15~30 字，具体到学习、工作、人际或生活场景',
};

export async function generateFortuneInsight(item: FortuneItem, result: unknown, config: ModelConfig): Promise<FortuneInsight> {
  const brief = buildFortuneBrief(item.id, result).trim();
  if (!brief) throw new AiError('这次结果信息不足，暂时无法生成智能解读。', 'FORTUNE_AI_BRIEF');
  const response = await requestChat(
    config,
    [
      { role: 'system', content: FORTUNE_AI_SYSTEM },
      {
        role: 'user',
        content: [
          `解读项目：${item.name}`,
          `项目代号：${item.code}`,
          '结果类型：占卜与术数（本地规则测算结果）',
          '',
          '结果摘要：',
          brief,
          '',
          '按本地解读卡片模板输出 JSON：',
          JSON.stringify(FORTUNE_AI_SCHEMA, null, 2),
          '',
          '只在摘要基础上用大白话展开，不要照抄原文。',
        ].join('\n'),
      },
    ],
    { temperature: 0.55, maxTokens: 1800 }
  );
  return parseInsight(response.content);
}

/** 图片压缩到适合识图接口上传的 JPEG data URL。 */
export async function readFortuneImage(file: File, maxEdge = 1280): Promise<string> {
  if (!file.type.startsWith('image/')) throw new AiError('请选择图片文件。', 'FORTUNE_IMAGE_TYPE');
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new AiError('这张图片读不出来，换一张试试。', 'FORTUNE_IMAGE_READ'));
      image.src = url;
    });
    const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(img.width * scale));
    canvas.height = Math.max(1, Math.round(img.height * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new AiError('当前浏览器无法处理图片。', 'FORTUNE_IMAGE_CANVAS');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
    if (dataUrl.length > 6 * 1024 * 1024) {
      throw new AiError('这张图片处理后仍然太大，换一张小一点的图片。', 'FORTUNE_IMAGE_TOO_LARGE');
    }
    return dataUrl;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** 看手相：只使用照片与性别/左右手信息，让支持视觉的模型做传统手相解读。 */
export async function generatePalmReading(
  dataUrl: string,
  input: { gender: 'male' | 'female'; hand: 'left' | 'right' },
  config: ModelConfig
): Promise<string> {
  const prompt = F.face?.palm?.buildVisionPrompt?.(input)
    || `你是手相解读师傅，识别这张${input.hand === 'left' ? '左' : '右'}手${input.gender === 'female' ? '女生' : '男生'}的手掌照片。重点解读姻缘婚姻、性格、事业、健康；左手看先天心性，右手看后天发展。语言自然，不要极端凶断。如果照片无法辨认，请直接说明。`;
  const response = await requestChat(
    config,
    [
      {
        role: 'system',
        content: '你是手相解读师傅，按用户给出的框架回答，语言自然，不作极端凶断，不编造看不到的内容。',
      },
      {
        role: 'user',
        content: [
          { type: 'text', text: prompt },
          imageContentPart(dataUrl),
        ],
      },
    ],
    { temperature: 0.55, maxTokens: 1600 }
  );
  return response.content;
}

/** 看阳宅：读取户型图照片，补齐坐向与可选命卦信息。 */
export async function generateHomeReading(
  dataUrl: string,
  input: { sitName: string; birthYear?: string; gender?: 'male' | 'female' },
  config: ModelConfig
): Promise<string> {
  const prompt = F.face?.home?.buildVisionPrompt?.({ sitName: input.sitName })
    || `你是阳宅解读师傅，识别这张房屋户型图。本宅坐${input.sitName}向。重点解读格局、采光通风、动线、居住舒适度四个方面，结合八宅的坐向关系，说明各区域适合承担的功能。语言自然，不要极端凶断。`;
  const response = await requestChat(
    config,
    [
      {
        role: 'system',
        content: '你是阳宅解读师傅，按用户给出的框架回答，语言自然，不作极端凶断，不编造看不到的内容。',
      },
      {
        role: 'user',
        content: [
          { type: 'text', text: prompt },
          imageContentPart(dataUrl),
        ],
      },
    ],
    { temperature: 0.55, maxTokens: 1600 }
  );
  return response.content;
}
