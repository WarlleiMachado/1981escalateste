export interface AppointmentType {
    id: string;
    name: string;
}

export type PriceType = 'FIXED' | 'FREE' | 'DONATION';

export interface Location {
    id: string;
    name: string;
    address: string;
}

export interface AppointmentTopic {
    id: string;
    name: string;
    appointmentTypeId: string;
    duration: number; // in minutes
    price: number;
    priceType: PriceType;
    priceDescription?: string; // e.g. "1kg de Alimento"
    teamMemberIds: string[];
    customFields: CustomField[];
}

export interface PastoralTeamMember {
    id: string;
    name: string;
    role: 'Pastor' | 'Líder';
    ministryOrTitle: string; // "Pastor Titular" or "Ministério de Jovens"
    photoUrl: string;
    locationIds: string[];
    availability: {
        [dayOfWeek: string]: string[]; // e.g., "Monday": ["09:00", "10:00"]
    };
}

export type FieldType = 'TEXT' | 'EMAIL' | 'PHONE' | 'NUMBER' | 'CHECKBOX' | 'SELECT';

export interface CustomField {
    id: string;
    type: FieldType;
    label: string;
    required: boolean;
    options?: string[]; // For SELECT and CHECKBOX types
}

export interface Booking {
    appointmentTopic: AppointmentTopic | null;
    pastoralTeamMember: PastoralTeamMember | null;
    location: Location | null;
    date: Date | null;
    time: string | null;
    userInfo: {
        [key: string]: string | string[]; // Dynamic user info based on custom fields
    };
}

export interface AppSettings {
    redirectUrl: string;
}
