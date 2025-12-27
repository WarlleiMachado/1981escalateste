import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Bell } from 'lucide-react';
import { useActivity } from '../../contexts/ActivityContext';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface NotificationsDropdownProps {
  onClose: () => void;
}

const NotificationsDropdown: React.FC<NotificationsDropdownProps> = ({ onClose }) => {
  const { notifications, markAsRead } = useActivity();

  const handleNotificationClick = (id: string) => {
    markAsRead(id);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="absolute top-full right-0 mt-2 w-80 bg-white dark:bg-dark-700 rounded-xl shadow-lg border border-sand-200 dark:border-dark-600 overflow-hidden z-50"
    >
      <div className="p-4 border-b border-sand-200 dark:border-dark-600">
        <h3 className="font-bold text-charcoal-900 dark:text-white">Notificações</h3>
      </div>
      <div className="max-h-80 overflow-y-auto">
        {notifications.length > 0 ? (
          notifications.map(notif => (
            <Link to={notif.link} key={notif.id} onClick={() => handleNotificationClick(notif.id)} className="block p-4 hover:bg-[var(--color-bg-soft)] dark:hover:bg-dark-600 transition-colors border-b border-sand-100 dark:border-dark-600/50">
              <div className="flex items-start space-x-3">
                {!notif.read && <div className="w-2 h-2 rounded-full bg-accent mt-1.5 flex-shrink-0"></div>}
                <div className={notif.read ? 'pl-5 opacity-60' : ''}>
                  <p className="text-sm text-charcoal-800 dark:text-gray-200">
                    <span className="font-semibold">{notif.user.name}</span> {notif.action} <span className="font-semibold">{notif.target}</span>
                  </p>
                  <p className="text-xs text-charcoal-500 dark:text-gray-400 mt-1">
                    {formatDistanceToNow(notif.timestamp, { addSuffix: true, locale: ptBR })}
                  </p>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="p-10 text-center">
            <Bell size={32} className="mx-auto text-charcoal-400 dark:text-gray-500" />
            <p className="mt-4 text-sm text-charcoal-500 dark:text-gray-400">Nenhuma notificação nova.</p>
          </div>
        )}
      </div>
      <div className="p-2 bg-[var(--color-bg-soft)] dark:bg-dark-800/50 text-center">
        <button className="text-sm font-medium text-accent hover:underline">
          Ver todas
        </button>
      </div>
    </motion.div>
  );
};

export default NotificationsDropdown;
