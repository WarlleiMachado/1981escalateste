import React, { useState } from 'react';
import { MemberLinkType, AtendimentoType } from '../../types';
import Modal from '../shared/Modal';
import Button from '../ui/Button';
import AppointmentForm from '../appointments/AppointmentForm';
import { useAppointmentContext } from '../../contexts/AppointmentContext';
import { useToast } from '../../contexts/ToastContext';

interface BookingConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (details: any) => void;
  date: Date;
  time: string;
}

const BookingConfirmationModal: React.FC<BookingConfirmationModalProps> = ({ isOpen, onClose, onConfirm, date, time }) => {
  const { atendimentoTypes } = useAppointmentContext();
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    atendimentoTypeId: atendimentoTypes[0]?.id || '',
    memberType: 'Membro' as MemberLinkType,
    reason: '',
    notes: '',
    location: 'Presencial' as 'Presencial' | 'Remoto',
    hasAttendedConnect: undefined as boolean | undefined,
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleFormChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    // Validação do Connect
    if (formData.memberType === 'Visitante') {
      if (formData.hasAttendedConnect === false) {
        showToast('Agendamento bloqueado: É necessário participar do CONNECT.', 'error');
        return;
      }
      if (formData.hasAttendedConnect === undefined) {
        showToast('Por favor, informe se já participou do CONNECT.', 'error');
        return;
      }
    }

    if (!formData.reason.trim()) {
      showToast('Por favor, informe o motivo do atendimento.', 'error');
      return;
    }

    setIsLoading(true);
    
    const selectedAtendimentoType = atendimentoTypes.find(at => at.id === formData.atendimentoTypeId);

    setTimeout(() => {
      onConfirm({ 
        ...formData,
        atendimentoType: selectedAtendimentoType,
        status: selectedAtendimentoType?.requiresApproval ? 'pendente' : 'confirmado'
      });
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirmar Agendamento">
      <div className="space-y-6">
        <div>
          <p className="text-charcoal-600 dark:text-gray-300">Você está agendando para:</p>
          <p className="text-lg font-bold text-charcoal-900 dark:text-white">
            {date.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })} às {time}
          </p>
        </div>
        
        <AppointmentForm 
          formData={formData} 
          onFormChange={handleFormChange}
          onCloseRequest={onClose}
        />

        <div className="flex justify-end space-x-3 pt-4 border-t border-sand-100 dark:border-dark-700">
          <Button variant="secondary" onClick={onClose} disabled={isLoading}>Cancelar</Button>
          <Button 
            onClick={handleSubmit} 
            disabled={isLoading || (formData.memberType === 'Visitante' && formData.hasAttendedConnect === false)}
            className={formData.memberType === 'Visitante' && formData.hasAttendedConnect === false ? 'opacity-50 cursor-not-allowed' : ''}
          >
            {isLoading ? 'Confirmando...' : 'Confirmar'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default BookingConfirmationModal;
