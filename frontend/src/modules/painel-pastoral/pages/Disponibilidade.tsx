import React from 'react';
import { motion } from 'framer-motion';
import AvailabilityScheduler from '../components/availability/AvailabilityScheduler';

const Disponibilidade: React.FC = () => {
  return (
    <motion.div
      key="disponibilidade"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-header font-bold text-charcoal-900 dark:text-white mb-2">
          Minha Disponibilidade
        </h1>
        <p className="text-charcoal-500 dark:text-gray-400">
          Defina seus horários recorrentes, bloqueie datas específicas e gerencie sua agenda.
        </p>
      </div>

      <AvailabilityScheduler />

    </motion.div>
  );
};

export default Disponibilidade;
