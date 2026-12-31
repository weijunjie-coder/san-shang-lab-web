/**
 * 描述出题试卷导出：
 * - CSV：题干、四个选项、正确答案、你的答案、是否正确，可直接用表格软件打开；
 * - PDF：A4 分页试卷，按题目排版，文末附参考答案。
 */
import { A4, buildPdf, type PdfPageImage } from './pdfBuild';

/** 导出试卷需要的最小题目结构：兼容答题草稿里的 Question 与记录里保存的题目 */
export interface PaperExportQuestion {
  id: string;
  text: string;
  options?: { label: string }[];
  correct?: number;
}

/** 一张可导出的描述出题试卷 */
export interface PaperExportData {
  title: string;
  description?: string;
  questions: PaperExportQuestion[];
  /** 题目 id -> 用户选择的选项序号（1–4），未答的题没有这个键 */
  answers?: Record<string, number>;
  score?: number;
}

const LETTERS = ['A', 'B', 'C', 'D'];
// 最近一次生成的描述出题试卷：回到自主出题页后仍可导出 CSV / PDF
const LAST_CUSTOM_KEY = 'zihua-web-last-custom-paper-v1';

/** 保存最近一次生成的描述出题试卷（只写入本机 localStorage） */
export function saveLastCustomPaper(paper: PaperExportData): void {
  try {
    localStorage.setItem(LAST_CUSTOM_KEY, JSON.stringify(paper));
  } catch {
    // 存储空间不足或隐私模式下静默失败，不影响正常答题
  }
}

/** 读取最近一次生成的描述出题试卷；没有或格式损坏时返回 null */
export function readLastCustomPaper(): PaperExportData | null {
  try {
    const raw = localStorage.getItem(LAST_CUSTOM_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PaperExportData> | null;
    if (!parsed || typeof parsed.title !== 'string' || !Array.isArray(parsed.questions) || !parsed.questions.length) return null;
    return {
      title: parsed.title,
      description: typeof parsed.description === 'string' ? parsed.description : undefined,
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : undefined,
      score: typeof parsed.score === 'number' ? parsed.score : undefined,
      questions: parsed.questions
        .filter((q): q is PaperExportQuestion => Boolean(q && typeof q === 'object' && typeof (q as PaperExportQuestion).id === 'string' && typeof (q as PaperExportQuestion).text === 'string'))
        .map((q) => ({
          id: q.id,
          text: q.text,
          options: Array.isArray(q.options) ? q.options.map((opt) => ({ label: String(opt?.label || '') })) : undefined,
          correct: typeof q.correct === 'number' ? q.correct : undefined,
        })),
    };
  } catch {
    return null;
  }
}

/** 生成导出文件名（不含扩展名）：去掉文件名里不能用的字符 */
export function paperExportFileName(title: string): string {
  const clean = String(title || '描述出题').replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, ' ').trim().slice(0, 28);
  return `${clean || '描述出题'}-试卷`;
}

/** 触发浏览器下载一个 Blob */
function downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** CSV 单元格转义：统一加双引号，内部双引号翻倍，避免题干里的逗号或换行破坏列 */
function csvCell(value: string): string {
  return `"${String(value ?? '').replace(/"/g, '""')}"`;
}

/** 导出 CSV：UTF-8 带 BOM，Excel / WPS 打开中文不乱码 */
export function exportPaperCsv(paper: PaperExportData, fileName: string): void {
  const header = ['题号', '题干', '选项A', '选项B', '选项C', '选项D', '正确答案', '你的答案', '是否正确'];
  const lines: string[] = [header.map(csvCell).join(',')];
  paper.questions.forEach((q, index) => {
    // 按 A–D 的顺序取四个选项文字
    const labels = LETTERS.map((_, idx) => q.options?.[idx]?.label || '');
    const correctIndex = typeof q.correct === 'number' && q.correct >= 1 && q.correct <= 4 ? q.correct - 1 : -1;
    const mineValue = paper.answers?.[q.id];
    const mineIndex = typeof mineValue === 'number' && mineValue >= 1 && mineValue <= 4 ? mineValue - 1 : -1;
    const correctLetter = correctIndex >= 0 ? LETTERS[correctIndex] : '';
    const mineLetter = mineIndex >= 0 ? LETTERS[mineIndex] : '';
    const judge = mineIndex >= 0 && correctIndex >= 0 ? (mineIndex === correctIndex ? '正确' : '错误') : '';
    const row = [String(index + 1), q.text, ...labels, correctLetter, mineLetter, judge];
    lines.push(row.map(csvCell).join(','));
  });
  const blob = new Blob([`\uFEFF${lines.join('\r\n')}`], { type: 'text/csv;charset=utf-8' });
  downloadBlob(blob, `${fileName}.csv`);
}

