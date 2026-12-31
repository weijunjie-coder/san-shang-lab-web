import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import FortuneDirectory from '../components/FortuneDirectory';
import FortuneGlyph from '../components/FortuneGlyph';
import { PageIntro } from '../components/Layout';
import { FORTUNE_GROUPS, FORTUNE_ITEMS } from '../lib/fortune';

export default function Fortune() {
  const [params] = useSearchParams();
  const requested = params.get('group') || '';
  const group = FORTUNE_GROUPS.some((g) => g.key === requested) ? requested : 'life';

  return (
    <div className="fortune-page page-enter">
      <PageIntro
        kicker={`8 个类别 · ${FORTUNE_ITEMS.length} 项`}
        title="占卜与术数"
        action={<Link to="/assess" className="btn btn-ghost btn-sm"><ArrowLeft size={16} /> 回到测评</Link>}
      />

      <section className="fortune-hub-band">
        <span className="fortune-hub-mark"><Sparkles size={25} /></span>
        <div>
          <strong>问一件此刻在意的事</strong>
        </div>
        <div className="fortune-hub-groups">
          {FORTUNE_GROUPS.map((g) => (
            <Link key={g.key} to={`/fortune?group=${g.key}`} className={g.key === group ? 'is-active' : ''}>
              <FortuneGlyph group={g.key} size={16} />
              {g.name}
            </Link>
          ))}
        </div>
      </section>

      <FortuneDirectory key={group} initialOpen={[group]} />
    </div>
  );
}
