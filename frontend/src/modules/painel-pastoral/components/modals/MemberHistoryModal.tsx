import React, { useMemo } from 'react';
import { Member, Appointment } from '../../types';
import Modal from '../shared/Modal';
import { useAppointmentContext } from '../../contexts/AppointmentContext';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { CheckCircle, XCircle, Clock } from 'lucide-react';

interface MemberHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  member: Member;
}

const MemberHistoryModal: React.FC<MemberHistoryModalProps> = ({ isOpen, onClose, member }) => {
  const { appointments } = useAppointmentContext();

  const memberAppointments = useMemo(() => {
    return appointments
      .filter(a => a.member.id === member.id)
      .sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());
  }, [appointments, member]);

  const getStatusIcon = (status: Appointment['status']) => {
    switch (status) {
      case 'concluído': return <CheckCircle size={16} className="text-green-500" />;
      case 'cancelado': return <XCircle size={16} className="text-red-500" />;
      default: return <Clock size={16} className="text-yellow-500" />;
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Histórico de ${member.name}`} size="lg">
      {memberAppointments.length > 0 ? (
        <div className="max-h-96 overflow-y-auto space-y-3 pr-2">
          {memberAppointments.map(appt => (
            <div key={appt.id} className="p-3 bg-sand-50 dark:bg-dark-700 rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-charcoal-800 dark:text-gray-200">{appt.atendimentoType.name}</p>
                  <p className="text-sm text-charcoal-500 dark:text-gray-400">
                    {format(new Date(appt.startTime), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                  </p>
                </div>
                <div className="flex items-center space-x-2 text-sm capitalize">
                  {getStatusIcon(appt.status)}
                  <span>{appt.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-charcoal-500 dark:text-gray-400 py-10">
          Este membro ainda não possui histórico de atendimentos.
        </p>
      )}
    </Modal>
  );
};

export default MemberHistoryModal;
