import { ShieldCheck, Sparkles } from 'lucide-react';

export function AssistantPage() {
  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Stage Assistant (IA)</p>
          <h1 className="page-title">Assistente</h1>
        </div>
        <div className="icon-badge">
          <Sparkles size={20} />
        </div>
      </header>

      <section className="card">
        <div className="row">
          <ShieldCheck size={18} color="var(--sf-accent)" />
          <strong style={{ fontSize: 14 }}>Motor de Permissões Híbridas Ativo</strong>
        </div>
        <p className="text-secondary">
          Mutações críticas (contratos, agenda, elenco) exigem aprovação explícita da usuária.
        </p>
      </section>

      <h2 className="section-title">Ações Aguardando Aprovação (agent_actions)</h2>

      <article className="card">
        <div className="card-header">
          <strong className="warning-label">PROPOSE_CREATE_EVENT</strong>
          <span className="text-secondary">há 5 min</span>
        </div>
        <div className="card-title">Inclusão de Ensaio com Mariana Costa</div>
        <p className="text-secondary tabular-nums">
          Data: 25/11/2026 14:00 às 17:00 • Sem conflitos detectados
        </p>

        <div className="action-row">
          <button type="button" className="btn btn-danger-outline" style={{ flex: 1 }}>
            Rejeitar
          </button>
          <button type="button" className="btn btn-primary" style={{ flex: 2 }}>
            Aprovar &amp; Executar
          </button>
        </div>
      </article>
    </>
  );
}
