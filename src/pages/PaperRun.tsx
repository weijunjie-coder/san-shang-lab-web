import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Info, Save } from 'lucide-react';
import { FocusShell } from '../components/Layout';
import PaperExportButtons from '../components/PaperExportButtons';
import { ProgressBar } from '../components/UI';
import { createId } from '../lib/helpers';
import { paperExportFileName } from '../lib/paperExport';
import { paletteStyle, quizPaletteAt } from '../lib/quizPalette';
import { clearPaperDraft, evaluatePaperDraft, readPaperDraft, savePaperDraft } from '../lib/paper';
import { useApp } from '../lib/storage';
import type { PaperDraft, PaperRecord } from '../lib/types';

const LIKERT = ['很不符合', '不太符合', '一般', '比较符合', '非常符合'];

export default function PaperRun() {
  const navigate = useNavigate();
  const { state, addPaper } = useApp();
  const [draft, setDraft] = useState<PaperDraft | null>(() => readPaperDraft());
  const submitted = useRef(false);
  // 选中选项后自动跳下一题的延时器，离开页面时清理，避免组件卸载后仍改状态
  const advanceTimer = useRef<number | null>(null);
  useEffect(() => () => {
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
  }, []);

  if (!draft) {
    return (
      <FocusShell title="自主出题" onClose={() => navigate('/builder')}>
        <div className="not-found">
          <div className="not-found-art"><ArrowLeft size={34} /></div>
          <h1>还没有正在做的练习卷</h1>
          <button className="btn btn-primary" onClick={() => navigate('/builder')}>去组一张卷</button>
        </div>
      </FocusShell>
    );
  }

  const current = draft.questions[draft.index] || draft.questions[0];
  const total = draft.questions.length;
  const answer = draft.answers[current.id];
  const answeredCount = Object.keys(draft.answers).length;
  const isLast = draft.index === total - 1;
  const minutesLeft = Math.max(1, Math.ceil(((total - draft.index) * 0.25)));

  const clearAdvance = () => {
    if (advanceTimer.current) {
      window.clearTimeout(advanceTimer.current);
      advanceTimer.current = null;
    }
  };

  const update = (next: PaperDraft) => {
    setDraft(next);
    savePaperDraft(next);
  };

  const selectAnswer = (value: number) => {
    if (submitted.current) return;
    const fromIndex = draft.index;
    update({ ...draft, answers: { ...draft.answers, [current.id]: value } });
    // 选中后自动进入下一题；最后一题停住，由用户点击生成画像
    clearAdvance();
    if (fromIndex < total - 1) {
      advanceTimer.current = window.setTimeout(() => {
        advanceTimer.current = null;
        setDraft((prev) => {
          if (!prev || prev.index !== fromIndex) return prev;
          const moved = { ...prev, index: Math.min(prev.questions.length - 1, fromIndex + 1) };
          savePaperDraft(moved);
          return moved;
        });
      }, 280);
    }
  };

  const goTo = (index: number) => {
    clearAdvance();
    update({ ...draft, index: Math.max(0, Math.min(total - 1, index)) });
  };

  const submit = () => {
    if (submitted.current) return;
    const missing = draft.questions.find((q) => typeof draft.answers[q.id] !== 'number');
    if (missing) {
      goTo(draft.questions.findIndex((q) => q.id === missing.id));
      return;
    }
    clearAdvance();
    submitted.current = true;
    const evaluated = evaluatePaperDraft(draft);
    const record: PaperRecord = {
      id: createId('paper'),
      type: 'paper',
      ts: Date.now(),
      title: draft.title,
      count: evaluated.count,
      highlights: evaluated.highlights,
      summary: evaluated.summary,
      // 自定义卷额外保存判分信息，结果页和导出报告据此显示分数
      mode: evaluated.mode || draft.mode,
      score: evaluated.score,
      correctCount: evaluated.correctCount,
      description: draft.description,
      // 自定义卷保存题目和作答，结果页可导出带对错标记的试卷
      questions: draft.mode === 'custom' ? draft.questions : undefined,
      answers: draft.mode === 'custom' ? draft.answers : undefined,
    };
    addPaper(record);
    clearPaperDraft();
    navigate(`/paper-result/${record.id}`, { replace: true });
  };

  const next = () => {
    if (!answer) return;
    if (isLast) submit();
    else goTo(draft.index + 1);
  };

  // 与正式测评答题页共用同一套动态配色：每 10 题切换一次页面主色
  const isDark = state.settings.theme === 'dark'
    || (state.settings.theme === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  const palette = quizPaletteAt(draft.index, isDark);

  return (
    <FocusShell title={draft.mode === 'custom' ? '描述出题' : '自主练习卷'} eyebrow={`${answeredCount} / ${total} 已答`} onClose={() => navigate('/builder')} className="quiz-theme-shell" style={paletteStyle(palette) as React.CSSProperties}>
      <div className="quiz-page paper-run-page">
        <div className="quiz-progress-row">
          <span className="quiz-count"><strong>{String(draft.index + 1).padStart(2, '0')}</strong><i>/ {String(total).padStart(2, '0')}</i></span>
          <div className="quiz-progress"><ProgressBar value={((draft.index + 1) / total) * 100} color={palette.groupDeep} /></div>
          <span className="quiz-time">约剩 {minutesLeft} 分钟</span>
        </div>

        {/* 描述出题生成的自定义卷：答题前就可以导出 CSV 或 A4 试卷 PDF */}
        {draft.mode === 'custom' && (
          <div className="paper-run-toolbar">
            <PaperExportButtons
              paper={{ title: draft.title, description: draft.description, questions: draft.questions, answers: draft.answers }}
              fileName={paperExportFileName(draft.title)}
            />
          </div>
        )}

        <div className="quiz-layout">
          <main className="quiz-card paper-quiz-card">
            <div className="quiz-watermark" aria-hidden="true">{String(draft.index + 1).padStart(2, '0')}</div>
            <p className="quiz-group">{current.sourceName}</p>
            <h1 className="quiz-question">{current.text}</h1>

            {current.options ? (
              <div className="binary-options" role="group" aria-label="选择更符合的一项">
                {current.options.map((opt, i) => (
                  <button key={opt.value} className={`binary-option ${answer === i + 1 ? 'is-selected' : ''}`} onClick={() => selectAnswer(i + 1)} aria-pressed={answer === i + 1}>
                    <span className="binary-key">{i + 1}</span>
                    <span>{opt.label}</span>
                    <span className="binary-check">{answer === i + 1 && <Check size={18} />}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="likert-options" role="group" aria-label="选择符合程度">
                {LIKERT.map((label, i) => {
                  const value = i + 1;
                  const selected = answer === value;
                  return (
                    <button key={label} className={`likert-option ${selected ? 'is-selected' : ''}`} onClick={() => selectAnswer(value)} aria-pressed={selected}>
                      <span className="likert-number">{value}</span>
                      <span className="likert-label">{label}</span>
                      <span className="likert-radio">{selected && <span />}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="quiz-actions">
              <button className="btn btn-ghost" onClick={() => goTo(draft.index - 1)} disabled={draft.index === 0}><ArrowLeft size={17} /> 上一题</button>
              <button className="btn btn-primary" onClick={next} disabled={!answer}>
                {isLast ? (draft.mode === 'custom' ? '查看得分' : '生成我的画像') : '下一题'} {isLast ? <CheckCircle2 size={17} /> : <ArrowRight size={17} />}
              </button>
            </div>
            <p className="quiz-save-state"><Save size={13} /> 已自动保存</p>
          </main>

          <aside className="answer-sheet">
            <header className="answer-sheet-head">
              <div><p className="section-kicker">答题卡</p><h2>{answeredCount}<span> / {total}</span></h2></div>
              <span className="sheet-ring">{Math.round((answeredCount / total) * 100)}%</span>
            </header>
            <div className="sheet-grid" role="group" aria-label="题目导航">
              {draft.questions.map((q, i) => {
                const done = typeof draft.answers[q.id] === 'number';
                return (
                  <button key={q.id} className={`${i === draft.index ? 'is-current' : ''} ${done ? 'is-answered' : ''}`} onClick={() => goTo(i)} aria-label={`第 ${i + 1} 题${done ? '，已答' : '，未答'}`} aria-current={i === draft.index ? 'step' : undefined}>
                    {done ? <Check size={13} /> : i + 1}
                  </button>
                );
              })}
            </div>
            <div className="sheet-legend"><span><i className="is-current" /> 当前</span><span><i className="is-answered" /> 已答</span></div>
            <p className="sheet-note"><Info size={13} /> 关掉页面后，已答的题目会留在这里</p>
          </aside>
        </div>
      </div>
    </FocusShell>
  );
}
