import { NavLink, Outlet } from 'react-router-dom';
import { Briefcase, Calendar, Home, Sparkles, Users } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Início', icon: Home, end: true },
  { to: '/agenda', label: 'Agenda', icon: Calendar },
  { to: '/talents', label: 'Talentos', icon: Users },
  { to: '/projects', label: 'Projetos', icon: Briefcase },
  { to: '/assistant', label: 'Assistente', icon: Sparkles },
];

export function Layout() {
  return (
    <div className="app-shell">
      <nav className="nav-bar" aria-label="Navegação principal">
        <div className="nav-inner">
          <span className="nav-brand">StageFlow</span>
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              <Icon size={20} />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
