import { useState } from 'react';
import type { CSSProperties, FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BrainCircuit, Check, ChevronRight, Footprints, MessageCircleMore, Play, Plus, Trash2 } from 'lucide-react';
import { SECTION_MAP, getTrainingItem } from '../lib/data';
import AssessmentGlyph from '../components/AssessmentGlyph';
import { Modal } from '../components/UI';
import { useApp } from '../lib/storage';

const SCENE_THEMES = [
  ['#e8f1e5', '#f8fbf4', '#cfe1c9'],
  ['#f7ebd7', '#fffaf0', '#e7d0ac'],
  ['#e7eef8', '#f8faff', '#c6d5e8'],
  ['#f4e6df', '#fff8f3', '#e4cbc0'],
  ['#ede7f6', '#faf8ff', '#d7cae9'],
  ['#e2f0e9', '#f6fcf8', '#c2ddcf'],
  ['#f3e8de', '#fcf8f2', '#e0cdbc'],
  ['#e3edf2', '#f6fbfd', '#c8dae2'],
];

const MODE_LABEL = {
  talk: { label: '说一说', icon: MessageCircleMore, ref: '参考说法' },
  think: { label: '想一想', icon: BrainCircuit, ref: '参考思路' },
  act: { label: '做一做', icon: Footprints, ref: '参考做法' },
} as const;

