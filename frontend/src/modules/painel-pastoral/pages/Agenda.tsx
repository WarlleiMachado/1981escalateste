import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { ptBR } from 'date-fns/locale';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import BookingConfirmationModal from '../components/modals/BookingConfirmationModal';
import { useAvailability } from '../contexts/AvailabilityContext';
import { getAvailableSlotsForDate } from '../lib/availability';
import { useAppointmentContext } from '../contexts/AppointmentContext';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import AppointmentCard from '../components/appointments/AppointmentCard';
import { useMemberContext } from '../contexts/MemberContext';
import { Pastor } from '../types';
import { ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Agenda: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { availabilityRules, blockedSlots } = useAvailability();
  const { appointments, addAppointment } = useAppointmentContext();
  const { members } = useMemberContext();
  const { showToast } = useToast();

  const pastors = useMemo(() => members.filter(m => typeof m.role === 'string' && m.role.includes('Pastor')) as Pastor[], [members]);
  const [selectedPastor, setSelectedPastor] = useState<Pastor | null>(pastors[0] || null);

  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const availableSlots = useMemo(() => {
    if (!selectedDate || !selectedPastor) return [];
    const pastorAvailability = availabilityRules.filter(rule => rule.pastorId === selectedPastor.id);
    const pastorAppointments = appointments.filter(appt => appt.pastor.id === selectedPastor.id);
    const pastorBlockedSlots = blockedSlots.filter(slot => slot.pastorId === selectedPastor.id);
    return getAvailableSlotsForDate(selectedDate, pastorAvailability, pastorAppointments, pastorBlockedSlots);
  }, [selectedDate, selectedPastor, availabilityRules, appointments, blockedSlots]);

  const userAppointments = useMemo(() => {
    if (!user || !isAuthenticated) return [];
    return appointments
      .filter(a => a.member.id === user.id)
      .sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());
  }, [appointments, user, isAuthenticated]);

  const upcomingAppointments = userAppointments.filter(a => new Date(a.startTime) >= new Date() && a.status !== 'cancelado');
  const pastAppointments = userAppointments.filter(a => new Date(a.startTime) < new Date() || a.status === 'cancelado');

  const css = `
    .rdp {
      --rdp-cell-size: 40px;
      --rdp-accent-color: var(--color-accent, #4A9B8E);
      --rdp-background-color: transparent;
      --rdp-color: hsl(var(--foreground));
      margin: 0 auto; /* Centering for mobile */
    }
    /* Dark theme overrides */
    .dark .rdp {
      --rdp-color: hsl(var(--foreground));
    }
    .dark .rdp-head_cell,
    .dark .rdp-weekday {
      color: hsl(var(--muted-foreground));
    }
    .dark .rdp-caption_label {
      color: hsl(var(--muted-foreground));
    }
    .dark .rdp-day {
      color: hsl(var(--foreground));
    }
    .dark .rdp-day_outside {
      color: hsl(var(--muted-foreground));
      opacity: 0.5;
    }

    /* Selection and Hover */
    .rdp-day_selected, .rdp-day_selected:focus-visible, .rdp-day_selected:hover {
      background-color: var(--rdp-accent-color) !important;
      color: var(--color-accent-text) !important;
    }
    .rdp-button:hover:not([disabled]):not(.rdp-day_selected) {
      background-color: hsl(var(--secondary)) !important;
    }
    .dark .rdp-button:hover:not([disabled]):not(.rdp-day_selected) {
      background-color: hsl(var(--secondary)) !important;
    }

    /* Today's date style */
    .rdp-day_today:not(.rdp-day_selected) {
      font-weight: bold;
      color: var(--rdp-accent-color) !important;
      border: 1px solid var(--rdp-accent-color);
    }
    .dark .rdp-day_today:not(.rdp-day_selected) {
      color: var(--rdp-accent-color) !important;
    }
    
    /* Nav buttons color */
    .rdp-nav_button {
        color: var(--rdp-accent-color) !important;
    }
    
    /* Mobile adjustments */
    @media (max-width: 640px) {
      .rdp {
        --rdp-cell-size: 35px;
      }
    }
  `;

  const handleBookingAttempt = () => {
    if (!isAuthenticated) {
      showToast('Faça login para agendar um horário.', 'info');
      navigate('/login');
    } else {
      setModalOpen(true);
    }
  };

  const handleConfirmBooking = (details: any) => {
    if (!selectedDate || !selectedTime || !user || !selectedPastor) return;

    const [hours, minutes] = selectedTime.split(':').map(Number);
    const appointmentDate = new Date(selectedDate);
    appointmentDate.setHours(hours, minutes);

    addAppointment({
      ...details,
      startTime: appointmentDate.toISOString(),
      member: user,
      pastor: selectedPastor
    });
    showToast('Atendimento agendado com sucesso!', 'success');
    setModalOpen(false);
    setSelectedTime(null);
  };

  return (
    <>
      <motion.div
        key="agenda"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="space-y-6 md:space-y-8"
      >
        <div>
          <h1 className="text-2xl md:text-header font-bold text-charcoal-900 dark:text-gray-100 mb-2">
            Agenda de Atendimentos
          </h1>
          <p className="text-sm md:text-base text-charcoal-500 dark:text-gray-400">
            Visualize os horários disponíveis e marque seu atendimento.
          </p>
        </div>

        <Card className="!p-4 md:!p-6">
          <div className="mb-6">
            <label htmlFor="pastor-select" className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-2">
              Agendar com:
            </label>
            <div className="relative">
              <select
                id="pastor-select"
                value={selectedPastor?.id || ''}
                onChange={(e) => setSelectedPastor(pastors.find(p => p.id === e.target.value) || null)}
                className="w-full appearance-none px-4 py-3 bg-sand-100 dark:bg-dark-700 rounded-xl focus:ring-2 focus:ring-accent outline-none border-transparent text-lg font-semibold text-charcoal-900 dark:text-white"
              >
                {pastors.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-charcoal-400 pointer-events-none" />
            </div>
          </div>

          {selectedPastor && (
            <div className="!p-0 overflow-hidden grid grid-cols-1 lg:grid-cols-3 border-t border-sand-200 dark:border-dark-700 pt-6 gap-6 lg:gap-0">
              <style>{css}</style>
              <div className="lg:col-span-1 border-b lg:border-b-0 lg:border-r border-sand-200 dark:border-dark-700 pb-6 lg:pb-0 lg:p-4 flex justify-center">
                <DayPicker
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => {
                    setSelectedDate(date);
                    setSelectedTime(null);
                  }}
                  locale={ptBR}
                  showOutsideDays
                  fixedWeeks
                  disabled={{ before: new Date() }}
                />
              </div>
              <div className="lg:col-span-2 lg:p-6">
                <h3 className="text-lg font-bold text-charcoal-900 dark:text-white mb-4">
                  Horários disponíveis para {selectedDate ? selectedDate.toLocaleDateString('pt-BR') : '...'}
                </h3>
                {availableSlots.length > 0 ? (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                    {availableSlots.map(time => (
                      <Button
                        key={time}
                        variant={selectedTime === time ? 'primary' : 'secondary'}
                        onClick={() => setSelectedTime(time)}
                        className={`w-full justify-center ${selectedTime === time ? '' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'}`}
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-charcoal-500 dark:text-gray-400 py-4">Nenhum horário disponível para esta data.</p>
                )}
                <div className="mt-6 border-t border-sand-200 dark:border-dark-700 pt-6">
                  {selectedTime && selectedDate ? (
                    <div>
                      <h4 className="font-semibold text-charcoal-800 dark:text-gray-200">Confirmar Agendamento</h4>
                      <p className="text-sm text-charcoal-500 dark:text-gray-400 mt-1">
                        Você está agendando para o dia {selectedDate?.toLocaleDateString('pt-BR')} às {selectedTime}.
                      </p>
                      <Button className="mt-4 w-full sm:w-auto" onClick={handleBookingAttempt}>Confirmar e Agendar</Button>
                    </div>
                  ) : (
                    <p className="text-center text-charcoal-500 dark:text-gray-400">Selecione um horário para continuar.</p>
                  )}
                </div>
              </div>
            </div>
          )}
        </Card>

        {isAuthenticated && user && (
          <>
            <div className="space-y-6">
              <h2 className="text-xl md:text-section font-bold text-charcoal-900 dark:text-white">
                Meus Próximos Atendimentos
              </h2>
              {upcomingAppointments.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {upcomingAppointments.map(appt => (
                    <AppointmentCard key={appt.id} appointment={appt} variants={{}} />
                  ))}
                </div>
              ) : (
                <Card className="text-center py-10">
                  <p className="text-charcoal-500 dark:text-gray-400">Você não possui atendimentos futuros.</p>
                </Card>
              )}
            </div>
            <div className="space-y-6">
              <h2 className="text-xl md:text-section font-bold text-charcoal-900 dark:text-white">
                Meu Histórico de Atendimentos
              </h2>
              {pastAppointments.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {pastAppointments.map(appt => (
                    <AppointmentCard key={appt.id} appointment={appt} variants={{}} />
                  ))}
                </div>
              ) : (
                <Card className="text-center py-10">
                  <p className="text-charcoal-500 dark:text-gray-400">Seu histórico de atendimentos está vazio.</p>
                </Card>
              )}
            </div>
          </>
        )}
      </motion.div>

      {isAuthenticated && selectedDate && selectedTime && (
        <BookingConfirmationModal
          isOpen={isModalOpen}
          onClose={() => setModalOpen(false)}
          onConfirm={handleConfirmBooking}
          date={selectedDate}
          time={selectedTime}
        />
      )}
    </>
  );
};

export default Agenda;
