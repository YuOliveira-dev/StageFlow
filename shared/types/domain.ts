export interface Talent {
  id: string;
  userId: string;
  name: string;
  phone?: string;
  email?: string;
  city?: string;
  feeReference?: number;
  notes?: string;
  archivedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export type EventCategory = 'PRODUCAO' | 'ENSAIO' | 'AUDICAO' | 'CARREIRA_ATRIZ' | 'PESSOAL';

export interface StageEvent {
  id: string;
  userId: string;
  projectId?: string;
  title: string;
  category: EventCategory;
  startsAt: string;
  endsAt: string;
  timezone: string;
  location?: string;
  status: string;
  source: string;
  hasConflict: boolean;
  notes?: string;
}

export interface Project {
  id: string;
  userId: string;
  title: string;
  clientName?: string;
  venue?: string;
  startsAt?: string;
  endsAt?: string;
  isDateConfirmed: boolean;
  status: string;
  notes?: string;
}

export interface Task {
  id: string;
  userId: string;
  projectId?: string;
  title: string;
  description?: string;
  dueAt?: string;
  priority: 'BAIXA' | 'MEDIA' | 'ALTA' | 'CRITICA';
  status: 'PENDENTE' | 'EM_ANDAMENTO' | 'CONCLUIDA' | 'CANCELADA';
  waitingOn?: string;
}

export interface AgentAction {
  id: string;
  actionType: string;
  targetEntityType?: string;
  targetEntityId?: string;
  expectedEntityVersion?: number;
  payload: Record<string, unknown>;
  status: 'PENDING_APPROVAL' | 'EXECUTED' | 'REJECTED';
  approvedAt?: string;
  executedAt?: string;
}

export interface ApiResponse<T> {
  data: T;
  meta?: {
    requestId: string;
    page?: number;
    size?: number;
    totalElements?: number;
  };
}

export interface ApiErrorResponse {
  error: {
    code: string;
    message: string;
    details?: { field: string; reason: string }[];
    requestId: string;
  };
}
