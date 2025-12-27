import React from 'react';
import { motion } from 'framer-motion';
import { User, Settings, LogOut, CalendarDays } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';

interface ProfileDropdownProps {
  onClose: () => void;
}

const ProfileDropdown: React.FC<ProfileDropdownProps> = ({ onClose }) => {
  const { logout, user } = useAuth();

  const handleLogout = () => {
    onClose();
    logout();
  };

  const isAdmin = user?.role === 'pastor' && (user?.pastorType === 'Titular' || user?.pastorType === 'Presidente');

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="absolute top-full right-0 mt-2 w-56 bg-white dark:bg-dark-700 rounded-xl shadow-lg border border-sand-200 dark:border-dark-600 overflow-hidden z-50"
    >
      <div className="p-2">
        <Link to="/painel-pastoral/perfil" onClick={onClose} className="w-full flex items-center space-x-2 px-3 py-2 text-sm rounded-lg text-charcoal-600 dark:text-gray-300 hover:bg-sand-100 dark:hover:bg-dark-600 transition-colors">
          <User size={16} />
          <span>Meu Perfil</span>
        </Link>
        <Link to="/painel-pastoral/disponibilidade" onClick={onClose} className="w-full flex items-center space-x-2 px-3 py-2 text-sm rounded-lg text-charcoal-600 dark:text-gray-300 hover:bg-sand-100 dark:hover:bg-dark-600 transition-colors">
          <CalendarDays size={16} />
          <span>Minha Disponibilidade</span>
        </Link>
        {isAdmin && (
          <Link to="/painel-pastoral/configuracoes" onClick={onClose} className="w-full flex items-center space-x-2 px-3 py-2 text-sm rounded-lg text-charcoal-600 dark:text-gray-300 hover:bg-sand-100 dark:hover:bg-dark-600 transition-colors">
            <Settings size={16} />
            <span>Configurações Gerais</span>
          </Link>
        )}
        <div className="h-px bg-sand-200 dark:bg-dark-600 my-1"></div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-2 px-3 py-2 text-sm rounded-lg text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
        >
          <LogOut size={16} />
          <span>Sair</span>
        </button>
      </div>
    </motion.div>
  );
};

export default ProfileDropdown;
