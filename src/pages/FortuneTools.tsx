import { createContext, useContext, useRef, useState } from 'react';
import type { ChangeEvent, FormEvent, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, Bot, CalendarDays, ImagePlus, LoaderCircle, RotateCcw, Sparkles, Sprout, X } from 'lucide-react';
import AiText from '../components/AiText';
import FortuneAiCard from '../components/FortuneAiCard';
import FortuneGlyph from '../components/FortuneGlyph';
import { FORTUNE_AVAILABLE_IDS, type FortuneItem } from '../lib/fortune';
import { AiError } from '../lib/ai';
import { isModelReady, useModelConfig } from '../lib/modelConfig';
import { generateHomeReading, generatePalmReading, readFortuneImage } from '../lib/fortuneAi';
import fortuneEngine from '../vendor/fortune-engine.js';

const F: any = fortuneEngine;

interface FortuneResultContextValue {
  result: any;
  setResult: (value: any) => void;
}

const FortuneResultContext = createContext<FortuneResultContextValue | null>(null);

function useFortuneResultState(): [any, (value: any) => void] {
  const ctx = useContext(FortuneResultContext);
  if (!ctx) throw new Error('FortuneResultContext missing');
  return [ctx.result, ctx.setResult];
}

type Gender = 'male' | 'female';
interface BirthState { date: string; time: string; gender: Gender; city: string }
interface FortuneSection {
  title: string;
  body?: string;
  evidence?: string;
  source?: string;
  detail?: string[];
}

const CITIES = [
  { name: '北京', lat: 39.9, lon: 116.4 },
  { name: '上海', lat: 31.2, lon: 121.5 },
  { name: '广州', lat: 23.1, lon: 113.3 },
  { name: '成都', lat: 30.7, lon: 104.1 },
  { name: '西安', lat: 34.3, lon: 108.9 },
  { name: '哈尔滨', lat: 45.8, lon: 126.6 },
  { name: '乌鲁木齐', lat: 43.8, lon: 87.6 },
];

const ELEMENT_NAMES: Record<string, string> = { wood: '木', fire: '火', earth: '土', metal: '金', water: '水' };
const ELEMENT_ORDER = ['wood', 'fire', 'earth', 'metal', 'water'];

function pad(n: number): string { return n < 10 ? `0${n}` : String(n); }
function isoDate(d = new Date()): string { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
function isoDateTime(d = new Date()): string { return `${isoDate(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`; }
function parseDate(value: string) { const [year, month, day] = value.split('-').map(Number); return { year, month, day }; }
function parseTime(value: string) { const [hour, minute = 0] = value.split(':').map(Number); return { hour, minute }; }
function parseDateTime(value: string) { const [date, time = '00:00'] = value.split('T'); return { ...parseDate(date), ...parseTime(time) }; }
function cityOf(name: string) { return CITIES.find((c) => c.name === name) || CITIES[0]; }
function birthInput(value: BirthState) {
  const c = cityOf(value.city);
  return { ...parseDate(value.date), ...parseTime(value.time), gender: value.gender, city: c.name, longitude: c.lon, latitude: c.lat };
}
function validDate(value: string): boolean { return /^\d{4}-\d{2}-\d{2}$/.test(value); }

function BirthFields({ value, onChange, withCity = true }: { value: BirthState; onChange: (next: BirthState) => void; withCity?: boolean }) {
  return (
    <>
      <div className="fortune-field-row">
        <label className="fortune-field"><span>出生日期</span><input type="date" value={value.date} min="1900-01-01" max="2100-12-31" onChange={(e) => onChange({ ...value, date: e.target.value })} /></label>
        <label className="fortune-field"><span>出生时间</span><input type="time" value={value.time} onChange={(e) => onChange({ ...value, time: e.target.value })} /></label>
      </div>
      <div className="fortune-field-row">
        <label className="fortune-field"><span>性别</span><select value={value.gender} onChange={(e) => onChange({ ...value, gender: e.target.value as Gender })}><option value="male">男</option><option value="female">女</option></select></label>
        {withCity && <label className="fortune-field"><span>出生地</span><select value={value.city} onChange={(e) => onChange({ ...value, city: e.target.value })}>{CITIES.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}</select></label>}
      </div>
    </>
  );
}

function FieldError({ text }: { text: string }) {
  if (!text) return null;
  return <p className="fortune-error" role="alert"><AlertCircle size={15} /> {text}</p>;
}

function IntroCopy({ children }: { children: ReactNode }) {
  return <p className="fortune-form-copy">{children}</p>;
}

function ResultHead({ kicker, title, lead, chips }: { kicker: string; title: ReactNode; lead?: ReactNode; chips?: ReactNode }) {
  return (
    <header className="fortune-result-head">
      <p className="section-kicker">{kicker}</p>
      <h2>{title}</h2>
      {lead && <p className="fortune-lead">{lead}</p>}
      {chips && <div className="fortune-chips">{chips}</div>}
    </header>
  );
}

function SectionList({ sections }: { sections: FortuneSection[] }) {
  const list = (sections || []).filter((s) => s && (s.body || s.detail?.length));
  if (!list.length) return null;
  return (
    <div className="fortune-reading-list">
      {list.map((section, index) => (
        <article className="fortune-reading-item" key={`${section.title}-${index}`}>
          <span className="fortune-reading-no">{String(index + 1).padStart(2, '0')}</span>
          <div>
            <h3>{section.title}</h3>
            {section.body && <p>{section.body}</p>}
            {section.detail && section.detail.length > 0 && <ul className="fortune-detail-list">{section.detail.map((line, i) => <li key={i}>{line}</li>)}</ul>}
            {section.evidence && <small>{section.evidence}</small>}
            {section.source && <em>{section.source}</em>}
          </div>
        </article>
      ))}
    </div>
  );
}

function Placeholder({ text }: { text: string }) {
  return (
    <div className="fortune-placeholder">
      <span><Sparkles size={24} /></span>
      <p>{text}</p>
    </div>
  );
}

function HexLines({ binary }: { binary: string }) {
  if (!binary || binary.length !== 6) return null;
  const lines = [...binary].reverse();
  return (
    <div className="hex-lines" aria-hidden="true">
      {lines.map((bit, i) => <span key={i} className={bit === '1' ? 'is-yang' : 'is-yin'} />)}
    </div>
  );
}

/* ───────────── 星座 ───────────── */
function ZodiacTool() {
  const [date, setDate] = useState('2000-06-15');
  const [result, setResult] = useFortuneResultState();
  const [error, setError] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!validDate(date)) return setError('请选择一个有效的出生日期。');
    const r = F.zodiacEngine.computeZodiac(parseDate(date));
    if (!r) return setError('日期不合法，请检查后再试。');
    setError(''); setResult(r);
  };
  const extras = result ? F.localExtras.zodiacExtras(result).filter((s: FortuneSection) => s.title !== '性格关键词') : [];
  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><Sparkles size={15} /> 输入</p>
        <h2>出生月日</h2>
        <IntroCopy>按太阳星座的日期边界，读取你的星座倾向。</IntroCopy>
        <label className="fortune-field"><span>出生日期</span><input type="date" value={date} min="1900-01-01" max="2100-12-31" onChange={(e) => setDate(e.target.value)} /></label>
        <FieldError text={error} />
        <button className="btn btn-primary btn-wide" type="submit">查看我的星座 <ArrowRight size={16} /></button>
      </form>
      <div className="fortune-result-column">
        {!result ? <Placeholder text="填好出生日期，这里会出现你的太阳星座和性格线索。" /> : (
          <article className="paper-card fortune-result-card">
            <ResultHead kicker={`太阳星座 · ${F.zodiacEngine.formatRange(result.sign)}`} title={result.sign.name} lead={result.sign.traits[0]} />
            <ul className="fortune-bullet-list">{result.sign.traits.map((t: string) => <li key={t}>{t}</li>)}</ul>
            <SectionList sections={extras} />
          </article>
        )}
      </div>
    </div>
  );
}

