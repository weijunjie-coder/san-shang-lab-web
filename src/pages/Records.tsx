import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpenCheck,
  CalendarDays,
  ClipboardList,
  Download,
  Leaf,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { PageIntro } from '../components/Layout';
import { EmptyState } from '../components/UI';
import {
  currentStreak,
  dayKey,
  displayRecordValue,
  downloadJson,
  recordAccent,
  recordKindLabel,
  sortedRecords,
} from '../lib/helpers';
import { useApp } from '../lib/storage';
import type { AnyRecord } from '../lib/types';

function dayLabel(key: string): string {
  if (key === dayKey()) return '今天';
  if (key === dayKey(Date.now() - 24 * 3600 * 1000)) return '昨天';
  const [y, m, d] = key.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return `${m}月${d}日 · ${['周日', '周一', '周二', '周三', '周四', '周五', '周六'][date.getDay()]}`;
}

function RecordRow({ record, onDelete }: { record: AnyRecord; onDelete: (id: string) => void }) {
  const target = record.type === 'practice' ? `/practice-result/${record.id}` : record.type === 'paper' ? `/paper-result/${record.id}` : `/result/${record.id}`;
  const accent = recordAccent(record);
  const time = new Date(record.ts);
  const title = record.type === 'practice' ? record.questionTitle : record.type === 'paper' ? record.title : record.name;
  const subtitle = record.type === 'practice'
    ? `${record.sceneName} · 情境训练`
    : record.type === 'paper'
    ? `自主出题 · ${record.count} 道题`
    : `${recordKindLabel(record)} · ${record.tier === 'detail' ? '详尽版' : '精简版'}`;
  return (
    <div className="record-row">
      <Link to={target} className="record-link">
        <span className="record-icon" style={{ background: `color-mix(in srgb, ${accent} 11%, var(--card))`, color: `color-mix(in srgb, ${accent} 58%, var(--ink))` }}>
          {record.type === 'practice' ? <Sparkles size={19} /> : <BookOpenCheck size={19} />}
        </span>
        <span className="record-copy">
          <strong>{title}</strong>
          <small>{subtitle}</small>
        </span>
        <span className="record-time">{`${String(time.getHours()).padStart(2, '0')}:${String(time.getMinutes()).padStart(2, '0')}`}</span>
        <span className="record-value" style={{ color: `color-mix(in srgb, ${accent} 58%, var(--ink))`, background: `color-mix(in srgb, ${accent} 10%, var(--card))` }}>{displayRecordValue(record)}</span>
        <ArrowRight size={16} className="record-arrow" />
      </Link>
      <button
        className="record-delete"
        aria-label={`删除记录：${title}`}
        title="删除这条记录"
        onClick={() => {
          if (window.confirm(`删除「${title}」这条记录？`)) onDelete(record.id);
        }}
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}

export default function Records() {
  const { state, deleteRecord } = useApp();
  const [filter, setFilter] = useState<'all' | 'assessment' | 'practice' | 'paper'>('all');
  const allRecords = sortedRecords(state);
  const filtered = allRecords.filter((r) => filter === 'all' || r.type === filter);
  const groups = useMemo(() => {
    const map = new Map<string, AnyRecord[]>();
    filtered.forEach((r) => {
      const key = dayKey(r.ts);
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(r);
    });
    return Array.from(map.entries());
  }, [filtered]);

  const assessmentCount = state.records.length;
  const practiceCount = state.practice.length;
  const paperCount = state.papers.length;
  const streak = currentStreak(state);

  return (
    <div className="records-page page-enter">
      <PageIntro
        title="记录"
        action={
          <button className="btn btn-ghost btn-sm" onClick={() => downloadJson(`自画像-全部数据-${dayKey()}.json`, state)} disabled={!allRecords.length}>
            <Download size={16} /> 导出数据
          </button>
        }
      />

      <div className="record-stats">
        <div className="record-stat"><span><ClipboardList size={18} /> 测评</span><strong>{assessmentCount}<small> 次</small></strong></div>
        <div className="record-stat"><span><Sparkles size={18} /> 训练</span><strong>{practiceCount}<small> 次</small></strong></div>
        <div className="record-stat"><span><BookOpenCheck size={18} /> 自主出题</span><strong>{paperCount}<small> 份</small></strong></div>
        <div className="record-stat"><span><Leaf size={18} /> 连续练习</span><strong>{streak}<small> 天</small></strong></div>
      </div>

      <div className="record-toolbar">
        <div className="segmented-control" role="group" aria-label="记录筛选">
          <button className={filter === 'all' ? 'is-active' : ''} onClick={() => setFilter('all')}>全部 <span>{allRecords.length}</span></button>
          <button className={filter === 'assessment' ? 'is-active' : ''} onClick={() => setFilter('assessment')}>测评 <span>{assessmentCount}</span></button>
          <button className={filter === 'practice' ? 'is-active' : ''} onClick={() => setFilter('practice')}>训练 <span>{practiceCount}</span></button>
          <button className={filter === 'paper' ? 'is-active' : ''} onClick={() => setFilter('paper')}>自主出题 <span>{paperCount}</span></button>
        </div>
      </div>

      {filtered.length ? (
        <div className="record-groups">
          {groups.map(([date, list]) => (
            <section className="record-group" key={date}>
              <header className="record-group-head">
                <h2>{dayLabel(date)}</h2>
                <span>{list.length} 条</span>
              </header>
              <div className="paper-card record-list">
                {list.map((record) => <RecordRow key={record.id} record={record} onDelete={deleteRecord} />)}
              </div>
            </section>
          ))}
        </div>
      ) : allRecords.length === 0 ? (
        <div className="paper-card">
          <EmptyState
            icon={<CalendarDays size={34} strokeWidth={1.4} />}
            title="还没有留下记录"
            text="做完一项测评或完成一次情境练习，它会出现在这里。"
            action={<Link to="/assess" className="btn btn-primary">开始第一次探索 <ArrowRight size={16} /></Link>}
          />
        </div>
      ) : (
        <div className="paper-card">
          <EmptyState icon={<ClipboardList size={32} strokeWidth={1.4} />} title="这个筛选下还没有记录" text="换个分类看看。" compact />
        </div>
      )}
    </div>
  );
}
