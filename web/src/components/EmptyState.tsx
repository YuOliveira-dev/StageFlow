import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <section className="card empty-state" role="status">
      <div className="icon-badge">{icon}</div>
      <div className="card-title">{title}</div>
      <p className="text-secondary" style={{ maxWidth: 320 }}>
        {description}
      </p>
      {action}
    </section>
  );
}
