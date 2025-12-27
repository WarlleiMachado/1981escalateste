import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Member } from '../types';
import { login as apiLogin, register as apiRegister } from '../lib/auth';
import { useMemberContext } from './MemberContext';
import { useActivity } from './ActivityContext';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password?: string) => Promise<void>;
  register: (name: string, email: string, phone: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (updatedUser: Partial<User>) => void;
  theme: string;
  toggleTheme: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const { allowedEmails, addMember, members } = useMemberContext();
  const { logActivity } = useActivity();

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  // Check for token on load - very basic restore
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (token && !user) {
      // Ideally we would validate token with backend here /me endpoint
      // For now, we wait for explicit login or assume logged out state until verified.
      // Or we could decode token to get basic user info.
    }
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const login = async (email: string, password?: string) => {
    const loggedInUser = await apiLogin(email, password);
    if (loggedInUser) {
      setUser(loggedInUser);
    } else {
      throw new Error('Credenciais inválidas ou acesso não aprovado.');
    }
  };

  const register = async (name: string, email: string, phone: string, password: string) => {
    const newMember = await apiRegister(name, email, phone, password, allowedEmails);
    addMember(newMember);
    logActivity({
      user: newMember,
      action: 'se cadastrou e aguarda aprovação',
      type: 'cadastro',
      link: '/membros'
    });
  };

  const logout = () => {
    setUser(null);
  };

  const updateUser = (updatedUser: Partial<User>) => {
    if (user) {
      setUser(prev => ({ ...prev!, ...updatedUser }));
      // In a real app, this would also call an API to update the user in the DB
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, updateUser, theme, toggleTheme }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
