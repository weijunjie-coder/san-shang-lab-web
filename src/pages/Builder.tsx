import { useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  BookOpenText,
  BriefcaseBusiness,
  HeartHandshake,
  Layers3,
  LoaderCircle,
  Minus,
  PenLine,
  Plus,
  Shuffle,
  Sparkles,
  Sprout,
} from 'lucide-react';
import { PageIntro } from '../components/Layout';
import PaperExportButtons from '../components/PaperExportButtons';
import { AiError, generateCustomPaper } from '../lib/ai';
import { isModelReady, useModelConfig } from '../lib/modelConfig';
import { PAPER_SCOPES, PAPER_SECTIONS, createPaperDraft, paperScopeName, poolCount, readPaperDraft, savePaperDraft, type PaperScope } from '../lib/paper';
import { paperExportFileName, readLastCustomPaper, saveLastCustomPaper } from '../lib/paperExport';
import type { PaperDraft, SectionKey } from '../lib/types';

const SCOPE_ICONS = {
  all: Layers3,
  quotient: Sprout,
  career: BriefcaseBusiness,
  study: BookOpenText,
  social: HeartHandshake,
} as const;

const COUNT_PRESETS = [5, 10, 20, 30];

const SCOPE_COLORS: Record<PaperScope, string> = {
  all: '#a05e45',
  quotient: '#287e5d',
  career: '#426fa9',
  study: '#b87328',
  social: '#7756b3',
};

// 描述出题里识别「30道题」「三十题」这类题量写法用到的中文数字映射
const CN_NUMBERS: Record<string, number> = {
  一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10,
};

/** 把阿拉伯数字或简单中文数字（如 15、三十、二十五）转成数字；无法识别时返回 null。 */
function parseNumberText(raw: string): number | null {
  if (/^\d+$/.test(raw)) return Number(raw);
  // 只有「十」时代表 10
  if (raw === '十') return 10;
  // 含「十」的写法：十位在前、个位在后（如 二十五 → 2×10+5）
  if (raw.includes('十')) {
    const [tensText, onesText] = raw.split('十');
    const tens = tensText ? CN_NUMBERS[tensText] : 1;
    const ones = onesText ? CN_NUMBERS[onesText] : 0;
    if (tens === undefined || ones === undefined) return null;
    return tens * 10 + ones;
  }
  return CN_NUMBERS[raw] ?? null;
}

/** 从描述里提取题量（支持 1–50 题），提取不到就返回 null，沿用 02 里的题量。 */
function countFromDescription(text: string): number | null {
  const match = text.match(/([0-9]{1,2}|[一二两三四五六七八九十]{1,3})\s*(?:道|个)?\s*题/);
  if (!match) return null;
  const parsed = parseNumberText(match[1]);
  if (!parsed || parsed < 1 || parsed > 50) return null;
  return parsed;
}

