import React, { useState } from 'react';
import Modal from '../shared/Modal';
import Button from '../ui/Button';
import AppointmentForm from '../appointments/AppointmentForm';
import { MemberLinkType } from '../../types';
import { useToast } from '../../contexts/ToastContext';

interface NewAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const NewAppointmentModal: React.FC<NewAppointmentModalProps> = ({ isOpen, onClose }) => {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    memberId: '',
    atendimentoTypeId: 'atendimento-1',
    dateTime: '',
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
    if (formData.memberType === 'Visitante') {
      if (formData.hasAttendedConnect === false) {
        showToast('Agendamento bloqueado: É necessário participar do CONNECT.', 'error');
        return;
      }
    }

    if (!formData.memberId || !formData.dateTime) {
      showToast('Preencha o membro e a data/hora.', 'error');
      return;
    }

    setIsLoading(true);
    console.log("Saving new appointment (pastor view):", formData);
    setTimeout(() => {
      setIsLoading(false);
      onClose();
      showToast('Atendimento agendado com sucesso!', 'success');
    }, 1000);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Novo Atendimento (Pastor)">
      <div className="space-y-6">
        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 rounded-lg text-sm mb-4">
          Este formulário é para uso interno dos pastores para agendar manualmente.
        </div>

        <AppointmentForm
          formData={formData}
          onFormChange={handleFormChange}
          onCloseRequest={onClose}
        >
          <div>
            <label className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">Membro</label>
            <input
              type="text"
              placeholder="Buscar membro por nome ou email..."
              className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent"
              onChange={(e) => handleFormChange('memberId', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">Data e Hora</label>
            <input
              type="datetime-local"
              className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent"
              onChange={(e) => handleFormChange('dateTime', e.target.value)}
            />
          </div>
        </AppointmentForm>
        <div className="flex justify-end space-x-3 pt-4 border-t border-sand-100 dark:border-dark-700">
          <Button variant="secondary" onClick={onClose} disabled={isLoading}>Cancelar</Button>
          <Button
            onClick={handleSubmit}
            disabled={isLoading || (formData.memberType === 'Visitante' && formData.hasAttendedConnect === false)}
            className={formData.memberType === 'Visitante' && formData.hasAttendedConnect === false ? 'opacity-50 cursor-not-allowed' : ''}
          >
            {isLoading ? 'Agendando...' : 'Agendar'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default NewAppointmentModal;
