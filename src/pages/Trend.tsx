import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BarChart3, Leaf, TrendingDown, TrendingUp } from 'lucide-react';
import { LineChart } from '../components/Charts';
import { EmptyState } from '../components/UI';
import { PageIntro } from '../components/Layout';
import { ASSESSMENTS, QUOTIENTS, SECTION_MAP } from '../lib/data';
import { formatTime } from '../lib/helpers';
import { useApp } from '../lib/storage';
import type { QuotientResult, ScaleResult } from '../lib/types';

/** 分数类测评趋势项：十商（含标准分与百分制）+ 直接给出总分的自评量表 */
interface TrendItem {
  id: string;
  kind: 'quotient' | 'assess';
  name: string;
  code: string;
  href: string;
  accent: string;
}

const TREND_ITEMS: TrendItem[] = [
  ...QUOTIENTS.map((q) => ({
    id: q.key,
    kind: 'quotient' as const,
    name: q.name,
    code: q.code,
    href: `/assess/quotient/${q.key}`,
    accent: '#287e5d',
  })),
  ...ASSESSMENTS.filter((a) => a.mode === 'scale').map((a) => ({
    id: a.id,
    kind: 'assess' as const,
    name: a.name,
    code: a.code,
    href: `/assess/assess/${a.id}`,
    accent: SECTION_MAP[a.section]?.color || '#287e5d',
  })),
];

type TrendResult = QuotientResult | ScaleResult;

/** 取一条记录用于趋势对比的分数：商值用展示总分，百分制量表用 percent */
function scoreOf(result: TrendResult): number {
  return result.mode === 'quotient' ? result.overall : result.percent;
}

/** 取该分数的量程上限：韦氏估算标准分按 160 记，其余按 scoreMax 或 100 记 */
function maxOf(result: TrendResult): number {
  if (result.mode === 'quotient') return result.scoreMax || 160;
  return 100;
}

/** 分数后缀：标准分不展示分母，其余展示 /满分 */
function suffixOf(result?: TrendResult): string {
  if (!result) return '';
  if (result.mode === 'quotient') return result.scoreMax ? `/${result.scoreMax}` : '';
  return '/100';
}

export default function Trend() {
  const { state } = useApp();
  const [params, setParams] = useSearchParams();
  const rawKey = params.get('key') || '';
  const item = TREND_ITEMS.find((entry) => entry.id === rawKey) || TREND_ITEMS[0];
  const expectedMode = item.kind === 'quotient' ? 'quotient' : 'scale';

  const records = state.records
    .filter((r) => r.assessmentId === item.id && r.result.mode === expectedMode)
    .sort((a, b) => a.ts - b.ts);
  const values = records.map((r) => scoreOf(r.result as TrendResult));
  const points = records.map((r, i) => ({
    label: `${new Date(r.ts).getMonth() + 1}/${new Date(r.ts).getDate()}`,
    value: values[i],
  }));

  const first = values[0];
  const last = values[values.length - 1];
  const delta = first !== undefined && last !== undefined ? last - first : 0;
  const best = values.length ? Math.max(...values) : 0;
  const latest = records[records.length - 1];
  const latestResult = latest?.result as TrendResult | undefined;
  const latestMax = latestResult ? maxOf(latestResult) : 100;
  const chartMax = Math.max(latestMax, ...values.map((v) => Math.ceil(v / 20) * 20));

  const latestQuotient = latestResult?.mode === 'quotient' ? latestResult : undefined;
  const firstQuotient = records[0]?.result.mode === 'quotient' ? (records[0].result as QuotientResult) : undefined;
  const latestScale = latestResult?.mode === 'scale' ? latestResult : undefined;
  const changes = latestQuotient && firstQuotient
    ? latestQuotient.subs.map((sub) => {
        const old = firstQuotient.subs.find((s) => s.key === sub.key);
        return { name: sub.name, value: sub.percent, delta: old ? sub.percent - old.percent : 0 };
      })
    : [];

  return (
    <div className="trend-page page-enter">
      <PageIntro
        title="成长趋势"
        action={<Link to={item.href} className="btn btn-ghost btn-sm">去测{item.name} <ArrowRight size={16} /></Link>}
      />

      <div className="trend-picker-row" role="tablist" aria-label="选择分数类测评">
        {TREND_ITEMS.map((entry) => (
          <button
            key={entry.id}
            className={entry.id === item.id ? 'is-active' : ''}
            onClick={() => setParams({ key: entry.id })}
            role="tab"
            aria-selected={entry.id === item.id}
          >
            <span>{entry.code}</span>{entry.name}
          </button>
        ))}
      </div>

      {records.length === 0 ? (
        <div className="paper-card">
          <EmptyState
            icon={<BarChart3 size={36} strokeWidth={1.4} />}
            title={`还没有${item.name}的记录`}
            action={<Link to={item.href} className="btn btn-primary">去测{item.name} <ArrowRight size={16} /></Link>}
          />
        </div>
      ) : (
        <>
          <div className="trend-stat-row">
            <div className="trend-stat">
              <span>最近得分</span>
              <strong>{last}<small>{suffixOf(latestResult)}</small></strong>
              <em>{latestResult?.level.label}</em>
            </div>
            <div className="trend-stat">
              <span>历史最高</span>
              <strong>{best}</strong>
              <em>{records.length} 次记录</em>
            </div>
            <div className="trend-stat">
              <span>首尾变化</span>
              <strong className={delta >= 0 ? 'is-up' : 'is-down'}>{delta > 0 ? '+' : ''}{delta}</strong>
              <em>{delta >= 0 ? <><TrendingUp size={14} /> 在往前走</> : <><TrendingDown size={14} /> 最近状态有起伏</>}</em>
            </div>
          </div>

          <div className="trend-grid">
            <section className="paper-card chart-card trend-chart-card">
              <header className="card-head">
                <div><p className="section-kicker">{item.code} · 历次得分</p><h2>{item.name}的变化</h2></div>
              </header>
              <LineChart data={points} color={item.accent} height={280} max={chartMax} />
            </section>

            {latestQuotient ? (
              <section className="paper-card trend-change-card">
                <header className="card-head"><div><p className="section-kicker">变化来自哪里</p><h2>{latestQuotient.subs.length} 个子维度</h2></div></header>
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
                <div className="soft-note"><Leaf size={15} /><p>当前相对最需要补的是「{latestQuotient.weakestName}」，可以从一次小练习开始。</p></div>
              </section>
            ) : latestScale ? (
              <section className="paper-card trend-change-card trend-scale-card">
                <header className="card-head"><div><p className="section-kicker">最近一次</p><h2>{latestScale.level.label}</h2></div></header>
                <p className="trend-scale-summary">{latestScale.summary}</p>
                {latestScale.tip && <div className="soft-note"><Leaf size={15} /><p>{latestScale.tip}</p></div>}
              </section>
            ) : (
              <section className="paper-card trend-change-card">
                <p className="feedback-empty">暂无维度数据。</p>
              </section>
            )}
          </div>

          <section className="paper-card trend-history-card">
            <header className="card-head"><div><p className="section-kicker">历次记录</p><h2>{records.length} 次作答</h2></div></header>
            <div className="trend-history-list">
              {[...records].reverse().map((r) => {
                const result = r.result as TrendResult;
                return (
                  <Link key={r.id} to={`/result/${r.id}`} className="trend-history-row">
                    <span className="trend-date">{formatTime(r.ts)}</span>
                    <span className="trend-level"><i style={{ background: item.accent }} />{result.level.label}</span>
                    <strong>{scoreOf(result)}<small>{suffixOf(result)}</small></strong>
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
