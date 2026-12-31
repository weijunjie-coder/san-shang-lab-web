import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ClipboardList,
  Compass,
  HeartHandshake,
  ListChecks,
  Megaphone,
  Microscope,
  Palette,
  Search,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Waves,
  Wrench,
  Check,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Modal } from '../components/UI';
import { cardsOfGroup, getCareerAtlas } from '../data/career-atlas';
import type { AtlasIconKey, CareerAtlasCard } from '../data/career-atlas';

/** 图标键名到实际图标组件的映射：数据文件只保存字符串，这里统一转成可渲染的图标 */
const ATLAS_ICONS: Record<AtlasIconKey, LucideIcon> = {
  compass: Compass,
  'list-checks': ListChecks,
  megaphone: Megaphone,
  heart: HeartHandshake,
  waves: Waves,
  target: Target,
  shield: Shield,
  search: Search,
  wrench: Wrench,
  microscope: Microscope,
  palette: Palette,
  users: Users,
  'trending-up': TrendingUp,
  clipboard: ClipboardList,
};

export default function CareerAtlas() {
  // 路由参数 id：bigfive / disc / holland 三种图鉴共用这一个页面组件
  const { id } = useParams<{ id: string }>();
  // 按 id 取对应图鉴配置；不存在的 id 会在下面展示「没有找到」
  const atlas = getCareerAtlas(id);
  // 当前选中的分区筛选：'all' 表示全部，其余为分区 key
  const [group, setGroup] = useState<string>('all');
  // 点开的卡片；为空时详情弹窗关闭
  const [selected, setSelected] = useState<CareerAtlasCard | null>(null);

  // 在图鉴之间切换时重置筛选与弹窗，避免残留上一套图鉴的状态
  useEffect(() => {
    setGroup('all');
    setSelected(null);
  }, [id]);

  // 配置不存在：只给一个返回测评列表的出口
  if (!atlas) {
    return (
      <div className="not-found page-enter">
        <h1>没有找到这套图鉴</h1>
        <Link className="btn btn-primary" to="/assess">回到测评</Link>
      </div>
    );
  }

  // 筛选按钮列表：第一个是「全部」，后面依次是各分区短名称
  const tabs = [{ key: 'all', label: '全部' }, ...atlas.groups.map((g) => ({ key: g.key, label: g.tab }))];
  // 当前需要渲染的分区：选「全部」时渲染全部分区，否则只渲染选中的那个
  const activeGroups = group === 'all' ? atlas.groups.map((g) => g.key) : [group];
  // 当前选中卡片所属的分区，用于弹窗顶部的小标题
  const selectedGroup = selected ? atlas.groups.find((g) => g.key === selected.group) : undefined;
  // 当前选中卡片对应的图标组件
  const SelectedIcon = selected ? ATLAS_ICONS[selected.icon] : null;

  return (
    <div className="types-page mbti-hei career-atlas-page page-enter">
      <nav className="crumbs" aria-label="面包屑">
        <Link to={`/assess/assess/${atlas.testId}`}><ArrowLeft size={15} /> {atlas.shortName} 测评</Link>
        <ArrowRight size={14} />
        <span>图鉴</span>
      </nav>
      <header className="types-heading">
        <h1>{atlas.title}</h1>
      </header>

      <div className="type-filter" role="tablist" aria-label={`${atlas.shortName}图鉴分区`}>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={group === tab.key ? 'is-active' : ''}
            onClick={() => setGroup(tab.key)}
            role="tab"
            aria-selected={group === tab.key}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeGroups.map((key) => {
        // 找到当前分区的配色、名称与水印信息
        const info = atlas.groups.find((g) => g.key === key);
        if (!info) return null;
        // 只取归属当前分区的卡片
        const items = cardsOfGroup(atlas, key);
        return (
          <section
            key={key}
            className="mbti-group atlas-group"
            style={{ '--group-color': info.color, '--group-soft': info.soft } as CSSProperties}
          >
            <div className="mbti-group-ghost" aria-hidden="true">{info.ghost}</div>
            <div className="mbti-group-head">
              <span className="mbti-group-label">{info.label}</span>
              <span className="mbti-group-name">{info.name}</span>
            </div>
            <div className="atlas-grid">
              {items.map((card) => {
                // 当前卡片封面的图标组件
                const Icon = ATLAS_ICONS[card.icon];
                return (
                  <button
                    key={card.id}
                    type="button"
                    className="atlas-card"
                    onClick={() => setSelected(card)}
                    style={{ '--card-color': card.color, '--card-soft': card.soft } as CSSProperties}
                  >
                    <span className="atlas-card-figure" aria-hidden="true">
                      <span className="atlas-card-icon"><Icon size={22} strokeWidth={1.8} /></span>
                      <span className="atlas-card-code">{card.code}</span>
                    </span>
                    <span className="atlas-card-copy">
                      <span className="atlas-card-en">{card.en}</span>
                      <span className="atlas-card-row">
                        <strong>{card.name}</strong>
                        <em>{card.badge}</em>
                      </span>
                      <small>{card.tagline}</small>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}

      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected ? `${selected.code} · ${selected.name}` : ''}
        width={560}
      >
        {selected && SelectedIcon && (
          <div
            className="type-detail atlas-detail"
            style={{ '--type-color': selected.color, '--type-soft': selected.soft } as CSSProperties}
          >
            <div className="type-detail-top atlas-detail-top">
              <span className="atlas-detail-art" aria-hidden="true"><SelectedIcon size={40} strokeWidth={1.7} /></span>
              <div>
                <p>{selectedGroup?.name || ''} · {selected.en}</p>
                <h2>{selected.code}</h2>
                <span>{selected.tagline}</span>
              </div>
            </div>
            <p className="type-detail-desc">{selected.desc}</p>
            <div className="type-detail-grid">
              <section>
                <h3><Sparkles size={15} /> 常见优势</h3>
                <ul>{selected.strengths.map((item) => <li key={item}><Check size={13} /> {item}</li>)}</ul>
              </section>
              <section>
                <h3>容易踩的坑</h3>
                <ul>{selected.watch.map((item) => <li key={item}>{item}</li>)}</ul>
              </section>
            </div>
            <div className="soft-note"><Sparkles size={15} /><p>{selected.fit}</p></div>
            <div className="modal-actions">
              <Link to={`/assess/assess/${atlas.testId}`} className="btn btn-primary" onClick={() => setSelected(null)}>
                去测一测 {atlas.shortName} <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
