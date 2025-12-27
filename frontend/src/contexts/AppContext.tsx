import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '@/lib/supabaseClient';

interface ChurchConfig {
  name: string;
  shortName: string;
  logo: string;
  primaryColor: string;
  slogan: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  socialMedia: {
    instagram: string;
    facebook: string;
    youtube: string;
    spotify: string;
  };
  notifications: {
    push: boolean;
    events: boolean;
    prayers: boolean;
    updates: boolean;
  };
  security: {
    twoFactor: boolean;
  };
  maintenance: {
    message: string;
    redirectUrl: string;
    returnDate: string;
  };
  loginMessage: string;
  copyrightText: string;
  homeConfig: {
    enabled: boolean;
    sliderUrl: string;
    // Responsive Heights (Revolution Slider style)
    heightDesktop: number;  // > 1024px
    heightNotebook: number; // 778px - 1023px
    heightTablet: number;   // 480px - 777px
    heightMobile: number;   // < 480px
    autoRefreshMinutes: number;
  };
  hero: {
    badgeText: string;
    titlePrefix: string;
    subtitle: string;
    stats: {
      value: string;
      label: string;
    }[];
  };
}

// User Interface (Matches DB & Roles)
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'dev' | 'admin' | 'editor' | 'leader' | 'pastor' | 'member' | 'visitor';
  pastorType?: string;
  avatar?: string;
  jwt?: string; // If using JWT
}

interface AppContextType {
  churchConfig: ChurchConfig;
  updateChurchConfig: (config: Partial<ChurchConfig>) => void;
  isMaintenanceMode: boolean;
  setMaintenanceMode: (mode: boolean) => void;
  isSidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  isHomeSlideVisible: boolean;
  setHomeSlideVisible: (visible: boolean) => void;
  user: User | null;
  setUser: (user: User | null) => void;
  logout: () => void;
}

const defaultChurchConfig: ChurchConfig = {
  name: 'Igreja Fonte de Vida',
  shortName: 'Fonte de Vida',
  logo: '/logo.svg',
  primaryColor: '#778899',
  slogan: 'Água viva para uma vida plena',
  description: '',
  address: 'Rua da Esperança, 123 - Centro',
  phone: '(11) 99999-9999',
  email: 'contato@fontedevida.com.br',
  socialMedia: {
    instagram: 'https://instagram.com/fontedevida',
    facebook: 'https://facebook.com/fontedevida',
    youtube: 'https://youtube.com/@fontedevida',
    spotify: 'https://open.spotify.com/fontedevida',
  },
  notifications: {
    push: true,
    events: true,
    prayers: true,
    updates: false,
  },
  security: {
    twoFactor: false,
  },
  maintenance: {
    message: 'Estamos realizando melhorias no sistema. Voltaremos em breve!',
    redirectUrl: '',
    returnDate: '',
  },
  loginMessage: 'Bem-vindo ao Organize',
  copyrightText: 'Organize. Todos os direitos reservados.',
  homeConfig: {
    enabled: false,
    sliderUrl: '',
    heightDesktop: 900,
    heightNotebook: 768,
    heightTablet: 960,
    heightMobile: 720,
    autoRefreshMinutes: 5,
  },
  hero: {
    badgeText: 'Culto ao vivo às Quartas e Domingos',
    titlePrefix: 'Bem-vindo à',
    subtitle: 'Venha fazer parte da nossa família e crescer espiritualmente conosco.',
    stats: [
      { value: '5k+', label: 'Membros' },
      { value: '25+', label: 'Anos de História' },
      { value: '40+', label: 'Ministérios' },
    ],
  },
};

const AppContext = createContext<AppContextType | undefined>(undefined);

