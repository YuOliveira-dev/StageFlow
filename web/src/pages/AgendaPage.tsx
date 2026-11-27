import { useState } from 'react';
import { Calendar, RefreshCw } from 'lucide-react';

const CATEGORIES = ['PRODUÇÃO', 'ENSAIO', 'AUDIÇÃO', 'CARREIRA', 'PESSOAL'];

export function AgendaPage() {
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]);

  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Compromissos &amp; Ensaios</p>
          <h1 className="page-title">Agenda Unificada</h1>
        </div>
        <div className="icon-badge">
          <Calendar size={20} />
        </div>
      </header>

      <section className="card">
        <div className="card-header">
          <div className="row">
            <RefreshCw size={17} color="var(--sf-accent)" />
            <strong style={{ fontSize: 14 }}>Google Calendar Sync</strong>
          </div>
          <span className="success-label">Bidirecional</span>
        </div>
        <p className="text-secondary">
          Prevenção ativa de loops e detecção automática de conflito com buffer de deslocamento (30m).
        </p>
      </section>

      <div className="tag-list">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className={`tag${selectedCategory === category ? ' active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <section className="timeline-list">
        <article className="card event-card">
          <span className="event-indicator event-indicator-primary" />
          <div>
            <div className="card-title">Ensaio Geral - Espetáculo Outono</div>
            <p className="text-secondary tabular-nums">14:00 - 18:00 • Teatro Municipal</p>
          </div>
        </article>

        <article className="card event-card">
          <span className="event-indicator event-indicator-warning" />
          <div>
            <div className="card-title">Audição Elenco - Voz e Expressão</div>
            <p className="text-secondary tabular-nums">19:00 - 21:00 • Sala 3</p>
          </div>
        </article>
      </section>
    </>
  );
}
