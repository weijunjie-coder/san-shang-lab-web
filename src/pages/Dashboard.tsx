import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { CSSProperties } from 'react';
import type { AssessmentRecord } from '../lib/types';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  ClipboardList,
  Compass,
  Gem,
  Hash,
  Leaf,
  MessageCircleMore,
  Palette,
  PenLine,
  ShieldAlert,
  Sparkles,
  Type,
} from 'lucide-react';
import { QUOTIENTS, getAssessment, getQuotient, mbtiTypeOf } from '../lib/data';
import {
  QUOTIENT_TRAINING,
  QuotientTrainingTrendBlock,
} from '../components/TrainingTrendBlock';
import { birthFromProfile, computeDailyFortune, hasBirthInfo } from '../lib/dailyFortune';
import {
  activityCounts,
  currentStreak,
  dayKey,
  displayRecordValue,
  greetingOf,
  localDateLabel,
  recordAccent,
  relativeTime,
  sortedRecords,
} from '../lib/helpers';
import { useApp } from '../lib/storage';

// 手账卡片的轻微倾斜角度与图钉颜色循环，营造“随手钉在板子上”的手工感
const SCRAP_TILTS = ['-1.8deg', '1.3deg', '-0.8deg', '1.9deg', '-1.2deg', '0.9deg'];
const SCRAP_PINS = ['terracotta', 'sage', 'sky', 'butter', 'plum'];

/** 从一条测评记录里抽出适合钉在手账上的主结果与副说明 */
function scrapResultOf(record: AssessmentRecord) {
  const result = record.result;
  if (result.mode === 'quotient') {
    return { main: String(result.overall), unit: '分', sub: result.level.label };
  }
  if (result.mode === 'mbti') {
    const type = mbtiTypeOf(result.type);
    return { main: result.type || '已测', unit: '', sub: type?.cn || '人格类型' };
  }
  if (result.mode === 'scale') {
    return { main: result.level?.label || '已测', unit: '', sub: `得分 ${result.percent}%` };
  }
  const top = [...result.traits].sort((a, b) => b.percent - a.percent)[0];
  return { main: top?.name || '已测', unit: '', sub: top ? `${top.label} · ${top.percent}%` : '已生成结果' };
}

/** 单张图钉照片卡：点击直接回到最近一次结果 */
function ScrapCard({ record, index }: { record: AssessmentRecord; index: number }) {
  const quotient = record.kind === 'quotient' ? getQuotient(record.assessmentId) : undefined;
  const assess = record.kind === 'assess' ? getAssessment(record.assessmentId) : undefined;
  const meta = quotient || assess;
  // 商值元数据里带各自主题色；性格/学习/人际类测评按板块取色
  const accent = (quotient?.intro as { color?: string } | undefined)?.color
    || (record.section === 'career' ? '#426fa9' : record.section === 'study' ? '#b87328' : '#7756b3');
  const { main, unit, sub } = scrapResultOf(record);
  const isLongText = main.length > 4 && !/^\d+$/.test(main);
  const date = new Date(record.ts);
  const dateLabel = `${date.getMonth() + 1}.${String(date.getDate()).padStart(2, '0')}`;
  const style = {
    '--tilt': SCRAP_TILTS[index % SCRAP_TILTS.length],
    '--scrap-accent': accent,
  } as CSSProperties;

  return (
    <Link
      to={`/result/${record.id}`}
      className="scrap-card"
      style={style}
      aria-label={`${record.name}：${main}${unit}，${sub}，查看结果`}
    >
      <span className={`scrap-pin pin-${SCRAP_PINS[index % SCRAP_PINS.length]}`} aria-hidden="true" />
      <div className="scrap-photo">
        <span className="scrap-code">{record.code || meta?.code || '测评'}</span>
        <strong className={`scrap-value ${isLongText ? 'is-text' : ''}`}>
          {main}{unit && <small>{unit}</small>}
        </strong>
        <span className="scrap-result-sub">{sub}</span>
      </div>
      <div className="scrap-caption">
        <strong>{record.name}</strong>
        <span>{dateLabel}</span>
      </div>
    </Link>
  );
}