/* ───────────── 小六壬 ───────────── */
function XiaoliurenTool() {
  const [when, setWhen] = useState(() => isoDateTime());
  const [result, setResult] = useFortuneResultState();
  const [error, setError] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const t = parseDateTime(when);
    const r = F.xiaoliuren.castByTime(t.year, t.month, t.day, t.hour);
    if (!r) return setError('时间不完整，请检查日期和时辰。');
    setError(''); setResult(r);
  };
  const extras = result ? F.localExtras.xiaoliurenExtras(result) : [];
  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><Sparkles size={15} /> 起课</p>
        <h2>当前时间</h2>
        <IntroCopy>按农历月、日、时推算六神掌诀。也可以改成你想问事的时刻。</IntroCopy>
        <label className="fortune-field"><span>起课时间</span><input type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} /></label>
        <button className="btn btn-ghost btn-sm fortune-now" type="button" onClick={() => setWhen(isoDateTime())}><RotateCcw size={14} /> 用现在的时刻</button>
        <FieldError text={error} />
        <button className="btn btn-primary btn-wide" type="submit">起课 <ArrowRight size={16} /></button>
      </form>
      <div className="fortune-result-column">
        {!result ? <Placeholder text="选好起课时间，这里会出现六神落位与一句可用的提醒。" /> : (
          <article className="paper-card fortune-result-card">
            <ResultHead kicker="小六壬 · 六神掌诀" title={result.god} lead={result.read} chips={<><span>{result.detail.element} · {result.detail.color}</span><span>方位：{result.detail.direction}</span><span>农历 {result.input.lunarMonth} 月 {result.input.lunarDay} 日</span></>} />
            <div className="fortune-fact-grid">
              <div><span>性格关键词</span><strong>{result.detail.trait}</strong></div>
              <div><span>时辰序号</span><strong>{result.input.hourBranch}</strong></div>
            </div>
            <SectionList sections={extras} />
            <details className="fortune-steps"><summary>看看推算步骤</summary>{result.steps.map((s: any, i: number) => <p key={i}><strong>{s.label}</strong> · {s.value}</p>)}</details>
          </article>
        )}
      </div>
    </div>
  );
}

/* ───────────── 梅花易数 / 日常问事 ───────────── */
function CastTool({ item }: { item: FortuneItem }) {
  const isGeneral = item.id === 'meihua';
  const [subject, setSubject] = useState(isGeneral ? 'travel' : item.id);
  const [method, setMethod] = useState<'time' | 'number'>('time');
  const [when, setWhen] = useState(() => isoDateTime());
  const [n1, setN1] = useState('12');
  const [n2, setN2] = useState('23');
  const [result, setResult] = useFortuneResultState();
  const [error, setError] = useState('');
  const subjectOptions = Object.keys(F.meihuaReading.SUBJECT_READ).map((key) => ({ key, name: F.meihuaReading.SUBJECT_READ[key].title || key }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const cast = method === 'time'
      ? F.meihuaCast.castByTime(parseDateTime(when).year, parseDateTime(when).month, parseDateTime(when).day, parseDateTime(when).hour)
      : F.meihuaCast.castByNumber(Number(n1), Number(n2));
    if (!cast) return setError('起卦信息不完整，请检查时间或数字。');
    const r = F.meihuaReading.read(subject, cast);
    if (!r) return setError('起卦信息不完整，请检查后再试。');
    setError(''); setResult(r);
  };

  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><Sparkles size={15} /> 起卦</p>
        <h2>{isGeneral ? '梅花易数' : item.name}</h2>
        <IntroCopy>{isGeneral ? '选一个此刻想问的主题，用时间或两个数字起卦。' : item.intro}</IntroCopy>
        {isGeneral && (
          <label className="fortune-field"><span>所问事项</span><select value={subject} onChange={(e) => setSubject(e.target.value)}>{subjectOptions.map((s) => <option key={s.key} value={s.key}>{s.name}</option>)}</select></label>
        )}
        <div className="fortune-field">
          <span>起卦方式</span>
          <div className="fortune-method-tabs"><button type="button" className={method === 'time' ? 'is-active' : ''} onClick={() => setMethod('time')}>按时间</button><button type="button" className={method === 'number' ? 'is-active' : ''} onClick={() => setMethod('number')}>按数字</button></div>
        </div>
        {method === 'time' ? (
          <label className="fortune-field"><span>起卦时间</span><input type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} /></label>
        ) : (
          <div className="fortune-field-row">
            <label className="fortune-field"><span>第一个数</span><input type="number" min="1" value={n1} onChange={(e) => setN1(e.target.value)} /></label>
            <label className="fortune-field"><span>第二个数</span><input type="number" min="1" value={n2} onChange={(e) => setN2(e.target.value)} /></label>
          </div>
        )}
        <FieldError text={error} />
        <button className="btn btn-primary btn-wide" type="submit">起卦解读 <ArrowRight size={16} /></button>
      </form>
      <div className="fortune-result-column">
        {!result ? <Placeholder text="起好一卦，这里会出现本卦、变卦和行动提示。" /> : (
          <article className="paper-card fortune-result-card">
            <ResultHead kicker={`梅花易数 · ${result.title}`} title={result.ben.fullName} lead={result.ben.reading} chips={<><span>体卦 {result.body.name} · {result.body.elementName}</span><span>用卦 {result.use.name} · {result.use.elementName}</span><span>{result.relationName}</span></>} />
            <div className="fortune-gua-row">
              <div className="fortune-gua-block"><HexLines binary={result.ben.binary} /><div><span>本卦</span><strong>{result.ben.fullName}</strong><small>{result.ben.image}</small></div></div>
              {result.bian && <div className="fortune-gua-block"><HexLines binary={result.bian.binary} /><div><span>变卦</span><strong>{result.bian.fullName}</strong><small>{result.bian.image}</small></div></div>}
            </div>
            {result.sections && <SectionList sections={result.sections} />}
          </article>
        )}
      </div>
    </div>
  );
}

/* ───────────── 择日 ───────────── */
function DatepickTool() {
  const [subject, setSubject] = useState('move');
  const [start, setStart] = useState(() => isoDate());
  const [end, setEnd] = useState(() => isoDate(new Date(Date.now() + 10 * 86400000)));
  const [result, setResult] = useFortuneResultState();
  const [error, setError] = useState('');
  const subjects = F.matters.DATE_SUBJECTS;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!validDate(start) || !validDate(end) || start > end) return setError('请选择有效的起止日期，结束日期要晚于开始日期。');
    const r = F.matters.pickDates(subject, start, end);
    if (!r) return setError('这段时间暂时无法推算，请缩短日期范围后再试。');
    setError(''); setResult(r);
  };
  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><CalendarDays size={15} /> 择日</p>
        <h2>选一个日期范围</h2>
        <IntroCopy>按十二建除对照所办事项，给出这段日期里的吉日参考。</IntroCopy>
        <label className="fortune-field"><span>所办事项</span><select value={subject} onChange={(e) => setSubject(e.target.value)}>{Object.entries(subjects).map(([key, val]: [string, any]) => <option key={key} value={key}>{val.name}</option>)}</select></label>
        <div className="fortune-field-row">
          <label className="fortune-field"><span>开始日期</span><input type="date" value={start} onChange={(e) => setStart(e.target.value)} /></label>
          <label className="fortune-field"><span>结束日期</span><input type="date" value={end} onChange={(e) => setEnd(e.target.value)} /></label>
        </div>
        <FieldError text={error} />
        <button className="btn btn-primary btn-wide" type="submit">查看择日参考 <ArrowRight size={16} /></button>
      </form>
      <div className="fortune-result-column">
        {!result ? <Placeholder text="选好事项和日期范围，这里会列出吉日、平日与需要避开的日子。" /> : (
          <article className="paper-card fortune-result-card">
            <ResultHead kicker="十二建除 · 择日参考" title={result.subjectName} lead={`${result.start} 至 ${result.end} · 共 ${result.totalDays} 天`} chips={<><span>宜事优先 {result.preferred.length} 天</span><span>避开 {result.avoidedCount} 天</span></>} />
            <div className="datepick-list">
              {result.items.map((d: any) => (
                <div key={d.date} className={`datepick-row level-${d.level === '吉' ? 'good' : d.level === '忌' ? 'bad' : 'plain'}`}>
                  <span className="datepick-date">{d.date.slice(5)}<small>{d.zhi}</small></span>
                  <span className="datepick-tag">{d.tag}</span>
                  <span className="datepick-jianchu">建除：{d.jianchu}</span>
                  <strong>{d.level}</strong>
                </div>
              ))}
            </div>
          </article>
        )}
      </div>
    </div>
  );
}

