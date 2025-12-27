import React, { useState, useEffect } from 'react';
import { MemberLinkType } from '../../types';
import { useAppointmentContext } from '../../contexts/AppointmentContext';
import { useToast } from '../../contexts/ToastContext';

interface AppointmentFormProps {
  formData: {
    atendimentoTypeId: string;
    memberType: MemberLinkType;
    reason: string;
    notes: string;
    location: 'Presencial' | 'Remoto';
    hasAttendedConnect?: boolean; // Adicionado para controle de validação
  };
  onFormChange: (field: string, value: any) => void;
  onCloseRequest?: () => void;
  children?: React.ReactNode; 
}

const memberTypes: MemberLinkType[] = ['Membro', 'Líder', 'Pastor Auxiliar', 'Missionário(a)', 'Visitante'];

const AppointmentForm: React.FC<AppointmentFormProps> = ({ formData, onFormChange, onCloseRequest, children }) => {
  const { atendimentoTypes } = useAppointmentContext();
  const { showToast } = useToast();

  // Sincroniza o estado local do radio button com o formData vindo do pai
  const [connectStatus, setConnectStatus] = useState<'yes' | 'no' | null>(
    formData.hasAttendedConnect === true ? 'yes' : formData.hasAttendedConnect === false ? 'no' : null
  );

  useEffect(() => {
    if (formData.memberType !== 'Visitante') {
      setConnectStatus(null);
      // Se não for visitante, assumimos true para não bloquear, ou undefined
      if (formData.hasAttendedConnect !== undefined) {
         onFormChange('hasAttendedConnect', undefined);
      }
    }
  }, [formData.memberType]);

  useEffect(() => {
    if (atendimentoTypes.length > 0 && !atendimentoTypes.some(at => at.id === formData.atendimentoTypeId)) {
      onFormChange('atendimentoTypeId', atendimentoTypes[0].id);
    }
  }, [atendimentoTypes, formData.atendimentoTypeId, onFormChange]);


  const handleConnectStatusChange = (status: 'yes' | 'no') => {
    setConnectStatus(status);
    onFormChange('hasAttendedConnect', status === 'yes');

    if (status === 'no') {
      showToast('Para agendar, é necessário participar do CONNECT primeiro.', 'info');
      // Não fechamos automaticamente mais, deixamos o botão "Confirmar" do pai lidar com o bloqueio visual ou validação
    }
  };

  return (
    <div className="space-y-4">
      {children}
      <div>
        <label htmlFor="atendimentoType" className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">Tipo de Atendimento</label>
        <select
          id="atendimentoType"
          value={formData.atendimentoTypeId}
          onChange={(e) => onFormChange('atendimentoTypeId', e.target.value)}
          className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent"
        >
          {atendimentoTypes.map(at => <option key={at.id} value={at.id}>{at.name}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="memberType" className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">Vínculo com a igreja</label>
        <select
          id="memberType"
          value={formData.memberType}
          onChange={(e) => onFormChange('memberType', e.target.value as MemberLinkType)}
          className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent"
        >
          {memberTypes.map(type => <option key={type} value={type}>{type}</option>)}
        </select>
      </div>
      
      {formData.memberType === 'Visitante' && (
        <div className={`p-3 rounded-lg border ${connectStatus === 'no' ? 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-900/30' : 'bg-sand-100 dark:bg-dark-700 border-transparent'}`}>
          <p className="text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-2">Já participou do CONNECT?</p>
          <div className="flex space-x-4">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="radio" name="connect" value="yes" checked={connectStatus === 'yes'} onChange={() => handleConnectStatusChange('yes')} className="form-radio h-4 w-4 text-accent focus:ring-accent" />
              <span className="text-charcoal-900 dark:text-gray-200">Sim</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="radio" name="connect" value="no" checked={connectStatus === 'no'} onChange={() => handleConnectStatusChange('no')} className="form-radio h-4 w-4 text-accent focus:ring-accent" />
              <span className="text-charcoal-900 dark:text-gray-200">Não</span>
            </label>
          </div>
          {connectStatus === 'no' && (
             <p className="text-xs text-red-500 mt-2">
               É necessário participar do CONNECT antes de agendar um atendimento pastoral.
             </p>
          )}
        </div>
      )}

       <div>
        <label htmlFor="location" className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">Local</label>
        <select
          id="location"
          value={formData.location}
          onChange={(e) => onFormChange('location', e.target.value as 'Presencial' | 'Remoto')}
          className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent"
        >
          <option value="Presencial">Presencial</option>
          <option value="Remoto">Remoto</option>
        </select>
      </div>
      <div>
        <label htmlFor="reason" className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">Motivo do atendimento</label>
        <textarea
          id="reason"
          rows={3}
          value={formData.reason}
          onChange={(e) => onFormChange('reason', e.target.value)}
          placeholder="Ex: Gostaria de um conselho sobre..."
          className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={connectStatus === 'no'}
        />
      </div>
      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">Notas Adicionais (opcional)</label>
        <textarea
          id="notes"
          rows={2}
          value={formData.notes}
          onChange={(e) => onFormChange('notes', e.target.value)}
          placeholder="Qualquer informação extra relevante..."
          className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={connectStatus === 'no'}
        />
      </div>
    </div>
  );
};

export default AppointmentForm;