/** 看板手账板：只钉上用户真正测过的项目，商值与性格/能力测评混排 */
function ScrapbookBoard() {
  const { state } = useApp();
  // 同一个测评测过多次只保留最近一次，避免手账板被重复的旧记录堆满
  const latestMap: Record<string, AssessmentRecord> = {};
  state.records.forEach((record) => {
    const key = `${record.kind}:${record.assessmentId}`;
    if (!latestMap[key] || record.ts > latestMap[key].ts) latestMap[key] = record;
  });
  const pinned = Object.values(latestMap).sort((a, b) => b.ts - a.ts);

  return (
    <section className="paper-card atlas-card">
      <header className="atlas-head">
        <div>
          <p className="section-kicker"><span className="kicker-dot" /> 我的自画像</p>
          <h2>测评手账</h2>
        </div>
        <Link to="/records" className="soft-chip">已钉上 {pinned.length} 张 <ArrowUpRight size={14} /></Link>
      </header>

      <div className="scrap-board">
        {pinned.length > 0 ? (
          <div className="scrap-grid">
            {pinned.map((record, index) => <ScrapCard key={record.id} record={record} index={index} />)}
          </div>
        ) : (
          <div className="scrap-empty">
            <div className="scrap-empty-note">
              <span className="scrap-pin pin-terracotta" aria-hidden="true" />
              <strong>还没有测评</strong>
              <Link to="/assess" className="btn btn-primary btn-wide">去测第一项 <ArrowRight size={15} /></Link>
            </div>
          </div>
        )}
      </div>

      <div className="atlas-foot">
        <Link to="/assess" className="text-link">全部测评 <ArrowRight size={15} /></Link>
      </div>
    </section>
  );
}

/**
 * 看板右侧的每日运势手账
 * 出生信息统一在「我的 → 编辑资料」里维护并保存到本机状态，
 * 这里只负责按当天日期自动读取资料、生成今日运势，不在卡片里修改信息。
 */
function DailyCard() {
  const { state } = useApp();
  const profile = state.profile;
  // 资料里有完整出生信息时直接排盘，每天打开都会按当天日期重新生成
  const ready = hasBirthInfo(profile);
  const fortune = ready ? computeDailyFortune(new Date(), birthFromProfile(profile)) : null;

  return (
    <section className="daily-card paper-card daily-fortune-card">
      <div className="tape" aria-hidden="true" />
      <header className="daily-head">
        <div>
          <p className="section-kicker"><span className="kicker-dot is-terracotta" /> 每日运势</p>
          <h2>{fortune ? '今日运势手账' : '翻开今日手账'}</h2>
        </div>
        {fortune && (
          <span className="daily-badge"><Sparkles size={14} /> {fortune.tone === '顺' ? '今日顺遂' : '今日求稳'}</span>
        )}
      </header>

      {fortune ? (
        <>
          <div className="fortune-meta-line">
            <span>{fortune.dateLabel}</span>
            <i aria-hidden="true" />
            <span>{fortune.dayPillar}日 · {fortune.buildGod}日</span>
            <i aria-hidden="true" />
            <span>{fortune.dayMaster}日主</span>
          </div>

          <blockquote className="fortune-quote">
            <span className="fortune-label">今日寄语</span>
            <p>{fortune.message}</p>
          </blockquote>

          <div className="fortune-warning">
            <span className="fortune-warning-icon"><ShieldAlert size={16} /></span>
            <div>
              <span>避雷提醒</span>
              <p>{fortune.warning}</p>
            </div>
          </div>

          <div className="lucky-grid">
            <div className="lucky-tag is-wide">
              <span className="lucky-swatch" style={{ background: fortune.luckyColor.hex }} aria-hidden="true" />
              <div><small><Palette size={12} /> 幸运色</small><strong>{fortune.luckyColor.name}</strong></div>
            </div>
            <div className="lucky-tag">
              <span className="lucky-glyph is-number"><Hash size={13} /><b>{fortune.luckyNumber.value}</b></span>
              <div><small>幸运数字</small><strong>{fortune.luckyNumber.note}</strong></div>
            </div>
            <div className="lucky-tag">
              <span className="lucky-glyph"><Compass size={14} /></span>
              <div><small>幸运方位</small><strong>{fortune.luckyDirection.value}</strong></div>
            </div>
            <div className="lucky-tag">
              <span className="lucky-glyph is-letter"><b>{fortune.luckyLetter.value}</b></span>
              <div><small><Type size={12} /> 幸运字母</small><strong>属{fortune.luckyLetter.element}</strong></div>
            </div>
            <div className="lucky-tag">
              <span className="lucky-glyph"><Gem size={14} /></span>
              <div><small>幸运饰品</small><strong>{fortune.luckyAccessory.name}</strong></div>
            </div>
          </div>

          <div className="daily-foot fortune-foot">
            <Link to="/daily" className="text-link">完整运势手账 <ArrowRight size={14} /></Link>
          </div>
        </>
      ) : (
        <div className="fortune-locked">
          <span className="fortune-locked-icon"><Sparkles size={20} /></span>
          <strong>补全出生信息</strong>
          <Link to="/me?edit=1" className="btn btn-primary btn-sm">去「我的」补全资料 <ArrowRight size={15} /></Link>
        </div>
      )}
    </section>
  );
}

