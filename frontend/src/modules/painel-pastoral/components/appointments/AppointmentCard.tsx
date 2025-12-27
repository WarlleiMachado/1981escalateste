import React, { useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { Appointment } from '../../types';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Clock, MapPin, Video, AlertTriangle, CheckCircle, XCircle, Repeat } from 'lucide-react';
import AppointmentDetailModal from '../modals/AppointmentDetailModal';

interface AppointmentCardProps {
  appointment: Appointment;
  variants: Variants;
}

const AppointmentCard: React.FC<AppointmentCardProps> = ({ appointment, variants }) => {
  const [isDetailModalOpen, setDetailModalOpen] = useState(false);

  // Helper to determine icon based on type (simulated or imported if properly defined)
  const getTypeIcon = (type: string) => {
    // Logic for icon based on type would go here or be imported
    return <Video className="w-5 h-5 text-primary" />;
  }

  const getStatusInfo = (status: Appointment['status']) => {
    switch (status) {
      case 'confirmado':
        return { color: 'text-green-600 dark:text-green-400', icon: CheckCircle, label: 'Confirmado', bgColor: 'bg-green-100 dark:bg-green-900/30' };
      case 'pendente':
        return { color: 'text-yellow-600 dark:text-yellow-400', icon: AlertTriangle, label: 'Pendente', bgColor: 'bg-yellow-100 dark:bg-yellow-900/30' };
      case 'cancelado':
        return { color: 'text-red-600 dark:text-red-400', icon: XCircle, label: 'Cancelado', bgColor: 'bg-red-100 dark:bg-red-900/30' };
      default:
        return { color: 'text-muted-foreground', icon: CheckCircle, label: 'Concluído', bgColor: 'bg-secondary' };
    }
  };

  const statusInfo = getStatusInfo(appointment.status);
  const StatusIcon = statusInfo.icon;
  const startTime = new Date(appointment.startTime);

  return (
    <>
      <motion.div
        className="bg-background rounded-2xl p-6 border border-border shadow-soft dark:shadow-dark-soft transition-all duration-300 hover:shadow-hover dark:hover:shadow-dark-hover hover:-translate-y-1"
        variants={variants}
      >
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-full ${statusInfo.bgColor} bg-opacity-10 dark:bg-opacity-20`}>
              {/* Using a default icon since getTypeIcon logic was missing in context */}
              <Video className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{appointment.atendimentoType.name}</h3>
              <div className="flex items-center text-sm text-muted-foreground mt-0.5">{appointment.member.name}</div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {appointment.rescheduleCount > 0 && (
              <div className="flex items-center space-x-1 text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                <Repeat size={12} />
                <span>Reagendado ({appointment.rescheduleCount}x)</span>
              </div>
            )}
            <div className={`flex items-center space-x-1 text-sm font-medium ${statusInfo.color}`}>
              <StatusIcon size={16} />
              <span>{statusInfo.label}</span>
            </div>
          </div>
        </div>

        {appointment.location && (
          <div className="mt-3 flex items-start gap-2 text-sm text-muted-foreground bg-secondary/50 p-2 rounded-md">
            <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
            <span className="line-clamp-1">{appointment.location}</span>
          </div>
        )}

        <div className="space-y-3 text-sm text-muted-foreground mb-4 mt-4">
          <div className="flex items-center space-x-2">
            <Clock size={16} className="text-muted-foreground" />
            <span>{format(startTime, "d 'de' MMMM 'às' HH:mm", { locale: ptBR })}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center -space-x-2">
            <img src={appointment.member.avatar} alt={appointment.member.name} className="w-8 h-8 rounded-full object-cover ring-2 ring-white dark:ring-border" />
            <img src={appointment.pastor.avatar} alt={appointment.pastor.name} className="w-8 h-8 rounded-full object-cover ring-2 ring-white dark:ring-border" />
          </div>
          <button
            onClick={() => setDetailModalOpen(true)}
            className="text-primary hover:text-primary/80 font-medium transition-colors duration-200 text-sm"
          >
            Ver Detalhes
          </button>
        </div>
      </motion.div>
      <AppointmentDetailModal
        isOpen={isDetailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        appointment={appointment}
      />
    </>
  );
};

export default AppointmentCard;
