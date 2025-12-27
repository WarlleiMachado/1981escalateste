export interface MaintenanceButton {
    id: string;
    text: string;
    link: string;
    backgroundColor: string;
    textColor: string;
    borderRadius: 'none' | 'sm' | 'md' | 'lg' | 'full';
}

export interface MaintenanceConfig {
    isActive: boolean;
    useRedirect: boolean;
    redirectUrl: string;

    // Appearance
    backgroundColor: string;
    backgroundImage: string;
    overlayImage: string;
    overlayOpacity: number;

    // Logo
    logoUrl?: string; // Optional to prevent TS issues if undefined
    logoSize?: 'small' | 'md' | 'large';

    // Text Content
    title: string;
    titleSize: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
    titleColor: string;
    titleAlign: 'left' | 'center' | 'right';
    titleWeight?: 'normal' | 'bold';

    message: string; // Used as description
    messageSize: 'sm' | 'md' | 'lg';
    messageColor: string;
    messageAlign: 'left' | 'center' | 'right';

    // Layout & Advanced
    verticalAlignment?: 'top' | 'center' | 'bottom';
    containerMaxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | 'full';

    buttons: MaintenanceButton[];

    // Countdown (novo modelo)
    countdown?: {
        enabled: boolean;
        target: string;
        color?: string;
        labelColor?: string;
        style?: 'compact' | 'blocks';
    };

    // Custom
    customCss: string;
}

export const defaultMaintenanceConfig: MaintenanceConfig = {
    isActive: false,
    useRedirect: false,
    redirectUrl: '',

    backgroundColor: '#ffffff',
    backgroundImage: '',
    overlayImage: '',
    overlayOpacity: 0.5,

    logoUrl: '',
    logoSize: 'md',

    title: 'Site em Manutenção',
    titleSize: '2xl',
    titleColor: '#000000',
    titleAlign: 'center',
    titleWeight: 'bold',

    message: 'Estamos realizando melhorias no site. Por favor, volte em breve.',
    messageSize: 'md',
    messageColor: '#666666',
    messageAlign: 'center',

    verticalAlignment: 'center',
    containerMaxWidth: '4xl',

    buttons: [],

    countdown: {
        enabled: false,
        target: '',
        color: '#ffffff',
        labelColor: '#ffffff',
        style: 'blocks'
    },

    customCss: ''
};