// A4 逻辑尺寸与页边距（缩放 2 倍导出，保证 PDF 里的中文清晰）
const W = A4.width;
const H = A4.height;
const SCALE = 2;
const MARGIN = 48;
const CONTENT_W = W - MARGIN * 2;
const BOTTOM_LIMIT = H - 52;

const COLORS = {
  bg: '#FBF8F1',
  ink: '#2B241C',
  inkSoft: '#5E5245',
  muted: '#8A7A67',
  line: '#D9CBB7',
  accent: '#A05E45',
};

const FONT_SANS = '"Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif';
const FONT_SERIF = '"KaiTi", "STKaiti", "Kaiti SC", "SimSun", serif';
const FONT_SMALL = `10px ${FONT_SANS}`;
const FONT_META = `10.5px ${FONT_SANS}`;
const FONT_TITLE = `700 25px ${FONT_SERIF}`;
const FONT_QUESTION = `600 12.5px ${FONT_SANS}`;
const FONT_OPTION = `11.5px ${FONT_SANS}`;
const FONT_OPTION_KEY = `700 11.5px ${FONT_SANS}`;
const FONT_ANSWER = `10px ${FONT_SANS}`;
const FONT_KEY_TITLE = `700 14px ${FONT_SERIF}`;

/** 按画布宽度逐字折行，兼容中文与长英文串 */
function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const out: string[] = [];
  String(text || '').split(/\n+/).forEach((paragraph) => {
    const chars = Array.from(paragraph);
    let line = '';
    chars.forEach((ch) => {
      const next = line + ch;
      if (line && ctx.measureText(next).width > maxWidth) {
        out.push(line);
        line = ch;
      } else {
        line = next;
      }
    });
    if (line) out.push(line);
  });
  return out.length ? out : [''];
}

interface PageState {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
}

/** 新建一页 A4 画布并铺上暖色纸底 */
function createPage(): PageState {
  const canvas = document.createElement('canvas');
  canvas.width = W * SCALE;
  canvas.height = H * SCALE;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('浏览器不支持画布导出');
  ctx.scale(SCALE, SCALE);
  ctx.fillStyle = COLORS.bg;
  ctx.fillRect(0, 0, W, H);
  ctx.textBaseline = 'top';
  return { canvas, ctx };
}

/** 画页眉：每页都有品牌与标题，首页额外显示大标题和题量；返回正文起始 y */
function drawHeader(ctx: CanvasRenderingContext2D, title: string, total: number, first: boolean): number {
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = COLORS.muted;
  ctx.font = FONT_SMALL;
  ctx.fillText('自画像 · 描述出题', MARGIN, 26);

  // 页眉右侧显示短标题，过长截断，避免压到左边文字
  ctx.textAlign = 'right';
  const shortTitle = title.length > 20 ? `${title.slice(0, 20)}…` : title;
  ctx.fillText(shortTitle, W - MARGIN, 26);

  ctx.strokeStyle = COLORS.line;
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(MARGIN, 40);
  ctx.lineTo(W - MARGIN, 40);
  ctx.stroke();

  if (!first) return 62;

  // 首页大标题最多显示两行
  ctx.textAlign = 'left';
  ctx.fillStyle = COLORS.ink;
  ctx.font = FONT_TITLE;
  const titleLines = wrapLines(ctx, title, CONTENT_W).slice(0, 2);
  let y = 68;
  titleLines.forEach((line) => {
    ctx.fillText(line, MARGIN, y);
    y += 33;
  });
  ctx.fillStyle = COLORS.muted;
  ctx.font = FONT_META;
  ctx.fillText(`共 ${total} 题 · 四选一单项选择`, MARGIN, y + 2);
  y += 22;
  ctx.fillStyle = COLORS.accent;
  ctx.fillRect(MARGIN, y, 46, 3);
  return y + 20;
}

