import React, { useState, useEffect } from 'react';
import { AtendimentoType } from '../../types';
import Modal from '../shared/Modal';
import Button from '../ui/Button';

interface AtendimentoFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (atendimento: AtendimentoType) => void;
  atendimento: AtendimentoType | null;
}

const AtendimentoFormModal: React.FC<AtendimentoFormModalProps> = ({ isOpen, onClose, onSave, atendimento }) => {
  const [formData, setFormData] = useState({
    name: '',
    durations: '',
    location: 'Híbrido' as AtendimentoType['location'],
    requiresApproval: false,
  });
  
  useEffect(() => {
    if (atendimento) {
      setFormData({
        name: atendimento.name,
        durations: atendimento.durations.join(', '),
        location: atendimento.location,
        requiresApproval: atendimento.requiresApproval,
      });
    } else {
      setFormData({
        name: '',
        durations: '',
        location: 'Híbrido',
        requiresApproval: false,
      });
    }
  }, [atendimento, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSaveClick = () => {
    const finalData: AtendimentoType = {
      id: atendimento?.id || `at-${Date.now()}`,
      name: formData.name,
      durations: formData.durations.split(',').map(d => parseInt(d.trim())).filter(d => !isNaN(d)),
      defaultDuration: parseInt(formData.durations.split(',')[0]?.trim()) || 60,
      location: formData.location,
      requiresApproval: formData.requiresApproval,
    };
    onSave(finalData);
    onClose();
  };

  const title = atendimento ? 'Editar Tipo de Atendimento' : 'Novo Tipo de Atendimento';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">Nome do Atendimento</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent" />
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">Durações (em min, separado por vírgula)</label>
          <input type="text" name="durations" value={formData.durations} onChange={handleChange} placeholder="Ex: 30, 60, 90" className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent" />
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">Localização Padrão</label>
          <select name="location" value={formData.location} onChange={handleChange} className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent">
            <option value="Presencial">Presencial</option>
            <option value="Remoto">Remoto</option>
            <option value="Híbrido">Híbrido (ambos disponíveis)</option>
          </select>
        </div>
        <div className="flex items-center space-x-2">
          <input type="checkbox" id="requiresApproval" name="requiresApproval" checked={formData.requiresApproval} onChange={handleChange} className="h-4 w-4 rounded border-gray-300 text-accent focus:ring-accent" />
          <label htmlFor="requiresApproval" className="text-sm font-medium text-charcoal-600 dark:text-gray-300">Requer aprovação manual do pastor</label>
        </div>
        <div className="flex justify-end space-x-3 pt-4">
          <Button variant="secondary" onClick={onClose}>Cancelar</Button>
          <Button onClick={handleSaveClick}>Salvar</Button>
        </div>
      </div>
    </Modal>
  );
};

export default AtendimentoFormModal;
