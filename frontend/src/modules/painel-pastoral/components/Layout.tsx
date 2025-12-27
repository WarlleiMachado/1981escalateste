import React, { useState, useEffect, useCallback } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Sidebar from './Sidebar';
import Header from './Header';
import { useAuth } from '../contexts/AuthContext';
import { useThemeCustomization } from '../contexts/ThemeCustomizationContext';

import { useApp } from '@/contexts/AppContext';

function Layout() {
  const { theme, toggleTheme } = useAuth();
  const { churchConfig } = useApp();
  const { accentColor, accentTextColor } = useThemeCustomization();
  const [searchTerm, setSearchTerm] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const copyrightText = churchConfig.copyrightText || "Organize. Todos os direitos reservados.";

  useEffect(() => {
    setSearchTerm('');
    // Fecha a sidebar automaticamente ao mudar de rota no mobile
    setIsSidebarOpen(false);
  }, [location.pathname]);

  const handleSearch = useCallback((term: string) => {
    setSearchTerm(term);
  }, []);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="flex h-screen bg-background overflow-hidden"
      style={{
        '--color-accent': accentColor,
        '--color-accent-text': accentTextColor,
        '--color-bg-soft': `color-mix(in srgb, ${accentColor}, white 96%)`
      } as React.CSSProperties}>
      {/* Sidebar Overlay for Mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={closeSidebar}
        />
      )}

      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <Header
          theme={theme}
          toggleTheme={toggleTheme}
          onSearch={handleSearch}
          onMenuClick={toggleSidebar}
        />

        <main className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden p-4 md:p-6 lg:p-8 scroll-smooth">
          <div className="flex-1">
            <AnimatePresence mode="wait">
              <Outlet context={{ searchTerm }} />
            </AnimatePresence>
          </div>

          <footer className="mt-8 py-6 border-t border-border/50 text-sm text-muted-foreground">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p>&copy; {new Date().getFullYear()} {copyrightText}</p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="/termos" className="hover:text-primary transition-colors">Termos de Uso</a>
                <a href="/privacidade" className="hover:text-primary transition-colors">Politica de Privacidade</a>
                <a href="/cookies" className="hover:text-primary transition-colors">Politica de Cookies</a>
                <button
                  onClick={() => window.dispatchEvent(new Event('open-cookie-consent'))}
                  className="hover:text-primary transition-colors"
                >
                  Gerenciar Cookies
                </button>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default Layout;