/* ───────────── 六十四卦 ───────────── */
function HexagramTool({ item }: { item: FortuneItem }) {
  const [method, setMethod] = useState<'time' | 'number' | 'coins'>('time');
  const [when, setWhen] = useState(() => isoDateTime());
  const [n1, setN1] = useState('12');
  const [n2, setN2] = useState('23');
  const [result, setResult] = useFortuneResultState();
  const [error, setError] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    let r = null;
    if (method === 'time') { const t = parseDateTime(when); r = F.hexagramCast.castByTime(t.year, t.month, t.day, t.hour); }
    if (method === 'number') r = F.hexagramCast.castByNumber(Number(n1), Number(n2));
    if (method === 'coins') r = F.hexagramCast.castByCoins(Date.now());
    if (!r) return setError('起卦信息不完整，请检查后再试。');
    setError(''); setResult(r);
  };
  const extras = result ? F.localExtras.hexagramExtras(result) : [];
  const moving = result?.dongYao || [];
  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><Sparkles size={15} /> 起卦</p>
        <h2>六十四卦</h2>
        <IntroCopy>{item.intro}</IntroCopy>
        <div className="fortune-field">
          <span>起卦方式</span>
          <div className="fortune-method-tabs make-three"><button type="button" className={method === 'time' ? 'is-active' : ''} onClick={() => setMethod('time')}>时间</button><button type="button" className={method === 'number' ? 'is-active' : ''} onClick={() => setMethod('number')}>数字</button><button type="button" className={method === 'coins' ? 'is-active' : ''} onClick={() => setMethod('coins')}>铜钱</button></div>
        </div>
        {method === 'time' && <label className="fortune-field"><span>起卦时间</span><input type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} /></label>}
        {method === 'number' && <div className="fortune-field-row"><label className="fortune-field"><span>上卦数</span><input type="number" value={n1} onChange={(e) => setN1(e.target.value)} /></label><label className="fortune-field"><span>下卦数</span><input type="number" value={n2} onChange={(e) => setN2(e.target.value)} /></label></div>}
        {method === 'coins' && <p className="fortune-form-note">抛出三枚铜钱六次，以当下的随机落点成卦。</p>}
        <FieldError text={error} />
        <button className="btn btn-primary btn-wide" type="submit">起卦 <ArrowRight size={16} /></button>
      </form>
      <div className="fortune-result-column">
        {!result ? <Placeholder text="选定起卦方式，看看本卦与变卦的卦象。" /> : (
          <article className="paper-card fortune-result-card">
            <ResultHead kicker="六十四卦 · 卦象" title={result.ben.fullName} lead={result.ben.reading} chips={<><span>{result.ben.tendency === 'active' ? '卦势偏推进' : result.ben.tendency === 'waiting' ? '卦势偏等待' : '卦势中庸'}</span><span>{moving.length ? `第 ${moving.join('、')} 爻动` : '无动爻'}</span></>} />
            <div className="fortune-gua-row">
              <div className="fortune-gua-block"><HexLines binary={result.ben.binary} /><div><span>本卦</span><strong>{result.ben.fullName}</strong><small>{result.ben.image}</small></div></div>
              {result.bian && <div className="fortune-gua-block"><HexLines binary={result.bian.binary} /><div><span>变卦</span><strong>{result.bian.fullName}</strong><small>{result.bian.image}</small></div></div>}
            </div>
            <SectionList sections={extras} />
          </article>
        )}
      </div>
    </div>
  );
}

/* ───────────── 姓名学 ───────────── */
function NameTool() {
  const [name, setName] = useState('张小明');
  const [result, setResult] = useFortuneResultState();
  const [error, setError] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const r = F.nameWuge.computeWuge(name.trim());
    if (!r || !r.ok) return setError(r?.message || r?.msg || '这个名字里包含暂时未收录的字，换一个名字试试。');
    setError(''); setResult(r);
  };
  const extras = result ? F.localExtras.nameExtras(result) : [];
  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><Sparkles size={15} /> 姓名</p>
        <h2>名字里的结构</h2>
        <IntroCopy>按康熙笔画计算五格与三才，从字形结构看一份传统姓名学参考。</IntroCopy>
        <label className="fortune-field"><span>姓名</span><input type="text" value={name} maxLength={12} placeholder="输入姓名" onChange={(e) => setName(e.target.value)} /></label>
        <FieldError text={error} />
        <button className="btn btn-primary btn-wide" type="submit">看五格三才 <ArrowRight size={16} /></button>
      </form>
      <div className="fortune-result-column">
        {!result ? <Placeholder text="输入一个姓名，看看康熙笔画下的五格与三才。" /> : (
          <article className="paper-card fortune-result-card">
            <ResultHead kicker="姓名学 · 康熙笔画" title={result.fullName} lead={`${result.surname} · ${result.given}`} chips={result.strokeList.map((s: any) => <span key={s.char}>{s.char} · {s.strokes} 画</span>)} />
            <div className="name-grid">
              {result.details.map((d: any) => <div key={d.key} className="name-cell"><span>{d.name}</span><strong>{d.value}</strong><small>{d.element} · {d.role}</small></div>)}
            </div>
            <p className="fortune-form-note">三才：{result.sancai.label}。{result.sancai.note}</p>
            <SectionList sections={extras} />
            <p className="fortune-fine-print">{result.note}</p>
          </article>
        )}
      </div>
    </div>
  );
}

/* ───────────── 塔罗 ───────────── */
function TarotTool({ item }: { item: FortuneItem }) {
  const [question, setQuestion] = useState('');
  const [cards, setCards] = useFortuneResultState();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const seed = (Date.now() ^ (question.length * 7919)) >>> 0;
    const deck = F.tarotDraw.shuffle(seed);
    setCards(F.tarotDraw.drawSelected(deck, [0, 1, 2]));
  };
  const extras = cards ? F.localExtras.tarotExtras(cards) : [];
  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><Sparkles size={15} /> 抽牌</p>
        <h2>三张牌阵</h2>
        <IntroCopy>{item.intro} 过去、现在、未来各一张。</IntroCopy>
        <label className="fortune-field"><span>所问事项（可留空）</span><input type="text" value={question} maxLength={60} placeholder="例如：我该如何面对这段时间的变化？" onChange={(e) => setQuestion(e.target.value)} /></label>
        <button className="btn btn-primary btn-wide" type="submit"><Sparkles size={16} /> {cards ? '重新抽三张' : '抽三张牌'} <ArrowRight size={16} /></button>
      </form>
      <div className="fortune-result-column">
        {!cards ? <Placeholder text="静下心想想你的问题，再抽三张牌看看牌面的象征。" /> : (
          <article className="paper-card fortune-result-card">
            <ResultHead kicker="塔罗 · 三张牌阵" title="过去 · 现在 · 未来" lead={question ? `所问：${question}` : undefined} />
            <div className="tarot-grid">
              {cards.map((card: any) => (
                <div className={`tarot-card ${card.reversed ? 'is-reversed' : ''}`} key={card.id}>
                  <span className="tarot-position">{card.position}</span>
                  <span className="tarot-symbol"><Sparkles size={23} /></span>
                  <h3>{card.name}</h3>
                  <em>{card.reversed ? '逆位' : '正位'}</em>
                  <div className="tarot-keywords">{card.keywords.map((k: string) => <span key={k}>{k}</span>)}</div>
                  <p>{card.text}</p>
                </div>
              ))}
            </div>
            <SectionList sections={extras} />
          </article>
        )}
      </div>
    </div>
  );
}

