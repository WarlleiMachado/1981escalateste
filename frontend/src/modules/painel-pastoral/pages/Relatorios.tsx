import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useAppointmentContext } from '../contexts/AppointmentContext';
import { useMemberContext } from '../contexts/MemberContext';
import Card from '../components/ui/Card';
import AppointmentsByTypeChart from '../components/reports/AppointmentsByTypeChart';
import AppointmentsByPastorChart from '../components/reports/AppointmentsByPastorChart';
import AppointmentStatusChart from '../components/reports/AppointmentStatusChart';

const Relatorios: React.FC = () => {
  const { appointments } = useAppointmentContext();
  const { members } = useMemberContext();

  const pastors = useMemo(() => members.filter(m => typeof m.role === 'string' && m.role.includes('Pastor')), [members]);

  return (
    <motion.div
      key="relatorios"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-header font-bold text-charcoal-900 dark:text-white mb-2">
          Relatórios e Análises
        </h1>
        <p className="text-charcoal-500 dark:text-gray-400">
          Visualize as métricas e tendências dos atendimentos.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <h2 className="text-xl font-bold text-charcoal-900 dark:text-white mb-4">Atendimentos por Pastor</h2>
            <AppointmentsByPastorChart appointments={appointments} pastors={pastors} />
          </Card>
        </div>
        <Card>
          <h2 className="text-xl font-bold text-charcoal-900 dark:text-white mb-4">Status dos Atendimentos</h2>
          <AppointmentStatusChart appointments={appointments} />
        </Card>
      </div>
      <div className="grid grid-cols-1">
        <Card>
          <h2 className="text-xl font-bold text-charcoal-900 dark:text-white mb-4">Atendimentos por Tipo</h2>
          <AppointmentsByTypeChart appointments={appointments} />
        </Card>
      </div>
    </motion.div>
  );
};

export default Relatorios;
