import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, CSSProperties } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Check,
  Download,
  Eraser,
  ImagePlus,
  Leaf,
  Monitor,
  Moon,
  Palette,
  Pencil,
  RotateCcw,
  Sparkles,
  Sun,
  Trash2,
} from 'lucide-react';
import { Modal } from '../components/UI';
import Avatar from '../components/Avatar';
import { readAvatarFile } from '../lib/avatar';
import {
  ACCENT_PRESETS,
  FRAME_PRESETS,
  INK_PRESETS,
  STYLES,
  normalizeHex,
  prepareBackground,
  recommendFromDataUrl,
  type PhotoPalette,
} from '../lib/appearance';
import { ASSESSMENTS, QUOTIENTS } from '../lib/data';
import { FORTUNE_CITIES } from '../lib/dailyFortune';
import {
  currentStreak,
  dayKey,
  downloadJson,
  quotientCoverage,
} from '../lib/helpers';
import { useApp } from '../lib/storage';
import { getModelProvider, isModelReady, useModelConfig } from '../lib/modelConfig';
import type { Settings, VisualStyle } from '../lib/types';

const AVATAR_COLORS = ['#2a8a63', '#426fa9', '#b87328', '#7756b3', '#bb5d55', '#2e7f87'];
type ColorFieldKey = 'ink' | 'frame' | 'accent';

/** 分数灯串上的一个灯泡：统一黄光，亮度只由最近一次分数决定 */
interface ScoreBulbItem {
  id: string;
  kind: 'quotient' | 'assess';
  name: string;
  code: string;
  href: string;
}

/** 灯串上的短名称：避开测评全称太长导致灯下文字互相挤压 */
const SCALE_SHORT_NAMES: Record<string, string> = {
  focus: '专注力',
  creativity: '创造力',
  boundary: '人际边界',
  burnout: '精神内耗',
};

const SCORE_BULBS: ScoreBulbItem[] = [
  ...QUOTIENTS.map((q) => ({
    id: q.key,
    kind: 'quotient' as const,
    name: q.name,
    code: q.code,
    href: `/assess/quotient/${q.key}`,
  })),
  // 除十商外，把同样给出分数的自评量表也串进同一根灯线
  ...ASSESSMENTS.filter((a) => a.mode === 'scale').map((a) => ({
    id: a.id,
    kind: 'assess' as const,
    name: SCALE_SHORT_NAMES[a.id] || a.name.replace(/(测评|自评)$/, ''),
    code: a.code,
    href: `/assess/assess/${a.id}`,
  })),
];

// 灯线 SVG 的灯泡挂点：均匀分布在 1400 宽的 viewBox 里，相邻挂点之间用一段下垂的曲线连成松弛的灯串
const WIRE_TOTAL = 1400;
const WIRE_POINTS = SCORE_BULBS.map((_, i) => Math.round(((i + 0.5) / SCORE_BULBS.length) * WIRE_TOTAL));
const WIRE_PATH = `M 0 6 L ${WIRE_POINTS[0]} 6 ${WIRE_POINTS.slice(0, -1)
  .map((x, i) => `Q ${Math.round((x + WIRE_POINTS[i + 1]) / 2)} 27 ${WIRE_POINTS[i + 1]} 6`)
  .join(' ')} L ${WIRE_TOTAL} 6`;

const PICKER_FALLBACK: Record<ColorFieldKey, string> = {
  ink: '#14201B',
  frame: '#D9C4A6',
  accent: '#2F9E6B',
};