// Helper to convert Hex to HSL for Tailwind CSS variables
function hexToHSL(hex: string): string {
  let r = 0, g = 0, b = 0;
  if (hex.length === 4) {
    r = parseInt("0x" + hex[1] + hex[1]);
    g = parseInt("0x" + hex[2] + hex[2]);
    b = parseInt("0x" + hex[3] + hex[3]);
  } else if (hex.length === 7) {
    r = parseInt("0x" + hex[1] + hex[2]);
    g = parseInt("0x" + hex[3] + hex[4]);
    b = parseInt("0x" + hex[5] + hex[6]);
  }
  r /= 255;
  g /= 255;
  b /= 255;
  const cmin = Math.min(r, g, b),
    cmax = Math.max(r, g, b),
    delta = cmax - cmin;
  let h = 0, s = 0, l = 0;

  if (delta === 0) h = 0;
  else if (cmax === r) h = ((g - b) / delta) % 6;
  else if (cmax === g) h = (b - r) / delta + 2;
  else h = (r - g) / delta + 4;

  h = Math.round(h * 60);
  if (h < 0) h += 360;

  l = (cmax + cmin) / 2;
  s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
  s = +(s * 100).toFixed(1);
  l = +(l * 100).toFixed(1);

  return `${h} ${s}% ${l}%`;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [churchConfig, setChurchConfig] = useState<ChurchConfig>(() => {
    const saved = localStorage.getItem('churchConfig');
    if (saved) {
      const parsed = JSON.parse(saved);
      const config = {
        ...defaultChurchConfig,
        ...parsed,
        notifications: { ...defaultChurchConfig.notifications, ...parsed.notifications },
        security: { ...defaultChurchConfig.security, ...parsed.security },
        maintenance: { ...defaultChurchConfig.maintenance, ...parsed.maintenance },
        homeConfig: { ...defaultChurchConfig.homeConfig, ...(parsed.homeConfig || {}) },
        hero: { ...defaultChurchConfig.hero, ...(parsed.hero || {}) }
      };

      // Migration: Update old default color to new default
      if (config.primaryColor === '#d4a21c') {
        config.primaryColor = '#778899';
      }

      return config;
    }
    return defaultChurchConfig;
  });

  const [isMaintenanceMode, setMaintenanceMode] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as 'light' | 'dark') || 'light';
  });

  // User State
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Sync Supabase session into AppContext on load
  useEffect(() => {
    (async () => {
      if (user) return;
      try {
        const { data } = await supabase.auth.getUser();
        const u = data.user;
        if (u) {
          const appUser: User = {
            id: u.id,
            name: (u.user_metadata?.name as string) || (u.email || 'Usuário'),
            email: u.email || '',
            role: (u.user_metadata?.role as User['role']) || 'visitor',
          };
          setUser(appUser);
          localStorage.setItem('user', JSON.stringify(appUser));
          const session = await supabase.auth.getSession();
          const token = session.data.session?.access_token || '';
          if (token) localStorage.setItem('token', token);
        }
      } catch {}
    })();
  }, []);

  useEffect(() => {
    localStorage.setItem('churchConfig', JSON.stringify(churchConfig));

    // Apply dynamic primary color
    if (churchConfig.primaryColor) {
      const hsl = hexToHSL(churchConfig.primaryColor);
      document.documentElement.style.setProperty('--primary', hsl);
      // Also update primary glow and ring to match
      document.documentElement.style.setProperty('--primary-glow', hsl); // Could adjust saturation/lightness if needed
      document.documentElement.style.setProperty('--ring', hsl);
      document.documentElement.style.setProperty('--sidebar-primary', hsl);
      document.documentElement.style.setProperty('--sidebar-ring', hsl);

      // User requested secondary color (accent) to match primary
      document.documentElement.style.setProperty('--accent', hsl);

      // SYNC: Painel Pastoral specific variables
      document.documentElement.style.setProperty('--color-accent', churchConfig.primaryColor);
      // Calculate contrast text for Painel (Simple version)
      const r = parseInt(churchConfig.primaryColor.slice(1, 3), 16);
      const g = parseInt(churchConfig.primaryColor.slice(3, 5), 16);
      const b = parseInt(churchConfig.primaryColor.slice(5, 7), 16);
      const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
      const contrastText = (yiq >= 150) ? '#1A1A1A' : '#FFFFFF';
      document.documentElement.style.setProperty('--color-accent-text', contrastText);
      // Sync Storage for Painel Persistence
      localStorage.setItem('accentColor_v2', churchConfig.primaryColor);

      // Dynamic Gradients & Shadows - Eradicating "Yellow/Gold" hardcodes
      // We rewrite the originally named "gradient-gold" to use the primary color
      // This ensures any component using var(--gradient-gold) now uses the user's selected color
      document.documentElement.style.setProperty('--gradient-gold', `linear-gradient(135deg, hsl(${hsl}) 0%, hsl(${hsl} / 0.8) 100%)`);
      document.documentElement.style.setProperty('--gradient-primary', `linear-gradient(135deg, hsl(${hsl}), hsl(${hsl} / 0.8))`);

      // Dynamic Shadows
      document.documentElement.style.setProperty('--shadow-glow', `0 0 40px hsl(${hsl} / 0.3)`);
      document.documentElement.style.setProperty('--shadow-elevated', `0 8px 30px -8px hsl(${hsl} / 0.2)`);
    }
  }, [churchConfig]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // Sync user to storage
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    }
  }, [user]);

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  // Track Activity
  useEffect(() => {
    if (!user?.id) return;

    const track = async () => {
      try {
        // We need to double check if updateActivity is imported or just fetch directly here to avoid circular dep if apiService uses AppContext (unlikely but safe).
        // Let's assume we can fetch directly or use a simple heuristic.
        // Better to use fetch here to avoid import issues if apiService imports things.
        // Actually apiService is pure.
      } catch (e) { }
    };

    // Simple implementation:
    const interval = setInterval(() => {
      if (user?.id) {
        fetch(`http://localhost:3001/api/users/activity`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: user.id })
        }).catch(() => { });
      }
    }, 60000); // Every 1 min

    return () => clearInterval(interval);
  }, [user]);

  const updateChurchConfig = (config: Partial<ChurchConfig>) => {
    setChurchConfig(prev => ({ ...prev, ...config }));
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Home Slide State (Persistent during session navigation, resets on F5)
  const [isHomeSlideVisible, setHomeSlideVisible] = useState(true);

  return (
    <AppContext.Provider
      value={{
        churchConfig,
        updateChurchConfig,
        isMaintenanceMode,
        setMaintenanceMode,
        isSidebarOpen,
        setSidebarOpen,
        theme,
        toggleTheme,
        isHomeSlideVisible,
        setHomeSlideVisible,
        user,
        setUser,
        logout
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
