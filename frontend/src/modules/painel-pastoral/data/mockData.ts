import { Pastor, Member, AtendimentoType, Appointment, Activity, DashboardStats, Availability, Notification, PrayerRequest, Task } from '../types';
import { addDays, addHours, subDays } from 'date-fns';

export const initialAllowedEmails: string[] = [
  'ana.costa@email.com',
  'carlos.souza@email.com',
  'mariana.lima@email.com',
  'lucas.ferreira@email.com',
  'novo.membro@email.com',
  'machado.warllei@gmail.com'
];

export const mockPastorTitular: Pastor = {
  id: 'pastor-titular-1',
  name: 'Pr. Eduardo',
  role: 'pastor',
  pastorType: 'Titular',
  email: 'fontedevidalaranjeiras@gmail.com',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  phone: '(27) 99999-0000',
  password: 'admin',
  birthDate: '1980-05-15'
};

export const mockPastorAux: Pastor = {
  id: 'pastor-aux-1',
  name: 'Pr. Auxiliar',
  role: 'pastor',
  pastorType: 'Auxiliar',
  email: 'auxiliar@fontedevida.org',
  avatar: 'https://images.unsplash.com/photo-1557862921-37829c790f19?w=150&h=150&fit=crop&crop=face',
  phone: '(27) 99999-0001',
  password: 'admin',
  birthDate: '1985-08-20'
};

export const mockPastorPresidente: Pastor = {
  id: 'pastor-pres-1',
  name: 'Pr. Delano',
  role: 'pastor',
  pastorType: 'Presidente',
  email: 'presidente@fontedevida.org',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
  phone: '(27) 99999-9999',
  password: 'admin',
  birthDate: '1975-01-10'
};

export const initialMembers: Member[] = [
  {
    id: 'member-1',
    name: 'Ana Costa',
    email: 'ana.costa@email.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    phone: '(27) 99999-1111',
    status: 'aprovado',
    memberType: 'Líder',
    role: 'leader',
    password: '123',
    birthDate: '1990-10-10'
  },
  {
    id: 'member-5',
    name: 'Warllei Machado',
    email: 'machado.warllei@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop&crop=face',
    phone: '(27) 99999-5555',
    status: 'aprovado',
    memberType: 'Membro',
    role: 'member',
    password: '#Doz0508',
    birthDate: new Date().toISOString().split('T')[0]
  },
  {
    id: 'member-2',
    name: 'Carlos Souza',
    email: 'carlos.souza@email.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    phone: '(27) 99999-2222',
    status: 'aprovado',
    memberType: 'Membro',
    role: 'member',
    password: '123',
    birthDate: '1995-03-15'
  },
  {
    id: 'member-3',
    name: 'Mariana Lima',
    email: 'mariana.lima@email.com',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
    phone: '(27) 98888-3333',
    status: 'pendente',
    memberType: 'Visitante',
    role: 'visitor',
    password: '123'
  },
  {
    id: 'member-4',
    name: 'Lucas Ferreira',
    email: 'lucas.ferreira@email.com',
    avatar: 'https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?w=150&h=150&fit=crop&crop=face',
    phone: '(27) 98888-4444',
    status: 'bloqueado',
    memberType: 'Membro',
    role: 'member',
    password: '123'
  },
];

export const initialAtendimentoTypes: AtendimentoType[] = [
  {
    id: 'atendimento-1',
    name: 'Aconselhamento Pastoral',
    durations: [30, 60],
    defaultDuration: 60,
    requiresApproval: true,
    location: 'Híbrido'
  },
  {
    id: 'atendimento-2',
    name: 'Estudo Bíblico',
    durations: [60, 90],
    defaultDuration: 60,
    requiresApproval: false,
    location: 'Presencial'
  },
  {
    id: 'atendimento-3',
    name: 'Mentoria de Liderança',
    durations: [60],
    defaultDuration: 60,
    requiresApproval: true,
    location: 'Remoto'
  },
];

