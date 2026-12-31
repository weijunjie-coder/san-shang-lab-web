import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Save } from 'lucide-react';
import { FocusShell } from '../components/Layout';
import { ProgressBar } from '../components/UI';
import {
  ASSESSMENT_BANKS,
  getAssessment,
  getQuotient,
  pickQuestions,
  nextSetIndex,
  QUOTIENT_BANKS,
  quotientBankKey,
  quotientVariantOf,
} from '../lib/data';
import { createId } from '../lib/helpers';
import { paletteStyle, quizPaletteAt } from '../lib/quizPalette';
import { computeAssessmentResult, computeQuotientResult } from '../lib/scoring';
import { clearDraft, getDraft, saveDraft, useApp } from '../lib/storage';
import type { AssessmentRecord, Question, QuizDraft, Tier } from '../lib/types';

const LIKERT_LABELS = ['很不符合', '不太符合', '一般', '比较符合', '非常符合'];

function groupLabel(q: Question, draft: QuizDraft): string {
  if (q.axis) {
    const ai = draft.kind === 'assess' ? getAssessment(draft.id)?.intro.axes.find((a) => a.axis === q.axis) : null;
    return ai ? `${ai.leftName} / ${ai.rightName}` : q.axis;
  }
  if (q.sub) {
    if (draft.kind === 'quotient') return getQuotient(draft.id)?.subs.find((s) => s.key === q.sub)?.name || '自我描述';
    return '';
  }
  if (q.trait) return getAssessment(draft.id)?.traits.find((t) => t.key === q.trait)?.name || '';
  return '日常状态';
}