/* ───────────── 星盘 ───────────── */
function NatalTool({ item }: { item: FortuneItem }) {
  const [birth, setBirth] = useState<BirthState>({ date: '2000-06-15', time: '10:30', gender: 'male', city: '北京' });
  const [result, setResult] = useFortuneResultState();
  const [error, setError] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!validDate(birth.date)) return setError('请选择一个有效的出生日期。');
    const b = birthInput(birth);
    const r = F.natal.computeNatal({ ...b, lat: b.latitude, lon: b.longitude });
    if (!r) return setError('出生信息不完整，请检查日期与时间。');
    setError(''); setResult(r);
  };
  const extras = result ? F.localExtras.natalExtras(result) : [];
  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><Sparkles size={15} /> 出生信息</p>
        <h2>看太阳、月亮与上升</h2>
        <IntroCopy>{item.intro}</IntroCopy>
        <BirthFields value={birth} onChange={setBirth} />
        <FieldError text={error} />
        <button className="btn btn-primary btn-wide" type="submit">生成我的星盘 <ArrowRight size={16} /></button>
      </form>
      <div className="fortune-result-column">
        {!result ? <Placeholder text="填好出生信息，这里会出现太阳、月亮、上升与元素分布。" /> : (
          <article className="paper-card fortune-result-card">
            <ResultHead kicker="西方占星 · 简化星盘" title={`${result.sun.name} · ${result.moon.name} · ${result.ascendant.name}`} lead={`太阳 ${result.sun.degree}° · 月亮 ${result.moon.degree}° · 上升 ${result.ascendant.degree}°`} />
            <div className="natal-big-three">
              <div><span>太阳</span><strong>{result.sun.name}</strong><small>核心性格</small></div>
              <div><span>月亮</span><strong>{result.moon.name}</strong><small>情绪需要</small></div>
              <div><span>上升</span><strong>{result.ascendant.name}</strong><small>外显姿态</small></div>
            </div>
            <div className="element-bars">
              {ELEMENT_ORDER.filter((key) => result.elements.percents[key] !== undefined).map((key) => (
                <div className="element-bar-row" key={key}><span>{result.elements.names[key] || ELEMENT_NAMES[key]}</span><div><i style={{ width: `${result.elements.percents[key]}%` }} /></div><strong>{Math.round(result.elements.percents[key])}%</strong></div>
              ))}
            </div>
            <SectionList sections={extras} />
            <p className="fortune-fine-print">{result.note}</p>
          </article>
        )}
      </div>
    </div>
  );
}

/* ───────────── 八字 ───────────── */
function BaziTool({ item }: { item: FortuneItem }) {
  const [birth, setBirth] = useState<BirthState>({ date: '2000-06-15', time: '10:30', gender: 'male', city: '北京' });
  const [data, setData] = useFortuneResultState();
  const [error, setError] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!validDate(birth.date)) return setError('请选择一个有效的出生日期。');
    const input = birthInput(birth);
    try {
      const raw = F.baziPillars.computePillars(input);
      if (!raw) return setError('出生信息不完整，请检查日期与时间。');
      const wuxing = F.baziWuxing.computeWuxing(raw);
      const extras = F.localExtras.baziExtras(raw, wuxing);
      setError(''); setData({ raw, wuxing, extras });
    } catch {
      setError('出生信息不完整，请检查日期与时间。');
    }
  };
  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><Sparkles size={15} /> 出生信息</p>
        <h2>四柱与五行</h2>
        <IntroCopy>{item.intro}</IntroCopy>
        <BirthFields value={birth} onChange={setBirth} />
        <FieldError text={error} />
        <button className="btn btn-primary btn-wide" type="submit">排四柱看五行 <ArrowRight size={16} /></button>
      </form>
      <div className="fortune-result-column">
        {!data ? <Placeholder text="填好出生信息，这里会出现年、月、日、时四柱和五行分布。" /> : (
          <article className="paper-card fortune-result-card">
            <ResultHead kicker="八字 · 四柱五行" title={`日主${data.wuxing.dayMaster.gan} · ${data.wuxing.dayMaster.name}`} lead={`四柱：${['year', 'month', 'day', 'hour'].map((k) => data.raw.pillars[k].name).join(' · ')}`} />
            <div className="pillar-grid">
              {(['year', 'month', 'day', 'hour'] as const).map((key) => {
                const p = data.raw.pillars[key];
                return <div className="pillar-cell" key={key}><span>{({ year: '年柱', month: '月柱', day: '日柱', hour: '时柱' } as Record<string, string>)[key]}</span><strong>{p.gan}<i>{p.zhi}</i></strong></div>;
              })}
            </div>
            <div className="element-bars">
              {ELEMENT_ORDER.map((key) => (
                <div className="element-bar-row" key={key}><span>{ELEMENT_NAMES[key]}</span><div><i style={{ width: `${data.wuxing.percents[key]}%` }} /></div><strong>{data.wuxing.percents[key]}%</strong></div>
              ))}
            </div>
            <SectionList sections={data.extras} />
          </article>
        )}
      </div>
    </div>
  );
}

/* ───────────── 紫微斗数 ───────────── */
function ZiweiTool({ item }: { item: FortuneItem }) {
  const [birth, setBirth] = useState<BirthState>({ date: '2000-06-15', time: '10:30', gender: 'male', city: '北京' });
  const [chart, setChart] = useFortuneResultState();
  const [error, setError] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!validDate(birth.date)) return setError('请选择一个有效的出生日期。');
    const b = birthInput(birth);
    const r = F.ziwei.computeChart({ year: b.year, month: b.month, day: b.day, hour: b.hour, gender: b.gender });
    if (!r) return setError('出生信息不完整，请检查日期与时间。');
    setError(''); setChart(r);
  };
  const extras = chart ? F.localExtras.ziweiExtras(chart) : [];
  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><Sparkles size={15} /> 出生信息</p>
        <h2>十二宫星曜</h2>
        <IntroCopy>{item.intro}</IntroCopy>
        <BirthFields value={birth} onChange={setBirth} />
        <FieldError text={error} />
        <button className="btn btn-primary btn-wide" type="submit">排紫微命盘 <ArrowRight size={16} /></button>
      </form>
      <div className="fortune-result-column">
        {!chart ? <Placeholder text="填好出生信息，这里会出现命宫、身宫与十二宫的星曜。" /> : (
          <article className="paper-card fortune-result-card">
            <ResultHead kicker="紫微斗数 · 十二宫" title={`${chart.bureau} · 命宫${chart.lifePalace.zhi}`} lead={`农历 ${chart.lunar.year} 年 ${chart.lunar.month} 月 ${chart.lunar.day} 日 · 身宫${chart.bodyPalace.zhi}`} />
            <div className="ziwei-grid">
              {[...chart.palaces].sort((a: any, b: any) => a.zhiIndex - b.zhiIndex).map((p: any) => (
                <div className={`ziwei-cell ${p.isLife ? 'is-life' : ''}`} key={p.zhiIndex}>
                  <span>{p.name}<small>{p.zhi}{p.gan}</small></span>
                  <strong>{p.stars.length ? p.stars.join(' · ') : '—'}</strong>
                </div>
              ))}
            </div>
            <SectionList sections={extras} />
          </article>
        )}
      </div>
    </div>
  );
}

