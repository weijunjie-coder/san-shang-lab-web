import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, Clock3, History, ListChecks, LoaderCircle, Microscope, RotateCcw, Sparkles } from 'lucide-react';
import { AiError, generateAiQuestions } from '../lib/ai';
import AssessmentGlyph from '../components/AssessmentGlyph';
import { getAssessment, getQuotient, nextSetIndex, pickQuestions, planCount, QUOTIENT_BANKS, quotientBankKey, SECTION_MAP } from '../lib/data';
// 性格与职业板块（大五人格 / DISC / 霍兰德）的图鉴入口配置
import { getCareerAtlas } from '../data/career-atlas';
import { displayRecordValue, formatTime } from '../lib/helpers';
import { isModelReady, useModelConfig } from '../lib/modelConfig';
import { clearDraft, getDraft, saveDraft, useApp } from '../lib/storage';
import type { AssessmentRecord, QuizDraft, SectionKey, Tier } from '../lib/types';

function estimateMinutes(count: number): number {
  return Math.max(2, Math.ceil(count * 0.25));
}

export default function AssessmentDetail() {
  const { kind, id } = useParams<{ kind: 'quotient' | 'assess'; id: string }>();
  const navigate = useNavigate();
  const { state } = useApp();
  const draftKey = kind && id ? (kind === 'quotient' ? `${kind}:${id}:v2` : `${kind}:${id}`) : '';
  // 商值默认详尽版，直接覆盖整套题（专业扩展卷 32 题）；其他测评默认精简档
  const [tier, setTier] = useState<Tier>(() => (draftKey ? getDraft(draftKey)?.tier || (kind === 'quotient' ? 'detail' : 'basic') : 'basic'));
  const [draft, setDraft] = useState<QuizDraft | null>(() => (draftKey ? getDraft(draftKey) : null));
  const modelConfig = useModelConfig();
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiError, setAiError] = useState('');
  const quotient = kind === 'quotient' && id ? getQuotient(id) : undefined;
  const assess = kind === 'assess' && id ? getAssessment(id) : undefined;
  // 当前测评如果配有职业/性格图鉴，就在理论依据下方展示和图鉴对应的入口卡片
  const careerAtlas = kind === 'assess' ? getCareerAtlas(id) : undefined;
  const meta = quotient || assess;
  const variants = quotient?.variants || [];
  const [variantKey, setVariantKey] = useState<string>(() => {
    const saved = draftKey ? getDraft(draftKey)?.variantKey : undefined;
    return saved || quotient?.variants?.[0]?.key || '';
  });
  if (!kind || !id || !meta) {
    return (
      <div className="not-found page-enter">
        <h1>没有找到这项测评</h1>
        <Link className="btn btn-primary" to="/assess">回到测评</Link>
      </div>
    );
  }

  const sectionKey: SectionKey = quotient ? 'quotient' : assess!.section;
  const section = SECTION_MAP[sectionKey];
  const name = quotient ? quotient.name : assess!.name;
  const code = quotient ? quotient.code : assess!.code;
  const tagline = quotient ? quotient.tagline : assess!.tag;
  const intro = quotient ? quotient.intro : assess!.intro;
  const plans = planCount(kind, id);
  // 当前选中的专业测评版本（智商：WAIS/WISC；情商：EIS/MSCEIT）
  const selectedVariant = variants.find((v) => v.key === variantKey) || variants[0];
  const bankKey = kind === 'quotient' ? quotientBankKey(id, selectedVariant?.key) : undefined;
  const variantBankSize = bankKey && QUOTIENT_BANKS[bankKey] ? QUOTIENT_BANKS[bankKey][0]?.length || 0 : 0;
  // 精简固定最多 12 题，详尽使用题库整套（24 或 32 题）；题库不足 13 题时两者一致
  const showTier = kind === 'quotient' ? variantBankSize > plans.basic : true;
  const basicCount = kind === 'quotient' ? Math.min(plans.basic, variantBankSize || plans.basic) : plans.basic;
  const detailCount = kind === 'quotient' ? Math.max(plans.detail, variantBankSize || plans.detail) : plans.detail;
  const questionCountForTier = tier === 'basic' ? basicCount : detailCount;
  const aiCount = questionCountForTier;
  const aiBlockedByVariant = Boolean(selectedVariant && !selectedVariant.allowAi);
  const records = state.records
    .filter((r) => r.kind === kind && r.assessmentId === id)
    .sort((a, b) => b.ts - a.ts);
  const latest: AssessmentRecord | undefined = records[0];
  const relevantDraft = draft
    && draft.tier === tier
    && (draft.variantKey || '') === (selectedVariant?.key || '')
    ? draft
    : null;
  const dims = quotient ? quotient.subs.map((s) => ({ name: s.name })) : intro.dims;

  const style = {
    '--sec': section.color,
    '--sec-soft': section.soft,
    '--sec-ring': section.ring,
    // 每个测评使用自己主题的手账头图，路径按测评 id 区分
    '--hero-bg': `url('/assets/hero/${id}.webp')`,
  } as CSSProperties;

  const startNew = () => {
    // 选用版本后按对应题库键取题，轮换记录也按版本独立维护
    const cycleScope = selectedVariant ? `${id}:${selectedVariant.key}` : undefined;
    const setIndex = nextSetIndex(kind, id, 3, cycleScope);
    const picked = pickQuestions(kind, id, tier, setIndex, bankKey);
    const next: QuizDraft = {
      key: draftKey,
      kind,
      id,
      tier,
      variantKey: selectedVariant?.key,
      bankKey: picked.bankKey,
      setIndex,
      questions: picked.questions,
      answers: {},
      index: 0,
      startedAt: Date.now(),
    };
    saveDraft(next);
    setDraft(next);
    navigate(`/quiz/${kind}/${id}`);
  };

  const resume = () => {
    if (!relevantDraft) return;
    navigate(`/quiz/${kind}/${id}`);
  };

  const startAiQuiz = async () => {
    if (aiGenerating) return;
    if (aiBlockedByVariant) {
      setAiError('该版本暂不支持智能出题，请使用本地题库。');
      return;
    }
    if (!isModelReady(modelConfig)) {
      navigate('/model');
      return;
    }
    setAiGenerating(true);
    setAiError('');
    try {
      // 把当前专业版本与实际题量传给智能出题，让题目、正确项与版本评分规则一一对应
      const questions = await generateAiQuestions(kind, id, tier, modelConfig, {
        variantKey: selectedVariant?.key,
        count: aiCount,
      });
      const next: QuizDraft = {
        key: draftKey,
        kind,
        id,
        tier,
        variantKey: selectedVariant?.key,
        bankKey,
        setIndex: 0,
        questions,
        answers: {},
        index: 0,
        startedAt: Date.now(),
      };
      saveDraft(next);
      setDraft(next);
      navigate(`/quiz/${kind}/${id}`);
    } catch (err) {
      setAiError(err instanceof AiError ? err.message : err instanceof Error ? err.message : '智能出题失败，请稍后再试，或先使用本地题库。');
    } finally {
      setAiGenerating(false);
    }
  };

  const clearAndStart = () => {
    clearDraft(draftKey);
    setDraft(null);
    startNew();
  };

  return (
    <div className="detail-page page-enter" style={style}>
      <nav className="crumbs" aria-label="面包屑">
        <Link to="/assess"><ArrowLeft size={15} /> 测评</Link>
        <ChevronRight size={14} />
        <span>{section.short}</span>
      </nav>

      <section className="detail-hero">
        <div className="detail-hero-main">
          <span className="detail-emoji"><AssessmentGlyph id={id} kind={kind} size={42} /></span>
          <div>
            <div className="detail-eyebrow"><span>{section.short}</span><i /> <span>{code}</span></div>
            <h1>{name}</h1>
            <p>{tagline}</p>
          </div>
        </div>
        <span className="detail-watermark" aria-hidden="true">{code}</span>
      </section>

      <div className="detail-layout">
        <div className="detail-content">
          <section className="paper-card detail-intro-card">
            <p className="section-kicker"><Sparkles size={15} /> 测评介绍</p>
            <p className="lead-text">{intro.what}</p>
            {dims.length > 0 && (
              <div className="dim-chips">
                {dims.map((d, i) => <span key={`${d.name}-${i}`}>{d.name}</span>)}
              </div>
            )}
            {quotient?.method && (
              <div className="pro-method">
                <div className="pro-method-head">
                  <p className="section-kicker"><Microscope size={15} /> 专业测评方法</p>
                </div>
                <div className="pro-tools-grid">
                  {quotient.method.tools.map((tool, i) => (
                    <article className="pro-tool-card" key={`${tool.abbr || tool.name}-${i}`}>
                      <div className="pro-tool-top">
                        <span className="pro-tool-abbr">{tool.abbr || '工具'}</span>
                        <strong>{tool.name}</strong>
                      </div>
                      {tool.audience && <span className="pro-tool-audience">{tool.audience}</span>}
                    </article>
                  ))}
                </div>
                {quotient.method.bands && quotient.method.bands.length > 0 && (
                  <div className="pro-bands">
                    <div className="pro-bands-head">
                      <span>分数区间参考</span>
                      <strong>{quotient.method.bandsTitle || '专业量表标准分'}</strong>
                    </div>
                    <div className="pro-band-grid">
                      {quotient.method.bands.map((band) => (
                        <div className={`pro-band ${band.label === '平均' ? 'is-average' : ''}`} key={band.range}>
                          <span className="pro-band-range">{band.range}</span>
                          <strong>{band.label}</strong>
                          <p>{band.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>

          {meta.basis && (
            <details className="paper-card basis-card">
              <summary>
                <span className="section-kicker"><BookOpen size={15} /> 理论依据</span>
                <span className="basis-toggle">查看文献来源</span>
              </summary>
              <div className="basis-body">
                <p>{meta.basis.theory}</p>
                <ol className="basis-refs">
                  {meta.basis.references.map((ref, idx) => (
                    <li key={idx}>
                      {ref.authors} ({ref.year}). {ref.title}. <em>{ref.source}</em>.
                    </li>
                  ))}
                </ol>
              </div>
            </details>
          )}

          {latest && (
            <Link to={`/result/${latest.id}`} className="paper-card last-result-card">
              <div>
                <p className="section-kicker"><History size={15} /> 上一次结果</p>
                <strong>{displayRecordValue(latest)}</strong>
                <span>{latestTierLabel(latest.tier)} · {formatTime(latest.ts)}</span>
              </div>
              <span className="last-result-arrow">查看结果 <ArrowRight size={16} /></span>
            </Link>
          )}

          {kind === 'assess' && id === 'mbti' && (
            <Link to="/types" className="paper-card types-entry">
              <div>
                <p className="section-kicker">16 型人格图鉴</p>
                <h2>看看不同的人如何感知与选择</h2>
              </div>
              <span className="text-link">浏览图鉴 <ArrowRight size={16} /></span>
            </Link>
          )}

          {kind === 'assess' && careerAtlas && (
            // 大五人格 / DISC / 霍兰德：与 MBTI 相同的图鉴入口卡片，点进对应的分类图鉴页
            <Link to={`/atlas/${careerAtlas.id}`} className="paper-card types-entry">
              <div>
                <p className="section-kicker">{careerAtlas.entryKicker}</p>
                <h2>{careerAtlas.entrySubtitle}</h2>
              </div>
              <span className="text-link">浏览图鉴 <ArrowRight size={16} /></span>
            </Link>
          )}
        </div>

        <aside className="detail-action-wrap">
          <section className="paper-card detail-action-card">
            <p className="section-kicker"><ListChecks size={15} /> 准备开始</p>
            {variants.length > 0 && (
              <div className="variant-picker" role="group" aria-label="选择专业测评版本">
                <p className="variant-picker-title"><Microscope size={14} /> 选择测评版本</p>
                <div className="variant-list">
                  {variants.map((v) => {
                    const size = QUOTIENT_BANKS[quotientBankKey(id, v.key)]?.[0]?.length || 12;
                    const countText = size > plans.basic ? `精简 ${plans.basic} / 详尽 ${size} 题` : `${size} 题`;
                    return (
                      <button
                        key={v.key}
                        type="button"
                        className={`variant-card ${selectedVariant?.key === v.key ? 'is-active' : ''}`}
                        onClick={() => { setVariantKey(v.key); setAiError(''); }}
                        aria-pressed={selectedVariant?.key === v.key}
                      >
                        <span className="variant-card-head">
                          <strong>{v.name}</strong>
                          <em>{countText}</em>
                        </span>
                        <span className="variant-card-tool">{v.tool}{v.audience ? ` · ${v.audience}` : ''}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            {showTier && (
              <div className="tier-toggle" role="group" aria-label="选择题量档位">
                {(['basic', 'detail'] as Tier[]).map((t) => {
                  const isDetail = t === 'detail';
                  const count = isDetail ? detailCount : basicCount;
                  return (
                    <button key={t} className={tier === t ? 'is-active' : ''} onClick={() => setTier(t)} aria-pressed={tier === t}>
                      <span>{isDetail ? '详尽' : '精简'}</span>
                      <strong>{count} 题</strong>
                    </button>
                  );
                })}
              </div>
            )}
            <div className="action-meta">
              <span><Clock3 size={15} /> 约 {estimateMinutes(relevantDraft?.questions.length || questionCountForTier)} 分钟</span>
              {relevantDraft && <span className="saved-hint"><Check size={13} /> 已答 {Object.keys(relevantDraft.answers).length}/{relevantDraft.questions.length}</span>}
            </div>
            {relevantDraft ? (
              <>
                <button className="btn btn-primary btn-wide" onClick={resume}>
                  继续上次 <ArrowRight size={17} />
                </button>
                <button className="text-button reset-draft" onClick={clearAndStart}><RotateCcw size={14} /> 重新开始</button>
              </>
            ) : (
              <>
                <button className="btn btn-primary btn-wide" onClick={startNew}>
                  本地题库 <ArrowRight size={17} />
                </button>
              </>
            )}
            {records.length > 0 && (
              <p className="times-note">已测 {records.length} 次，最近一次 {formatTime(latest!.ts)}</p>
            )}
            <div className="ai-new-block">
              <button type="button" className="btn btn-ai btn-wide" onClick={startAiQuiz} disabled={aiGenerating || aiBlockedByVariant}>
                {aiGenerating ? <LoaderCircle size={17} className="spin" /> : <Sparkles size={17} />}
                {aiGenerating ? `正在生成 ${aiCount} 道题…` : '智能新题'}
              </button>
              {aiBlockedByVariant && (
                <p className="ai-new-note">该版本暂不支持智能出题，请使用「本地题库」。</p>
              )}
              {!isModelReady(modelConfig) && <p className="ai-new-note">还没配置模型？<Link to="/model">去配置</Link></p>}
              {aiError && <p className="ai-new-note is-error"><AlertCircle size={14} /> {aiError}</p>}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

function latestTierLabel(tier: Tier): string {
  return tier === 'detail' ? '详尽版' : '精简版';
}
