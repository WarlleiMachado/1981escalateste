import React, { useState } from 'react';
import Modal from '../shared/Modal';
import Button from '../ui/Button';
import { useAvailability } from '../../contexts/AvailabilityContext';
import { useToast } from '../../contexts/ToastContext';

interface BlockTimeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BlockTimeModal: React.FC<BlockTimeModalProps> = ({ isOpen, onClose }) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [isAllDay, setIsAllDay] = useState(true);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('18:00');
  const { addBlockedSlot } = useAvailability();
  const { showToast } = useToast();

  const handleSave = () => {
    const startDateTime = new Date(`${date}T${startTime}`);
    const endDateTime = new Date(`${date}T${endTime}`);

    addBlockedSlot({
      title,
      startTime: startDateTime.toISOString(),
      endTime: endDateTime.toISOString(),
      isAllDay,
    });
    showToast('Horário bloqueado com sucesso!', 'success');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Bloquear Horário">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">Motivo do Bloqueio</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ex: Compromisso Pessoal" className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent" />
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">Data</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent" />
        </div>
        <div className="flex items-center space-x-2">
          <input type="checkbox" id="isAllDay" checked={isAllDay} onChange={(e) => setIsAllDay(e.target.checked)} className="h-4 w-4 rounded border-gray-300 text-accent focus:ring-accent" />
          <label htmlFor="isAllDay" className="text-sm font-medium text-charcoal-600 dark:text-gray-300">O dia todo</label>
        </div>
        {!isAllDay && (
          <div className="flex items-center space-x-2">
            <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none" />
            <span>até</span>
            <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none" />
          </div>
        )}
      </div>
      <div className="mt-8 pt-6 border-t border-sand-200 dark:border-dark-600 flex justify-end space-x-3">
        <Button variant="secondary" onClick={onClose}>Cancelar</Button>
        <Button onClick={handleSave}>Salvar Bloqueio</Button>
      </div>
    </Modal>
  );
};

export default BlockTimeModal;
