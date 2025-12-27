import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useThemeCustomization } from '../contexts/ThemeCustomizationContext';
import {
  LayoutDashboard,
  Calendar,
  Users,
  Settings,
  BookUser,
  LogOut,
  LogIn,
  CalendarDays,
  BarChart3,
  HeartHandshake,
  CheckSquare,
  X,
  Home
} from 'lucide-react';
import Clock from './sidebar/Clock';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const { logoUrl } = useThemeCustomization();

  const menuItems = [
    { id: 'main-menu', path: '/', icon: Home, label: 'Menu Principal', auth: false },
    { id: 'painel', path: '/painel-pastoral/painel', icon: LayoutDashboard, label: 'Painel', auth: true },
    { id: 'agenda', path: '/painel-pastoral/agenda', icon: Calendar, label: 'Agenda', auth: false },
    { id: 'oracoes', path: '/painel-pastoral/oracoes', icon: HeartHandshake, label: 'Pedidos de Oração', auth: true },
    { id: 'tarefas', path: '/painel-pastoral/tarefas', icon: CheckSquare, label: 'Tarefas Pastorais', auth: true, roles: ['pastor'] },
    { id: 'membros', path: '/painel-pastoral/membros', icon: Users, label: 'Membros', auth: true, roles: ['Presidente', 'Titular', 'Interino'] },
    { id: 'atendimentos', path: '/painel-pastoral/atendimentos', icon: BookUser, label: 'Tipos de Atendimento', auth: true, roles: ['pastor'] },
    { id: 'disponibilidade', path: '/painel-pastoral/disponibilidade', icon: CalendarDays, label: 'Disponibilidade', auth: true, roles: ['pastor'] },
    { id: 'relatorios', path: '/painel-pastoral/relatorios', icon: BarChart3, label: 'Relatórios', auth: true, roles: ['Presidente', 'Titular', 'Interino'] },
    { id: 'configuracoes', path: '/painel-pastoral/configuracoes', icon: Settings, label: 'Configurações', auth: true, roles: ['Presidente', 'Titular'] }
  ];

  const visibleMenuItems = menuItems.filter(item => {
    if (!item.auth && !isAuthenticated) return true;
    if (!isAuthenticated || !user || !user.role) return false;
    
    // Dev always sees everything
    if (user.role === 'dev') return true;

    if (item.auth && !item.roles) return true;

    if (item.roles) {
      if (user.role === 'pastor') {
        // If item allows any pastor
        if (item.roles.includes('pastor')) return true;
        // If item allows specific pastor types
        if (user.pastorType && item.roles.includes(user.pastorType)) return true;
      }
      return item.roles.includes(user.role as string);
    }
    return true;
  });

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 bottom-0 w-72 bg-sidebar z-50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static border-r border-sidebar-border overflow-y-auto scrollbar-hide",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col min-h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
            <div className="flex items-center gap-3">
              <img src={logoUrl} alt="Logo" className="w-8 h-8 md:w-10 md:h-10 rounded-lg object-cover" />
              <div>
                <h1 className="text-base md:text-lg font-bold text-sidebar-foreground leading-tight">Painel Pastoral</h1>
                <p className="text-xs text-sidebar-foreground/70">Área Privada</p>
              </div>
            </div>
            <button onClick={onClose} className="lg:hidden p-1 text-sidebar-foreground hover:bg-sidebar-accent rounded-md">
              <X size={24} />
            </button>
          </div>

          <nav className="flex-1 py-4 px-3 space-y-1">
            <div className="space-y-1">
              {visibleMenuItems.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group w-full",
                      isActive
                        ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-glow"
                        : "text-sidebar-foreground/70 hover:text-primary hover:bg-primary/10"
                    )
                  }
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  <span className="flex-1 font-medium text-left text-sm md:text-base">{item.label}</span>
                </NavLink>
              ))}
            </div>
          </nav>

          <div className="p-4 space-y-4 border-t border-sidebar-border mt-auto">
            <div className="text-sidebar-foreground/70">
              <Clock />
            </div>
          </div>

          <div className="p-4 border-t border-sidebar-border">
            {isAuthenticated ? (
              <Button
                variant="ghost"
                onClick={() => { logout(); onClose(); }}
                className="w-full justify-start text-sidebar-foreground/70 hover:text-primary hover:bg-primary/10"
              >
                <LogOut className="h-4 w-4 mr-3" />
                Sair
              </Button>
            ) : (
              <NavLink
                to="/painel-pastoral/login"
                onClick={onClose}
              >
                <Button
                  variant="ghost"
                  className="w-full justify-start text-sidebar-foreground/70 hover:text-primary hover:bg-primary/10"
                >
                  <LogIn className="h-4 w-4 mr-3" />
                  Fazer Login
                </Button>
              </NavLink>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
