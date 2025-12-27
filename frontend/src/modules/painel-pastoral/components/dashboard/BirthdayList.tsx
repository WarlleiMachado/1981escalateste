import React, { useState, useMemo } from 'react';
import { Member } from '../../types';
import Card from '../ui/Card';
import { Cake, MessageCircle } from 'lucide-react';
import { isSameDay, isThisWeek, isSameMonth, setYear } from 'date-fns';

interface BirthdayListProps {
  members: Member[];
}

type FilterType = 'day' | 'week' | 'month';

const BirthdayList: React.FC<BirthdayListProps> = ({ members }) => {
  const [filter, setFilter] = useState<FilterType>('month');

  const filteredBirthdays = useMemo(() => {
    const today = new Date();
    const currentYear = today.getFullYear();

    return members.filter(m => {
      if (!m.birthDate) return false;

      // Correção de fuso horário para garantir que a data string YYYY-MM-DD seja interpretada corretamente
      const originalDate = new Date(m.birthDate);
      const timezoneOffset = originalDate.getTimezoneOffset() * 60000;
      const localBirthDate = new Date(originalDate.getTime() + timezoneOffset);

      // Projeta o aniversário para o ano atual para comparação
      const birthdayThisYear = setYear(localBirthDate, currentYear);

      if (filter === 'day') {
        return isSameDay(birthdayThisYear, today);
      }
      if (filter === 'week') {
        return isThisWeek(birthdayThisYear, { weekStartsOn: 0 }); // Semana começa no Domingo
      }
      if (filter === 'month') {
        return isSameMonth(birthdayThisYear, today);
      }
      return false;
    }).sort((a, b) => {
      // Ordenar por dia do mês
      const dateA = new Date(a.birthDate!).getDate();
      const dateB = new Date(b.birthDate!).getDate();
      return dateA - dateB;
    });
  }, [members, filter]);

  return (
    <Card className="h-full flex flex-col">
      <div className="mb-4 space-y-3">
        <h2 className="text-xl font-bold text-charcoal-900 dark:text-white flex items-center gap-2">
          <Cake className="text-accent" size={20} />
          Aniversariantes
        </h2>

        <div className="flex bg-sand-100 dark:bg-dark-700 rounded-lg p-1 w-full">
          <button
            onClick={() => setFilter('day')}
            className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-md transition-all ${filter === 'day'
                ? 'bg-white dark:bg-dark-600 text-accent shadow-sm'
                : 'text-charcoal-500 dark:text-gray-400 hover:text-charcoal-800 dark:hover:text-gray-200'
              }`}
          >
            Dia
          </button>
          <button
            onClick={() => setFilter('week')}
            className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-md transition-all ${filter === 'week'
                ? 'bg-white dark:bg-dark-600 text-accent shadow-sm'
                : 'text-charcoal-500 dark:text-gray-400 hover:text-charcoal-800 dark:hover:text-gray-200'
              }`}
          >
            Semana
          </button>
          <button
            onClick={() => setFilter('month')}
            className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-md transition-all ${filter === 'month'
                ? 'bg-white dark:bg-dark-600 text-accent shadow-sm'
                : 'text-charcoal-500 dark:text-gray-400 hover:text-charcoal-800 dark:hover:text-gray-200'
              }`}
          >
            Mês
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar pr-1">
        {filteredBirthdays.length > 0 ? (
          <div className="space-y-3">
            {filteredBirthdays.map(member => {
              // Recalcular dia para exibição
              const originalDate = new Date(member.birthDate!);
              const timezoneOffset = originalDate.getTimezoneOffset() * 60000;
              const localBirthDate = new Date(originalDate.getTime() + timezoneOffset);
              const day = localBirthDate.getDate();
              const month = localBirthDate.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '');

              return (
                <div key={member.id} className="flex items-center justify-between p-2 hover:bg-sand-50 dark:hover:bg-dark-700 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-sand-200 dark:bg-dark-600 flex flex-col items-center justify-center text-charcoal-700 dark:text-gray-300 font-bold text-xs leading-tight">
                      <span>{day}</span>
                      <span className="text-[10px] uppercase opacity-70">{month}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-charcoal-900 dark:text-white">{member.name}</p>
                      <p className="text-xs text-charcoal-500 dark:text-gray-400">{member.memberType}</p>
                    </div>
                  </div>
                  <a
                    href={`https://wa.me/${member.phone.replace(/\D/g, '')}?text=Parabéns pelo seu aniversário! Que Deus te abençoe grandemente.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-500 hover:text-green-600 p-2 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-full transition-colors"
                    title="Enviar Parabéns no WhatsApp"
                  >
                    <MessageCircle size={18} />
                  </a>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center py-8 opacity-60">
            <Cake size={32} className="text-charcoal-300 dark:text-gray-600 mb-2" />
            <p className="text-sm text-charcoal-500 dark:text-gray-400">
              Nenhum aniversariante {filter === 'day' ? 'hoje' : filter === 'week' ? 'nesta semana' : 'neste mês'}.
            </p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default BirthdayList;