export default function Builder() {
  const navigate = useNavigate();
  const modelConfig = useModelConfig();
  const modelReady = isModelReady(modelConfig);
  const [scopes, setScopes] = useState<SectionKey[]>(PAPER_SECTIONS);
  const [count, setCount] = useState(10);
  const [draft, setDraft] = useState(() => readPaperDraft());
  const [description, setDescription] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiProgress, setAiProgress] = useState(0);
  const [aiError, setAiError] = useState('');
  // 最近一次生成的描述出题试卷：用于在 03 卡片里保留 CSV / PDF 导出入口
  const [lastCustom, setLastCustom] = useState(() => readLastCustomPaper());
  const countInput = useRef<HTMLInputElement>(null);
  const available = poolCount(scopes);
  const safeCount = Math.max(1, Math.min(50, available, count || 1));
  const aiCount = Math.max(1, Math.min(50, count || 10));
  const minutes = Math.max(2, Math.ceil(safeCount * 0.25));
  const allSelected = scopes.length === PAPER_SECTIONS.length;
  const single = scopes.length === 1 ? PAPER_SCOPES.find((s) => s.key === scopes[0])! : null;
  const summaryKey: PaperScope = single ? single.key : 'all';
  const DraftIcon = SCOPE_ICONS[summaryKey];
  const summaryName = paperScopeName(scopes);

  const changeCount = (next: number) => setCount(Math.max(1, Math.min(50, next)));
  const toggleScope = (key: PaperScope) => {
    if (key === 'all') {
      setScopes(PAPER_SECTIONS);
      return;
    }
    setScopes((prev) => (prev.includes(key) ? (prev.length > 1 ? prev.filter((k) => k !== key) : prev) : [...prev, key]));
  };
  const start = () => {
    const fresh = createPaperDraft(scopes, safeCount);
    savePaperDraft(fresh);
    navigate('/paper-run');
  };
  /** 描述变化时同步更新 02 题量；如果描述里写了「30道题」，题量选择也跟着变成 30。 */
  const changeDescription = (value: string) => {
    setDescription(value);
    if (aiError) setAiError('');
    const hinted = countFromDescription(value);
    if (hinted) setCount(hinted);
  };
  /** 调用智能生成描述出题试卷，保存草稿后直接进入答题页。 */
  const startCustomPaper = async () => {
    const promptText = description.trim();
    if (!promptText || aiLoading || !modelReady) return;
    setAiLoading(true);
    setAiProgress(0);
    setAiError('');
    const target = aiCount;
    try {
      const result = await generateCustomPaper(promptText, target, modelConfig, (done, total) => {
        setAiProgress(total ? done / total : 0);
      });
      const title = (result.title || promptText.slice(0, 12)).slice(0, 20);
      // 保存最近一次生成的试卷，回到自主出题页仍可导出 CSV / PDF
      const latestPaper = {
        title,
        description: promptText,
        questions: result.questions.map((q) => ({ id: q.id, text: q.text, options: q.options, correct: q.correct })),
        answers: {},
      };
      saveLastCustomPaper(latestPaper);
      setLastCustom(latestPaper);
      // 把智能生成的题目包装成统一草稿结构，答题和判分沿用现有流程
      const customDraft: PaperDraft = {
        title,
        mode: 'custom',
        description: promptText,
        questions: result.questions.map((q) => ({
          ...q,
          source: 'custom' as const,
          sourceKey: 'custom',
          sourceName: title,
          sourceSection: 'study' as const,
          sourceMode: 'custom' as const,
        })),
        answers: {},
        index: 0,
        startedAt: Date.now(),
      };
      savePaperDraft(customDraft);
      navigate('/paper-run');
    } catch (err) {
      // 智能服务报错时保留当前输入，用户可以直接重试
      const message = err instanceof AiError || err instanceof Error ? err.message : '生成失败，请稍后再试';
      setAiError(message || '生成失败，请稍后再试');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="builder-page page-enter">
      <PageIntro
        title="自主出题"
        action={<Link to="/assess" className="btn btn-ghost btn-sm">回到测评 <ArrowRight size={16} /></Link>}
      />

      {draft && (
        <div className="paper-resume-banner">
          <span className="resume-icon"><PenLine size={20} /></span>
          <div><strong>上次的卷还没做完</strong><span>{draft.title} · 已答 {Object.keys(draft.answers).length} / {draft.questions.length} 题</span></div>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/paper-run')}>继续答题 <ArrowRight size={16} /></button>
        </div>
      )}

      <div className="builder-layout">
        <div className="builder-main">
          <section className="paper-card builder-step">
            <div className="builder-step-head"><span>01</span><div><h2>选择范围</h2></div></div>
            <div className="scope-grid">
              {PAPER_SCOPES.map((item) => {
                const Icon = SCOPE_ICONS[item.key];
                const active = item.key === 'all' ? allSelected : scopes.includes(item.key);
                return (
                  <button
                    key={item.key}
                    className={`scope-option ${active ? 'is-active' : ''}`}
                    style={{ '--scope-color': SCOPE_COLORS[item.key] } as CSSProperties}
                    onClick={() => toggleScope(item.key)}
                    aria-pressed={active}
                  >
                    <span className="scope-check">{active && <Sparkles size={13} />}</span>
                    <span className="scope-icon"><Icon size={22} strokeWidth={1.7} /></span>
                    <span className="scope-copy"><strong>{item.name}</strong><small>{item.sub}</small></span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="paper-card builder-step">
            <div className="builder-step-head"><span>02</span><div><h2>定题量</h2></div></div>
            <div className="count-controls">
              <div className="count-stepper">
                <button onClick={() => changeCount(safeCount - 1)} aria-label="少一题" disabled={safeCount <= 1}><Minus size={19} /></button>
                <div><input
                  ref={countInput}
                  type="number"
                  min={1}
                  max={Math.min(50, available)}
                  value={count}
                  onChange={(e) => changeCount(Number(e.target.value) || 1)}
                  onBlur={() => setCount(safeCount)}
                  aria-label="题目数量"
                /><span>题</span></div>
                <button onClick={() => changeCount(safeCount + 1)} aria-label="多一题" disabled={safeCount >= Math.min(50, available)}><Plus size={19} /></button>
              </div>
              <div className="count-presets">
                {COUNT_PRESETS.map((n) => (
                  <button key={n} className={safeCount === n ? 'is-active' : ''} onClick={() => changeCount(n)}>{n} 题</button>
                ))}
                <button
                  className={COUNT_PRESETS.includes(safeCount) ? '' : 'is-active'}
                  onClick={() => {
                    countInput.current?.focus();
                    countInput.current?.select();
                  }}
                >自定</button>
              </div>
            </div>
            <div className="pool-line"><Shuffle size={14} /> 当前题库 {available} 道 · 随机抽取</div>
          </section>

          <section className="paper-card builder-step builder-ai-step">
            <div className="builder-step-head"><span>03</span><div><h2>描述出题</h2></div></div>
            <textarea
              id="builder-ai-description"
              className="builder-ai-input"
              value={description}
              onChange={(e) => changeDescription(e.target.value)}
              placeholder="例：帮我出一套测员工姓名的 30 道题"
              rows={2}
              maxLength={200}
              disabled={aiLoading}
              aria-label="描述出题需求"
            />
            <div className="builder-ai-foot">
              {!modelReady && (
                <Link to="/model" className="text-link builder-ai-config">去配置模型 <ArrowRight size={14} /></Link>
              )}
              {lastCustom && (
                <PaperExportButtons paper={lastCustom} fileName={paperExportFileName(lastCustom.title)} />
              )}
              <button
                type="button"
                className="btn btn-ai builder-ai-submit"
                onClick={startCustomPaper}
                disabled={aiLoading || !modelReady || !description.trim()}
              >
                {aiLoading ? <LoaderCircle size={17} className="spin" /> : <Sparkles size={17} />}
                {aiLoading ? `正在出题 ${Math.round(aiProgress * 100)}%` : '智能组卷'}
              </button>
            </div>
            {aiError && (
              <p className="builder-ai-error" role="alert"><AlertCircle size={14} /> {aiError}</p>
            )}
          </section>
        </div>

        <aside className="builder-summary-wrap">
          <section className="paper-card builder-summary" style={{ '--scope-color': SCOPE_COLORS[summaryKey] } as CSSProperties}>
            <p className="section-kicker"><Sparkles size={15} /> 这张卷</p>
            <div className="summary-scope-icon"><DraftIcon size={27} strokeWidth={1.6} /></div>
            <h2>{summaryName}</h2>
            <div className="builder-summary-count"><strong>{safeCount}</strong><span>道题</span></div>
            <div className="builder-summary-meta"><span>约 {minutes} 分钟</span></div>
            <button className="btn btn-primary btn-wide" onClick={start}>开始组卷 <ArrowRight size={17} /></button>
          </section>
        </aside>
      </div>
    </div>
  );
}
