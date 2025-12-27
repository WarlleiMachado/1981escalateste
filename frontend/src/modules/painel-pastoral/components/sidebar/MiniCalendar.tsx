import React, { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import { ptBR } from 'date-fns/locale';

const MiniCalendar: React.FC = () => {
  const [selected, setSelected] = useState<Date | undefined>(new Date());

  const css = `
    .mini-rdp {
      --rdp-cell-size: 32px;
      --rdp-accent-color: var(--color-accent, #4A9B8E);
      --rdp-background-color: transparent;
      --rdp-color: #4A4A4A;
      --rdp-font-size: 0.875rem;
      margin: 0;
    }
    .dark .mini-rdp {
      --rdp-color: #E8E6E1;
    }
    .mini-rdp .rdp-day_selected, .mini-rdp .rdp-day_selected:focus-visible, .mini-rdp .rdp-day_selected:hover {
      background-color: var(--rdp-accent-color) !important;
      color: white !important;
      font-weight: bold;
    }
    .mini-rdp .rdp-button:hover:not([disabled]):not(.rdp-day_selected) {
      background-color: #F5F4F1 !important;
    }
    .dark .mini-rdp .rdp-button:hover:not([disabled]):not(.rdp-day_selected) {
      background-color: #2A2A2A !important;
    }
    .mini-rdp .rdp-nav_button {
      color: var(--rdp-accent-color) !important;
      width: 32px;
      height: 32px;
    }
    .mini-rdp .rdp-head_cell {
        font-size: 0.75rem;
        color: #8A8A8A;
    }
  `;

  return (
    <div>
        <style>{css}</style>
        <DayPicker
            mode="single"
            selected={selected}
            onSelect={setSelected}
            locale={ptBR}
            showOutsideDays
            className="mini-rdp"
        />
    </div>
  );
};

export default MiniCalendar;