/* ───────────── 解梦 / 测字 / 求签 / 掷筊 ───────────── */
function DreamTool() {
  const [text, setText] = useState('');
  const [emotion, setEmotion] = useState('calm');
  const [result, setResult] = useFortuneResultState();
  const [error, setError] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim().length < 4) return setError('至少写下四个字，再描述一下梦里发生了什么。');
    const r = F.play.readDream(text, emotion);
    if (!r) return setError('没有读懂这段梦，可以再具体描述一些。');
    setError(''); setResult(r);
  };
  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><Sparkles size={15} /> 梦境</p>
        <h2>把梦写下来</h2>
        <IntroCopy>写下梦里最清楚的画面、人物或物件，以及醒来时的情绪。</IntroCopy>
        <label className="fortune-field"><span>梦境描述</span><textarea rows={5} value={text} maxLength={200} placeholder="例如：我梦见自己走在水边，水里有一条鱼……" onChange={(e) => setText(e.target.value)} /></label>
        <label className="fortune-field"><span>梦里的情绪</span><select value={emotion} onChange={(e) => setEmotion(e.target.value)}>{Object.entries(F.play.DREAM_EMOTION).map(([key, val]: [string, any]) => <option key={key} value={key}>{({ calm: '平静', fear: '害怕', joy: '轻快', sad: '低落', angry: '生气' } as Record<string, string>)[key] || key}</option>)}</select></label>
        <FieldError text={error} />
        <button className="btn btn-primary btn-wide" type="submit">解这个梦 <ArrowRight size={16} /></button>
      </form>
      <div className="fortune-result-column">
        {!result ? <Placeholder text="把梦写下来，看看传统梦象与常见心理象征怎么读。" /> : (
          <article className="paper-card fortune-result-card">
            <ResultHead kicker="解梦 · 传统象征" title="梦的线索" lead={result.emotionText} />
            <div className="dream-items">
              {result.items.map((it: any) => <div className="dream-item" key={it.title}><h3>{it.title}<small>{it.evidence}</small></h3><p>{it.body}</p><p className="dream-psyc">{it.psyc}</p><em>{it.hint}</em></div>)}
              {!result.items.length && <p className="fortune-form-note">这段梦里没有出现常见的象征物，换个更具体的描述试试。</p>}
            </div>
          </article>
        )}
      </div>
    </div>
  );
}

function GlyphTool() {
  const [char, setChar] = useState('福');
  const [strokes, setStrokes] = useState('');
  const [result, setResult] = useFortuneResultState();
  const [error, setError] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!char.trim()) return setError('先写下一个字。');
    const r = F.play.readGlyph(char.trim(), Number(strokes) || NaN);
    if (!r) return setError('测字一次只看一到两个字，换一个字试试。');
    setError(''); setResult(r);
  };
  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><Sparkles size={15} /> 测字</p>
        <h2>写一个字</h2>
        <IntroCopy>看字形部首与笔画五行的传统对应。</IntroCopy>
        <label className="fortune-field"><span>要测的字</span><input type="text" value={char} maxLength={2} placeholder="一到两个字" onChange={(e) => setChar(e.target.value)} /></label>
        <label className="fortune-field"><span>笔画数（可留空）</span><input type="number" min="1" max="40" value={strokes} placeholder="如 13" onChange={(e) => setStrokes(e.target.value)} /></label>
        <FieldError text={error} />
        <button className="btn btn-primary btn-wide" type="submit">拆字看看 <ArrowRight size={16} /></button>
      </form>
      <div className="fortune-result-column">
        {!result ? <Placeholder text="写下一个此刻在意的字，看看字形里的传统线索。" /> : (
          <article className="paper-card fortune-result-card">
            <ResultHead kicker="测字术 · 拆字与笔画" title={result.char} lead={result.radicalName ? `部首：${result.radicalName} · 五行：${result.elementName}` : `五行：${result.elementName}`} />
            <SectionList sections={result.items.map((it: any) => ({ title: it.title, body: it.body, evidence: it.evidence }))} />
          </article>
        )}
      </div>
    </div>
  );
}

function LotTool({ item }: { item: FortuneItem }) {
  const [no, setNo] = useState('1');
  const [question, setQuestion] = useState('');
  const [result, setResult] = useFortuneResultState();
  const [error, setError] = useState('');
  const signs = F.play.LOT_SIGNS;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const r = F.play.readLot(Number(no));
    if (!r) return setError('请选择一支签。');
    setError(''); setResult(r);
  };
  const extras = result ? F.localExtras.lotExtras(result) : [];
  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><Sparkles size={15} /> 求签</p>
        <h2>选一支签</h2>
        <IntroCopy>{item.intro}</IntroCopy>
        <label className="fortune-field"><span>所求事项（可留空）</span><input type="text" value={question} maxLength={60} placeholder="例如：最近的实习选择" onChange={(e) => setQuestion(e.target.value)} /></label>
        <label className="fortune-field"><span>签号</span><select value={no} onChange={(e) => setNo(e.target.value)}>{signs.map((s: any) => <option key={s.no} value={s.no}>{String(s.no).padStart(3, '0')} · {s.title}</option>)}</select></label>
        <FieldError text={error} />
        <button className="btn btn-primary btn-wide" type="submit">看这支签 <ArrowRight size={16} /></button>
      </form>
      <div className="fortune-result-column">
        {!result ? <Placeholder text="选一支签，看看签诗与签意。" /> : (
          <article className="paper-card fortune-result-card">
            <ResultHead kicker={`观音签 · ${result.level}`} title={`第 ${result.no} 签 · ${result.title}`} lead={question ? `所问：${question}` : undefined} />
            <blockquote className="lot-poem">{result.poem.split(/[；]/).map((line: string, i: number) => <span key={i}>{line.replace(/；/g, '')}</span>)}</blockquote>
            <p className="fortune-lead">{result.read}</p>
            <SectionList sections={extras} />
          </article>
        )}
      </div>
    </div>
  );
}

function JiaobeiTool({ item }: { item: FortuneItem }) {
  const [picks, setPicks] = useState<string[]>(['sheng', 'sheng', 'sheng']);
  const [result, setResult] = useFortuneResultState();
  const kinds = F.play.JIAOBEI_KINDS;
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const r = F.play.readJiaobei(picks);
    if (!r) return;
    setResult(r);
  };
  const extras = result ? F.localExtras.jiaobeiExtras(result) : [];
  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><Sparkles size={15} /> 掷筊</p>
        <h2>三次落点</h2>
        <IntroCopy>{item.intro}</IntroCopy>
        {picks.map((pick, index) => (
          <label className="fortune-field" key={index}><span>第 {index + 1} 次</span><select value={pick} onChange={(e) => setPicks((prev) => prev.map((p, i) => (i === index ? e.target.value : p)))}>{Object.entries(kinds).map(([key, val]: [string, any]) => <option key={key} value={key}>{val.name} · {val.meaning}</option>)}</select></label>
        ))}
        <button className="btn btn-primary btn-wide" type="submit">看掷筊结果 <ArrowRight size={16} /></button>
      </form>
      <div className="fortune-result-column">
        {!result ? <Placeholder text="选好三次落点，看看这次问事的结果。" /> : (
          <article className="paper-card fortune-result-card">
            <ResultHead kicker="掷筊 · 三掷结果" title={result.summary} lead={`圣筊 ${result.shengCount} · 笑筊 ${result.xiaoCount} · 阴筊 ${result.yinCount}`} />
            <SectionList sections={result.detail.map((d: any) => ({ title: `第 ${d.index} 次 · ${d.name}`, body: d.read, evidence: d.meaning }))} />
            <SectionList sections={extras} />
          </article>
        )}
      </div>
    </div>
  );
}

