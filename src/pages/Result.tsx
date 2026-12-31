import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  Bot,
  BookOpen,
  Check,
  ChevronRight,
  Lightbulb,
  LoaderCircle,
  RotateCcw,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { LineChart, RadarChart, ScoreRing } from '../components/Charts';
import AiText from '../components/AiText';
import AssessmentGlyph from '../components/AssessmentGlyph';
import ExportButtons from '../components/ExportButtons';
import { LevelPill } from '../components/UI';
import {
  SECTION_MAP,
  getAssessment,
  getQuotient,
  getTrainingItem,
  mbtiTypeOf,
} from '../lib/data';
import { formatTime } from '../lib/helpers';
// 性格与职业板块的图鉴配置：大五人格 / DISC / 霍兰德的结果页也可以直达对应图鉴
import { getCareerAtlas } from '../data/career-atlas';
import { levelColor, quotientActions } from '../lib/scoring';
import { buildReportModel, reportFileName } from '../lib/reportModel';
import { useApp } from '../lib/storage';
import { AiError, generateAssessmentInsight } from '../lib/ai';
import { isModelReady, useModelConfig } from '../lib/modelConfig';
import type {
  AssessmentRecord,
  MbtiResult,
  QuotientResult,
  ScaleResult,
  TraitResult,
} from '../lib/types';

function QuotientView({ record, result }: { record: AssessmentRecord; result: QuotientResult }) {
  const meta = getQuotient(record.assessmentId)!;
  const introDims = meta.intro.dims || [];
  const actions = quotientActions(meta, result);
  const [done, setDone] = useState<Record<number, boolean>>({});
  const history = useApp().state.records
    .filter((r) => r.kind === 'quotient' && r.assessmentId === record.assessmentId)
    .sort((a, b) => a.ts - b.ts)
    .map((r) => ({ label: new Date(r.ts).getMonth() + 1 + '/' + new Date(r.ts).getDate(), value: (r.result as QuotientResult).percent ?? (r.result as QuotientResult).overall }));
  const style = { '--sec': '#287e5d', '--sec-soft': '#e7f1e8' } as CSSProperties;

  return (
    <>
      <section className="paper-card result-hero" style={style}>
        <div className="result-hero-main">
          <span className="result-hero-emoji"><AssessmentGlyph id={record.assessmentId} kind="quotient" size={32} /></span>
          <div>
            <p className="section-kicker">
              {result.variantName
                ? `${result.variantName}${result.toolName ? ` · ${result.toolName}` : ''}`
                : result.toolName ? `参考方法：${result.toolName}` : '综合得分'}
            </p>
            <div className="result-score-line">
              <strong>{result.overall}</strong><span>{result.scoreMax ? `/ ${result.scoreMax}` : '参考指数'}</span>
              {result.scoreLabel && !result.scoreMax && <em className="result-score-label">{result.scoreLabel}</em>}
            </div>
            <div className="result-level-row">
              <LevelPill label={result.level.label} color={levelColor(result.level.label)} />
              <p>{result.level.text}</p>
            </div>
            {result.scoreNote && (
              <p className="result-score-note">
                {result.scoreNote}
                {result.bandAdvice ? ` · 建议：${result.bandAdvice}` : ''}
              </p>
            )}
          </div>
        </div>
        <ScoreRing value={result.percent ?? result.overall} label={result.level.label} color={levelColor(result.level.label)} size={156} />
      </section>

      <div className="result-two-col">
        <section className="paper-card chart-card">
          <header className="card-head"><div><p className="section-kicker">四维速写</p><h2>你的{meta.name}切面</h2></div></header>
          <RadarChart
            data={result.subs.map((s) => ({ label: s.name, value: s.percent }))}
            color="#287e5d"
            soft="#e7f1e8"
          />
        </section>
        <section className="paper-card dims-card">
          <header className="card-head"><div><p className="section-kicker">得分明细</p><h2>哪里是支点</h2></div></header>
          <div className="dim-list">
            {result.subs.map((sub, idx) => {
              const desc = introDims.find((d) => d.name === sub.name);
              const reading = sub.percent >= 50 ? desc?.high : desc?.low;
              return (
                <details className="dim-row" key={sub.key} open={idx === 0}>
                  <summary>
                    <span className="dim-name">{sub.name}</span>
                    <span className="dim-bar"><i style={{ width: `${sub.percent}%`, background: '#287e5d' }} /></span>
                    <strong>{sub.percent}</strong>
                    <ChevronRight size={15} className="dim-chevron" />
                  </summary>
                  {reading && <p>{reading}</p>}
                </details>
              );
            })}
          </div>
        </section>
      </div>

      {actions.length > 0 && (
        <section className="paper-card actions-card">
          <header className="card-head">
            <div><p className="section-kicker"><Target size={15} /> 今天就做</p><h2>把发现落到一件小事上</h2></div>
            <span className="done-tally">{Object.values(done).filter(Boolean).length} / {actions.length}</span>
          </header>
          <div className="action-items">
            {actions.map((action, i) => (
              <button
                key={i}
                className={`action-item ${done[i] ? 'is-done' : ''}`}
                onClick={() => setDone((prev) => ({ ...prev, [i]: !prev[i] }))}
                aria-pressed={!!done[i]}
              >
                <span className="action-check">{done[i] ? <Check size={16} /> : i + 1}</span>
                <span className="action-copy"><small>{action.tag}</small><strong>{action.text}</strong></span>
              </button>
            ))}
          </div>
        </section>
      )}

      {history.length > 1 && (
        <section className="paper-card history-card">
          <header className="card-head">
            <div><p className="section-kicker"><TrendingUp size={15} /> 变化轨迹</p><h2>{history.length} 次测评的变化</h2></div>
            <Link to={`/trend?key=${record.assessmentId}`} className="text-link">详细趋势 <ArrowRight size={15} /></Link>
          </header>
          <LineChart data={history} color="#287e5d" height={200} />
        </section>
      )}
    </>
  );
}

