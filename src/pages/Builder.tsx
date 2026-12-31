import { useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpenText,
  BriefcaseBusiness,
  HeartHandshake,
  Layers3,
  Minus,
  PenLine,
  Plus,
  Shuffle,
  Sparkles,
  Sprout,
} from 'lucide-react';
import { PageIntro } from '../components/Layout';
import { PAPER_SCOPES, PAPER_SECTIONS, createPaperDraft, paperScopeName, poolCount, readPaperDraft, savePaperDraft, type PaperScope } from '../lib/paper';
import type { SectionKey } from '../lib/types';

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

export default function Builder() {
  const navigate = useNavigate();
  const [scopes, setScopes] = useState<SectionKey[]>(PAPER_SECTIONS);
  const [count, setCount] = useState(10);
  const [draft, setDraft] = useState(() => readPaperDraft());
  const countInput = useRef<HTMLInputElement>(null);
  const available = poolCount(scopes);
  const safeCount = Math.max(1, Math.min(50, available, count || 1));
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