/* ───────────── 节气 / 收成 ───────────── */
function SolarTool({ item }: { item: FortuneItem }) {
  const [date, setDate] = useState(() => isoDate());
  const [result, setResult] = useFortuneResultState();
  const [error, setError] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!validDate(date)) return setError('请选择一个日期。');
    const d = parseDate(date);
    const r = F.farm.currentTerm(d.year, d.month, d.day);
    if (!r) return setError('这个日期无法计算节气。');
    setError(''); setResult(r);
  };
  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><CalendarDays size={15} /> 节气</p>
        <h2>看今天的节气</h2>
        <IntroCopy>{item.intro}</IntroCopy>
        <label className="fortune-field"><span>查询日期</span><input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <FieldError text={error} />
        <button className="btn btn-primary btn-wide" type="submit">查看节气农事 <ArrowRight size={16} /></button>
      </form>
      <div className="fortune-result-column">
        {!result ? <Placeholder text="选一个日期，看看它所在的节气与物候。" /> : (
          <article className="paper-card fortune-result-card">
            <ResultHead kicker={`节气 · ${result.seasonName || '二十四节气'}`} title={result.name} lead={result.term.note} chips={<><span>三候：{result.term.hou.join(' / ')}</span><span>本节气第 {result.daysIn} 天</span></>} />
            <div className="fortune-fact-grid"><div><span>农事参考</span><strong>{result.term.farm}</strong></div><div><span>起始日期</span><strong>{result.startDate.year}.{result.startDate.month}.{result.startDate.day}</strong></div></div>
            <p className="fortune-form-note">当前物候：{result.hou}（第 {result.houIndex + 1} 候）</p>
          </article>
        )}
      </div>
    </div>
  );
}

function HarvestTool({ item }: { item: FortuneItem }) {
  const today = new Date();
  const current = F.farm.currentTerm(today.getFullYear(), today.getMonth() + 1, today.getDate());
  const termNames = F.farm.listYear().map((t: any) => t.name);
  const [term, setTerm] = useState(current?.term?.name || termNames[0]);
  const [region, setRegion] = useState(F.farm.harvestRegions[0]);
  const [result, setResult] = useFortuneResultState();
  const [error, setError] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const r = F.farm.harvestFor(term, region);
    if (!r) return setError('这个节气与地区的组合暂时查不到，换一个试试。');
    setError(''); setResult(r);
  };
  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><Sprout size={15} /> 农谚</p>
        <h2>选节气与地区</h2>
        <IntroCopy>{item.intro}</IntroCopy>
        <label className="fortune-field"><span>节气</span><select value={term} onChange={(e) => setTerm(e.target.value)}>{termNames.map((n: string) => <option key={n}>{n}</option>)}</select></label>
        <label className="fortune-field"><span>地区</span><select value={region} onChange={(e) => setRegion(e.target.value)}>{F.farm.harvestRegions.map((n: string) => <option key={n}>{n}</option>)}</select></label>
        <FieldError text={error} />
        <button className="btn btn-primary btn-wide" type="submit">看收成参考 <ArrowRight size={16} /></button>
      </form>
      <div className="fortune-result-column">
        {!result ? <Placeholder text="选好节气和地区，看看当地的传统农事参考。" /> : (
          <article className="paper-card fortune-result-card">
            <ResultHead kicker={`农事与时节 · ${result.seasonName}`} title={`${result.termName || term} · ${result.regionName}`} lead={result.harvest} chips={<><span>作物：{result.crops}</span></>} />
            <div className="fortune-fact-grid"><div><span>农事</span><strong>{result.farm}</strong></div><div><span>提醒</span><strong>{result.note}</strong></div></div>
          </article>
        )}
      </div>
    </div>
  );
}

/* ───────────── 大运流年 ───────────── */
function DayunTool({ item }: { item: FortuneItem }) {
  const [birth, setBirth] = useState<BirthState>({ date: '2000-06-15', time: '10:30', gender: 'male', city: '北京' });
  const [data, setData] = useFortuneResultState();
  const [error, setError] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!validDate(birth.date)) return setError('请选择一个有效的出生日期。');
    const input = birthInput(birth);
    try {
      const pillars = F.baziPillars.computePillars(input);
      if (!pillars) return setError('出生信息不完整，请检查日期与时间。');
      const du = F.dayun.computeDayun(pillars, input);
      if (!du) return setError('出生信息不完整，请检查日期与时间。');
      const extras = F.localExtras.dayunExtras(du, new Date().getFullYear());
      setError(''); setData({ du, extras });
    } catch {
      setError('出生信息不完整，请检查日期与时间。');
    }
  };
  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><Sparkles size={15} /> 出生信息</p>
        <h2>看人生阶段</h2>
        <IntroCopy>{item.intro}</IntroCopy>
        <BirthFields value={birth} onChange={setBirth} />
        <FieldError text={error} />
        <button className="btn btn-primary btn-wide" type="submit">排大运流年 <ArrowRight size={16} /></button>
      </form>
      <div className="fortune-result-column">
        {!data ? <Placeholder text="填好出生信息，这里会列出十年一换的人生阶段。" /> : (
          <article className="paper-card fortune-result-card">
            <ResultHead kicker="八字 · 大运" title={`${data.du.forward ? '顺排' : '逆排'} · 约 ${data.du.startAge.toFixed(1)} 岁起运`} lead={`从 ${data.du.startYear} 年开始，起运节气在「${data.du.startTerm}」。`} />
            <div className="dayun-grid">
              {data.du.luck.map((l: any) => <div className="dayun-cell" key={l.index}><span>{l.startYear}–{l.endYear}</span><strong>{l.name}</strong><small>{l.startYear - birthInput(birth).year} 岁起</small></div>)}
            </div>
            <SectionList sections={data.extras} />
          </article>
        )}
      </div>
    </div>
  );
}

/* ───────────── 人生主题 / 人际与关系 ───────────── */
const READING_FN: Record<string, string> = {
  marriage: 'marriageReading', career: 'careerReading', wealth: 'wealthReading',
  helper: 'helperReading', children: 'childrenReading',
  compat: 'compatReading', teamwork: 'teamworkReading',
};
const READING_EXTRA: Record<string, string> = {
  marriage: 'marriageExtras', career: 'careerExtras', wealth: 'wealthExtras',
  helper: 'helperExtras', children: 'childrenExtras',
  compat: 'compatExtras', teamwork: 'teamworkExtras',
};

function ReadingTool({ item }: { item: FortuneItem }) {
  const needsPartner = item.id === 'compat' || item.id === 'teamwork';
  const [birth, setBirth] = useState<BirthState>({ date: '2000-06-15', time: '10:30', gender: 'male', city: '北京' });
  const [partner, setPartner] = useState<BirthState>({ date: '2000-08-20', time: '10:00', gender: 'female', city: '上海' });
  const [data, setData] = useFortuneResultState();
  const [error, setError] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!validDate(birth.date) || (needsPartner && !validDate(partner.date))) return setError('请选择有效的出生日期。');
    try {
      const input = birthInput(birth);
      const mainFn = F.readings[READING_FN[item.id]];
      const extraFn = F.readingsExtra[READING_EXTRA[item.id]];
      let main;
      let extras: FortuneSection[] = [];
      if (needsPartner) {
        const second = birthInput(partner);
        main = mainFn(input, second);
        if (!main) return setError('出生信息不完整，请检查双方日期与时间。');
        extras = extraFn(F.readings.buildContext(input), F.readings.buildContext(second)) || [];
      } else {
        main = mainFn(input);
        if (!main) return setError('出生信息不完整，请检查日期与时间。');
        extras = extraFn(F.readings.buildContext(input)) || [];
      }
      setError(''); setData({ main, extras });
    } catch {
      setError('出生信息不完整，请检查日期与时间。');
    }
  };
  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><Sparkles size={15} /> {needsPartner ? '双方出生信息' : '出生信息'}</p>
        <h2>{item.name}</h2>
        <IntroCopy>{item.intro}</IntroCopy>
        <BirthFields value={birth} onChange={setBirth} />
        {needsPartner && (
          <div className="fortune-partner-fields">
            <h3>对方的信息</h3>
            <BirthFields value={partner} onChange={setPartner} />
          </div>
        )}
        <FieldError text={error} />
        <button className="btn btn-primary btn-wide" type="submit">查看{item.name}解读 <ArrowRight size={16} /></button>
      </form>
      <div className="fortune-result-column">
        {!data ? <Placeholder text="填好出生信息，这里会出现传统命理结构下的倾向解读。" /> : (
          <article className="paper-card fortune-result-card">
            <ResultHead kicker={item.computedBy} title={data.main.title} lead={data.main.body} chips={data.main.evidence ? <span>{data.main.evidence}</span> : undefined} />
            {data.main.detail && <ul className="fortune-bullet-list">{data.main.detail.map((d: string, i: number) => <li key={i}>{d}</li>)}</ul>}
            <SectionList sections={data.extras} />
            {data.main.source && <p className="fortune-fine-print">{data.main.source}</p>}
          </article>
        )}
      </div>
    </div>
  );
}

