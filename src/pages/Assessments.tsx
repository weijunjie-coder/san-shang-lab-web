import type { CSSProperties } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpenText, Check, Compass, MessagesSquare, PenLine, Sparkles, Sprout } from 'lucide-react';
import { PageIntro } from '../components/Layout';
import AssessmentGlyph from '../components/AssessmentGlyph';
import FortuneGlyph from '../components/FortuneGlyph';
import {
  ASSESSMENTS,
  QUOTIENTS,
  SECTIONS,
  planCount,
  type SectionMeta,
} from '../lib/data';
import { displayRecordValue, latestAssessmentRecords } from '../lib/helpers';
import type { AssessmentRecord, SectionKey } from '../lib/types';
import { useApp } from '../lib/storage';
import { FORTUNE_GROUPS, FORTUNE_THEME, type FortuneGroup } from '../lib/fortune';

const SECTION_ICONS = {
  quotient: Sprout,
  career: Compass,
  study: BookOpenText,
  social: MessagesSquare,
} as const;

function sectionStyle(section: SectionMeta): CSSProperties {
  return { '--sec': section.color, '--sec-soft': section.soft, '--sec-ring': section.ring } as CSSProperties;
}

function assessSessionCount(id: string) {
  return Math.max(1, planCount('assess', id).basic);
}

function AssessCard({
  kind,
  id,
  name,
  code,
  tagline,
  record,
  showMinutes,
}: {
  kind: 'quotient' | 'assess';
  id: string;
  name: string;
  code: string;
  tagline: string;
  record?: AssessmentRecord;
  showMinutes?: number;
}) {
  const count = kind === 'quotient' ? planCount('quotient', id).basic : planCount('assess', id).basic;
  return (
    <Link to={`/assess/${kind}/${id}`} className="assess-card">
      <div className="assess-card-head">
        <span className="assess-emoji"><AssessmentGlyph id={id} kind={kind} size={27} /></span>
      </div>
      <span className="assess-code">{code}</span>
      <div className="assess-card-copy">
        <h3>{name}</h3>
        <p>{tagline}</p>
      </div>
      <div className="assess-card-foot">
        <span>{count} 题{showMinutes ? ` · 约 ${showMinutes} 分钟` : ''}</span>
        {record ? (
          <span className="assess-done"><Check size={12} /> {displayRecordValue(record)}</span>
        ) : (
          <span className="assess-go" aria-hidden="true"><ArrowRight size={16} /></span>
        )}
      </div>
    </Link>
  );
}

function BuilderBanner() {
  return (
    <Link to="/builder" className="builder-banner">
      <span className="builder-banner-icon"><PenLine size={23} strokeWidth={1.7} /></span>
      <span className="builder-banner-copy">
        <strong>自主出题</strong>
      </span>
      <span className="builder-banner-action">去组卷 <ArrowRight size={16} /></span>
    </Link>
  );
}

const FORTUNE_GROUP_CODES: Record<string, string> = {
  life: 'LIFE',
  relation: 'RELA',
  matter: 'MATT',
  phase: 'PHAS',
  form: 'FORM',
  farm: 'FARM',
  play: 'PLAY',
  classic: 'CLAS',
};

/** 占卜与术数的主题卡片：点击进入该主题下的具体子卡片页 */
function FortuneGroupCard({ group }: { group: FortuneGroup }) {
  return (
    <Link to={`/fortune?group=${group.key}`} className="assess-card fortune-group-card">
      <div className="assess-card-head">
        <span className="assess-emoji"><FortuneGlyph group={group.key} size={27} /></span>
      </div>
      <span className="assess-code">{FORTUNE_GROUP_CODES[group.key] || 'FORTUNE'}</span>
      <div className="assess-card-copy">
        <h3>{group.name}</h3>
        <p>{group.sub}</p>
      </div>
      <div className="assess-card-foot">
        <span>{group.items.length} 项</span>
        <span className="assess-go" aria-hidden="true"><ArrowRight size={16} /></span>
      </div>
    </Link>
  );
}

