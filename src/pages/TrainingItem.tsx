import type { CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BrainCircuit, Check, ChevronRight, Footprints, MessageCircleMore, Play } from 'lucide-react';
import { SECTION_MAP, getTrainingItem } from '../lib/data';
import AssessmentGlyph from '../components/AssessmentGlyph';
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
  const { state } = useApp();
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
  const firstUnpracticed = item.scenes.find((s) => !doneScenes.has(s.key)) || item.scenes[0];

  return (
    <div className="train-item-page page-enter" style={{ '--sec': section.color, '--sec-soft': section.soft, '--sec-ring': section.ring } as CSSProperties}>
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
        <div className="train-mode-tag"><ModeIcon size={15} /> {mode.label} · {mode.ref}</div>
      </div>

      <div className="scene-grid">
        {item.scenes.map((scene, i) => {
          const palette = SCENE_THEMES[i % SCENE_THEMES.length];
          const sceneRecords = records.filter((r) => r.sceneKey === scene.key);
          const best = sceneRecords.length ? Math.max(...sceneRecords.map((r) => r.evaluation.score)) : 0;
          const recommended = scene.key === firstUnpracticed.key && !doneScenes.has(scene.key);
          return (
            <Link
              key={scene.key}
              to={`/train/${item.key}/${scene.key}`}
              className={`scene-card ${recommended ? 'is-recommended' : ''}`}
              style={{ '--a': palette[0], '--b': palette[1], '--c': palette[2] } as CSSProperties}
            >
              <span className="scene-blob" aria-hidden="true" />
              <div className="scene-media">
                <img src={`/assets/scenes/${item.key}_${scene.key}.jpg`} alt="" loading="lazy" />
                <span className="scene-num">{String(i + 1).padStart(2, '0')}</span>
                {recommended && <span className="scene-recommend">推荐</span>}
              </div>
              <div className="scene-copy">
                <h3>{scene.name}</h3>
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
          );
        })}
      </div>
    </div>
  );
}
