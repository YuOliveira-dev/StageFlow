import { useState } from 'react';
import { Search, UserPlus, Users } from 'lucide-react';
import { EmptyState } from '@/components/EmptyState';

const MOCK_TALENTS = [
  {
    id: '1',
    initials: 'MC',
    name: 'Mariana Costa',
    subtitle: 'Atriz, Cantora • São Paulo, SP',
    fee: 'R$ 1.800/diária',
    skills: ['Teatro Musical', 'Mezzo-Soprano', 'Dança Contemporânea'],
    highlight: true,
  },
  {
    id: '2',
    initials: 'LS',
    name: 'Lucas Silva',
    subtitle: 'Músico (Bateria), Percussão • Rio de Janeiro, RJ',
    fee: 'R$ 1.200/diária',
    skills: ['Bateria', 'Percussão Latina', 'Leitura à Primeira Vista'],
    highlight: false,
  },
];

export function TalentsPage() {
  const [query, setQuery] = useState('');

  const filtered = MOCK_TALENTS.filter(
    (t) =>
      t.name.toLowerCase().includes(query.toLowerCase()) ||
      t.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      t.skills.some((s) => s.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <>
      <header className="page-header">
        <div>
          <p className="eyebrow">Banco de Talentos &amp; Casting</p>
          <h1 className="page-title">Talentos</h1>
        </div>
        <button type="button" className="icon-btn" aria-label="Adicionar talento">
          <UserPlus size={20} />
        </button>
      </header>

      <div className="search-bar">
        <Search size={18} color="var(--sf-text-secondary)" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por nome, habilidade ou cidade (pg_trgm)..."
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Users size={20} />}
          title="Nenhum talento encontrado"
          description="Tente buscar por outra habilidade ou limpe o filtro para ver todo o elenco."
          action={
            <button type="button" className="btn btn-primary" onClick={() => setQuery('')}>
              Limpar busca
            </button>
          }
        />
      ) : (
        <section className="timeline-list">
          {filtered.map((talent) => (
            <article key={talent.id} className="card">
              <div className="row" style={{ gap: 14 }}>
                <div className={`avatar${talent.highlight ? ' avatar-primary' : ''}`}>
                  {talent.initials}
                </div>
                <div style={{ flex: 1 }}>
                  <div className="card-title">{talent.name}</div>
                  <p className="text-secondary">{talent.subtitle}</p>
                </div>
                <span className="accent-label tabular-nums">{talent.fee}</span>
              </div>

              <div className="tag-list">
                {talent.skills.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </section>
      )}
    </>
  );
}
