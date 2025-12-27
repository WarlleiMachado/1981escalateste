import React, { useState, useEffect } from 'react';
import { Booking, CustomField } from '@/types/agenda';
import { CalendarIcon, ClockIcon, PhotoIcon, MapPinIcon } from './icons/Icons';

interface UserInfoFormProps {
    booking: Booking;
    customFields: CustomField[];
    onSubmit: (userInfo: { [key: string]: string | string[] }) => void;
    onBack: () => void;
}

const UserInfoForm: React.FC<UserInfoFormProps> = ({ booking, customFields, onSubmit, onBack }) => {
    const [userInfo, setUserInfo] = useState<{ [key: string]: any }>({});
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    useEffect(() => {
        const initialUserInfo: { [key: string]: any } = {};
        customFields.forEach(field => {
            if (field.type === 'CHECKBOX') {
                initialUserInfo[field.id] = [];
            } else {
                initialUserInfo[field.id] = '';
            }
        });
        setUserInfo(initialUserInfo);
    }, [customFields]);

    const validate = () => {
        const newErrors: { [key: string]: string } = {};
        let isValid = true;

        customFields.forEach(field => {
            if (field.required) {
                const value = userInfo[field.id];
                if (field.type === 'CHECKBOX' && (!value || value.length === 0)) {
                    newErrors[field.id] = `${field.label} é obrigatório.`;
                    isValid = false;
                } else if (typeof value === 'string' && !value.trim()) {
                    newErrors[field.id] = `${field.label} é obrigatório.`;
                    isValid = false;
                }

                if (field.type === 'EMAIL' && value && !/\S+@\S+\.\S+/.test(value)) {
                    newErrors[field.id] = 'O formato do e-mail é inválido.';
                    isValid = false;
                }
            }
        });

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            onSubmit(userInfo);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if (type === 'checkbox') {
            const { checked } = e.target as HTMLInputElement;
            const currentValues = userInfo[name] || [];
            const newValues = checked
                ? [...currentValues, value]
                : currentValues.filter((v: string) => v !== value);
            setUserInfo(prev => ({ ...prev, [name]: newValues }));
        } else {
            setUserInfo(prev => ({ ...prev, [name]: value }));
        }
    };

    const renderField = (field: CustomField) => {
        const error = errors[field.id];
        const commonClasses = `block w-full rounded-md shadow-sm sm:text-sm bg-background/50 text-foreground ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-input focus:border-primary focus:ring-primary'} p-2 border`;

        switch (field.type) {
            case 'TEXT':
            case 'EMAIL':
            case 'PHONE':
            case 'NUMBER':
                return (
                    <input
                        type={field.type === 'TEXT' ? 'text' : field.type.toLowerCase()}
                        name={field.id}
                        id={field.id}
                        value={userInfo[field.id] || ''}
                        onChange={handleChange}
                        className={commonClasses}
                        placeholder={field.type === 'PHONE' ? '(XX) XXXXX-XXXX' : ''}
                    />
                );
            case 'SELECT':
                return (
                    <select name={field.id} id={field.id} value={userInfo[field.id] || ''} onChange={handleChange} className={commonClasses}>
                        <option value="">Selecione...</option>
                        {field.options?.map(option => <option key={option} value={option}>{option}</option>)}
                    </select>
                );
            case 'CHECKBOX':
                return (
                    <div className="space-y-2">
                        {field.options?.map(option => (
                            <div key={option} className="flex items-center">
                                <input
                                    type="checkbox"
                                    name={field.id}
                                    id={`${field.id}-${option}`}
                                    value={option}
                                    checked={(userInfo[field.id] || []).includes(option)}
                                    onChange={handleChange}
                                    className="h-4 w-4 rounded border-input text-primary focus:ring-primary bg-background"
                                />
                                <label htmlFor={`${field.id}-${option}`} className="ml-2 block text-sm text-foreground">{option}</label>
                            </div>
                        ))}
                    </div>
                );
            default:
                return null;
        }
    };

    const renderPrice = (booking: Booking) => {
        if (!booking.appointmentTopic) return null;
        switch (booking.appointmentTopic.priceType) {
            case 'FREE':
                return <span className="text-2xl font-bold text-green-600 dark:text-green-400">Gratuito</span>;
            case 'DONATION':
                return <span className="text-xl font-bold text-amber-600 dark:text-amber-400">{booking.appointmentTopic.priceDescription || 'Doação'}</span>
            case 'FIXED':
            default:
                return <span className="text-2xl font-bold text-primary">R${booking.appointmentTopic.price.toFixed(2)}</span>
        }
    }

    return (
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            {/* Booking Summary */}
            <div className="p-6 bg-secondary/50 rounded-lg border border-border animate-pop-in">
                <h3 className="text-xl font-semibold text-foreground mb-6">Resumo do Agendamento</h3>
                <div className="space-y-4 text-muted-foreground">
                    <div className="flex items-start gap-3">
                        <PhotoIcon className="w-5 h-5 mt-1 text-primary" />
                        <div>
                            <span className="font-semibold text-foreground">{booking.appointmentTopic?.name}</span>
                            <p className="text-sm">com {booking.pastoralTeamMember?.name}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <MapPinIcon className="w-5 h-5 mt-1 text-primary flex-shrink-0" />
                        <div>
                            <span className="font-semibold text-foreground">{booking.location?.name}</span>
                            <p className="text-sm">{booking.location?.address}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <CalendarIcon className="w-5 h-5 text-primary" />
                        <span>{booking.date?.toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <ClockIcon className="w-5 h-5 text-primary" />
                        <span>{booking.time} ({booking.appointmentTopic?.duration} min)</span>
                    </div>
                    <div className="pt-4 mt-4 border-t border-border flex justify-between items-center">
                        <span className="text-lg font-medium text-foreground">Total</span>
                        {renderPrice(booking)}
                    </div>
                </div>
            </div>
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
                {customFields.length > 0 ? customFields.map((field, index) => (
                    <div key={field.id} className="animate-reveal-up" style={{ animationDelay: `${100 + index * 100}ms`, opacity: 0 }}>
                        <label htmlFor={field.id} className="block text-sm font-medium text-foreground mb-1">{field.label}{field.required && <span className="text-red-500">*</span>}</label>
                        <div className="mt-1">
                            {renderField(field)}
                            {errors[field.id] && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors[field.id]}</p>}
                        </div>
                    </div>
                )) : <p className="text-muted-foreground text-center py-4">Não há informações adicionais a serem preenchidas.</p>}
                <div className="pt-6 flex justify-between items-center animate-reveal-up" style={{ animationDelay: `${100 + customFields.length * 100}ms`, opacity: 0 }}>
                    <button
                        type="button"
                        onClick={onBack}
                        className="inline-flex items-center rounded-md border border-input bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                    >
                        Voltar
                    </button>
                    <button
                        type="submit"
                        className="inline-flex items-center rounded-md border border-transparent bg-primary px-6 py-2 text-sm font-medium text-white shadow-lg hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-transform transform hover:-translate-y-1 hover:shadow-primary/40"
                    >
                        Confirmar Agendamento
                    </button>
                </div>
            </form>
        </div>
    );
};

export default UserInfoForm;
