import React from 'react';
import { Booking, CustomField } from '@/types/agenda';
import { CalendarIcon, ClockIcon, PhotoIcon, MapPinIcon } from './icons/Icons';

interface ConfirmationProps {
    booking: Booking;
    customFields: CustomField[]; // These are specific to the booked service
    onReset: () => void;
    redirectUrl: string;
}

const Confirmation: React.FC<ConfirmationProps> = ({ booking, customFields, onReset, redirectUrl }) => {
    if (!booking.appointmentTopic || !booking.date || !booking.time || !booking.location) {
        return (
            <div className="text-center">
                <p className="text-muted-foreground">Ocorreu um erro. Por favor, tente novamente.</p>
                <button onClick={onReset} className="mt-4 inline-flex items-center rounded-md border border-transparent bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
                    Novo Agendamento
                </button>
            </div>
        );
    }

    const nameField = customFields.find(f => f.label.toLowerCase().includes('nome'));
    const emailField = customFields.find(f => f.type === 'EMAIL');

    const userNameValue = nameField ? booking.userInfo[nameField.id] : null;
    const userName = Array.isArray(userNameValue) ? userNameValue.join(', ') : userNameValue || 'Cliente';

    const userEmailValue = emailField ? booking.userInfo[emailField.id] : null;
    const userEmail = Array.isArray(userEmailValue) ? userEmailValue.join(', ') : userEmailValue || 'seu e-mail';

    const renderPrice = (booking: Booking) => {
        if (!booking.appointmentTopic) return null;
        switch (booking.appointmentTopic.priceType) {
            case 'FREE':
                return <span className="text-2xl font-bold text-primary">Gratuito</span>;
            case 'DONATION':
                return <span className="text-xl font-bold text-amber-600 dark:text-amber-400">{booking.appointmentTopic.priceDescription || 'Doação'}</span>
            case 'FIXED':
            default:
                return <span className="text-2xl font-bold text-primary">R${booking.appointmentTopic.price.toFixed(2)}</span>
        }
    }

    return (
        <div className="text-center max-w-lg mx-auto animate-pop-in">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 animate-scale-in" style={{ animationDelay: '150ms' }}>
                <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl animate-reveal-up" style={{ animationDelay: '250ms', opacity: 0 }}>Agendamento Confirmado!</h2>
            <p className="mt-2 text-muted-foreground animate-reveal-up" style={{ animationDelay: '350ms', opacity: 0 }}>Olá {userName}, seu horário está confirmado. Um e-mail com os detalhes será enviado para {userEmail}.</p>

            <div className="mt-8 p-6 bg-secondary/50 rounded-lg border border-border text-left space-y-4 animate-reveal-up" style={{ animationDelay: '450ms', opacity: 0 }}>
                <div className="flex items-start gap-3">
                    <PhotoIcon className="w-5 h-5 mt-1 text-primary" />
                    <div>
                        <span className="font-semibold text-foreground">{booking.appointmentTopic.name}</span>
                        <p className="text-sm text-muted-foreground">com {booking.pastoralTeamMember?.name}</p>
                    </div>
                </div>
                <div className="flex items-start gap-3">
                    <MapPinIcon className="w-5 h-5 mt-1 text-primary flex-shrink-0" />
                    <div>
                        <span className="font-semibold text-foreground">{booking.location.name}</span>
                        <p className="text-sm text-muted-foreground">{booking.location.address}</p>
                    </div>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                    <CalendarIcon className="w-5 h-5 text-primary" />
                    <span>{booking.date.toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                    <ClockIcon className="w-5 h-5 text-primary" />
                    <span>{booking.time}</span>
                </div>
                <div className="pt-4 mt-4 border-t border-border flex justify-between items-center">
                    <span className="text-lg font-medium text-foreground">Total</span>
                    {renderPrice(booking)}
                </div>

                {/* Dynamic User Info */}
                {customFields.length > 0 && (
                    <div className="pt-4 mt-4 border-t border-border">
                        <h4 className="font-semibold text-foreground mb-2">Suas Informações</h4>
                        {customFields.map(field => {
                            const value = booking.userInfo[field.id];
                            if (!value || (Array.isArray(value) && value.length === 0)) return null;

                            return (
                                <div key={field.id} className="text-sm text-muted-foreground flex justify-between py-1">
                                    <span className="font-medium">{field.label}:</span>
                                    <span>{Array.isArray(value) ? value.join(', ') : value}</span>
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4 animate-reveal-up" style={{ animationDelay: '550ms', opacity: 0 }}>
                <button
                    onClick={onReset}
                    className="inline-flex items-center rounded-md border border-transparent bg-primary px-6 py-3 text-base font-medium text-white shadow-lg hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-transform transform hover:-translate-y-1 hover:shadow-primary/40"
                >
                    Fazer Novo Agendamento
                </button>
                <button
                    onClick={() => { if (redirectUrl) window.location.href = redirectUrl; }}
                    className="inline-flex items-center rounded-md border border-input bg-card px-6 py-3 text-base font-medium text-foreground shadow-sm hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                >
                    Já Terminei
                </button>
            </div>
        </div>
    );
};

export default Confirmation;
