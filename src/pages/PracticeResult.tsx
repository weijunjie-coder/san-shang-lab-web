import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, Bot, BookOpenCheck, Check, CheckCircle2, ChevronRight, Lightbulb, LoaderCircle, MessageCircleMore, RotateCcw, Sparkles, TriangleAlert } from 'lucide-react';
import { ScoreRing } from '../components/Charts';
import AiText from '../components/AiText';
import ExportButtons from '../components/ExportButtons';
import { AiError, generatePracticeReview } from '../lib/ai';
import { getTrainingItem, TRAINING_ITEMS } from '../lib/data';
import { formatTime } from '../lib/helpers';
import { isModelReady, useModelConfig } from '../lib/modelConfig';
import { buildReportModel, reportFileName } from '../lib/reportModel';
import { useApp } from '../lib/storage';
import type { PracticeRecord } from '../lib/types';

function scoreColor(score: number): string {
  if (score >= 80) return '#287e5d';
  if (score >= 60) return '#4d9c7a';
  if (score >= 40) return '#b77b2c';
  return '#b65e55';
}

function AiReviewCard({ record }: { record: PracticeRecord }) {
  const { saveAiInsight } = useApp();
  const config = useModelConfig();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const review = record.aiReview || '';
  const ready = isModelReady(config);

  const generate = async () => {
    if (loading) return;
    setLoading(true);
    setError('');
    try {
      const text = await generatePracticeReview(record, config);
      saveAiInsight(record.id, text);
    } catch (err) {
      setError(err instanceof AiError ? err.message : err instanceof Error ? err.message : '智能点评生成失败，请稍后再试。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="paper-card ai-insight-card ai-review-card">
      <header className="ai-card-head">
        <div className="ai-title">
          <span className="ai-orb warm"><Sparkles size={20} /></span>
          <div>
            <p className="section-kicker">智能点评</p>
            <h2>{review ? '回答点评' : '生成点评'}</h2>
          </div>
        </div>
        {ready && <span className="ai-model-chip"><Bot size={14} /> {config.model}</span>}
      </header>

      {review ? (
        <>
          <AiText text={review} />
          <div className="ai-card-foot">
            {ready && (
              <button className="text-button" onClick={generate} disabled={loading}>
                {loading ? <LoaderCircle size={14} className="spin" /> : <RotateCcw size={14} />} 重新点评
              </button>
            )}
          </div>
        </>
      ) : (
        <div className="ai-empty">
          {ready ? (
            <button className="btn btn-ai" onClick={generate} disabled={loading}>
              {loading ? <LoaderCircle size={17} className="spin" /> : <Sparkles size={17} />}
              {loading ? '正在点评…' : '生成智能点评'}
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
        </div>
      )}
    </section>
  );
}

export default function PracticeResult() {
  const { id } = useParams<{ id: string }>();
  const { state } = useApp();
  const record = state.practice.find((p) => p.id === id);
  if (!record) {
    return (
      <div className="not-found page-enter">
        <div className="not-found-art"><MessageCircleMore size={38} /></div>
        <h1>这条练习记录已经不在本机</h1>
        <Link className="btn btn-primary" to="/records">回到记录</Link>
      </div>
    );
  }
  const item = getTrainingItem(record.dim);
  const scene = item?.scenes.find((s) => s.key === record.sceneKey);
  const evaluation = record.evaluation;
  const color = scoreColor(evaluation.score);
  const modelMain = evaluation.model.say || evaluation.model.think || '';
  const modelHeading = item?.mode === 'talk' ? '参考说法' : item?.mode === 'think' ? '参考解答' : '参考做法';
  const retryTo = `/train/${record.dim}/${record.sceneKey}`;

  return (
    <div className="practice-result-page page-enter">
      <nav className="crumbs" aria-label="面包屑">
        <Link to="/records"><ArrowLeft size={15} /> 记录</Link>
        <ChevronRight size={14} />
        <Link to={`/train/${record.dim}`}>{record.dimName}</Link>
        <ChevronRight size={14} />
        <span>{record.sceneName}</span>
      </nav>

      <header className="result-title-row practice-result-title">
        <div>
          <p className="page-kicker">情境训练 · {record.sceneName}</p>
          <h1>{record.questionTitle}</h1>
          <p className="result-date">{formatTime(record.ts)}</p>
        </div>
        <div className="result-head-actions">
          <Link to={retryTo} className="btn btn-primary btn-sm"><RotateCcw size={15} /> 再练一次</Link>
          <ExportButtons model={buildReportModel(record)} fileName={reportFileName(record)} />
        </div>
      </header>

      <section className="paper-card practice-result-hero" style={{ '--score-color': color } as React.CSSProperties}>
        <div className="practice-score-side">
          <ScoreRing value={evaluation.score} label={evaluation.level.label} color={color} size={152} />
          <div className="practice-score-copy">
            <p className="section-kicker">点评</p>
            <h2>{evaluation.level.label}</h2>
            <p>{evaluation.summary}</p>
            <span className="coverage-chip"><CheckCircle2 size={14} /> 覆盖 {evaluation.coverage.hit} / {evaluation.coverage.total} 个要点</span>
          </div>
        </div>
        <div className="practice-answer-quote">
          <p className="section-kicker">你的回答</p>
          <blockquote>{record.answer}</blockquote>
        </div>
      </section>

      <div className="feedback-two-col">
        <section className="paper-card feedback-card feedback-hits">
          <header className="feedback-head">
            <span className="feedback-icon"><Check size={17} /></span>
            <div><p className="section-kicker">做到了</p><h2>{evaluation.hits.length} 个要点</h2></div>
          </header>
          {evaluation.hits.length ? (
            <ul className="feedback-list">
              {evaluation.hits.map((hit) => (
                <li key={hit.key}>
                  <span className="feedback-bullet"><Check size={13} /></span>
                  <div><strong>{hit.label}</strong><p>{hit.note}</p><small>你写到了「{hit.evidence}」</small></div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="feedback-empty">这次还没有命中评分要点，看看参考思路再来一次。</p>
          )}
          {evaluation.misses.length > 0 && (
            <div className="soft-note feedback-next">
              <Lightbulb size={16} />
              <p>还有 {evaluation.misses.length} 个要点没写到，把它们补进回答里，再练一次会更稳。</p>
            </div>
          )}
        </section>

        <section className="paper-card feedback-card feedback-misses">
          <header className="feedback-head">
            <span className="feedback-icon warm"><Sparkles size={17} /></span>
            <div><p className="section-kicker">还可以补上</p><h2>{evaluation.misses.length} 个要点</h2></div>
          </header>
          {evaluation.misses.length ? (
            <ul className="feedback-list">
              {evaluation.misses.map((miss) => (
                <li key={miss.key}>
                  <span className="feedback-bullet warm">+</span>
                  <div><strong>{miss.label}</strong><p>{miss.note}</p></div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="feedback-empty">评分要点都照顾到了，再读一遍参考说法，看看语气和顺序还能怎样更自然。</p>
          )}
          {evaluation.risks.length > 0 && (
            <div className="risk-block">
              <h3><TriangleAlert size={16} /> 要避开</h3>
              {evaluation.risks.map((risk) => (
                <div key={risk.key} className="risk-row">
                  <strong>{risk.label}</strong>
                  <p>{risk.note}</p>
                  <small>你写到了「{risk.evidence}」</small>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <section className="paper-card model-card">
        <header className="card-head">
          <div><p className="section-kicker"><Lightbulb size={15} /> {modelHeading}</p><h2>把关键动作连成一段话</h2></div>
        </header>
        {modelMain && <p className="model-main">{modelMain}</p>}
        {evaluation.model.think && evaluation.model.say && evaluation.model.think !== evaluation.model.say && (
          <div className="model-reason"><strong>背后的思路</strong><p>{evaluation.model.think}</p></div>
        )}
        {evaluation.model.tip && <div className="soft-note"><Lightbulb size={16} /><p>{evaluation.model.tip}</p></div>}
      </section>

      <AiReviewCard record={record} />

      <div className="result-footer-nav">
        <Link to={`/train/${record.dim}`} className="btn btn-ghost"><ArrowLeft size={17} /> 换一个情境</Link>
        {item && <Link to={retryTo} className="btn btn-primary"><RotateCcw size={17} /> 再练一次</Link>}
        <Link to="/records" className="btn btn-ghost"><BookOpenCheck size={17} /> 全部记录</Link>
      </div>
    </div>
  );
}