interface QuestionLayout {
  qLines: string[];
  options: { letter: string; lines: string[] }[];
  rows: { maxLines: number }[];
  height: number;
}

/** 计算一道题在画布上占用的高度与折行结果 */
function layoutQuestion(ctx: CanvasRenderingContext2D, q: PaperExportQuestion, showAnswer: boolean): QuestionLayout {
  ctx.font = FONT_QUESTION;
  const qLines = wrapLines(ctx, q.text, CONTENT_W - 24);
  ctx.font = FONT_OPTION;
  const colW = (CONTENT_W - 24 - 12) / 2;
  const options = LETTERS.map((letter, idx) => ({
    letter,
    lines: wrapLines(ctx, q.options?.[idx]?.label || '', colW - 19),
  }));
  const rows = [[0, 1], [2, 3]].map((pair) => ({
    maxLines: Math.max(1, ...pair.map((idx) => options[idx].lines.length)),
  }));
  // 题干行高 19，选项行高 16.5，两行选项之间留 3px，作答结果行占 18px，题与题之间留 14px
  const optionHeight = rows[0].maxLines * 16.5 + 3 + rows[1].maxLines * 16.5;
  const answerHeight = showAnswer ? 18 : 0;
  return { qLines, options, rows, height: qLines.length * 19 + 6 + optionHeight + answerHeight + 14 };
}

/** 画一道题，返回下一题起始 y */
function drawQuestion(
  ctx: CanvasRenderingContext2D,
  layout: QuestionLayout,
  q: PaperExportQuestion,
  index: number,
  answers: Record<string, number> | undefined,
  showAnswer: boolean,
  top: number
): number {
  let y = top;
  // 题号固定在左侧，题干从右侧 24px 处开始
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = COLORS.accent;
  ctx.font = FONT_QUESTION;
  ctx.fillText(`${String(index + 1).padStart(2, '0')}.`, MARGIN, y + 1);

  ctx.fillStyle = COLORS.ink;
  layout.qLines.forEach((line, i) => ctx.fillText(line, MARGIN + 24, y + i * 19));
  y += layout.qLines.length * 19 + 6;

  const colW = (CONTENT_W - 24 - 12) / 2;
  // 选项按两列两行排布：A/B 一行，C/D 一行
  [0, 1].forEach((rowIdx) => {
    const rowTop = y;
    [0, 1].forEach((colIdx) => {
      const optIdx = rowIdx * 2 + colIdx;
      const opt = layout.options[optIdx];
      const x = MARGIN + 24 + colIdx * (colW + 12);
      opt.lines.forEach((line, li) => {
        if (li === 0) {
          ctx.font = FONT_OPTION_KEY;
          ctx.fillStyle = COLORS.accent;
          ctx.fillText(`${opt.letter}.`, x, rowTop);
        }
        ctx.font = FONT_OPTION;
        ctx.fillStyle = COLORS.inkSoft;
        ctx.fillText(line, x + 19, rowTop + li * 16.5);
      });
    });
    y += layout.rows[rowIdx].maxLines * 16.5 + (rowIdx === 0 ? 3 : 0);
  });

  // 已作答的试卷在选项下方标出你的答案、正确答案与对错
  if (showAnswer) {
    const correctIndex = typeof q.correct === 'number' && q.correct >= 1 && q.correct <= 4 ? q.correct - 1 : -1;
    const mineValue = answers?.[q.id];
    const mineIndex = typeof mineValue === 'number' && mineValue >= 1 && mineValue <= 4 ? mineValue - 1 : -1;
    const correctLetter = correctIndex >= 0 ? LETTERS[correctIndex] : '—';
    const mineLetter = mineIndex >= 0 ? LETTERS[mineIndex] : '未答';
    const isRight = mineIndex >= 0 && correctIndex >= 0 && mineIndex === correctIndex;
    ctx.fillStyle = mineIndex >= 0 && correctIndex >= 0 ? (isRight ? '#2F7A55' : '#B55338') : COLORS.muted;
    ctx.font = FONT_ANSWER;
    const judge = mineIndex >= 0 && correctIndex >= 0 ? `　${isRight ? '✓ 正确' : '✗ 错误'}` : '';
    ctx.fillText(`你的答案：${mineLetter}　正确答案：${correctLetter}${judge}`, MARGIN + 24, y + 2);
    y += 18;
  }

  return y + 14;
}

