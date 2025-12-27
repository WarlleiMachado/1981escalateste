import React from 'react';
import { motion } from 'framer-motion';
import { BookUser, UserPlus, XCircle, Settings, UserCheck } from 'lucide-react';
import { Activity } from '../types';
import { useActivity } from '../contexts/ActivityContext';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { x: 20, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
    },
  },
};

const ActivityFeed: React.FC = () => {
  const { activities } = useActivity();

  const getIcon = (type: Activity['type']) => {
    switch (type) {
      case 'agendamento': return BookUser;
      case 'cadastro': return UserPlus;
      case 'cancelamento': return XCircle;
      case 'membro': return UserCheck;
      case 'sistema': return Settings;
      default: return BookUser;
    }
  };

  const getIconColor = (type: Activity['type']) => {
    switch (type) {
      case 'agendamento': return 'text-primary bg-primary/10';
      case 'membro': return 'text-green-500 bg-green-100 dark:bg-green-900/30 dark:text-green-400';
      case 'cancelamento': return 'text-red-500 bg-red-100 dark:bg-red-900/30 dark:text-red-400';
      case 'cadastro': return 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400';
      default: return 'text-gray-500 bg-gray-100 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  return (
    <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 border border-sand-200 dark:border-dark-700 shadow-soft dark:shadow-dark-soft h-full">
      <h2 className="text-xl font-bold text-charcoal-900 dark:text-white mb-6">Atividade Recente</h2>
      <motion.div
        className="space-y-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {activities.slice(0, 5).map((activity) => {
          const Icon = getIcon(activity.type);
          return (
            <motion.div
              key={activity.id}
              className="flex items-start space-x-3 p-2 rounded-lg hover:bg-sand-50 dark:hover:bg-dark-700 transition-colors duration-200"
              variants={itemVariants}
            >
              <div className={`p-2 rounded-full ${getIconColor(activity.type)}`}>
                <Icon size={16} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-charcoal-900 dark:text-white">
                  <span className="font-medium">{activity.user.name}</span>
                  {' '}{activity.action}{' '}
                  {activity.target && <span className="font-medium">{activity.target}</span>}
                </p>
                <p className="text-xs text-charcoal-500 dark:text-gray-400 mt-1">
                  {formatDistanceToNow(activity.timestamp, { addSuffix: true, locale: ptBR })}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default ActivityFeed;
