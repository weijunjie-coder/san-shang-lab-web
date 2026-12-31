import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Sparkles } from 'lucide-react';
import FortuneGlyph from '../components/FortuneGlyph';
import { getFortuneGroup, getFortuneItem, FORTUNE_THEME } from '../lib/fortune';
import { FortuneToolBody } from './FortuneTools';

export default function FortuneTool() {
  const { id = '' } = useParams<{ id: string }>();
  const item = getFortuneItem(id);
  if (!item) {
    return (
      <div className="not-found page-enter">
        <div className="not-found-art"><Sparkles size={38} /></div>
        <h1>没有找到这项占卜</h1>
        <Link className="btn btn-primary" to="/fortune">回到占卜与术数</Link>
      </div>
    );
  }
  const group = getFortuneGroup(item.group);
  return (
    <div
      className="fortune-tool-page page-enter"
      style={{ '--sec': FORTUNE_THEME.color, '--sec-soft': FORTUNE_THEME.soft, '--sec-ring': FORTUNE_THEME.ring } as React.CSSProperties}
    >
      <nav className="crumbs" aria-label="面包屑">
        <Link to="/assess?filter=fortune"><ArrowLeft size={15} /> 占卜与术数</Link>
        <ChevronRight size={14} />
        <Link to={`/fortune?group=${item.group}`}>{group?.name || '传统文化'}</Link>
        <ChevronRight size={14} />
        <span>{item.name}</span>
      </nav>

      <header className="fortune-tool-head">
        <span className="fortune-tool-head-icon"><FortuneGlyph id={item.id} size={30} /></span>
        <div className="fortune-tool-head-copy">
          <p className="page-kicker">{group?.name} · {item.tag}</p>
          <h1>{item.name}</h1>
          <p>{item.intro}</p>
        </div>
        <div className="fortune-tool-head-meta"><span>{item.computedBy}</span><small>{item.en}</small></div>
      </header>

      <FortuneToolBody key={id} id={id} item={item} />
    </div>
  );
}
