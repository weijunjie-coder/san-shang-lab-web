import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BrainCircuit, Footprints, MessageCircleMore } from 'lucide-react';
import { PageIntro } from '../components/Layout';
import AssessmentGlyph from '../components/AssessmentGlyph';
import { SECTION_MAP, TRAINING_ITEMS, TRAINING_SECTIONS } from '../lib/data';
import { displayRecordValue } from '../lib/helpers';
import { useApp } from '../lib/storage';
import type { SectionKey } from '../lib/types';

const MODE_META = {
  talk: { label: '说一说', icon: MessageCircleMore },
  think: { label: '想一想', icon: BrainCircuit },
  act: { label: '做一做', icon: Footprints },
} as const;

export default function Training() {
  const { state } = useApp();
  const totalDone = new Set(state.practice.map((p) => `${p.dim}:${p.sceneKey}`)).size;

  return (
    <div className="training-page page-enter">
      <PageIntro
        kicker={`已练 ${totalDone} 个情境`}
        title="情境训练"
      />

      <div className="training-overview">
        <div className="overview-leaf"><Footprints size={23} /></div>
        <div>
          <strong>共 {TRAINING_ITEMS.length * 8} 个场景</strong>
        </div>
      </div>

      {TRAINING_SECTIONS.map((section) => {
        const theme = SECTION_MAP[section.key as SectionKey];
        const items = TRAINING_ITEMS.filter((t) => t.section === section.key);
        return (
          <section className="train-section" key={section.key} style={{ '--sec': theme.color, '--sec-soft': theme.soft } as CSSProperties}>
            <header className="assess-section-head">
              <div className="assess-section-title">
                <div><h2>{section.key === 'quotient' ? '商值成长' : section.name.replace('训练', '')}</h2></div>
              </div>
              <span className="section-count">{items.length} 项</span>
            </header>
            <div className="train-grid">
              {items.map((item) => {
                const mode = MODE_META[item.mode];
                const Icon = mode.icon;
                const records = state.practice.filter((p) => p.dim === item.key);
                const avg = records.length ? Math.round(records.reduce((sum, r) => sum + r.evaluation.score, 0) / records.length) : 0;
                return (
                  <Link key={item.key} to={`/train/${item.key}`} className="train-card">
                    <div className="train-card-top">
                      <span className="train-code">{item.code}</span>
                      <span className="train-mode"><Icon size={14} /> {mode.label}</span>
                    </div>
                    <div className="train-card-main">
                      <span className="train-emoji"><AssessmentGlyph id={item.key} kind={item.kind} size={27} /></span>
                      <div><h3>{item.name}</h3><p>{item.focus}</p></div>
                    </div>
                    <div className="train-card-foot">
                      {records.length ? (
                        <span className="train-progress">已练 {records.length} 次 <i /> 平均 {avg} 分</span>
                      ) : (
                        <span className="train-progress">8 个情境</span>
                      )}
                      <ArrowRight size={16} />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
