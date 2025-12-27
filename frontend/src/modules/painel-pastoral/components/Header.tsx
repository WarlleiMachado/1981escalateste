import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Bell, Sun, Moon, LogIn, Menu } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import ProfileDropdown from './shared/ProfileDropdown';
import NotificationsDropdown from './shared/NotificationsDropdown';
import NewAppointmentModal from './modals/NewAppointmentModal';
import { useActivity } from '../contexts/ActivityContext';
import { Link } from 'react-router-dom';
import Button from './ui/Button';
import { formatPastorRole } from '../utils/pastorUtils';

interface HeaderProps {
  onSearch: (term: string) => void;
  theme: string;
  toggleTheme: () => void;
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSearch, theme, toggleTheme, onMenuClick }) => {
  const { user, isAuthenticated } = useAuth();
  const { notifications } = useActivity();

  const isPastor = user && user.role === 'pastor';

  const [isProfileOpen, setProfileOpen] = useState(false);
  const [isNotificationsOpen, setNotificationsOpen] = useState(false);
  const [isNewAppointmentModalOpen, setNewAppointmentModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const profileRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    onSearch(searchTerm);
  }, [searchTerm, onSearch]);

  return (
    <>
      <header className="bg-background border-b border-border px-4 md:px-6 py-3 md:py-4 flex-shrink-0 sticky top-0 z-30">
        <div className="flex items-center justify-between gap-3">
          {/* Mobile Menu Button */}
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 -ml-2 text-charcoal-600 dark:text-gray-300 hover:bg-sand-100 dark:hover:bg-dark-700 rounded-lg"
          >
            <Menu size={24} />
          </button>

          <div className="flex items-center flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-charcoal-400 dark:text-gray-500" size={18} />
              <input
                type="text"
                placeholder="Buscar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 md:py-3 text-sm md:text-base bg-secondary dark:bg-dark-700 border border-transparent rounded-xl text-charcoal-900 dark:text-white placeholder-charcoal-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent dark:focus:ring-accent-dark focus:border-transparent transition-all duration-300"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2 md:space-x-4">
            {isAuthenticated && user ? (
              <>
                {isPastor && (
                  <motion.button
                    onClick={() => setNewAppointmentModalOpen(true)}
                    className="hidden md:flex bg-accent hover:bg-accent-dark text-white px-4 py-2 rounded-xl font-medium items-center space-x-2 transition-colors duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Plus size={20} />
                    <span>Novo</span>
                  </motion.button>
                )}

                {/* Theme Toggle - Hidden on very small screens if crowded, or kept compact */}
                <motion.button
                  onClick={toggleTheme}
                  className="p-2 md:p-3 rounded-xl bg-[var(--color-bg-soft)] dark:bg-dark-700 hover:bg-sand-100 dark:hover:bg-dark-600 transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={theme}
                      initial={{ y: -20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 20, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {theme === 'light' ? <Moon size={20} className="text-charcoal-600 dark:text-sand-100" /> : <Sun size={20} className="text-charcoal-600 dark:text-sand-100" />}
                    </motion.div>
                  </AnimatePresence>
                </motion.button>

                <div className="relative" ref={notificationsRef}>
                  <motion.button
                    onClick={() => setNotificationsOpen(prev => !prev)}
                    className="p-2 md:p-3 rounded-xl bg-[var(--color-bg-soft)] dark:bg-dark-700 hover:bg-sand-100 dark:hover:bg-dark-600 transition-colors duration-300 relative"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Bell size={20} className="text-charcoal-600 dark:text-gray-400" />
                    {unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 md:w-5 md:h-5 bg-yellow-500 text-white text-[10px] md:text-xs rounded-full flex items-center justify-center font-medium">
                        {unreadCount}
                      </span>
                    )}
                  </motion.button>
                  <AnimatePresence>
                    {isNotificationsOpen && <NotificationsDropdown onClose={() => setNotificationsOpen(false)} />}
                  </AnimatePresence>
                </div>

                <div className="relative flex items-center space-x-3" ref={profileRef}>
                  <div className="text-right hidden lg:block">
                    <div className="text-sm font-semibold text-charcoal-900 dark:text-white">{user.name}</div>
                    <div className="text-xs text-charcoal-500 dark:text-gray-400">
                        {user.role === 'pastor' && user.pastorType 
                            ? `Pastor ${user.pastorType}` 
                            : formatPastorRole(user.role as string)}
                    </div>
                  </div>
                  <motion.div
                    onClick={() => setProfileOpen(prev => !prev)}
                    className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden border-2 border-sand-200 dark:border-dark-600 cursor-pointer"
                    whileHover={{ scale: 1.05, borderColor: 'var(--color-accent)' }}
                  >
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  </motion.div>
                  <AnimatePresence>
                    {isProfileOpen && <ProfileDropdown onClose={() => setProfileOpen(false)} />}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <>
                <motion.button
                  onClick={toggleTheme}
                  className="p-2 md:p-3 rounded-xl bg-[var(--color-bg-soft)] dark:bg-dark-700 hover:bg-sand-100 dark:hover:bg-dark-600 transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {theme === 'light' ? <Moon size={20} className="text-charcoal-600 dark:text-sand-100" /> : <Sun size={20} className="text-charcoal-600 dark:text-sand-100" />}
                </motion.button>
                <Link to="/painel-pastoral/login" className="hidden md:block">
                  <Button>
                    <LogIn size={16} />
                    <span>Fazer Login</span>
                  </Button>
                </Link>
                <Link to="/painel-pastoral/login" className="md:hidden p-2 rounded-xl bg-accent text-white">
                  <LogIn size={20} />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>
      <NewAppointmentModal isOpen={isNewAppointmentModalOpen} onClose={() => setNewAppointmentModalOpen(false)} />
    </>
  );
};

export default Header;
