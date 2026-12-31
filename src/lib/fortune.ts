import fortuneJson from '../data/fortune.json';

export interface FortuneItem {
  id: string;
  group: string;
  name: string;
  en: string;
  code: string;
  tag: string;
  status: 'ready' | 'planned';
  need: string;
  intro: string;
  computedBy: string;
  boundary: string;
  route: string;
}

export interface FortuneGroup {
  key: string;
  name: string;
  sub: string;
  items: FortuneItem[];
}

export const FORTUNE_SECTION = fortuneJson.section as { key: string; name: string; sub: string };
export const FORTUNE_GROUPS = fortuneJson.groups as FortuneGroup[];
export const FORTUNE_ITEMS: FortuneItem[] = FORTUNE_GROUPS.flatMap((group) => group.items);

export const FORTUNE_THEME = {
  color: '#85561f',
  soft: '#f5ead7',
  ring: '#e2cea9',
};

export function getFortuneItem(id: string): FortuneItem | undefined {
  return FORTUNE_ITEMS.find((item) => item.id === id);
}

export function getFortuneGroup(key: string): FortuneGroup | undefined {
  return FORTUNE_GROUPS.find((group) => group.key === key);
}

/** 已接入交互页的工具。 */
export const FORTUNE_AVAILABLE_IDS = new Set([
  'zodiac', 'xiaoliuren', 'meihua', 'hexagram', 'name', 'tarot', 'natal',
  'bazi', 'ziwei', 'dream', 'glyph', 'lot', 'jiaobei', 'solar', 'harvest',
  'dayun', 'lost', 'travel', 'exam', 'job', 'dispute', 'seek', 'datepick',
  'marriage', 'career', 'wealth', 'compat', 'helper', 'teamwork', 'children',
  'palm', 'home',
]);

/** 这些工具需要先选择或输入的内容较少，给卡片提供简洁的入口提示。 */
export function fortuneNeedLabel(item: FortuneItem): string {
  if (item.id === 'zodiac') return '输入出生月日';
  if (item.id === 'name') return '输入姓名';
  if (item.id === 'bazi' || item.id === 'ziwei' || item.id === 'natal') return '输入出生信息';
  if (item.id === 'tarot') return '抽三张牌';
  if (item.id === 'lot') return '选一支签';
  if (item.id === 'jiaobei') return '掷三次筊';
  if (item.id === 'dream' || item.id === 'glyph') return '输入一个字 / 一个梦';
  if (item.id === 'datepick') return '选择日期范围';
  if (item.id === 'harvest') return '选择地区与节气';
  if (['marriage', 'career', 'wealth', 'compat', 'helper', 'teamwork', 'children', 'dayun'].includes(item.id)) return '输入出生信息';
  if (item.id === 'palm') return '上传手掌照片';
  if (item.id === 'home') return '上传户型图';
  if (['lost', 'travel', 'exam', 'job', 'dispute', 'seek', 'meihua', 'hexagram', 'xiaoliuren', 'solar'].includes(item.id)) return '按时间或数字起卦';
  return item.tag;
}
