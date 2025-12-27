import React, { useState } from 'react';
import { Appointment, Member } from '../../types';
import Modal from '../shared/Modal';
import Button from '../ui/Button';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Clock, MapPin, Video, User, FileText, MessageSquare, Repeat, XCircle, CheckCircle, Save, History } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useAppointmentContext } from '../../contexts/AppointmentContext';
import { useToast } from '../../contexts/ToastContext';
import MemberHistoryModal from './MemberHistoryModal';

interface AppointmentDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: Appointment | null;
}

const AppointmentDetailModal: React.FC<AppointmentDetailModalProps> = ({ isOpen, onClose, appointment }) => {
  const { user } = useAuth();
  const { updateAppointmentStatus, updateAppointmentNotes } = useAppointmentContext();
  const { showToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [pastorNotes, setPastorNotes] = useState(appointment?.pastorNotes || '');
  const [isHistoryModalOpen, setHistoryModalOpen] = useState(false);

  if (!appointment) return null;

  const isPastor = user && user.role && user.role.includes('Pastor');
  const isOwner = user?.id === appointment.member.id;
  const canCancel = (isPastor || isOwner) && appointment.status !== 'cancelado' && appointment.status !== 'concluído';
  const canMarkAsDone = isPastor && appointment.status === 'confirmado' && new Date(appointment.startTime) < new Date();

  const handleStatusUpdate = (status: Appointment['status']) => {
    setIsLoading(true);
    setTimeout(() => {
      updateAppointmentStatus(appointment.id, status);
      let message = '';
      if (status === 'cancelado') message = 'Atendimento cancelado.';
      if (status === 'concluído') message = 'Atendimento marcado como concluído.';
      showToast(message, 'info');
      setIsLoading(false);
      onClose();
    }, 1000);
  };
  
  const handleSaveNotes = () => {
    updateAppointmentNotes(appointment.id, pastorNotes);
    showToast('Notas salvas com sucesso!', 'success');
  };

  const startTime = new Date(appointment.startTime);

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title="Detalhes do Atendimento">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold text-accent dark:text-accent-dark">{appointment.atendimentoType.name}</h3>
            <p className="text-sm text-charcoal-500 dark:text-gray-400">
              Agendamento de <span className="font-medium">{appointment.member.name}</span> com <span className="font-medium">{appointment.pastor.name}</span>
            </p>
          </div>

          <div className="space-y-4 text-charcoal-800 dark:text-gray-200">
            <div className="flex items-start space-x-3">
              <Clock size={20} className="text-charcoal-400 mt-0.5" />
              <div>
                <p className="font-semibold">Data e Hora</p>
                <p className="text-sm">{format(startTime, "EEEE, d 'de' MMMM 'de' yyyy 'às' HH:mm", { locale: ptBR })}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              {appointment.location === 'Presencial' ? <MapPin size={20} className="text-charcoal-400 mt-0.5" /> : <Video size={20} className="text-charcoal-400 mt-0.5" />}
              <div>
                <p className="font-semibold">Local</p>
                <p className="text-sm">{appointment.location}</p>
                {appointment.location === 'Remoto' && appointment.meetingLink && (
                  <a href={appointment.meetingLink} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-500 hover:underline">Link da Reunião</a>
                )}
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <User size={20} className="text-charcoal-400 mt-0.5" />
              <div>
                <p className="font-semibold">Vínculo</p>
                <p className="text-sm">{appointment.memberType}</p>
              </div>
            </div>
            {appointment.rescheduleCount > 0 && (
              <div className="flex items-start space-x-3">
                  <Repeat size={20} className="text-charcoal-400 mt-0.5" />
                  <div>
                    <p className="font-semibold">Status do Agendamento</p>
                    <p className="text-sm">Reagendado ({appointment.rescheduleCount}x)</p>
                  </div>
                </div>
            )}
            <div className="flex items-start space-x-3">
              <MessageSquare size={20} className="text-charcoal-400 mt-0.5" />
              <div>
                <p className="font-semibold">Motivo do Atendimento</p>
                <p className="text-sm italic">"{appointment.reason}"</p>
              </div>
            </div>
            {appointment.notes && (
              <div className="flex items-start space-x-3">
                <FileText size={20} className="text-charcoal-400 mt-0.5" />
                <div>
                  <p className="font-semibold">Notas Adicionais do Membro</p>
                  <p className="text-sm">{appointment.notes}</p>
                </div>
              </div>
            )}
          </div>
          
          {isPastor && (
            <div className="pt-4 border-t border-sand-200 dark:border-dark-700 space-y-4">
              <div>
                <label htmlFor="pastorNotes" className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">Notas Privadas do Pastor</label>
                <textarea
                  id="pastorNotes"
                  rows={3}
                  value={pastorNotes}
                  onChange={(e) => setPastorNotes(e.target.value)}
                  placeholder="Adicione suas anotações sobre o atendimento aqui..."
                  className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent"
                />
                <div className="text-right mt-2">
                  <Button size="sm" onClick={handleSaveNotes}><Save size={14}/> Salvar Notas</Button>
                </div>
              </div>
              <div>
                 <Button variant="secondary" size="sm" onClick={() => setHistoryModalOpen(true)}>
                    <History size={14} />
                    Ver Histórico do Membro
                 </Button>
              </div>
            </div>
          )}
          
          <div className="pt-6 border-t border-sand-200 dark:border-dark-600 flex justify-end space-x-3">
            {canMarkAsDone && (
                <Button
                  variant="primary"
                  className="!bg-green-600 hover:!bg-green-700 focus:!ring-green-500"
                  onClick={() => handleStatusUpdate('concluído')}
                  disabled={isLoading}
                >
                  <CheckCircle size={16} />
                  <span>{isLoading ? 'Marcando...' : 'Marcar como Concluído'}</span>
                </Button>
            )}
            {canCancel && (
              <Button
                variant="secondary"
                className="!bg-red-100 dark:!bg-red-900/30 !text-red-600 dark:!text-red-400 hover:!bg-red-200"
                onClick={() => handleStatusUpdate('cancelado')}
                disabled={isLoading}
              >
                <XCircle size={16} />
                <span>{isLoading ? 'Cancelando...' : 'Cancelar Atendimento'}</span>
              </Button>
            )}
          </div>
        </div>
      </Modal>
      {isPastor && (
        <MemberHistoryModal 
          isOpen={isHistoryModalOpen}
          onClose={() => setHistoryModalOpen(false)}
          member={appointment.member}
        />
      )}
    </>
  );
};

export default AppointmentDetailModal;
