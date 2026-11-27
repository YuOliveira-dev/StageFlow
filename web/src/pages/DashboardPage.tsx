import { Bell, ChevronRight, Monitor, Moon, Sparkles, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '@/hooks/use-theme';

const THEME_LABELS = {
  DARK: 'Tema: Escuro',
  LIGHT: 'Tema: Claro',
  SYSTEM: 'Tema: Sistema',
} as const;

export function DashboardPage() {
  const { preference, cyclePreference } = useTheme();
  const ThemeIcon = preference === 'DARK' ? Moon : preference === 'LIGHT' ? Sun : Monitor;

  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">StageFlow Operacional</p>
          <h1 className="page-title">Início</h1>
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={cyclePreference}
          aria-label={THEME_LABELS[preference]}
          title={THEME_LABELS[preference]}
        >
          <ThemeIcon size={20} />
        </button>
      </header>

      <section className="card">
        <div className="row">
          <Bell size={18} color="var(--sf-accent)" />
          <strong style={{ fontSize: 14 }}>Central de Alertas &amp; Sincronização</strong>
        </div>
        <div className="row">
          <span className="status-dot status-dot-success" />
          <p className="text-secondary">
            Google Calendar sincronizado (sem conflitos pendentes)
          </p>
        </div>
      </section>

      <h2 className="section-title">Resumo do Dia</h2>

      <section className="stats-grid">
        <div className="stat-card">
          <span className="stat-value stat-value-accent">3</span>
          <p className="text-secondary">Eventos Hoje</p>
        </div>
        <div className="stat-card">
          <span className="stat-value stat-value-warning">2</span>
          <p className="text-secondary">Casting Pendente</p>
        </div>
        <div className="stat-card">
          <span className="stat-value stat-value-success">5</span>
          <p className="text-secondary">Tarefas a Vencer</p>
        </div>
      </section>

      <h2 className="section-title">Acesso Rápido</h2>

      <Link to="/assistant" className="card card-interactive">
        <div className="row row-between">
          <div className="row" style={{ gap: 14 }}>
            <Sparkles size={20} color="var(--sf-accent)" />
            <div>
              <div className="card-title">Stage Assistant</div>
              <p className="text-secondary">
                Consulte a agenda ou prepare convites de casting via IA
              </p>
            </div>
          </div>
          <ChevronRight size={18} color="var(--sf-text-secondary)" />
        </div>
      </Link>
    </>
  );
}
