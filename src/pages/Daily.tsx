/**
 * 每日运势页面（/daily）
 * ------------------------------------------------------------
 * 原「每日一题」改为「每日运势」：
 * - 未填写出生信息时先显示表单；
 * - 填好后用本地算法排今日运势，展示今日寄语、避雷提醒与五样幸运小物；
 * - 右侧展示命主信息与算法依据，整体延续手账纸张风格。
 */
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Compass,
  Gem,
  Hash,
  MapPin,
  Palette,
  ShieldAlert,
  Sparkles,
  Type,
} from 'lucide-react';
import { PageIntro } from '../components/Layout';
import { birthFromProfile, computeDailyFortune, hasBirthInfo } from '../lib/dailyFortune';
import { useApp } from '../lib/storage';

/** 五行的中文名，用于把喜用五行数组展示成“水、木”这样的文案 */
const ELEMENT_NAME: Record<string, string> = { wood: '木', fire: '火', earth: '土', metal: '金', water: '水' };

export default function Daily() {
  // 读取本机资料；出生信息统一在「我的 → 编辑资料」里保存，这里只自动读取并排盘
  const { state } = useApp();
  const profile = state.profile;
  const ready = hasBirthInfo(profile);
  const birth = birthFromProfile(profile);
  // 每天打开页面时按当天日期重新计算，不需要用户手动操作
  const fortune = ready ? computeDailyFortune(new Date(), birth) : null;

  return (
    <div className="daily-page fortune-daily-page page-enter">
      <PageIntro
        title="今日运势"
        action={<div className="daily-streak-chip"><CalendarDays size={16} /> {fortune ? fortune.dateLabel : '今天'}</div>}
      />

      {!ready ? (
        <section className="paper-card fortune-onboard-card">
          <span className="daily-card-corner" aria-hidden="true"><BookOpen size={75} strokeWidth={0.7} /></span>
          <p className="section-kicker"><Sparkles size={15} /> 每日运势</p>
          <h2>先补全出生信息</h2>
          <Link to="/me?edit=1" className="btn btn-primary">去「我的」补全资料 <ArrowRight size={16} /></Link>
        </section>
      ) : fortune ? (
        <div className="daily-layout fortune-daily-layout">
          <section className="paper-card fortune-paper-main">
            <div className="tape" aria-hidden="true" />
            <header className="fortune-paper-head">
              <div>
                <p className="section-kicker"><span className="kicker-dot is-terracotta" /> 今日运势手账</p>
                <h2>{fortune.dateLabel}</h2>
              </div>
              <div className="fortune-head-tags">
                <span className="daily-badge"><Sparkles size={14} /> {fortune.tone === '顺' ? '今日顺遂' : '今日求稳'}</span>
              </div>
            </header>

            <div className="fortune-meta-line">
              <span>{fortune.dayPillar}日</span>
              <i aria-hidden="true" />
              <span>{fortune.buildGod}日</span>
              <i aria-hidden="true" />
              <span>{fortune.dayMaster}日主</span>
              <i aria-hidden="true" />
              <span>今日{fortune.relation}</span>
            </div>

            <blockquote className="fortune-quote is-large">
              <span className="fortune-label">今日寄语</span>
              <p>{fortune.message}</p>
            </blockquote>

            <div className="fortune-warning is-large">
              <span className="fortune-warning-icon"><ShieldAlert size={17} /></span>
              <div>
                <span>避雷提醒</span>
                <p>{fortune.warning}</p>
              </div>
            </div>

            <div className="fortune-lucky-title"><span>今日幸运小物</span><i aria-hidden="true" /></div>
            <div className="lucky-grid is-large">
              <div className="lucky-card is-color">
                <span className="lucky-swatch is-large" style={{ background: fortune.luckyColor.hex }} aria-hidden="true" />
                <small><Palette size={13} /> 幸运色</small>
                <strong>{fortune.luckyColor.name}</strong>
                <em>属{fortune.luckyColor.element} · {fortune.luckyColor.hex}</em>
              </div>
              <div className="lucky-card">
                <span className="lucky-big-number">{fortune.luckyNumber.value}</span>
                <small><Hash size={13} /> 幸运数字</small>
                <strong>{fortune.luckyNumber.note} · 属{fortune.luckyNumber.element}</strong>
              </div>
              <div className="lucky-card">
                <span className="lucky-big-icon"><Compass size={26} /></span>
                <small>幸运方位</small>
                <strong>{fortune.luckyDirection.value}</strong>
              </div>
              <div className="lucky-card">
                <span className="lucky-big-letter">{fortune.luckyLetter.value}</span>
                <small><Type size={13} /> 幸运字母</small>
                <strong>属{fortune.luckyLetter.element}</strong>
              </div>
              <div className="lucky-card is-wide">
                <span className="lucky-big-icon"><Gem size={25} /></span>
                <div>
                  <small>幸运饰品</small>
                  <strong>{fortune.luckyAccessory.name}</strong>
                  <em>属{fortune.luckyAccessory.element} · {fortune.luckyAccessory.note}</em>
                </div>
              </div>
            </div>

            <div className="daily-foot fortune-foot">
              <Link to="/fortune" className="text-link">去占卜与术数看看 <ArrowRight size={14} /></Link>
            </div>
          </section>

          <aside className="daily-side">
            <section className="paper-card fortune-profile-card">
              <p className="section-kicker"><MapPin size={15} /> 你的排盘信息</p>
              <h2>{fortune.dayMaster}日主</h2>
              <p className="fortune-profile-strength">{fortune.strengthLabel}</p>
              <dl className="fortune-profile-list">
                <div><dt>出生日期</dt><dd>{birth.date}{birth.time ? ` ${birth.time}` : ''}</dd></div>
                <div><dt>性别 / 城市</dt><dd>{birth.gender === 'male' ? '男' : '女'} · {birth.city}</dd></div>
                <div><dt>今日干支</dt><dd>{fortune.dayPillar}日（{fortune.monthPillar}月）</dd></div>
                <div><dt>建除十二神</dt><dd>{fortune.buildGod}日 · {fortune.buildMood}</dd></div>
                <div><dt>喜用五行</dt><dd>{fortune.favorable.map((el) => ELEMENT_NAME[el]).join('、')}</dd></div>
              </dl>
            </section>

            <section className="paper-card fortune-basis-card">
              <p className="section-kicker"><BookOpen size={15} /> 算法依据</p>
              <ul>
                {fortune.basis.map((line) => <li key={line}>{line}</li>)}
              </ul>
            </section>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
