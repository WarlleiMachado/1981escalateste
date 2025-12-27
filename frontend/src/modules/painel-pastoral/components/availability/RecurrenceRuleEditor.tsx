import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import Button from '../ui/Button';
import clsx from 'clsx';
import Modal from '../shared/Modal';
import { Availability, RecurrenceRule } from '../../types';

interface RecurrenceRuleEditorProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (rule: Omit<Availability, 'id' | 'pastorId'>) => void;
}

const weekDays = [
  { label: 'D', value: 0 }, { label: 'S', value: 1 }, { label: 'T', value: 2 },
  { label: 'Q', value: 3 }, { label: 'Q', value: 4 }, { label: 'S', value: 5 },
  { label: 'S', value: 6 }
];

const RecurrenceRuleEditor: React.FC<RecurrenceRuleEditorProps> = ({ isOpen, onClose, onSave }) => {
  const [recurrence, setRecurrence] = useState<RecurrenceRule>({ frequency: 'no-repeat', interval: 1, endType: 'never' });
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('17:00');
  const [specificDate, setSpecificDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    if (isOpen) {
      setRecurrence({ frequency: 'no-repeat', interval: 1, endType: 'never' });
      setStartTime('09:00');
      setEndTime('17:00');
      setSpecificDate(new Date().toISOString().split('T')[0]);
    }
  }, [isOpen]);

  const handleRecurrenceChange = (field: keyof RecurrenceRule, value: any) => {
    setRecurrence(prev => ({ ...prev, [field]: value }));
  };

  const toggleWeekday = (day: number) => {
    setRecurrence(prev => {
      const byDay = prev.byDay || [];
      return { ...prev, byDay: byDay.includes(day) ? byDay.filter(d => d !== day) : [...byDay, day] };
    });
  };

  const handleSave = () => {
    const availabilityRule: Omit<Availability, 'id' | 'pastorId'> = {
      startTime,
      endTime,
      recurrenceRule: recurrence,
    };
    if (recurrence.frequency === 'no-repeat') {
      availabilityRule.specificDate = specificDate;
    }
    onSave(availabilityRule);
    onClose();
  };

  const isSaveDisabled = () => {
    if (recurrence.frequency === 'no-repeat') return !specificDate;
    if (recurrence.frequency === 'weekly' && (!recurrence.byDay || recurrence.byDay.length === 0)) return true;
    return false;
  };

  const renderFrequencyOptions = () => {
    switch (recurrence.frequency) {
      case 'no-repeat':
        return (
          <div>
            <label className="text-sm font-medium text-charcoal-600 dark:text-gray-300">Data</label>
            <input type="date" value={specificDate} onChange={(e) => setSpecificDate(e.target.value)} className="w-full mt-1 px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none" />
          </div>
        );
      case 'daily':
      case 'weekly':
      case 'monthly':
      case 'yearly':
        const unit = { 'daily': 'dia(s)', 'weekly': 'semana(s)', 'monthly': 'mês(es)', 'yearly': 'ano(s)' }[recurrence.frequency];
        return (
          <div className="flex items-center space-x-2">
            <span className="text-sm">A cada</span>
            <input type="number" min="1" value={recurrence.interval} onChange={(e) => handleRecurrenceChange('interval', parseInt(e.target.value))} className="w-20 px-2 py-1 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none" />
            <span className="text-sm">{unit}</span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Adicionar Disponibilidade" size="lg">
      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium text-charcoal-600 dark:text-gray-300">Horários</label>
          <div className="flex items-center space-x-2 mt-2">
            <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none" />
            <span>até</span>
            <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none" />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-charcoal-600 dark:text-gray-300">Frequência</label>
          <select value={recurrence.frequency} onChange={(e) => handleRecurrenceChange('frequency', e.target.value)} className="w-full mt-1 px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent">
            <option value="no-repeat">Não se repete (data única)</option>
            <option value="daily">Diariamente</option>
            <option value="weekly">Semanalmente</option>
            <option value="monthly">Mensalmente</option>
            <option value="yearly">Anualmente</option>
          </select>
        </div>

        {renderFrequencyOptions()}

        {recurrence.frequency === 'weekly' && (
          <div>
            <label className="text-sm font-medium text-charcoal-600 dark:text-gray-300">Repetir nos dias</label>
            <div className="flex space-x-2 mt-2">
              {weekDays.map(day => (
                <button key={day.value} onClick={() => toggleWeekday(day.value)} className={clsx("w-10 h-10 rounded-full font-medium transition-colors", recurrence.byDay?.includes(day.value) ? 'bg-accent text-white' : 'bg-sand-100 dark:bg-dark-700 hover:bg-sand-200 dark:hover:bg-dark-600')}>
                  {day.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {recurrence.frequency === 'monthly' && (
          <div>
            <label className="text-sm font-medium text-charcoal-600 dark:text-gray-300">Repetir no dia do mês</label>
            <input type="number" min="1" max="31" value={recurrence.byMonthDay || ''} onChange={(e) => handleRecurrenceChange('byMonthDay', parseInt(e.target.value))} className="w-full mt-1 px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none" placeholder="Ex: 15" />
          </div>
        )}

        {recurrence.frequency !== 'no-repeat' && (
          <div>
            <label className="text-sm font-medium text-charcoal-600 dark:text-gray-300">Termina</label>
            <div className="space-y-2 mt-2">
              <div className="flex items-center"><input type="radio" name="endType" value="never" checked={recurrence.endType === 'never'} onChange={() => handleRecurrenceChange('endType', 'never')} className="form-radio h-4 w-4 text-accent focus:ring-accent mr-2" /><span>Nunca</span></div>
              <div className="flex items-center"><input type="radio" name="endType" value="on" checked={recurrence.endType === 'on'} onChange={() => handleRecurrenceChange('endType', 'on')} className="form-radio h-4 w-4 text-accent focus:ring-accent mr-2" /><span>Em</span><input type="date" value={recurrence.endDate || ''} onChange={(e) => handleRecurrenceChange('endDate', e.target.value)} className="ml-2 px-2 py-1 bg-sand-100 dark:bg-dark-700 rounded-lg" disabled={recurrence.endType !== 'on'} /></div>
              <div className="flex items-center"><input type="radio" name="endType" value="after" checked={recurrence.endType === 'after'} onChange={() => handleRecurrenceChange('endType', 'after')} className="form-radio h-4 w-4 text-accent focus:ring-accent mr-2" /><span>Após</span><input type="number" min="1" value={recurrence.count || ''} onChange={(e) => handleRecurrenceChange('count', parseInt(e.target.value))} className="w-20 ml-2 px-2 py-1 bg-sand-100 dark:bg-dark-700 rounded-lg" disabled={recurrence.endType !== 'after'} /><span>ocorrências</span></div>
            </div>
          </div>
        )}
      </div>
      <div className="mt-8 pt-6 border-t border-sand-200 dark:border-dark-600 flex justify-end space-x-3">
        <Button variant="secondary" onClick={onClose}>Cancelar</Button>
        <Button variant="primary" onClick={handleSave} disabled={isSaveDisabled()}>Salvar Disponibilidade</Button>
      </div>
    </Modal>
  );
};

export default RecurrenceRuleEditor;
