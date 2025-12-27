import React, { useState, useMemo } from 'react';
import { AppointmentTopic, PastoralTeamMember } from '@/types/agenda';
import { ChevronLeftIcon, ChevronRightIcon } from './icons/Icons';

interface TimeSelectorProps {
    service: AppointmentTopic;
    employee: PastoralTeamMember;
    onTimeSelect: (date: Date, time: string) => void;
    onBack: () => void;
}

const TimeSelector: React.FC<TimeSelectorProps> = ({ service, employee, onTimeSelect, onBack }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    const daysOfWeek = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);

    const calendarDays = useMemo(() => {
        const days = [];
        const startingDay = firstDayOfMonth.getDay();
        for (let i = 0; i < startingDay; i++) {
            days.push(null);
        }
        for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
            days.push(new Date(currentDate.getFullYear(), currentDate.getMonth(), i));
        }
        return days;
    }, [currentDate, firstDayOfMonth, lastDayOfMonth]);

    const availableTimes = useMemo(() => {
        if (!selectedDate) return [];
        const dayOfWeek = selectedDate.toLocaleDateString('en-US', { weekday: 'long' });
        const employeeSlots = employee.availability[dayOfWeek] || [];

        // Filter out past times if the selected date is today
        const now = new Date();
        if (selectedDate.toDateString() === now.toDateString()) {
            const currentTime = now.getHours() * 60 + now.getMinutes();
            return employeeSlots.filter(slot => {
                const [hours, minutes] = slot.split(':').map(Number);
                return (hours * 60 + minutes) > currentTime;
            });
        }

        return employeeSlots;
    }, [selectedDate, employee]);

    const handleDateSelect = (date: Date) => {
        // Prevent selecting past dates
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (date < today) return;

        setSelectedDate(date);
        setSelectedTime(null);
    };

    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const isDateInPast = (date: Date) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return date < today;
    }

    return (
        <div>
            <div className="flex flex-col md:flex-row gap-8">
                {/* Calendar */}
                <div className="w-full md:w-1/2">
                    <div className="flex justify-between items-center mb-4">
                        <button onClick={handlePrevMonth} className="p-2 rounded-full hover:bg-secondary transition-colors">
                            <ChevronLeftIcon className="w-6 h-6 text-muted-foreground" />
                        </button>
                        <h3 className="text-lg font-semibold text-foreground">
                            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                        </h3>
                        <button onClick={handleNextMonth} className="p-2 rounded-full hover:bg-secondary transition-colors">
                            <ChevronRightIcon className="w-6 h-6 text-muted-foreground" />
                        </button>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center">
                        {daysOfWeek.map(day => (
                            <div key={day} className="font-medium text-xs text-muted-foreground uppercase">{day}</div>
                        ))}
                        {calendarDays.map((day, index) => (
                            <div key={index} className="py-1">
                                {day && (
                                    <button
                                        onClick={() => handleDateSelect(day)}
                                        disabled={isDateInPast(day)}
                                        className={`w-10 h-10 rounded-full transition-all duration-200 text-sm transform hover:scale-110 ${isDateInPast(day) ? 'text-muted-foreground/30 cursor-not-allowed' :
                                            selectedDate?.toDateString() === day.toDateString()
                                                ? 'bg-primary text-white font-bold shadow-lg'
                                                : 'text-foreground hover:bg-primary/20'
                                            }`}
                                    >
                                        {day.getDate()}
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
                {/* Time Slots */}
                <div className="w-full md:w-1/2">
                    <h3 className="text-lg font-semibold text-foreground mb-4 text-center md:text-left">
                        {selectedDate
                            ? `Horários para ${selectedDate.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })}`
                            : 'Selecione uma data'}
                    </h3>
                    {selectedDate && (
                        <div key={selectedDate.toISOString()}>
                            {availableTimes.length > 0 ? (
                                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                                    {availableTimes.map((time, index) => (
                                        <button
                                            key={time}
                                            onClick={() => setSelectedTime(time)}
                                            className={`p-2 border rounded-md text-sm font-medium transition-all duration-200 transform hover:-translate-y-1 ${selectedTime === time
                                                ? 'bg-primary text-white border-primary shadow-md'
                                                : 'bg-card text-primary border-border hover:bg-primary/10 hover:border-primary/50'
                                                }`}
                                            style={{ animation: `reveal-up 0.4s ${index * 0.05}s ease-out forwards`, opacity: 0 }}
                                        >
                                            {time}
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center text-muted-foreground p-4 bg-secondary/50 rounded-md animate-pop-in">
                                    Não há horários disponíveis para esta data.
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border flex justify-between items-center">
                <button
                    onClick={onBack}
                    className="inline-flex items-center rounded-md border border-input bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm hover:bg-accent focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                >
                    Voltar
                </button>
                <button
                    disabled={!selectedDate || !selectedTime}
                    onClick={() => selectedDate && selectedTime && onTimeSelect(selectedDate, selectedTime)}
                    className="inline-flex items-center rounded-md border border-transparent bg-primary px-6 py-2 text-sm font-medium text-white shadow-lg hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-transform transform hover:-translate-y-1 hover:shadow-primary/40"
                >
                    Continuar
                </button>
            </div>
        </div>
    );
};

export default TimeSelector;