function FortunePhotoPicker({
  image,
  alt,
  label,
  hint,
  onImage,
  onClear,
}: {
  image: string;
  alt: string;
  label: string;
  hint: string;
  onImage: (dataUrl: string) => void;
  onClear: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [readError, setReadError] = useState('');
  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      setReadError('');
      onImage(await readFortuneImage(file));
    } catch (err) {
      setReadError(err instanceof AiError ? err.message : err instanceof Error ? err.message : '这张图片读不出来，换一张试试。');
    }
  };
  return (
    <div className="fortune-photo-picker">
      {image ? (
        <>
          <div className="fortune-photo-preview"><img src={image} alt={alt} /></div>
          <div className="fortune-photo-actions">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => inputRef.current?.click()}><ImagePlus size={14} /> 换一张</button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setReadError(''); onClear(); }}><X size={14} /> 移除</button>
          </div>
        </>
      ) : (
        <button type="button" className="fortune-photo-empty" onClick={() => inputRef.current?.click()}>
          <ImagePlus size={23} />
          <span>{label}</span>
        </button>
      )}
      <p className="fortune-photo-hint">{hint}</p>
      <input ref={inputRef} type="file" accept="image/*" hidden onChange={handleFile} />
      {readError && <FieldError text={readError} />}
    </div>
  );
}

function errorText(err: unknown, fallback: string): string {
  return err instanceof AiError ? err.message : err instanceof Error ? err.message : fallback;
}

/* ───────────── 看手相 ───────────── */
function PalmTool({ item }: { item: FortuneItem }) {
  const config = useModelConfig();
  const ready = isModelReady(config);
  const [gender, setGender] = useState<Gender>('male');
  const [hand, setHand] = useState<'left' | 'right'>('right');
  const [image, setImage] = useState('');
  const [result, setResult] = useFortuneResultState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const requestRef = useRef(0);

  const chooseImage = (dataUrl: string) => {
    requestRef.current += 1;
    setImage(dataUrl);
    setResult(null);
    setLoading(false);
    setError('');
  };
  const clearImage = () => {
    requestRef.current += 1;
    setImage('');
    setResult(null);
    setLoading(false);
    setError('');
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!image) return setError('请先选择手掌照片。');
    if (!ready) return setError('看手相需要先配置支持图片输入的模型。');
    const seq = ++requestRef.current;
    setLoading(true);
    setError('');
    try {
      const text = await generatePalmReading(image, { gender, hand }, config);
      if (seq === requestRef.current) setResult({ text, gender, hand });
    } catch (err) {
      if (seq === requestRef.current) setError(errorText(err, '识图解读失败，请稍后再试。'));
    } finally {
      if (seq === requestRef.current) setLoading(false);
    }
  };

  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><Sparkles size={15} /> 手相</p>
        <h2>{item.name}</h2>
        <IntroCopy>{item.intro}</IntroCopy>
        <FortunePhotoPicker
          image={image}
          alt="手掌照片预览"
          label="选择手掌照片"
          hint="自然光、手掌摊平、包含手腕，左手右手都可以。"
          onImage={chooseImage}
          onClear={clearImage}
        />
        <div className="fortune-field">
          <span>性别</span>
          <div className="fortune-method-tabs" role="group" aria-label="性别">
            <button type="button" className={gender === 'male' ? 'is-active' : ''} onClick={() => setGender('male')} aria-pressed={gender === 'male'}>男</button>
            <button type="button" className={gender === 'female' ? 'is-active' : ''} onClick={() => setGender('female')} aria-pressed={gender === 'female'}>女</button>
          </div>
        </div>
        <div className="fortune-field">
          <span>左右手</span>
          <div className="fortune-method-tabs" role="group" aria-label="左右手">
            <button type="button" className={hand === 'right' ? 'is-active' : ''} onClick={() => setHand('right')} aria-pressed={hand === 'right'}>右手</button>
            <button type="button" className={hand === 'left' ? 'is-active' : ''} onClick={() => setHand('left')} aria-pressed={hand === 'left'}>左手</button>
          </div>
        </div>
        <FieldError text={error} />
        <button className="btn btn-primary btn-wide" type="submit" disabled={loading}>
          {loading ? <LoaderCircle size={16} className="spin" /> : <Sparkles size={16} />}
          {loading ? '正在识图…' : '生成手相解读'}
        </button>
        {!ready && (
          <p className="fortune-ai-setup">
            <Bot size={14} /> 需要支持图片输入的模型
            <Link to="/model" className="text-link">去配置 <ArrowRight size={14} /></Link>
          </p>
        )}
      </form>
      <div className="fortune-result-column">
        {!result ? <Placeholder text="上传一张清晰的掌心照片，解读会结合左右手与性别展开。" /> : (
          <article className="paper-card fortune-result-card">
            <ResultHead
              kicker="手相 · 智能识图"
              title={`${result.gender === 'female' ? '女生' : '男生'} · ${result.hand === 'left' ? '左手' : '右手'}`}
            />
            <AiText text={result.text} />
          </article>
        )}
      </div>
    </div>
  );
}