function TraitView({ record, result }: { record: AssessmentRecord; result: TraitResult }) {
  const meta = getAssessment(record.assessmentId)!;
  const section = SECTION_MAP[record.section];
  // 如果这项测评属于性格与职业图鉴（大五人格 / DISC / 霍兰德），结果页提供直达图鉴的入口
  const careerAtlas = getCareerAtlas(record.assessmentId);
  const top = result.traits.find((t) => t.key === result.strongest) || [...result.traits].sort((a, b) => b.percent - a.percent)[0];

  return (
    <>
      <section className="paper-card result-hero" style={{ '--sec': section.color, '--sec-soft': section.soft } as CSSProperties}>
        <div className="result-hero-main">
          <span className="result-hero-emoji"><AssessmentGlyph id={record.assessmentId} kind="assess" size={32} /></span>
          <div>
            <p className="section-kicker">最突出的特质</p>
            <div className="result-trait-title"><strong>{top?.name || '自我画像'}</strong><span>{top?.percent ?? 0}<small>/100</small></span></div>
            <p className="result-summary">{result.summary}</p>
          </div>
        </div>
        {top && <ScoreRing value={top.percent} label={top.label} color={section.color} size={144} />}
      </section>

      <div className="result-two-col">
        <section className="paper-card chart-card">
          <header className="card-head"><div><p className="section-kicker">维度雷达</p><h2>{result.traits.length} 个侧面</h2></div></header>
          <RadarChart
            data={result.traits.map((t) => ({ label: t.name, value: t.percent }))}
            color={section.color}
            soft={section.soft}
            compact={result.traits.length > 5}
          />
        </section>
        <section className="paper-card scale-summary-card">
          <header className="card-head"><div><p className="section-kicker">怎么理解这份结果</p><h2>不把自己框在一类里</h2></div></header>
          <p className="summary-copy">{result.summary}</p>
          {result.tip && <div className="soft-note"><Lightbulb size={16} /><p>{result.tip}</p></div>}
          {result.styleNote && <p className="summary-copy small">{result.styleNote}</p>}
          {result.matchNote && <p className="summary-copy small">{result.matchNote}</p>}
          {result.traits.length > 2 && (
            <div className="summary-rank">
              <span className="summary-rank-title">{result.traits.length} 个侧面 · 从高到低</span>
              {[...result.traits].sort((a, b) => b.percent - a.percent).map((t) => (
                <div className="summary-rank-row" key={t.key}>
                  <span>{t.name}</span>
                  <div className="summary-rank-bar"><i style={{ width: `${t.percent}%`, background: section.color }} /></div>
                  <strong>{t.percent}</strong>
                </div>
              ))}
            </div>
          )}
          {careerAtlas && (
            // 与 MBTI 结果页的「16 型图鉴」入口对齐：可以直接去看整套图鉴
            <Link to={`/atlas/${careerAtlas.id}`} className="text-link result-atlas-link">
              查看{careerAtlas.entryKicker} <ArrowRight size={15} />
            </Link>
          )}
        </section>
      </div>

      <section className="paper-card traits-card">
        <header className="card-head"><div><p className="section-kicker">逐项看</p><h2>每一面都在说什么</h2></div></header>
        <div className="trait-list">
          {result.traits.map((t) => (
            <article className={`trait-item ${t.key === result.strongest ? 'is-top' : ''}`} key={t.key}>
              <div className="trait-item-head">
                <div><strong>{t.name}</strong><LevelPill label={t.label} color={section.color} small /></div>
                <span>{t.percent}</span>
              </div>
              <div className="trait-bar"><i style={{ width: `${t.percent}%`, background: section.color }} /></div>
              <p>{t.text}</p>
              <div className="trait-advice"><Lightbulb size={14} /><span>{t.advice}</span></div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function ScaleView({ record, result }: { record: AssessmentRecord; result: ScaleResult }) {
  const meta = getAssessment(record.assessmentId)!;
  const section = SECTION_MAP[record.section];
  const levels = [...(meta.levels || [])].sort((a, b) => (a.min || 0) - (b.min || 0));

  return (
    <>
      <section className="paper-card result-hero" style={{ '--sec': section.color, '--sec-soft': section.soft } as CSSProperties}>
        <div className="result-hero-main">
          <span className="result-hero-emoji"><AssessmentGlyph id={record.assessmentId} kind="assess" size={32} /></span>
          <div>
            <p className="section-kicker">自评结果</p>
            <h2 className="scale-result-title">{result.level.label}</h2>
            <div className="result-level-row">
              <p>{result.level.text}</p>
            </div>
          </div>
        </div>
        <ScoreRing value={result.percent} label={result.level.label} color={levelColor(result.level.label)} size={156} />
      </section>

      <section className="paper-card scale-card">
        <header className="card-head"><div><p className="section-kicker">位置</p><h2>你落在了哪一段</h2></div></header>
        <div className="scale-band" aria-label={`得分 ${result.percent}`}>
          {levels.map((l, i) => (
            <div className="scale-segment" key={l.label}>
              <div className="scale-segment-bar" style={{ background: `${levelColor(l.label)}${i === levels.findIndex((x) => x.label === result.level.label) ? 'ff' : '35'}` }} />
              <span>{l.label}</span>
            </div>
          ))}
          <i className="scale-marker" style={{ left: `${result.percent}%` }} />
        </div>
        <div className="scale-reading">
          <div>
            <p className="section-kicker">这个结果意味着</p>
            <p>{result.level.text}</p>
          </div>
          {result.level.advice && (
            <div className="soft-note">
              <Lightbulb size={16} />
              <p>{result.level.advice}</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function MbtiView({ record, result }: { record: AssessmentRecord; result: MbtiResult }) {
  const type = mbtiTypeOf(result.type);
  const section = SECTION_MAP.career;

  return (
    <div className="mbti-result mbti-hei">
      <section className="paper-card mbti-result-hero" style={{ '--sec': type?.color || section.color, '--sec-soft': type?.soft || section.soft } as CSSProperties}>
        <div className="mbti-result-ghost" aria-hidden="true">{type?.groupName || ''}</div>
        <div className="mbti-result-identity">
          {type?.img && <img src={type.img} alt="" className="mbti-result-img" />}
          <div>
            <p className="section-kicker">{type?.groupName || '人格类型'} · {type?.en || 'Your type'}</p>
            <div className="mbti-type-line"><strong>{result.type}</strong><span>{type?.cn || ''}</span></div>
            <p className="mbti-tagline">{type?.tagline || ''}</p>
          </div>
        </div>
        <Link to="/types" className="btn btn-soft">16 型图鉴 <ArrowRight size={16} /></Link>
      </section>

      <div className="result-two-col">
        <section className="paper-card mbti-desc-card">
          <header className="card-head"><div><p className="section-kicker">这幅画像</p><h2>{type?.cn || '你的类型'}</h2></div></header>
          <p className="summary-copy">{type?.desc || result.summary}</p>
          {type?.fit && <div className="soft-note"><Sparkles size={16} /><p>{type.fit}</p></div>}
          <Link to="/types" className="text-link">看看其他类型 <ArrowRight size={15} /></Link>
        </section>

        <section className="paper-card axis-card">
          <header className="card-head"><div><p className="section-kicker">四轴倾向</p><h2>你更常使用哪一边</h2></div></header>
          <div className="axis-list">
            {result.axes.map((axis) => (
              <div className="axis-row" key={axis.axis}>
                <div className="axis-labels">
                  <strong className={axis.picked === axis.left ? 'is-picked' : ''}>{axis.leftName} {axis.leftCount}</strong>
                  <span>{axis.axis}</span>
                  <strong className={axis.picked === axis.right ? 'is-picked' : ''}>{axis.rightCount} {axis.rightName}</strong>
                </div>
                <div className="axis-bar">
                  <i style={{ width: `${axis.percentLeft}%`, background: type?.color || section.color }} />
                </div>
                <p>{axis.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {type && (
        <div className="result-three-grid">
          <section className="paper-card mini-feature-card">
            <span className="feature-icon"><Sparkles size={19} /></span>
            <h2>常见优势</h2>
            <ul>{type.strengths.map((s) => <li key={s}>{s}</li>)}</ul>
          </section>
          <section className="paper-card mini-feature-card warm">
            <span className="feature-icon"><Target size={19} /></span>
            <h2>容易踩的坑</h2>
            <ul>{type.watch.map((s) => <li key={s}>{s}</li>)}</ul>
          </section>
          <section className="paper-card mini-feature-card cool">
            <span className="feature-icon"><BookOpen size={19} /></span>
            <h2>适合的方向</h2>
            <p>{type.fit}</p>
          </section>
        </div>
      )}
    </div>
  );
}

function AiInsightCard({ record }: { record: AssessmentRecord }) {
  const { saveAiInsight } = useApp();
  const config = useModelConfig();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const insight = record.aiInsight || '';
  const ready = isModelReady(config);

  const generate = async () => {
    if (loading) return;
    setLoading(true);
    setError('');
    try {
      const text = await generateAssessmentInsight(record, config);
      saveAiInsight(record.id, text);
    } catch (err) {
      setError(err instanceof AiError ? err.message : err instanceof Error ? err.message : '智能解读生成失败，请稍后再试。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="paper-card ai-insight-card">
      <header className="ai-card-head">
        <div className="ai-title">
          <span className="ai-orb"><Sparkles size={20} /></span>
          <div>
            <p className="section-kicker">智能解读</p>
            <h2>{insight ? '结果解读' : '生成解读'}</h2>
          </div>
        </div>
        {ready && <span className="ai-model-chip"><Bot size={14} /> {config.model}</span>}
      </header>

      {insight ? (
        <>
          <AiText text={insight} />
          <div className="ai-card-foot">
            {ready && (
              <button className="text-button" onClick={generate} disabled={loading}>
                {loading ? <LoaderCircle size={14} className="spin" /> : <RotateCcw size={14} />} 重新生成
              </button>
            )}
          </div>
        </>
      ) : (
        <div className="ai-empty">
          {ready ? (
            <button className="btn btn-ai" onClick={generate} disabled={loading}>
              {loading ? <LoaderCircle size={17} className="spin" /> : <Sparkles size={17} />}
              {loading ? '正在生成解读…' : '生成智能解读'}
            </button>
          ) : (
            <Link to="/model" className="btn btn-ai">去配置模型 <ArrowRight size={17} /></Link>
          )}
        </div>
      )}

      {error && (
        <div className="ai-error" role="alert">
          <AlertCircle size={16} />
          <p>{error}</p>
          {ready && <button className="text-button" onClick={generate} disabled={loading}>重试</button>}
          {!ready && <Link to="/model" className="text-link">去配置模型 <ArrowRight size={14} /></Link>}
        </div>
      )}
    </section>
  );
}

export default function Result() {
  const { id } = useParams<{ id: string }>();
  const { state } = useApp();
  const record = state.records.find((r) => r.id === id);

  if (!record) {
    return (
      <div className="not-found page-enter">
        <div className="not-found-art"><BookOpen size={38} /></div>
        <h1>这条记录已经不在本机</h1>
        <Link className="btn btn-primary" to="/records">回到记录</Link>
      </div>
    );
  }

  const section = SECTION_MAP[record.section];
  const training = getTrainingItem(record.assessmentId);
  const retakeTo = `/assess/${record.kind}/${record.assessmentId}`;

  return (
    <div
      className="result-page page-enter"
      style={{ '--sec': section.color, '--sec-soft': section.soft, '--sec-ring': section.ring } as CSSProperties}
    >
      <nav className="crumbs" aria-label="面包屑">
        <Link to="/records"><ArrowLeft size={15} /> 记录</Link>
        <ChevronRight size={14} />
        <span>{record.kind === 'quotient' ? '商值成长' : section.short}</span>
      </nav>

      <header className="result-title-row">
        <div>
          <p className="page-kicker">{record.kind === 'quotient' ? '商值测评' : section.short} · {record.tier === 'detail' ? '详尽版' : '精简版'}</p>
          <h1>{record.name}</h1>
          <p className="result-date">{formatTime(record.ts)}</p>
        </div>
        <div className="result-head-actions">
          <Link to={retakeTo} className="btn btn-primary btn-sm"><RotateCcw size={15} /> 再测一次</Link>
          {training && <Link to={`/train/${record.assessmentId}`} className="btn btn-primary btn-sm"><Sparkles size={15} /> 去练一练</Link>}
          <ExportButtons model={buildReportModel(record)} fileName={reportFileName(record)} />
        </div>
      </header>

      {record.result.mode === 'quotient' ? (
        <QuotientView record={record} result={record.result as QuotientResult} />
      ) : record.result.mode === 'mbti' ? (
        <MbtiView record={record} result={record.result as MbtiResult} />
      ) : record.result.mode === 'scale' ? (
        <ScaleView record={record} result={record.result as ScaleResult} />
      ) : (
        <TraitView record={record} result={record.result as TraitResult} />
      )}

      <AiInsightCard record={record} />

      <div className="result-footer-nav">
        <Link to="/assess" className="btn btn-ghost"><BookOpen size={17} /> 探索其他测评</Link>
        <Link to="/records" className="btn btn-ghost">全部记录 <ArrowRight size={17} /></Link>
      </div>
    </div>
  );
}