const MODE_LABEL: Record<string, string> = { talk: '说一说', think: '想一想', act: '做一做' };

function TrainingRecommendCard() {
  const { state } = useApp();
  const [selectedKey, setSelectedKey] = useState<string>(QUOTIENTS[0].key);
  const entry = QUOTIENT_TRAINING.find((e) => e.quotient.key === selectedKey) || QUOTIENT_TRAINING[0];
  const { quotient: meta, item } = entry;
  const records = state.practice.filter((p) => p.dim === item.key);
  const practicedScenes = new Set(records.map((r) => r.sceneKey));
  const scene = item.scenes.find((s) => s.question && !practicedScenes.has(s.key))
    || item.scenes.find((s) => s.question)
    || item.scenes[0];
  const question = scene?.question;

  return (
    <section className="paper-card training-recommend-card">
      <header className="training-head">
        <div>
          <p className="section-kicker"><span className="kicker-dot is-terracotta" /> 推荐训练</p>
          <h2>今天练什么</h2>
        </div>
        <label className="quotient-select">
          <select value={meta.key} onChange={(e) => setSelectedKey(e.target.value)} aria-label="选择查看哪个商">
            {QUOTIENTS.map((q) => <option key={q.key} value={q.key}>{q.code} · {q.name}</option>)}
          </select>
          <ChevronDown size={14} aria-hidden="true" />
        </label>
      </header>

      <div className="recommend-body">
        <div className="recommend-meta">
          <span className="recommend-code">{meta.code} · {meta.name}</span>
          {question && <span className="recommend-time"><Clock3 size={13} /> 约 {question.minutes} 分钟</span>}
        </div>
        <h3>{question?.title || `${meta.name}训练`}</h3>
        <p>{question?.scene || '选一个情境，写下你的判断与做法。'}</p>
        <div className="recommend-foot">
          <span>{scene?.name} · {MODE_LABEL[item.mode] || '练一练'}</span>
          {question && (
            <Link to={`/train/${item.key}/${scene.key}`} className="btn btn-primary btn-sm">
              开始做题 <ArrowRight size={15} />
            </Link>
          )}
        </div>
      </div>

      <QuotientTrainingTrendBlock selectedKey={meta.key} />
    </section>
  );
}