export default function Quiz() {
  const params = useParams<{ kind: 'quotient' | 'assess'; id: string }>();
  const navigate = useNavigate();
  const { state, addAssessment } = useApp();
  const kind = params.kind === 'quotient' ? 'quotient' : 'assess';
  const id = params.id || '';
  // 商值测评升级为专业方法题库后使用 v2 草稿键，避免加载到旧版 Likert 草稿导致维度不匹配
  const key = kind === 'quotient' ? `${kind}:${id}:v2` : `${kind}:${id}`;
  const meta = kind === 'quotient' ? getQuotient(id) : getAssessment(id);
  const [draft, setDraft] = useState<QuizDraft | null>(() => getDraft(key));
  const submitted = useRef(false);
  // 作答后自动跳转到下一题的延时器，手动跳题或离开页面时要清掉，避免误跳
  const advanceTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (advanceTimer.current) window.clearTimeout(advanceTimer.current);
  }, []);

  useEffect(() => {
    if (draft || !meta) return;
    const tier: Tier = 'basic';
    const variant = kind === 'quotient' ? quotientVariantOf(id, getQuotient(id)?.variants?.[0]?.key) : undefined;
    // 每次从三套平行题里取与上次不同的一套，避免连续两次做到同一套；版本题库独立轮换
    const cycleScope = variant ? `${id}:${variant.key}` : undefined;
    const setIndex = nextSetIndex(kind, id, 3, cycleScope);
    const bankKey = kind === 'quotient' ? quotientBankKey(id, variant?.key) : undefined;
    const questions = pickQuestions(kind, id, tier, setIndex, bankKey).questions;
    const next: QuizDraft = {
      key,
      kind,
      id,
      tier,
      variantKey: variant?.key,
      bankKey,
      setIndex,
      questions,
      answers: {},
      index: 0,
      startedAt: Date.now(),
    };
    saveDraft(next);
    setDraft(next);
  }, [draft, id, key, kind, meta]);

  const current = draft?.questions[draft.index];
  const currentAnswer = current && draft ? draft.answers[current.id] : undefined;
  const total = draft?.questions.length || 0;
  const answeredCount = draft ? Object.keys(draft.answers).length : 0;
  const isLast = draft ? draft.index === total - 1 : false;
  const currentIndex = draft?.index ?? 0;
  const minutesLeft = Math.max(1, Math.ceil((total - currentIndex) * 0.25));

  const clearAdvance = () => {
    if (advanceTimer.current) {
      window.clearTimeout(advanceTimer.current);
      advanceTimer.current = null;
    }
  };

  const updateDraft = (next: QuizDraft) => {
    setDraft(next);
    saveDraft(next);
  };

  const selectAnswer = (value: number) => {
    if (!draft || !current || submitted.current) return;
    const fromIndex = draft.index;
    const nextDraft = { ...draft, answers: { ...draft.answers, [current.id]: value } };
    updateDraft(nextDraft);
    // 选中后短暂停留让人看清选中状态，再自动进入下一题；最后一题留给用户手动提交
    clearAdvance();
    if (fromIndex < draft.questions.length - 1) {
      advanceTimer.current = window.setTimeout(() => {
        advanceTimer.current = null;
        setDraft((prev) => {
          if (!prev || prev.index !== fromIndex) return prev;
          const moved = { ...prev, index: Math.min(prev.questions.length - 1, fromIndex + 1) };
          saveDraft(moved);
          return moved;
        });
      }, 280);
    }
  };

  const goTo = (index: number) => {
    if (!draft) return;
    clearAdvance();
    const safe = Math.max(0, Math.min(draft.questions.length - 1, index));
    updateDraft({ ...draft, index: safe });
  };

  const submit = () => {
    if (!draft || !meta || submitted.current) return;
    const unanswered = draft.questions.filter((q) => typeof draft.answers[q.id] !== 'number');
    if (unanswered.length) {
      const firstIndex = draft.questions.findIndex((q) => typeof draft.answers[q.id] !== 'number');
      goTo(firstIndex);
      return;
    }
    clearAdvance();
    submitted.current = true;
    let result;
    if (kind === 'quotient') {
      result = computeQuotientResult(getQuotient(id)!, draft.questions, draft.answers, draft.variantKey);
    } else {
      result = computeAssessmentResult(getAssessment(id)!, draft.questions, draft.answers);
    }
    const record: AssessmentRecord = {
      id: createId('assess'),
      type: 'assessment',
      kind,
      assessmentId: id,
      name: meta.name,
      code: meta.code,
      section: kind === 'quotient' ? 'quotient' : getAssessment(id)!.section,
      ts: Date.now(),
      tier: draft.tier,
      setIndex: draft.setIndex,
      answers: draft.answers,
      result,
    };
    addAssessment(record);
    clearDraft(key);
    navigate(`/result/${record.id}`, { replace: true });
  };

  const next = () => {
    if (!draft || !currentAnswer) return;
    if (isLast) submit();
    else goTo(draft.index + 1);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!draft || !current || e.metaKey || e.ctrlKey || e.altKey) return;
      const number = Number(e.key);
      if (number >= 1 && number <= (current.options ? current.options.length : 5)) {
        e.preventDefault();
        selectAnswer(number);
        return;
      }
      if (e.key === 'Enter' && currentAnswer) {
        e.preventDefault();
        next();
      }
      if (e.key === 'ArrowLeft') goTo(draft.index - 1);
      if (e.key === 'ArrowRight' && currentAnswer) goTo(draft.index + 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const title = meta?.name || '测评';
  const back = () => navigate(`/assess/${kind}/${id}`);

  if (!meta) {
    return (
      <FocusShell title="测评">
        <div className="not-found"><h1>没有找到这项测评</h1><button className="btn btn-primary" onClick={() => navigate('/assess')}>回到测评</button></div>
      </FocusShell>
    );
  }
  if (!draft || !current) {
    return (
      <FocusShell title={title} onClose={back}>
        <div className="loading-panel">正在准备题目…</div>
      </FocusShell>
    );
  }

  const qIndex = draft?.index ?? 0;
  const group = current ? groupLabel(current, draft!) : '';
  // 当前主题是否为深色：跟随设置里的浅色/深色/跟随系统，用于选择对应的动态配色
  const isDark = state.settings.theme === 'dark'
    || (state.settings.theme === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  // 每 10 题换一组页面主色：由当前题号与深浅主题计算整页配色变量
  const palette = quizPaletteAt(qIndex, isDark);

  // 版本名优先（如 WAIS 成人版），其余测评仍显示精简/详尽档位
  const versionLabel = quotientVariantOf(id, draft?.variantKey)?.name
    || (draft?.tier === 'detail' ? '详尽版' : '精简版');
  return (
    <FocusShell title={title} eyebrow={versionLabel} onClose={back} className="quiz-theme-shell" style={paletteStyle(palette) as React.CSSProperties}>
      <div className="quiz-page">
        <div className="quiz-progress-row">
          <span className="quiz-count"><strong>{String(qIndex + 1).padStart(2, '0')}</strong><i>/ {String(total).padStart(2, '0')}</i></span>
          <div className="quiz-progress">
            <ProgressBar value={((qIndex + 1) / total) * 100} color={palette.groupDeep} />
          </div>
          <span className="quiz-time">约剩 {minutesLeft} 分钟</span>
        </div>

        <div className="quiz-layout">
          <main className="quiz-card">
            <div className="quiz-watermark" aria-hidden="true">{String(qIndex + 1).padStart(2, '0')}</div>
            {group && <p className="quiz-group">{group}</p>}
            <h1 className="quiz-question">{current.text}</h1>

            {current.options ? (
              <div className="binary-options" role="group" aria-label="选择最符合的一项">
                {current.options.map((opt, i) => (
                  <button
                    key={opt.value}
                    className={`binary-option ${currentAnswer === i + 1 ? 'is-selected' : ''}`}
                    onClick={() => selectAnswer(i + 1)}
                    aria-pressed={currentAnswer === i + 1}
                  >
                    <span className="binary-key">{i + 1}</span>
                    <span>{opt.label}</span>
                    <span className="binary-check">{currentAnswer === i + 1 && <Check size={18} />}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="likert-options" role="group" aria-label="选择符合程度">
                {LIKERT_LABELS.map((label, i) => {
                  const value = i + 1;
                  const selected = currentAnswer === value;
                  return (
                    <button
                      key={label}
                      className={`likert-option ${selected ? 'is-selected' : ''}`}
                      onClick={() => selectAnswer(value)}
                      aria-pressed={selected}
                    >
                      <span className="likert-number">{value}</span>
                      <span className="likert-label">{label}</span>
                      <span className="likert-radio">{selected && <span />}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="quiz-actions">
              <button className="btn btn-ghost" onClick={() => goTo(draft.index - 1)} disabled={draft.index === 0}>
                <ArrowLeft size={17} /> 上一题
              </button>
              <button className="btn btn-primary" onClick={next} disabled={!currentAnswer}>
                {isLast ? '提交并查看结果' : '下一题'} {isLast ? <CheckCircle2 size={17} /> : <ArrowRight size={17} />}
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
                const answered = typeof draft.answers[q.id] === 'number';
                return (
                  <button
                    key={q.id}
                    className={`${i === draft.index ? 'is-current' : ''} ${answered ? 'is-answered' : ''}`}
                    onClick={() => goTo(i)}
                    aria-label={`第 ${i + 1} 题${answered ? '，已答' : '，未答'}`}
                    aria-current={i === draft.index ? 'step' : undefined}
                  >
                    {answered ? <Check size={13} /> : i + 1}
                  </button>
                );
              })}
            </div>
            <div className="sheet-legend">
              <span><i className="is-current" /> 当前</span>
              <span><i className="is-answered" /> 已答</span>
            </div>
          </aside>
        </div>
      </div>
    </FocusShell>
  );
}
