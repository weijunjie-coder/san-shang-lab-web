import type { CSSProperties } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import FortuneGlyph from '../components/FortuneGlyph';
import { PageIntro } from '../components/Layout';
import { FORTUNE_AVAILABLE_IDS, FORTUNE_GROUPS, FORTUNE_THEME, fortuneNeedLabel, type FortuneItem } from '../lib/fortune';

/** 主题下的占卜子卡片：点击进入对应工具页 */
function FortuneToolCard({ item }: { item: FortuneItem }) {
  const available = FORTUNE_AVAILABLE_IDS.has(item.id);
  return (
    <Link to={`/fortune/${item.id}`} className={`assess-card fortune-note-card ${available ? '' : 'is-planned'}`}>
      <div className="assess-card-head">
        <span className="assess-emoji"><FortuneGlyph id={item.id} size={27} /></span>
      </div>
      <span className="assess-code">{item.code}</span>
      <div className="assess-card-copy">
        <h3>{item.name}</h3>
        <p>{item.intro}</p>
      </div>
      <div className="assess-card-foot">
        <span>{fortuneNeedLabel(item)}</span>
        <span className="assess-go" aria-hidden="true"><ArrowRight size={16} /></span>
      </div>
    </Link>
  );
}

export default function Fortune() {
  const [params] = useSearchParams();
  const requested = params.get('group') || '';
  const group = FORTUNE_GROUPS.find((g) => g.key === requested) || FORTUNE_GROUPS[0];

  return (
    <div
      className="fortune-page page-enter"
      style={{ '--sec': FORTUNE_THEME.color, '--sec-soft': FORTUNE_THEME.soft, '--sec-ring': FORTUNE_THEME.ring } as CSSProperties}
    >
      <PageIntro
        kicker={`占卜与术数 · ${group.sub}`}
        title={group.name}
        action={<Link to="/assess?filter=fortune" className="btn btn-ghost btn-sm"><ArrowLeft size={16} /> 全部主题</Link>}
      />

      <div className="assess-grid fortune-grid">
        {group.items.map((item) => <FortuneToolCard key={item.id} item={item} />)}
      </div>
    </div>
  );
}
