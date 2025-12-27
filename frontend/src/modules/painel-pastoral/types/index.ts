export type PastorType = 'Presidente' | 'Titular' | 'Interino' | 'Auxiliar' | 'Missionário' | 'Emérito';
export type UserRole = 'pastor' | 'admin' | 'editor' | 'leader' | 'member' | 'visitor' | 'dev';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole | string; // Allow string for backward compatibility or flexible roles
  pastorType?: PastorType | string;
  phone: string;
  password?: string;
  birthDate?: string; // ISO Date YYYY-MM-DD
}

export interface Pastor extends User {
  role: 'pastor';
  pastorType: PastorType;
}

export type MemberLinkType = 'Membro' | 'Líder' | 'Pastor Auxiliar' | 'Pastor Missionário' | 'Visitante';

export interface Member extends User {
  role: 'member' | 'leader' | 'visitor';
  status: 'aprovado' | 'pendente' | 'bloqueado';
  memberType: MemberLinkType;
}

export interface AtendimentoType {
  id: string;
  name: string;
  durations: number[]; 
  defaultDuration: number;
  requiresApproval: boolean;
  location: 'Presencial' | 'Remoto' | 'Híbrido';
}

export type RecurrenceFrequency = 'no-repeat' | 'daily' | 'weekly' | 'monthly' | 'yearly';

export interface RecurrenceRule {
  frequency: RecurrenceFrequency;
  interval: number;
  byDay?: number[]; 
  monthlyType?: 'day-of-month' | 'day-of-week';
  byMonthDay?: number; 
  endType: 'never' | 'on' | 'after';
  endDate?: string; 
  count?: number; 
}

export interface Availability {
  id: string;
  pastorId: string;
  startTime: string; 
  endTime: string; 
  specificDate?: string; 
  recurrenceRule: RecurrenceRule;
}

export interface BlockedSlot {
  id: string;
  pastorId: string;
  title: string;
  startTime: string; 
  endTime: string; 
  isAllDay: boolean;
}

export interface Appointment {
  id: string;
  pastor: Pastor;
  member: Member;
  atendimentoType: AtendimentoType;
  startTime: string; 
  endTime: string; 
  status: 'confirmado' | 'pendente' | 'cancelado' | 'concluído';
  notes: string;
  reason: string;
  memberType: MemberLinkType;
  location: 'Presencial' | 'Remoto';
  meetingLink?: string;
  rescheduleCount: number;
  pastorNotes?: string; 
}

export interface Activity {
  id: string;
  user: User;
  action: string;
  target?: string;
  timestamp: Date;
  type: 'agendamento' | 'cancelamento' | 'atualizacao' | 'cadastro' | 'membro' | 'sistema' | 'oracao' | 'tarefa';
}

export interface Notification extends Activity {
  read: boolean;
  link: string;
}

export interface DashboardStats {
  appointmentsToday: number;
  appointmentsWeek: number;
  pendingRequests: number;
  activeMembers: number;
}

// Novos Tipos para Funcionalidades Robustas

export interface PrayerRequest {
  id: string;
  memberId: string; // Pode ser nulo se for anônimo, mas aqui vamos vincular a membros ou nome manual
  requesterName: string;
  title: string;
  description: string;
  date: string; // ISO Date
  status: 'pendente' | 'orando' | 'respondido';
  isPrivate: boolean; // Apenas para pastores
  tags?: string[]; // ex: "Saúde", "Família"
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  dueDate?: string; // ISO Date
  completed: boolean;
  priority: 'baixa' | 'media' | 'alta';
  assigneeId?: string; // Pastor responsável
}