function FortuneTeaser() {
  return (
    <section
      className="assess-section fortune-section"
      style={{ '--sec': FORTUNE_THEME.color, '--sec-soft': FORTUNE_THEME.soft, '--sec-ring': FORTUNE_THEME.ring } as CSSProperties}
    >
      <header className="assess-section-head">
        <div className="assess-section-title">
          <span className="section-icon"><Sparkles size={23} strokeWidth={1.8} /></span>
          <div>
            <h2>占卜与术数</h2>
          </div>
        </div>
        <span className="section-count">{FORTUNE_GROUPS.length} 个主题</span>
      </header>
      <div className="assess-grid fortune-grid">
        {FORTUNE_GROUPS.map((group) => <FortuneGroupCard key={group.key} group={group} />)}
      </div>
    </section>
  );
}

export default function Assessments() {
  const { state } = useApp();
  const [params, setParams] = useSearchParams();
  const rawFilter = params.get('filter') || '';
  const sectionFilter = SECTIONS.some((s) => s.key === rawFilter);
  const filter: 'all' | SectionKey | 'fortune' = rawFilter === 'fortune' ? 'fortune' : sectionFilter ? (rawFilter as SectionKey) : 'all';
  const setFilter = (next: 'all' | SectionKey | 'fortune') => {
    setParams(next === 'all' ? {} : { filter: next }, { replace: true });
  };
  const latest = latestAssessmentRecords(state.records);
  const covered = new Set(state.records.map((r) => r.assessmentId)).size;
  const visible = filter === 'all' ? SECTIONS : filter === 'fortune' ? [] : SECTIONS.filter((s) => s.key === filter);

  return (
    <div className="assessments-page page-enter">
      <PageIntro
        kicker={`已探索 ${covered} 项`}
        title="测评"
      />

      <div className="assess-filter" role="tablist" aria-label="测评分类">
        <button className={filter === 'all' ? 'is-active' : ''} onClick={() => setFilter('all')} role="tab" aria-selected={filter === 'all'}>
          全部 <span>{22 + FORTUNE_GROUPS.length}</span>
        </button>
        {SECTIONS.map((s) => (
          <button key={s.key} className={filter === s.key ? 'is-active' : ''} onClick={() => setFilter(s.key)} role="tab" aria-selected={filter === s.key}>
            {s.short} <span>{s.key === 'quotient' ? 10 : 4}</span>
          </button>
        ))}
        <button className={filter === 'fortune' ? 'is-active' : ''} onClick={() => setFilter('fortune')} role="tab" aria-selected={filter === 'fortune'}>
          占卜与术数 <span>{FORTUNE_GROUPS.length}</span>
        </button>
      </div>

      {filter !== 'fortune' && <BuilderBanner />}

      {visible.map((section) => {
        const Icon = SECTION_ICONS[section.key];
        const recordsInSection = Object.values(latest).filter((r) => r.section === section.key);
        return (
          <section className="assess-section" key={section.key} style={sectionStyle(section)}>
            <header className="assess-section-head">
              <div className="assess-section-title">
                <span className="section-icon"><Icon size={23} strokeWidth={1.8} /></span>
                <div>
                  <h2>{section.name}</h2>
                  <p>{section.sub}</p>
                </div>
              </div>
              <span className="section-count">{recordsInSection.length} / {section.key === 'quotient' ? 10 : 4} 已探索</span>
            </header>
            <div className="assess-grid">
              {section.key === 'quotient'
                ? QUOTIENTS.map((q) => (
                    <AssessCard
                      key={q.key}
                      kind="quotient"
                      id={q.key}
                      name={q.name}
                      code={q.code}
                      tagline={q.tagline}
                      record={latest[q.key]}
                    />
                  ))
                : ASSESSMENTS.filter((a) => a.section === section.key).map((a) => (
                    <AssessCard
                      key={a.id}
                      kind="assess"
                      id={a.id}
                      name={a.name}
                      code={a.code}
                      tagline={a.tag}
                      record={latest[a.id]}
                      showMinutes={a.minutes}
                    />
                  ))}
            </div>
          </section>
        );
      })}

      {(filter === 'all' || filter === 'fortune') && <FortuneTeaser />}
    </div>
  );
}