const now = new Date();

export const initialAppointments: Appointment[] = [
  {
    id: 'appt-1',
    pastor: mockPastorTitular,
    member: initialMembers[0],
    atendimentoType: initialAtendimentoTypes[0],
    startTime: addHours(now, 2).toISOString(),
    endTime: addHours(now, 3).toISOString(),
    status: 'confirmado',
    notes: 'Discussão sobre desafios familiares.',
    reason: 'Preciso de um conselho sobre um assunto pessoal e familiar.',
    memberType: 'Líder',
    location: 'Presencial',
    rescheduleCount: 1,
  },
  {
    id: 'appt-2',
    pastor: mockPastorTitular,
    member: initialMembers[1],
    atendimentoType: initialAtendimentoTypes[1],
    startTime: addDays(now, 1).toISOString(),
    endTime: addHours(addDays(now, 1), 1).toISOString(),
    status: 'pendente',
    notes: 'Aprofundar no livro de Romanos.',
    reason: 'Gostaria de tirar dúvidas sobre a passagem de Romanos 8.',
    memberType: 'Membro',
    location: 'Remoto',
    meetingLink: 'https://zoom.us/j/1234567890',
    rescheduleCount: 0,
  },
];

export const initialActivities: Activity[] = [
  {
    id: 'act-1',
    user: initialMembers[1],
    action: 'solicitou um agendamento para',
    target: 'Estudo Bíblico',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    type: 'agendamento'
  },
];

export const initialNotifications: Notification[] = initialActivities.map(act => ({
    ...act,
    read: Math.random() > 0.5,
    link: act.type === 'cadastro' ? '/membros' : '/agenda'
}));

export const mockStats: DashboardStats = {
  appointmentsToday: 1,
  appointmentsWeek: 5,
  pendingRequests: 2,
  activeMembers: 3
};

export const initialAvailability: Availability[] = [
  { 
    id: 'avail-1', pastorId: 'pastor-titular-1', 
    startTime: '09:00', endTime: '12:00', 
    recurrenceRule: { frequency: 'weekly', byDay: [1, 3, 5], interval: 1, endType: 'never' }
  },
  { 
    id: 'avail-2', pastorId: 'pastor-titular-1', 
    startTime: '14:00', endTime: '17:00', 
    recurrenceRule: { frequency: 'weekly', byDay: [2, 4], interval: 1, endType: 'never' }
  },
];

export const allUsers = [mockPastorPresidente, mockPastorTitular, mockPastorAux, ...initialMembers];

export const initialPrayerRequests: PrayerRequest[] = [
  {
    id: 'prayer-1',
    memberId: 'member-1',
    requesterName: 'Ana Costa',
    title: 'Saúde da minha mãe',
    description: 'Minha mãe vai passar por uma cirurgia na próxima semana. Peço oração para que tudo corra bem.',
    date: subDays(new Date(), 2).toISOString(),
    status: 'orando',
    isPrivate: false,
    tags: ['Saúde', 'Família']
  },
  {
    id: 'prayer-2',
    memberId: 'member-2',
    requesterName: 'Carlos Souza',
    title: 'Direção Profissional',
    description: 'Estou em dúvida sobre uma mudança de emprego. Preciso de sabedoria.',
    date: new Date().toISOString(),
    status: 'pendente',
    isPrivate: true,
    tags: ['Trabalho']
  }
];

export const initialTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Preparar sermão de Domingo',
    description: 'Tema: Fé em tempos difíceis. Texto base: Hebreus 11.',
    dueDate: addDays(new Date(), 3).toISOString(),
    completed: false,
    priority: 'alta',
    assigneeId: 'pastor-titular-1'
  },
  {
    id: 'task-2',
    title: 'Ligar para novos visitantes',
    description: 'Dar as boas-vindas aos visitantes do último culto.',
    dueDate: new Date().toISOString(),
    completed: true,
    priority: 'media',
    assigneeId: 'pastor-titular-1'
  }
];
