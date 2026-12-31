import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BarChart3, Leaf, TrendingDown, TrendingUp } from 'lucide-react';
import { LineChart } from '../components/Charts';
import { EmptyState } from '../components/UI';
import { PageIntro } from '../components/Layout';
import { QUOTIENTS, getQuotient } from '../lib/data';
import { formatTime } from '../lib/helpers';
import { useApp } from '../lib/storage';
import type { QuotientResult } from '../lib/types';

export default function Trend() {
  const { state } = useApp();
  const [params, setParams] = useSearchParams();
  const rawKey = params.get('key') || '';
  const key = QUOTIENTS.some((q) => q.key === rawKey) ? rawKey : 'iq';
  const meta = getQuotient(key)!;
  const records = state.records
    .filter((r) => r.kind === 'quotient' && r.assessmentId === key)
    .sort((a, b) => a.ts - b.ts);
  const points = records.map((r) => ({ label: `${new Date(r.ts).getMonth() + 1}/${new Date(r.ts).getDate()}`, value: (r.result as QuotientResult).overall }));
  const first = points[0]?.value;
  const last = points[points.length - 1]?.value;
  const delta = first !== undefined && last !== undefined ? last - first : 0;
  const best = points.length ? Math.max(...points.map((p) => p.value)) : 0;
  const latest = records[records.length - 1];
  const latestResult = latest?.result as QuotientResult | undefined;
  const firstResult = records[0]?.result as QuotientResult | undefined;
  const changes = latestResult && firstResult
    ? latestResult.subs.map((sub) => {
        const old = firstResult.subs.find((s) => s.key === sub.key);
        return { name: sub.name, value: sub.percent, delta: old ? sub.percent - old.percent : 0 };
      })
    : [];

  return (
    <div className="trend-page page-enter">
      <PageIntro
        title="成长趋势"
        action={<Link to={`/assess/quotient/${key}`} className="btn btn-ghost btn-sm">去测{meta.name} <ArrowRight size={16} /></Link>}
      />

      <div className="trend-picker-row" role="tablist" aria-label="选择商值">
        {QUOTIENTS.map((q) => (
          <button
            key={q.key}
            className={q.key === key ? 'is-active' : ''}
            onClick={() => setParams({ key: q.key })}
            role="tab"
            aria-selected={q.key === key}
          >
            <span>{q.code}</span>{q.name}
          </button>
        ))}
      </div>

      {records.length === 0 ? (
        <div className="paper-card">
          <EmptyState
            icon={<BarChart3 size={36} strokeWidth={1.4} />}
            title={`还没有${meta.name}的记录`}
            action={<Link to={`/assess/quotient/${key}`} className="btn btn-primary">去测{meta.name} <ArrowRight size={16} /></Link>}
          />
        </div>
      ) : (
        <>
          <div className="trend-stat-row">
            <div className="trend-stat"><span>最近得分</span><strong>{last}<small>/100</small></strong><em>{latestResult?.level.label}</em></div>
            <div className="trend-stat"><span>历史最高</span><strong>{best}</strong><em>{records.length} 次记录</em></div>
            <div className="trend-stat"><span>首尾变化</span><strong className={delta >= 0 ? 'is-up' : 'is-down'}>{delta > 0 ? '+' : ''}{delta}</strong><em>{delta >= 0 ? <><TrendingUp size={14} /> 在往前走</> : <><TrendingDown size={14} /> 最近状态有起伏</>}</em></div>
          </div>

          <div className="trend-grid">
            <section className="paper-card chart-card trend-chart-card">
              <header className="card-head">
                <div><p className="section-kicker">{meta.code} · 历次总分</p><h2>{meta.name}的变化</h2></div>
              </header>
              <LineChart data={points} color="#287e5d" height={280} />
            </section>

            <section className="paper-card trend-change-card">
              <header className="card-head"><div><p className="section-kicker">变化来自哪里</p><h2>四个子维度</h2></div></header>
              {latestResult ? (
                <div className="change-list">
                  {changes.map((c) => (
                    <div key={c.name} className="change-row">
                      <span>{c.name}</span>
                      <div className="change-bar"><i style={{ width: `${c.value}%` }} /></div>
                      <strong>{c.value}</strong>
                      {records.length > 1 && <em className={c.delta >= 0 ? 'is-up' : 'is-down'}>{c.delta > 0 ? '+' : ''}{c.delta}</em>}
                    </div>
                  ))}
                </div>
              ) : <p className="feedback-empty">暂无维度数据。</p>}
              <div className="soft-note"><Leaf size={15} /><p>{latestResult ? `当前相对最需要补的是「${latestResult.weakestName}」，可以从一次小练习开始。` : ''}</p></div>
            </section>
          </div>

          <section className="paper-card trend-history-card">
            <header className="card-head"><div><p className="section-kicker">历次记录</p><h2>{records.length} 次作答</h2></div></header>
            <div className="trend-history-list">
              {[...records].reverse().map((r) => {
                const result = r.result as QuotientResult;
                return (
                  <Link key={r.id} to={`/result/${r.id}`} className="trend-history-row">
                    <span className="trend-date">{formatTime(r.ts)}</span>
                    <span className="trend-level"><i style={{ background: '#287e5d' }} />{result.level.label}</span>
                    <strong>{result.overall}</strong>
                    <ArrowRight size={15} />
                  </Link>
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
