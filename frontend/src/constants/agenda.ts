import { AppointmentType, AppointmentTopic, PastoralTeamMember, AppSettings, Location } from '@/types/agenda';

export const INITIAL_LOCATIONS: Location[] = [
    { id: 'loc1', name: 'Gabinete Pastoral', address: 'Prédio Principal, 1º Andar' },
    { id: 'loc2', name: 'Templo Principal', address: 'Área central do templo' },
    { id: 'loc3', name: 'Sala de Reuniões Anexa', address: 'Segundo piso, sala 03' },
];

export const INITIAL_APPOINTMENT_TYPES: AppointmentType[] = [
    { id: 'cat1', name: 'Aconselhamento' },
    { id: 'cat2', name: 'Questões Ministeriais' },
    { id: 'cat3', name: 'Sacramentos e Cerimônias' },
];

export const INITIAL_PASTORAL_TEAM: PastoralTeamMember[] = [
    {
        id: 'emp1',
        name: 'Pr. Carlos Almeida',
        role: 'Pastor',
        ministryOrTitle: 'Pastor Presidente',
        photoUrl: 'https://i.pravatar.cc/120?u=emp1',
        locationIds: ['loc1', 'loc2'],
        availability: {
            Monday: ['14:00', '15:00', '16:00'],
            Tuesday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
            Wednesday: ['09:00', '10:00', '11:00'],
            Thursday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
            Friday: ['09:00', '10:00'],
            Saturday: [],
            Sunday: [],
        },
    },
    {
        id: 'emp2',
        name: 'Ana Paula',
        role: 'Líder',
        ministryOrTitle: 'Líder do Ministério de Louvor',
        photoUrl: 'https://i.pravatar.cc/120?u=emp2',
        locationIds: ['loc2', 'loc3'],
        availability: {
            Monday: [],
            Tuesday: ['19:00', '20:00'],
            Wednesday: [],
            Thursday: ['19:00', '20:00', '21:00'],
            Friday: [],
            Saturday: ['09:00', '10:00', '11:00'],
            Sunday: [],
        },
    },
    {
        id: 'emp3',
        name: 'Pr. Ricardo Borges',
        role: 'Pastor',
        ministryOrTitle: 'Pastor Auxiliar',
        photoUrl: 'https://i.pravatar.cc/120?u=emp3',
        locationIds: ['loc1'],
        availability: {
            Monday: ['10:00', '11:00', '12:00'],
            Tuesday: ['10:00', '11:00', '12:00', '15:00', '16:00'],
            Wednesday: ['10:00', '11:00', '12:00', '15:00', '16:00', '17:00'],
            Thursday: [],
            Friday: ['10:00', '11:00', '12:00'],
            Saturday: [],
            Sunday: [],
        },
    },
];

export const INITIAL_APPOINTMENT_TOPICS: AppointmentTopic[] = [
    {
        id: 'ser1',
        name: 'Aconselhamento Pastoral Individual',
        appointmentTypeId: 'cat1',
        duration: 50,
        price: 0,
        priceType: 'FREE',
        teamMemberIds: ['emp1', 'emp3'],
        customFields: [
            { id: 'field1', type: 'TEXT', label: 'Nome Completo', required: true },
            { id: 'field2', type: 'EMAIL', label: 'Seu E-mail', required: true },
            { id: 'field3', type: 'TEXT', label: 'Breve descrição do assunto', required: false },
        ]
    },
    {
        id: 'ser2',
        name: 'Aconselhamento para Casais',
        appointmentTypeId: 'cat1',
        duration: 60,
        price: 0,
        priceType: 'FREE',
        teamMemberIds: ['emp1'],
        customFields: [
            { id: 'field_couple1', type: 'TEXT', label: 'Nome do Casal', required: true },
            { id: 'field_couple2', type: 'EMAIL', label: 'E-mail de Contato', required: true },
        ]
    },
    {
        id: 'ser4',
        name: 'Reunião de Liderança de Ministério',
        appointmentTypeId: 'cat2',
        duration: 60,
        price: 0,
        priceType: 'FREE',
        teamMemberIds: ['emp1', 'emp2'],
        customFields: [
            { id: 'field_min1', type: 'TEXT', label: 'Seu Nome', required: true },
            { id: 'field_min2', type: 'TEXT', label: 'Seu Ministério', required: true },
            { id: 'field_min3', type: 'TEXT', label: 'Pauta da Reunião', required: true },
        ]
    },
    {
        id: 'ser5',
        name: 'Agendamento de Batismo',
        appointmentTypeId: 'cat3',
        duration: 30,
        price: 0,
        priceType: 'FREE',
        teamMemberIds: ['emp3'],
        customFields: [
            { id: 'field_bap1', type: 'TEXT', label: 'Nome de quem será batizado', required: true },
            { id: 'field_bap2', type: 'PHONE', label: 'Telefone de Contato', required: true },
        ]
    },
];

export const INITIAL_SETTINGS: AppSettings = {
    redirectUrl: 'https://www.google.com',
};
