import React, { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { ptBR } from 'date-fns/locale';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { Plus, Clock, Trash2, CalendarX2 } from 'lucide-react';
import RecurrenceRuleEditor from './RecurrenceRuleEditor';
import BlockTimeModal from '../modals/BlockTimeModal';
import { Availability } from '../../types';
import { useAvailability } from '../../contexts/AvailabilityContext';
import { getDay, isSameDay } from 'date-fns';

const AvailabilityScheduler: React.FC = () => {
  const { availabilityRules, addAvailability, removeAvailability, blockedSlots, removeBlockedSlot } = useAvailability();
  const [selected, setSelected] = useState<Date | undefined>(new Date());
  const [isRecurrenceModalOpen, setIsRecurrenceModalOpen] = useState(false);
  const [isBlockTimeModalOpen, setBlockTimeModalOpen] = useState(false);

  const handleSaveRule = (newRule: Omit<Availability, 'id' | 'pastorId'>) => {
    addAvailability(newRule);
  };

  const dailyRules = selected
    ? availabilityRules.filter(rule => {
      const { frequency } = rule.recurrenceRule;
      if (frequency === 'no-repeat') {
        return rule.specificDate ? isSameDay(new Date(rule.specificDate), selected) : false;
      }
      if (frequency === 'weekly') {
        return rule.recurrenceRule.byDay?.includes(getDay(selected));
      }
      if (frequency === 'daily') {
        return true;
      }
      return false;
    })
    : [];

  const dailyBlockedSlots = selected
    ? blockedSlots.filter(slot => isSameDay(new Date(slot.startTime), selected))
    : [];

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

    @media (max-width: 640px) {
      .rdp {
        --rdp-cell-size: 35px;
      }
    }
  `;

  return (
    <>
      <Card className="!p-0 overflow-hidden">
        <style>{css}</style>
        <div className="grid grid-cols-1 lg:grid-cols-3">
          <div className="lg:col-span-1 border-b lg:border-b-0 lg:border-r border-sand-200 dark:border-dark-700 p-4 flex justify-center">
            <DayPicker
              mode="single"
              selected={selected}
              onSelect={setSelected}
              locale={ptBR}
              showOutsideDays
              fixedWeeks
            />
          </div>
          <div className="lg:col-span-2 p-4 md:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-3">
              <h3 className="text-lg font-bold text-charcoal-900 dark:text-white">
                Disponibilidade para {selected ? selected.toLocaleDateString('pt-BR', { weekday: 'long' }) : '...'}
              </h3>
              <div className="flex gap-2 w-full sm:w-auto">
                <Button variant="secondary" size="sm" onClick={() => setBlockTimeModalOpen(true)} className="flex-1 sm:flex-none justify-center">
                  <CalendarX2 size={14} />
                  <span>Bloquear</span>
                </Button>
                <Button size="sm" onClick={() => setIsRecurrenceModalOpen(true)} className="flex-1 sm:flex-none justify-center">
                  <Plus size={14} />
                  <span>Regra</span>
                </Button>
              </div>
            </div>
            {dailyRules.length > 0 || dailyBlockedSlots.length > 0 ? (
              <div className="space-y-3">
                {dailyRules.map(rule => (
                  <div key={rule.id} className="bg-sand-100 dark:bg-dark-700 p-3 rounded-lg flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Clock size={16} className="text-accent" />
                      <span className="font-medium text-charcoal-800 dark:text-gray-200">{rule.startTime} - {rule.endTime}</span>
                    </div>
                    <Button variant="ghost" className="p-1 h-auto text-xs text-red-500 hover:text-red-700" onClick={() => removeAvailability(rule.id)}>
                      <Trash2 size={14} />
                    </Button>
                  </div>
                ))}
                {dailyBlockedSlots.map(slot => (
                  <div key={slot.id} className="bg-red-100 dark:bg-red-900/30 p-3 rounded-lg flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <CalendarX2 size={16} className="text-red-500" />
                      <span className="font-medium text-red-800 dark:text-red-400">{slot.title} ({slot.isAllDay ? 'Dia todo' : `${new Date(slot.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - ${new Date(slot.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`})</span>
                    </div>
                    <Button variant="ghost" className="p-1 h-auto text-xs text-red-500 hover:text-red-700" onClick={() => removeBlockedSlot(slot.id)}>
                      <Trash2 size={14} />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 border-2 border-dashed border-sand-200 dark:border-dark-600 rounded-xl">
                <p className="text-charcoal-500 dark:text-gray-400">
                  Nenhuma disponibilidade definida.
                </p>
                <p className="text-sm text-charcoal-400 dark:text-gray-500 mt-1">
                  Clique em "Regra" para começar.
                </p>
              </div>
            )}
          </div>
        </div>
      </Card>
      <RecurrenceRuleEditor
        isOpen={isRecurrenceModalOpen}
        onClose={() => setIsRecurrenceModalOpen(false)}
        onSave={handleSaveRule}
      />
      <BlockTimeModal
        isOpen={isBlockTimeModalOpen}
        onClose={() => setBlockTimeModalOpen(false)}
      />
    </>
  );
};

export default AvailabilityScheduler;
