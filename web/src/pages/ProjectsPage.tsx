import { Plus } from 'lucide-react';

export function ProjectsPage() {
  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Produções &amp; Casting</p>
          <h1 className="page-title">Projetos</h1>
        </div>
        <button type="button" className="icon-btn" aria-label="Novo projeto">
          <Plus size={22} />
        </button>
      </header>

      <article className="card">
        <div className="card-header card-header-start">
          <div>
            <div className="card-title">Turnê Outono 2026</div>
            <p className="text-secondary">
              Cliente: Cia Teatral Vanguarda • Teatro Sérgio Cardoso
            </p>
          </div>
          <span className="status-badge status-badge-success">EM ANDAMENTO</span>
        </div>

        <div className="progress-section">
          <div className="card-header">
            <strong style={{ fontSize: 13 }}>Elenco Confirmado</strong>
            <span className="accent-label tabular-nums">8 / 10 vagas</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill progress-fill-primary" style={{ width: '80%' }} />
          </div>
        </div>
      </article>

      <article className="card">
        <div className="card-header card-header-start">
          <div>
            <div className="card-title">Show Especial de Gala</div>
            <p className="text-secondary">Cliente: Produtora Som &amp; Luz • Sala São Paulo</p>
          </div>
          <span className="status-badge status-badge-warning">PLANEJAMENTO</span>
        </div>

        <div className="progress-section">
          <div className="card-header">
            <strong style={{ fontSize: 13 }}>Elenco Confirmado</strong>
            <span className="warning-label tabular-nums">3 / 12 vagas</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill progress-fill-warning" style={{ width: '25%' }} />
          </div>
        </div>
      </article>
    </>
  );
}