function ActivityCalendar() {
  const { state } = useApp();
  const cells = activityCounts(state, 30);
  const first = cells[0].date.split('-').map(Number);
  const blanks = (new Date(first[0], first[1] - 1, first[2]).getDay() + 6) % 7;
  const active = cells.filter((c) => c.count > 0).length;
  const streak = currentStreak(state);

  return (
    <section className="paper-card activity-card">
      <header className="card-head">
        <div>
          <p className="section-kicker"><CalendarDays size={15} /> 练习日历</p>
          <h2>近 30 天</h2>
        </div>
        <div className="calendar-stat"><strong>{active}</strong><span>天有记录</span></div>
      </header>
      <div className="calendar-months">
        <span>{first[1]}月</span>
        <span>今天</span>
      </div>
      <div className="calendar-weekdays" aria-hidden="true">
        {['一', '二', '三', '四', '五', '六', '日'].map((d) => <span key={d}>{d}</span>)}
      </div>
      <div className="calendar-grid" aria-label={`近 30 天有 ${active} 天留下记录`}>
        {Array.from({ length: blanks }).map((_, i) => <span key={`blank-${i}`} className="calendar-cell is-blank" />)}
        {cells.map((c) => (
          <span
            key={c.date}
            className={`calendar-cell ${c.count > 0 ? 'is-active' : ''} ${c.count > 1 ? 'is-strong' : ''} ${c.today ? 'is-today' : ''}`}
            title={`${c.date} · ${c.count ? `${c.count} 条记录` : '暂无记录'}`}
          >
            {c.day}
          </span>
        ))}
      </div>
      <div className="calendar-legend">
        <span><i className="legend-dot is-soft" /> 有练习</span>
        <span><i className="legend-dot is-strong" /> 2 条以上</span>
        <span className="calendar-streak"><Leaf size={14} /> 连续 {streak} 天</span>
      </div>
    </section>
  );
}

function RecentRecords() {
  const { state } = useApp();
  const records = sortedRecords(state).slice(0, 3);

  return (
    <section className="paper-card recent-card">
      <header className="card-head">
        <div>
          <p className="section-kicker"><ClipboardList size={15} /> 最近记录</p>
          <h2>成长的脚印</h2>
        </div>
        <Link to="/records" className="text-link">全部 <ArrowRight size={15} /></Link>
      </header>
      {records.length ? (
        <div className="recent-list">
          {records.map((r) => {
            const title = r.type === 'practice' ? r.questionTitle : r.type === 'paper' ? r.title : r.name;
            const target = r.type === 'practice' ? `/practice-result/${r.id}` : r.type === 'paper' ? `/paper-result/${r.id}` : `/result/${r.id}`;
            return (
              <Link key={r.id} to={target} className="recent-item">
                <span className="recent-icon" style={{ background: `color-mix(in srgb, ${recordAccent(r)} 11%, var(--card))`, color: `color-mix(in srgb, ${recordAccent(r)} 58%, var(--ink))` }}>
                  {r.type === 'practice' ? <Sparkles size={18} /> : <PenLine size={18} />}
                </span>
                <span className="recent-copy">
                  <strong>{title}</strong>
                  <small>{relativeTime(r.ts)}</small>
                </span>
                <span className="recent-value" style={{ color: `color-mix(in srgb, ${recordAccent(r)} 58%, var(--ink))` }}>{displayRecordValue(r)}</span>
                <ArrowRight size={15} className="recent-arrow" />
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="recent-empty">
          <div className="empty-illustration"><BookOpenCheck size={34} strokeWidth={1.4} /></div>
          <p>还没有记录</p>
          <Link to="/assess" className="btn btn-soft">选一项测评开始 <ArrowRight size={16} /></Link>
        </div>
      )}
    </section>
  );
}

export default function Dashboard() {
  const { state } = useApp();
  return (
    <div className="dashboard page-enter">
      <header className="dash-heading">
        <div>
          <p className="page-kicker">{localDateLabel()}</p>
          <h1>{greetingOf()}，{state.profile.name || '朋友'}<span className="title-dot">。</span></h1>
        </div>
        <Link to="/assess" className="btn btn-primary dash-cta">开始一项测评 <ArrowRight size={17} /></Link>
      </header>

      <div className="dash-hero-grid">
        <ScrapbookBoard />
        <DailyCard />
      </div>

      <div className="dash-lower-grid">
        <TrainingRecommendCard />
        <ActivityCalendar />
        <RecentRecords />
      </div>
    </div>
  );
}