function ColorField({
  label,
  field,
  value,
  options,
  onChange,
  hint,
  recommended,
}: {
  label: string;
  field: ColorFieldKey;
  value: string;
  options: { name: string; color: string }[];
  onChange: (field: ColorFieldKey, color: string) => void;
  hint?: string;
  recommended?: string;
}) {
  const [draft, setDraft] = useState(value);
  useEffect(() => setDraft(value), [value]);

  const commit = () => {
    const hex = normalizeHex(draft);
    if (hex) onChange(field, hex);
    else setDraft(value);
  };

  return (
    <div className="custom-field">
      <div className="custom-field-head">
        <span>{label}</span>
        <div className="custom-field-tools">
          <span className="custom-field-value">{value ? value.toUpperCase() : '跟随风格'}</span>
          <input
            className="custom-hex"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => { if (e.key === 'Enter') commit(); }}
            aria-label={`${label}色值`}
            placeholder="#RRGGBB"
            maxLength={7}
          />
          <label className="color-picker-wrap" title={`${label}调色盘`}>
            <Palette size={14} />
            <input
              type="color"
              value={value || PICKER_FALLBACK[field]}
              onChange={(e) => onChange(field, e.target.value.toUpperCase())}
              aria-label={`${label}调色盘`}
            />
          </label>
        </div>
      </div>
      <div className="color-preset-row">
        <button
          type="button"
          className={`color-dot is-auto ${!value ? 'is-active' : ''}`}
          onClick={() => onChange(field, '')}
          aria-label={`${label}跟随风格`}
          title="跟随风格"
        >
          {!value && <Check size={13} />}
        </button>
        {recommended && (
          <button
            type="button"
            className={`color-dot is-recommended ${value === recommended ? 'is-active' : ''}`}
            style={{ background: recommended }}
            onClick={() => onChange(field, recommended)}
            aria-label={`${label}：照片推荐色 ${recommended}`}
            title={`照片推荐色 ${recommended}`}
          >
            {value === recommended && <Check size={13} />}
          </button>
        )}
        {options.map((item) => (
          <button
            key={item.color}
            type="button"
            className={`color-dot ${value === item.color ? 'is-active' : ''}`}
            style={{ background: item.color }}
            onClick={() => onChange(field, item.color)}
            aria-label={`${label}：${item.name}`}
            title={item.name}
          >
            {value === item.color && <Check size={13} />}
          </button>
        ))}
      </div>
      {hint && <span className="custom-field-hint">{hint}</span>}
    </div>
  );
}

