import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { BookOpenCheck, Bot, ClipboardList, Home, Leaf, Sparkles, UserRound, X } from 'lucide-react';
import { useEffect } from 'react';
import Avatar from './Avatar';
import { currentStreak } from '../lib/helpers';
import { useApp } from '../lib/storage';

const NAV = [
  { to: '/', label: '看板', icon: Home, end: true },
  { to: '/assess', label: '测评', icon: BookOpenCheck },
  { to: '/train', label: '训练', icon: Sparkles },
  { to: '/records', label: '记录', icon: ClipboardList },
  { to: '/model', label: '模型', icon: Bot },
  { to: '/me', label: '我的', icon: UserRound },
];

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <NavLink to="/" className={`brand ${compact ? 'brand-compact' : ''}`} aria-label="自画像首页">
      <span className="brand-mark">自</span>
      <span className="brand-copy">
        <strong>自画像</strong>
        {!compact && <small>成长手账</small>}
      </span>
    </NavLink>
  );
}

function StreakNote() {
  const { state } = useApp();
  const streak = currentStreak(state);
  return (
    <div className="streak-note">
      <div className="streak-leaf"><Leaf size={19} strokeWidth={1.8} /></div>
      <div className="streak-copy">
        <span>连续练习</span>
        <strong>{streak} <em>天</em></strong>
      </div>
      <NavLink to="/daily" className="streak-link" aria-label="去看今日运势">今日运势 <span>→</span></NavLink>
    </div>
  );
}

export function AppShell() {
  const { state, avatarPhoto } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <Brand />
          <nav className="side-nav" aria-label="主导航">
            {NAV.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}>
                <Icon size={19} strokeWidth={1.9} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="side-bottom">
          <StreakNote />
          <button className="side-profile" onClick={() => navigate('/me')}>
            <Avatar name={state.profile.name} color={state.profile.color} size="sm" photo={avatarPhoto} />
            <span className="side-profile-copy">
              <strong>{state.profile.name || '小满'}</strong>
            </span>
            <span className="side-profile-arrow">›</span>
          </button>
        </div>
      </aside>

      <header className="mobile-header">
        <Brand compact />
        <NavLink to="/me" aria-label="打开我的">
          <Avatar name={state.profile.name} color={state.profile.color} size="sm" photo={avatarPhoto} className="mobile-avatar" />
        </NavLink>
      </header>

      <div className="main-shell">
        <div className="page">
          <Outlet />
        </div>
      </div>

      <nav className="bottom-nav" aria-label="主导航">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => `bottom-nav-item ${isActive ? 'is-active' : ''}`}>
            <Icon size={21} strokeWidth={1.8} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export function FocusShell({ children, title, onClose, eyebrow, className = '', style }: { children: React.ReactNode; title?: string; onClose?: () => void; eyebrow?: string; className?: string; style?: React.CSSProperties }) {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return (
    <div className={`focus-shell ${className}`.trim()} style={style}>
      <header className="focus-header">
        <Brand />
        {title && <div className="focus-title">{eyebrow && <span>{eyebrow}</span>}<strong>{title}</strong></div>}
        {onClose ? (
          <button className="icon-button focus-close" onClick={onClose} aria-label="退出">
            <X size={20} />
          </button>
        ) : (
          <NavLink to="/" className="icon-button focus-close" aria-label="返回首页">
            <X size={20} />
          </NavLink>
        )}
      </header>
      <main className="focus-main">{children}</main>
    </div>
  );
}

export function PageIntro({ kicker, title, description, action }: { kicker?: string; title: string; description?: string; action?: React.ReactNode }) {
  return (
    <header className="page-intro">
      <div>
        {kicker && <p className="page-kicker">{kicker}</p>}
        <h1>{title}</h1>
        {description && <p className="page-desc">{description}</p>}
      </div>
      {action && <div className="page-intro-action">{action}</div>}
    </header>
  );
}