/* ───────────── 看阳宅 ───────────── */
function HomeTool({ item }: { item: FortuneItem }) {
  const config = useModelConfig();
  const ready = isModelReady(config);
  const directions = F.face?.SIT_DIRECTIONS || [];
  const [image, setImage] = useState('');
  const [sitName, setSitName] = useState(directions[0]?.name || '坎');
  const [birthYear, setBirthYear] = useState('');
  const [gender, setGender] = useState<Gender>('male');
  const [result, setResult] = useFortuneResultState();
  const [aiText, setAiText] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [error, setError] = useState('');
  const requestRef = useRef(0);

  const resetAi = () => {
    requestRef.current += 1;
    setAiText('');
    setAiError('');
    setAiLoading(false);
  };
  const chooseImage = (dataUrl: string) => {
    resetAi();
    setImage(dataUrl);
    setResult(null);
    setError('');
  };
  const clearImage = () => {
    resetAi();
    setImage('');
    setResult(null);
    setError('');
  };
  const validYear = () => {
    const year = Number(birthYear);
    return birthYear.trim() === '' ? undefined : (Number.isFinite(year) && year >= 1900 && year <= 2100 ? Math.floor(year) : NaN);
  };

  const runAi = async () => {
    if (!image || !ready) return;
    const seq = ++requestRef.current;
    setAiLoading(true);
    setAiError('');
    try {
      const text = await generateHomeReading(image, { sitName, birthYear: Number.isFinite(validYear()) && validYear() !== undefined ? String(Math.floor(Number(birthYear))) : undefined, gender }, config);
      if (seq === requestRef.current) setAiText(text);
    } catch (err) {
      if (seq === requestRef.current) setAiError(errorText(err, '识图解读失败，请稍后再试。'));
    } finally {
      if (seq === requestRef.current) setAiLoading(false);
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!image) return setError('请先上传房屋户型图。');
    const year = validYear();
    if (Number.isNaN(year)) return setError('出生年份请在 1900–2100 之间填写，或者留空。');
    let home;
    try {
      home = F.face?.readHome?.({ sitName, ...(year !== undefined ? { birthYear: year, gender } : {}) });
    } catch {
      home = null;
    }
    if (!home) return setError('请选择房屋坐向后再试。');
    setError('');
    setResult(home);
    resetAi();
    if (ready) await runAi();
  };

  return (
    <div className="fortune-workbench">
      <form className="paper-card fortune-form-card" onSubmit={submit}>
        <p className="section-kicker"><Sparkles size={15} /> 阳宅</p>
        <h2>{item.name}</h2>
        <IntroCopy>{item.intro}</IntroCopy>
        <FortunePhotoPicker
          image={image}
          alt="房屋户型图预览"
          label="选择房屋户型图"
          hint="上传清晰的户型图，并选择房屋坐向。"
          onImage={chooseImage}
          onClear={clearImage}
        />
        <label className="fortune-field">
          <span>房屋坐向</span>
          <select value={sitName} onChange={(e) => setSitName(e.target.value)}>
            {directions.map((s: any) => <option key={s.key} value={s.name}>{s.label}（坐{s.name}）</option>)}
          </select>
        </label>
        <div className="fortune-field-row">
          <label className="fortune-field"><span>出生年份（选填）</span><input type="number" min="1900" max="2100" value={birthYear} placeholder="如 1990" onChange={(e) => setBirthYear(e.target.value)} /></label>
          <label className="fortune-field"><span>性别</span><select value={gender} onChange={(e) => setGender(e.target.value as Gender)}><option value="male">男</option><option value="female">女</option></select></label>
        </div>
        <FieldError text={error} />
        <button className="btn btn-primary btn-wide" type="submit" disabled={aiLoading}>
          {aiLoading ? <LoaderCircle size={16} className="spin" /> : <Sparkles size={16} />}
          {aiLoading ? '正在读户型图…' : '生成阳宅解读'}
        </button>
        {!ready && (
          <p className="fortune-ai-setup">
            <Bot size={14} /> 配置支持图片的模型后可看户型图智能解读
            <Link to="/model" className="text-link">去配置 <ArrowRight size={14} /></Link>
          </p>
        )}
      </form>
      <div className="fortune-result-column">
        {!result ? <Placeholder text="上传户型图并选择坐向，会出现八宅方位对照；配置识图模型后再叠加图片解读。" /> : (
          <>
            <article className="paper-card fortune-result-card">
              <ResultHead kicker="八宅 · 坐山与命卦" title={result.sitLabel} lead={`以坐山定宅，属${result.trine}宅 · 主朝向${result.direction}`} />
              <div className="fortune-reading-list">
                {result.sections.map((section: any, index: number) => (
                  <article className="fortune-reading-item" key={`${section.title}-${index}`}>
                    <span className="fortune-reading-no">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{section.title}</h3>
                      {section.body && <p>{section.body}</p>}
                      {section.cells && (
                        <div className="home-star-grid">
                          {section.cells.map((cell: any) => (
                            <div className="home-star-cell" key={cell.direction}>
                              <span>{cell.direction}</span>
                              <strong>{cell.star}</strong>
                              <small>{cell.note}</small>
                            </div>
                          ))}
                        </div>
                      )}
                      {section.evidence && <small>{section.evidence}</small>}
                    </div>
                  </article>
                ))}
              </div>
            </article>
            {aiLoading && <div className="fortune-ai-loading" role="status"><LoaderCircle size={17} className="spin" /> 正在读取户型图…</div>}
            {aiError && (
              <div className="ai-error" role="alert">
                <AlertCircle size={16} />
                <p>{aiError}</p>
                <button type="button" className="text-button" onClick={runAi} disabled={aiLoading}>重试</button>
              </div>
            )}
            {aiText && (
              <article className="paper-card fortune-result-card home-ai-card">
                <p className="section-kicker"><Sparkles size={15} /> 智能解读</p>
                <AiText text={aiText} />
                {ready && <button type="button" className="text-button" onClick={runAi} disabled={aiLoading}><RotateCcw size={14} /> 重新生成</button>}
              </article>
            )}
            {!aiText && !aiLoading && !aiError && (
              ready ? (
                <button type="button" className="btn btn-ai btn-wide home-ai-start" onClick={runAi}><Sparkles size={16} /> 生成户型图智能解读</button>
              ) : (
                <div className="fortune-ai-setup is-after-result">
                  <span><Bot size={15} /> 户型图智能解读需要支持图片输入的模型</span>
                  <Link to="/model" className="text-link">去配置模型 <ArrowRight size={14} /></Link>
                </div>
              )
            )}
          </>
        )}
      </div>
    </div>
  );
}

export function FortuneToolBody({ id, item }: { id: string; item: FortuneItem }) {
  const [result, setResult] = useState<any>(null);
  let body: ReactNode;
  if (!FORTUNE_AVAILABLE_IDS.has(id)) {
    body = (
      <div className="paper-card fortune-unavailable">
        <span><FortuneGlyph id={id} size={31} /></span>
        <h2>{item.name}</h2>
        <p>这一项暂时没有接入这个网页版本。</p>
        <a href="/fortune" className="btn btn-ghost btn-sm"><ArrowLeft size={15} /> 返回占卜与术数</a>
      </div>
    );
  } else if (id === 'palm') {
    body = <PalmTool item={item} />;
  } else if (id === 'home') {
    body = <HomeTool item={item} />;
  } else if (id === 'zodiac') {
    body = <ZodiacTool />;
  } else if (id === 'xiaoliuren') {
    body = <XiaoliurenTool />;
  } else if (id === 'meihua' || ['lost', 'travel', 'exam', 'job', 'dispute', 'seek'].includes(id)) {
    body = <CastTool item={item} />;
  } else if (id === 'datepick') {
    body = <DatepickTool />;
  } else if (id === 'hexagram') {
    body = <HexagramTool item={item} />;
  } else if (id === 'name') {
    body = <NameTool />;
  } else if (id === 'tarot') {
    body = <TarotTool item={item} />;
  } else if (id === 'natal') {
    body = <NatalTool item={item} />;
  } else if (id === 'bazi') {
    body = <BaziTool item={item} />;
  } else if (id === 'ziwei') {
    body = <ZiweiTool item={item} />;
  } else if (id === 'dream') {
    body = <DreamTool />;
  } else if (id === 'glyph') {
    body = <GlyphTool />;
  } else if (id === 'lot') {
    body = <LotTool item={item} />;
  } else if (id === 'jiaobei') {
    body = <JiaobeiTool item={item} />;
  } else if (id === 'solar') {
    body = <SolarTool item={item} />;
  } else if (id === 'harvest') {
    body = <HarvestTool item={item} />;
  } else if (id === 'dayun') {
    body = <DayunTool item={item} />;
  } else if (Object.prototype.hasOwnProperty.call(READING_FN, id)) {
    body = <ReadingTool item={item} />;
  } else {
    body = <div />;
  }
  const showAiCard = FORTUNE_AVAILABLE_IDS.has(id) && !!result && id !== 'palm' && id !== 'home';
  return (
    <FortuneResultContext.Provider value={{ result, setResult }}>
      {body}
      {showAiCard && <FortuneAiCard item={item} result={result} />}
    </FortuneResultContext.Provider>
  );
}