export default function Me() {
  const { state, updateProfile, updateSettings, clearRecords, resetAll, avatarPhoto, setAvatarPhoto } = useApp();
  const modelConfig = useModelConfig();
  const modelReady = isModelReady(modelConfig);
  const modelProvider = getModelProvider(modelConfig.provider);
  // 每日运势引导过来的链接带 ?edit=1，打开页面就直接展开编辑资料弹窗
  const [params] = useSearchParams();
  const [editOpen, setEditOpen] = useState(params.get('edit') === '1');
  const [savedTip, setSavedTip] = useState(false);
  const [name, setName] = useState(state.profile.name);
  const [bio, setBio] = useState(state.profile.bio);
  const [color, setColor] = useState(state.profile.color);
  // 每日运势所需的出生信息：和昵称、头像色一起保存在 profile 里，用户不用在每日运势页面重复填写
  const [birthDate, setBirthDate] = useState(state.profile.birthDate || '');
  const [birthTime, setBirthTime] = useState(state.profile.birthTime || '12:00');
  const [birthGender, setBirthGender] = useState<'male' | 'female'>(state.profile.birthGender || 'female');
  const [birthCity, setBirthCity] = useState(state.profile.birthCity || '成都');
  const [photoDraft, setPhotoDraft] = useState<string | null>(null);
  const [bgError, setBgError] = useState('');
  const [palette, setPalette] = useState<PhotoPalette | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const avatarInput = useRef<HTMLInputElement>(null);
  const covered = quotientCoverage(state.records);
  const streak = currentStreak(state);
  const s = state.settings;

  const openEditor = () => {
    setName(state.profile.name);
    setBio(state.profile.bio);
    setColor(state.profile.color);
    setBirthDate(state.profile.birthDate || '');
    setBirthTime(state.profile.birthTime || '12:00');
    setBirthGender(state.profile.birthGender || 'female');
    setBirthCity(state.profile.birthCity || '成都');
    setPhotoDraft(avatarPhoto);
    setEditOpen(true);
  };

  /** 保存资料：昵称头像与出生信息一起写入本机状态，每日运势会自动读取并生成 */
  const saveProfile = () => {
    if (photoDraft !== avatarPhoto && !setAvatarPhoto(photoDraft)) {
      window.alert('这张图太大，本机存不下，换一张小一点的吧。');
      return;
    }
    updateProfile({
      name: name.trim() || '小满',
      bio: bio.trim(),
      color,
      birthDate,
      birthTime: birthTime || '12:00',
      birthGender,
      birthCity,
    });
    setEditOpen(false);
    // 保存成功后给一个短暂提示，避免看起来像“点了没反应”
    setSavedTip(true);
    window.setTimeout(() => setSavedTip(false), 2200);
  };

  const pickAvatar = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      setPhotoDraft(await readAvatarFile(file));
    } catch {
      window.alert('这张图读不出来，换一张试试。');
    }
  };

  const setSetting = <K extends keyof Settings>(key: K, value: Settings[K]) => updateSettings({ [key]: value } as Partial<Settings>);
  const setColorField = (field: ColorFieldKey, value: string) => updateSettings({ [field]: value });

  // 照片换过之后重新算一次推荐色，供「照片推荐色」色块和一键重新推荐使用
  useEffect(() => {
    let cancelled = false;
    if (!s.background) {
      setPalette(null);
      return;
    }
    recommendFromDataUrl(s.background)
      .then((p) => { if (!cancelled) setPalette(p); })
      .catch(() => { if (!cancelled) setPalette(null); });
    return () => { cancelled = true; };
  }, [s.background]);

  const applyPalette = (p: PhotoPalette) => {
    setPalette(p);
    updateSettings({
      bgTone: p.tone,
      bgOpacity: p.bgOpacity,
      ink: p.ink,
      frame: p.frame,
      accent: p.accent,
    });
  };

  const pickBackground = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const { dataUrl, palette: suggested } = await prepareBackground(file);
      updateSettings({ background: dataUrl });
      applyPalette(suggested);
      setBgError('');
    } catch (err) {
      setBgError(err instanceof Error ? err.message : '更换背景失败，请换一张图片');
    }
  };

  const reapplyPalette = async () => {
    if (!s.background) return;
    try {
      applyPalette(await recommendFromDataUrl(s.background));
      setBgError('');
    } catch {
      setBgError('照片主色读取失败');
    }
  };

  const resetAppearance = () => {
    updateSettings({ background: '', bgTone: 'light', bgOpacity: 100, ink: '', frame: '', accent: '' });
    setPalette(null);
    setBgError('');
  };

  return (
    <div className="me-page page-enter">
      <header className="me-heading">
        <div>
          <h1>我的</h1>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={openEditor}><Pencil size={15} /> 编辑资料</button>
      </header>

      <section className="profile-hero paper-card">
        <div className="profile-main">
          <Avatar name={state.profile.name} color={state.profile.color} size="lg" photo={avatarPhoto} />
          <div className="profile-copy">
            <h2>{state.profile.name || '小满'}</h2>
            <p>{state.profile.bio || '慢慢认识自己。'}</p>
          </div>
        </div>
        <div className="profile-stats">
          <div className="profile-stat"><strong>{state.records.length}</strong><span>次测评</span></div>
          <div className="profile-stat"><strong>{covered}<small>/10</small></strong><span>商值覆盖</span></div>
          <div className="profile-stat"><strong>{streak}</strong><span>连续练习</span></div>
        </div>
        <span className="profile-leaf leaf-one" aria-hidden="true"><Leaf size={65} strokeWidth={0.9} /></span>
        <span className="profile-leaf leaf-two" aria-hidden="true"><Leaf size={42} strokeWidth={0.9} /></span>
      </section>

      <section className="paper-card light-overview">
        <header className="card-head">
          <div><h2>分数灯串</h2></div>
        </header>
        <div className="light-string-scroll">
          <div className="light-string">
            {/* 一根松弛下垂的灯线，14 个挂点正好落在每只灯泡的顶部 */}
            <svg className="light-wire" viewBox={`0 0 ${WIRE_TOTAL} 44`} preserveAspectRatio="none" aria-hidden="true">
              <path d={WIRE_PATH} />
            </svg>
            {SCORE_BULBS.map((item, idx) => {
              const rec = state.records
                .filter((r) => r.assessmentId === item.id && r.result.mode === (item.kind === 'quotient' ? 'quotient' : 'scale'))
                .sort((a, b) => a.ts - b.ts)
                .pop();
              const result = rec?.result;
              const score = result?.mode === 'quotient' ? result.overall : result?.mode === 'scale' ? result.percent : 0;
              const max = result?.mode === 'quotient' ? (result.scoreMax || 160) : 100;
              // 分数占量程的比例做轻微幂次映射，得到 0.14–1 的亮度；没测过则为 0，完全不亮
              const ratio = result ? Math.max(0, Math.min(1, score / max)) : 0;
              const intensity = result ? 0.14 + Math.pow(ratio, 1.45) * 0.86 : 0;
              const suffix = result?.mode === 'quotient'
                ? (result.scoreMax ? `/${result.scoreMax}` : '')
                : result?.mode === 'scale' ? '/100' : '';
              const levelLabel = result && (result.mode === 'quotient' || result.mode === 'scale') ? result.level.label : '';
              return (
                <Link
                  key={`${item.kind}-${item.id}`}
                  to={item.href}
                  className={`bulb-item ${result ? 'is-lit' : 'is-dark'}`}
                  style={{ '--intensity': intensity, '--i': idx } as CSSProperties}
                  aria-label={result ? `${item.name} ${score}${suffix} ${levelLabel}` : `${item.name} 未测`}
                >
                  <span className="bulb-halo" aria-hidden="true" />
                  <span className="bulb-art-wrap">
                    <img className="bulb-art" src="/assets/bulb-yellow.png" alt="" draggable={false} />
                  </span>
                  <span className="bulb-name">{item.name}{item.kind === 'quotient' && <em>{item.code}</em>}</span>
                  {result ? (
                    <span className="bulb-score">{score}{suffix && <small>{suffix}</small>}</span>
                  ) : (
                    <span className="bulb-score is-empty">未测</span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 页面设置：与小程序「显示设置」同步 */}
      <section className="paper-card appearance-card">
        <header className="card-head">
          <div><h2>页面设置</h2></div>
        </header>

        <div className="style-picker" role="group" aria-label="视觉风格">
          {STYLES.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`style-option ${s.style === item.key ? 'is-active' : ''}`}
              aria-pressed={s.style === item.key}
              onClick={() => setSetting('style', item.key as VisualStyle)}
            >
              <span className={`style-preview style-preview-${item.key === 'journal' ? 'journal' : 'custom'}`} aria-hidden="true" />
              <span className="style-option-copy">
                <strong>{item.name}</strong>
                <small>{item.desc}</small>
              </span>
              {s.style === item.key && <span className="style-check" aria-hidden="true"><Check size={13} /></span>}
            </button>
          ))}
        </div>

        <div className="appearance-basic">
          <div className="setting-row">
            <span>外观</span>
            <div className="segmented-control small icons">
              {([['light', Sun, '浅色'], ['dark', Moon, '深色'], ['system', Monitor, '跟随系统']] as [Settings['theme'], typeof Sun, string][]).map(([value, Icon, label]) => (
                <button key={value} className={s.theme === value ? 'is-active' : ''} onClick={() => setSetting('theme', value)} aria-label={label} title={label}><Icon size={15} /></button>
              ))}
            </div>
          </div>
          <div className="setting-row">
            <span>字号</span>
            <div className="segmented-control small">
              {([['standard', '标准'], ['large', '大'], ['xlarge', '特大']] as [Settings['fontScale'], string][]).map(([value, label]) => (
                <button key={value} className={s.fontScale === value ? 'is-active' : ''} onClick={() => setSetting('fontScale', value)}>{label}</button>
              ))}
            </div>
          </div>
        </div>

        {s.style === 'custom' && (
          <div className="custom-panel">
            <div className="custom-panel-head">
              <strong>自定义外观</strong>
            </div>
            <div className="custom-panel-body">
              <div className="custom-controls">
                <div className="custom-field">
                  <div className="custom-field-head">
                    <span>自定义页面背景</span>
                    <span className="bg-tone-tag">{s.bgTone === 'dark' ? '暗底 · 浅色字' : '亮底 · 深色字'}</span>
                  </div>
                  <div className="bg-upload-row">
                    <span className="bg-thumb">
                      {s.background ? <img src={s.background} alt="当前页面背景" /> : '默认'}
                    </span>
                    <button type="button" className="bg-upload-btn" onClick={() => fileRef.current?.click()}>
                      <ImagePlus size={14} /> 更换背景
                    </button>
                    <button type="button" className="bg-clear-btn" onClick={() => setSetting('background', '')} disabled={!s.background}>
                      恢复默认背景
                    </button>
                    <input ref={fileRef} type="file" accept="image/*" hidden onChange={pickBackground} aria-label="上传自定义背景图片" />
                  </div>
                  {bgError && <span className="custom-field-hint">{bgError}</span>}
                  {palette && (
                    <div className="photo-palette-bar">
                      <span className="photo-palette-label">
                        <Sparkles size={13} /> 照片主色 {palette.dominant}
                      </span>
                      <div className="photo-palette-chips" aria-label="照片推荐配色">
                        <i style={{ background: palette.ink }} title={`推荐字体色 ${palette.ink}`} />
                        <i style={{ background: palette.frame }} title={`推荐框线色 ${palette.frame}`} />
                        <i style={{ background: palette.accent }} title={`推荐标签色 ${palette.accent}`} />
                        <button type="button" className="photo-palette-reset" onClick={reapplyPalette}>
                          <RotateCcw size={12} /> 按照片重新推荐
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="custom-field">
                  <div className="custom-field-head">
                    <span>背景透明度</span>
                    <span className="custom-field-value">{s.bgOpacity}%</span>
                  </div>
                  <input
                    type="range"
                    className="opacity-slider"
                    min={0}
                    max={100}
                    step={5}
                    value={s.bgOpacity}
                    onChange={(e) => setSetting('bgOpacity', Number(e.target.value))}
                    aria-label="背景透明度"
                  />
                </div>

                <ColorField label="自定义字体颜色" field="ink" value={s.ink} options={INK_PRESETS} onChange={setColorField} recommended={palette?.ink} />
                <ColorField label="框线颜色" field="frame" value={s.frame} options={FRAME_PRESETS} onChange={setColorField} recommended={palette?.frame} />
                <ColorField label="标签与强调色" field="accent" value={s.accent} options={ACCENT_PRESETS} onChange={setColorField} recommended={palette?.accent} />
              </div>

              <aside className="appearance-preview" aria-label="外观实时预览">
                <div className="preview-sheet">
                  <div className="preview-sheet-top">
                    <strong>今日小记</strong>
                    <span className="preview-chip">成长标签</span>
                  </div>
                  <div className="preview-frame-line" />
                  <button type="button" className="preview-btn" tabIndex={-1}>继续记录 <ArrowRight size={13} /></button>
                  <div className="preview-frame-line" />
                  <div className="preview-ink-line"><Leaf size={13} /></div>
                </div>
                <div className="custom-reset-row">
                  <button type="button" className="custom-reset-btn" onClick={resetAppearance}>
                    <RotateCcw size={13} /> 恢复默认外观
                  </button>
                </div>
              </aside>
            </div>
          </div>
        )}

        <div className="setting-row">
          <span>智能模型</span>
          <Link to="/model" className={`model-link-inline ${modelReady ? 'is-ready' : ''}`}>
            <Bot size={15} />
            {modelReady ? `${modelProvider.name} · ${modelConfig.model}` : '去配置'}
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      <div className="me-grid is-single">
        <section className="paper-card data-card">
          <header className="card-head"><div><h2>数据</h2></div></header>
          <div className="data-actions">
            <button onClick={() => downloadJson(`自画像-我的数据-${dayKey()}.json`, state)}>
              <span><Download size={17} /> 导出全部数据</span><ArrowRight size={15} />
            </button>
            <button onClick={() => { if (window.confirm('清空测评、训练、自定义情境与每日一题记录？个人资料会保留。')) clearRecords(); }} disabled={!state.records.length && !state.practice.length && !Object.keys(state.daily).length && !Object.values(state.customScenes || {}).some((list) => list.length)}>
              <span><Eraser size={17} /> 清空练习与测评记录</span><ArrowRight size={15} />
            </button>
            <button className="danger" onClick={() => { if (window.confirm('重置全部数据，包括个人资料和偏好设置？此操作不可恢复。')) resetAll(); }}>
              <span><Trash2 size={17} /> 重置全部</span><ArrowRight size={15} />
            </button>
          </div>
        </section>
      </div>

      <footer className="me-footer">
        <span className="brand-mark brand-mark-small">自</span>
        <span>自画像 · 成长手账</span>
        <i>·</i>
        <span>网页版 1.0</span>
      </footer>

      <Modal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="编辑资料"
        footer={
          <div className="modal-actions">
            <button className="btn btn-ghost" onClick={() => setEditOpen(false)}>取消</button>
            <button className="btn btn-primary" onClick={saveProfile}>保存资料 <Check size={16} /></button>
          </div>
        }
      >
        <div className="profile-edit">
          <div className="avatar-preview">
            <Avatar name={name} color={color} size="lg" photo={photoDraft} />
            <div>
              <strong>头像颜色</strong>
              <div className="color-swatches">{AVATAR_COLORS.map((c) => <button key={c} aria-label={`选择颜色 ${c}`} className={color === c && !photoDraft ? 'is-active' : ''} style={{ background: c }} onClick={() => { setColor(c); setPhotoDraft(null); }}>{color === c && !photoDraft && <Check size={14} />}</button>)}</div>
              <button type="button" className="btn btn-ghost btn-sm avatar-pick" onClick={() => avatarInput.current?.click()}><ImagePlus size={14} /> 选照片</button>
              <input ref={avatarInput} type="file" accept="image/*" hidden onChange={pickAvatar} />
            </div>
          </div>
          <label className="field-label">昵称 <span>{name.length}/12</span></label>
          <input className="text-input" value={name} maxLength={12} onChange={(e) => setName(e.target.value)} placeholder="怎么称呼你？" />
          <label className="field-label">一句话介绍 <span>{bio.length}/30</span></label>
          <textarea className="text-input" value={bio} maxLength={30} rows={2} onChange={(e) => setBio(e.target.value)} placeholder="此刻想对自己说的话" />
          <div className="profile-birth-block">
            <div className="profile-birth-head">
              <strong>出生信息</strong>
            </div>
            <div className="fortune-birth-grid">
              <label className="fortune-birth-field is-wide">
                <span>出生日期</span>
                <input type="date" value={birthDate} min="1900-01-01" max="2100-12-31" onChange={(e) => setBirthDate(e.target.value)} />
              </label>
              <label className="fortune-birth-field">
                <span>出生时间</span>
                <input type="time" value={birthTime} onChange={(e) => setBirthTime(e.target.value)} />
              </label>
              <label className="fortune-birth-field">
                <span>性别</span>
                <select value={birthGender} onChange={(e) => setBirthGender(e.target.value as 'male' | 'female')}>
                  <option value="female">女</option>
                  <option value="male">男</option>
                </select>
              </label>
              <label className="fortune-birth-field is-wide">
                <span>出生城市</span>
                <select value={birthCity} onChange={(e) => setBirthCity(e.target.value)}>
                  {FORTUNE_CITIES.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}
                </select>
              </label>
            </div>
          </div>
        </div>
      </Modal>
      {savedTip && <div className="profile-save-toast" role="status"><Check size={15} /> 资料已保存</div>}
    </div>
  );
}