/** 把试卷排成若干 A4 页面画布 */
function renderPaperPages(paper: PaperExportData): PageState[] {
  const showAnswer = Boolean(paper.answers && Object.keys(paper.answers).length);
  const pages: PageState[] = [];
  let current = createPage();
  pages.push(current);
  let y = drawHeader(current.ctx, paper.title, paper.questions.length, true);

  // 当前页放不下时另起一页（续页页眉更紧凑）
  const ensureSpace = (need: number) => {
    if (y + need <= BOTTOM_LIMIT) return;
    current = createPage();
    pages.push(current);
    y = drawHeader(current.ctx, paper.title, paper.questions.length, false);
  };

  paper.questions.forEach((q, index) => {
    const layout = layoutQuestion(current.ctx, q, showAnswer);
    ensureSpace(layout.height);
    y = drawQuestion(current.ctx, layout, q, index, paper.answers, showAnswer, y);
  });

  // 文末附参考答案：每行 10 题，按列对齐；整块一起换页，避免标题落在上一页、答案孤零零跑到下一页
  const perRow = 10;
  const keyRows = Math.ceil(paper.questions.length / perRow);
  ensureSpace(36 + keyRows * 20 + 8);
  current.ctx.fillStyle = COLORS.ink;
  current.ctx.font = FONT_KEY_TITLE;
  current.ctx.textAlign = 'left';
  current.ctx.fillText('参考答案', MARGIN, y);
  y += 28;
  current.ctx.strokeStyle = COLORS.line;
  current.ctx.lineWidth = 0.7;
  current.ctx.beginPath();
  current.ctx.moveTo(MARGIN, y - 5);
  current.ctx.lineTo(W - MARGIN, y - 5);
  current.ctx.stroke();

  const cellW = CONTENT_W / perRow;
  for (let start = 0; start < paper.questions.length; start += perRow) {
    ensureSpace(20);
    for (let i = 0; i < perRow && start + i < paper.questions.length; i += 1) {
      const q = paper.questions[start + i];
      const correctIndex = typeof q.correct === 'number' && q.correct >= 1 && q.correct <= 4 ? q.correct - 1 : -1;
      current.ctx.font = FONT_ANSWER;
      current.ctx.fillStyle = COLORS.inkSoft;
      current.ctx.fillText(`${start + i + 1}. ${correctIndex >= 0 ? LETTERS[correctIndex] : '—'}`, MARGIN + i * cellW, y);
    }
    y += 20;
  }

  // 所有页面完成后统一画页脚页码
  pages.forEach((page, index) => {
    const ctx = page.ctx;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = COLORS.muted;
    ctx.font = FONT_SMALL;
    ctx.fillText(`第 ${index + 1} / ${pages.length} 页`, W / 2, H - 28);
  });
  return pages;
}

/** 把画布转成 JPEG 字节，供极简 PDF 组装器使用 */
function canvasToJpeg(canvas: HTMLCanvasElement): Promise<PdfPageImage> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('生成试卷 PDF 图片失败，请重试。'));
        return;
      }
      blob.arrayBuffer().then((buffer) => {
        resolve({ bytes: new Uint8Array(buffer), width: canvas.width, height: canvas.height });
      }).catch(reject);
    }, 'image/jpeg', 0.92);
  });
}

/** 导出 A4 试卷 PDF：支持多页分页、文末参考答案 */
export async function exportPaperPdf(paper: PaperExportData, fileName: string): Promise<void> {
  if (!paper.questions.length) throw new Error('这张卷还没有题目，无法导出。');
  const pages = renderPaperPages(paper);
  const images: PdfPageImage[] = [];
  for (const page of pages) images.push(await canvasToJpeg(page.canvas));
  const pdf = buildPdf(images, A4.width, A4.height);
  downloadBlob(new Blob([pdf.bytes.slice()], { type: 'application/pdf' }), `${fileName}.pdf`);
}