export default function TrainingItem() {
  const { itemKey } = useParams<{ itemKey: string }>();
  const { state, addTrainScene, removeTrainScene } = useApp();
  const [addOpen, setAddOpen] = useState(false);
  const [sceneName, setSceneName] = useState('');
  const [addError, setAddError] = useState('');
  const item = itemKey ? getTrainingItem(itemKey) : undefined;

  if (!item) {
    return (
      <div className="not-found page-enter">
        <h1>没有找到这项训练</h1>
        <Link className="btn btn-primary" to="/train">回到训练</Link>
      </div>
    );
  }

  const section = SECTION_MAP[item.section];
  const mode = MODE_LABEL[item.mode];
  const ModeIcon = mode.icon;
  const records = state.practice.filter((p) => p.dim === item.key);
  const doneScenes = new Set(records.map((r) => r.sceneKey));
  const avg = records.length ? Math.round(records.reduce((sum, r) => sum + r.evaluation.score, 0) / records.length) : 0;
  const customScenes = state.customScenes?.[item.key] || [];
  const allScenes = [
    ...customScenes.map((scene) => ({ ...scene, custom: true })),
    ...item.scenes.map((scene) => ({ ...scene, custom: false })),
  ];
  const firstUnpracticed = allScenes.find((s) => !doneScenes.has(s.key)) || allScenes[0];

  const openAdd = () => {
    setSceneName('');
    setAddError('');
    setAddOpen(true);
  };
  const submitAdd = (e: FormEvent) => {
    e.preventDefault();
    const result = addTrainScene(item.key, sceneName);
    if (!result.ok) {
      setAddError(result.message);
      return;
    }
    setAddOpen(false);
    setSceneName('');
    setAddError('');
  };
  const deleteScene = (key: string, name: string) => {
    if (!window.confirm(`删除「${name}」？已有的练习记录不受影响。`)) return;
    removeTrainScene(item.key, key);
  };

  return (
    // 训练详情页头图复用对应测评详情页的手账背景图，路径按训练项 key（与测评 id 一致）区分
    <div className="train-item-page page-enter" style={{ '--sec': section.color, '--sec-soft': section.soft, '--sec-ring': section.ring, '--hero-bg': `url('/assets/hero/${item.key}.webp')` } as CSSProperties}>
      <nav className="crumbs" aria-label="面包屑">
        <Link to="/train"><ArrowLeft size={15} /> 训练</Link>
        <ChevronRight size={14} />
        <span>{item.sectionName}</span>
      </nav>

      <section className="train-item-hero">
        <div className="train-hero-copy">
          <div className="train-item-title-row">
            <span className="train-hero-emoji"><AssessmentGlyph id={item.key} kind={item.kind} size={39} /></span>
            <div>
              <div className="detail-eyebrow"><span>{section.short}训练</span><i /><span>{item.code}</span></div>
              <h1>{item.name}</h1>
            </div>
          </div>
          <p className="train-hero-focus">{item.focus}</p>
        </div>
        <div className="train-hero-side">
          <div className="train-stat-bubble"><strong>{records.length}</strong><span>次练习</span></div>
          <div className="train-stat-bubble"><strong>{avg || '—'}</strong><span>平均分</span></div>
          <Link to={`/train/${item.key}/${firstUnpracticed.key}`} className="btn btn-primary train-start"><Play size={16} fill="currentColor" /> {records.length ? '继续练一练' : '开始第一练'}</Link>
        </div>
        <span className="detail-watermark" aria-hidden="true">{item.code}</span>
      </section>

      <div className="scenes-heading">
        <div>
          <h2>选择情境</h2>
        </div>
        <div className="scenes-heading-actions">
          <button type="button" className="btn btn-ghost btn-sm add-scene-btn" onClick={openAdd}><Plus size={15} /> 添加情境</button>
          <div className="train-mode-tag"><ModeIcon size={15} /> {mode.label} · {mode.ref}</div>
        </div>
      </div>

      <div className="scene-grid">
        {allScenes.map((scene, i) => {
          const palette = SCENE_THEMES[i % SCENE_THEMES.length];
          const sceneRecords = records.filter((r) => r.sceneKey === scene.key);
          const best = sceneRecords.length ? Math.max(...sceneRecords.map((r) => r.evaluation.score)) : 0;
          const recommended = !scene.custom && scene.key === firstUnpracticed.key && !doneScenes.has(scene.key);
          return (
            <div className={`scene-card-shell ${recommended ? 'is-recommended' : ''}`} key={scene.key}>
              <Link
                to={`/train/${item.key}/${scene.key}`}
                className={`scene-card ${recommended ? 'is-recommended' : ''} ${scene.custom ? 'is-custom' : ''}`}
                style={{ '--a': palette[0], '--b': palette[1], '--c': palette[2] } as CSSProperties}
              >
                <span className="scene-blob" aria-hidden="true" />
                <div className="scene-media">
                  {scene.custom ? (
                    <div className="scene-custom-cover" aria-hidden="true">
                      <span>{item.code}</span>
                      <small>MY SCENE</small>
                    </div>
                  ) : (
                    <img src={`/assets/scenes/${item.key}_${scene.key}.jpg`} alt="" loading="lazy" />
                  )}
                  <span className="scene-num">{String(i + 1).padStart(2, '0')}</span>
                  {recommended && <span className="scene-recommend">推荐</span>}
                </div>
                <div className="scene-copy">
                  <h3>{scene.name}{scene.custom && <span className="scene-custom-tag">我加的</span>}</h3>
                  <p>{scene.hint}</p>
                </div>
                <div className="scene-foot">
                  {sceneRecords.length ? (
                    <span className="scene-done"><Check size={13} /> 练过 {sceneRecords.length} 次 · 最高 {best}</span>
                  ) : (
                    <span>开始这个情境</span>
                  )}
                  <span className="scene-arrow"><ArrowRight size={16} /></span>
                </div>
              </Link>
              {scene.custom && (
                <button type="button" className="scene-delete-btn" aria-label={`删除情境：${scene.name}`} onClick={() => deleteScene(scene.key, scene.name)}>
                  <Trash2 size={13} /> 删除
                </button>
              )}
            </div>
          );
        })}
      </div>

      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="添加情境"
        footer={
          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setAddOpen(false)}>取消</button>
            <button type="submit" form="add-scene-form" className="btn btn-primary"><Plus size={16} /> 添加</button>
          </div>
        }
      >
        <form id="add-scene-form" onSubmit={submitAdd}>
          <label className="field-label" htmlFor="custom-scene-name">情境名称</label>
          <input
            id="custom-scene-name"
            className="text-input"
            autoFocus
            maxLength={16}
            value={sceneName}
            placeholder="如：和领导争取资源"
            onChange={(e) => { setSceneName(e.target.value); setAddError(''); }}
          />
          {addError && <p className="scene-add-error" role="alert">{addError}</p>}
        </form>
      </Modal>
    </div>
  );
}
