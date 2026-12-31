import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, Bot, LoaderCircle, RotateCcw, Sparkles } from 'lucide-react';
import AiText from './AiText';
import { AiError } from '../lib/ai';
import { isModelReady, useModelConfig } from '../lib/modelConfig';
import { generateFortuneInsight, type FortuneInsight } from '../lib/fortuneAi';
import type { FortuneItem } from '../lib/fortune';

export default function FortuneAiCard({ item, result }: { item: FortuneItem; result: unknown }) {
  const config = useModelConfig();
  const ready = isModelReady(config);
  const [insight, setInsight] = useState<FortuneInsight | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const seq = useRef(0);

  useEffect(() => {
    seq.current += 1;
    setInsight(null);
    setError('');
    setLoading(false);
  }, [result, item.id]);

  const generate = async () => {
    if (loading) return;
    const id = ++seq.current;
    setLoading(true);
    setError('');
    try {
      const next = await generateFortuneInsight(item, result, config);
      if (id === seq.current) setInsight(next);
    } catch (err) {
      if (id !== seq.current) return;
      setError(err instanceof AiError ? err.message : err instanceof Error ? err.message : '智能解读生成失败，请稍后再试。');
    } finally {
      if (id === seq.current) setLoading(false);
    }
  };

  return (
    <section className="paper-card ai-insight-card fortune-ai-card">
      <header className="ai-card-head">
        <div className="ai-title">
          <span className="ai-orb"><Sparkles size={20} /></span>
          <div>
            <p className="section-kicker">智能解读</p>
            <h2>{insight?.title || '换个方式再看一遍'}</h2>
          </div>
        </div>
        {ready && <span className="ai-model-chip"><Bot size={14} /> {config.model}</span>}
      </header>

      {insight ? (
        <>
          {insight.summary && <AiText text={insight.summary} />}
          {insight.sections.length > 0 && (
            <div className="fortune-ai-sections">
              {insight.sections.map((section, index) => (
                <section key={`${section.title}-${index}`} className="fortune-ai-section">
                  <h3>{section.title}</h3>
                  <p>{section.body}</p>
                  {section.detail && section.detail.length > 0 && (
                    <ul>{section.detail.map((line, i) => <li key={i}>{line}</li>)}</ul>
                  )}
                  {section.evidence && <small>依据：{section.evidence}</small>}
                </section>
              ))}
            </div>
          )}
          {insight.actions.length > 0 && (
            <div className="fortune-ai-actions">
              <h3>可以试试</h3>
              <ul>{insight.actions.map((action, index) => <li key={index}>{action}</li>)}</ul>
            </div>
          )}
          <div className="ai-card-foot">
            {ready && (
              <button type="button" className="text-button" onClick={generate} disabled={loading}>
                {loading ? <LoaderCircle size={14} className="spin" /> : <RotateCcw size={14} />} 重新生成
              </button>
            )}
          </div>
        </>
      ) : ready ? (
        <div className="ai-empty">
          <button type="button" className="btn btn-ai" onClick={generate} disabled={loading}>
            {loading ? <LoaderCircle size={17} className="spin" /> : <Sparkles size={17} />}
            {loading ? '正在生成解读…' : '生成智能解读'}
          </button>
        </div>
      ) : (
        <div className="ai-empty">
          <Link to="/model" className="btn btn-ai">去配置模型 <ArrowRight size={17} /></Link>
        </div>
      )}

      {error && (
        <div className="ai-error" role="alert">
          <AlertCircle size={16} />
          <p>{error}</p>
          {ready && <button type="button" className="text-button" onClick={generate} disabled={loading}>重试</button>}
        </div>
      )}
    </section>
  );
}
