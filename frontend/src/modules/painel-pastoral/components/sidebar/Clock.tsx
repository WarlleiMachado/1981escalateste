import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const Clock: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  return (
    <div className="text-center">
      <p className="text-3xl font-bold text-charcoal-800 dark:text-white">
        {format(time, 'HH:mm')}
      </p>
      <p className="text-xs text-charcoal-500 dark:text-gray-400 capitalize">
        {format(time, 'eeee, d MMMM', { locale: ptBR })}
      </p>
    </div>
  );
};

export default Clock;
