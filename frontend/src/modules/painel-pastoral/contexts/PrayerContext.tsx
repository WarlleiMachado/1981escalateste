import React, { createContext, useContext, useState, ReactNode } from 'react';
import { PrayerRequest } from '../types';
import { initialPrayerRequests } from '../data/mockData';
import { useActivity } from './ActivityContext';
import { useAuth } from './AuthContext';

interface PrayerContextType {
  prayerRequests: PrayerRequest[];
  addPrayerRequest: (request: Omit<PrayerRequest, 'id' | 'date' | 'status'>) => void;
  updatePrayerStatus: (id: string, status: PrayerRequest['status']) => void;
  deletePrayerRequest: (id: string) => void;
}

const PrayerContext = createContext<PrayerContextType | undefined>(undefined);

export const PrayerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [prayerRequests, setPrayerRequests] = useState<PrayerRequest[]>(initialPrayerRequests);
  const { logActivity } = useActivity();
  const { user } = useAuth();

  const addPrayerRequest = (request: Omit<PrayerRequest, 'id' | 'date' | 'status'>) => {
    const newRequest: PrayerRequest = {
      ...request,
      id: `prayer-${Date.now()}`,
      date: new Date().toISOString(),
      status: 'pendente',
    };
    setPrayerRequests(prev => [newRequest, ...prev]);

    if (user) {
      logActivity({
        user: user,
        action: 'fez um pedido de oração:',
        target: request.title,
        type: 'oracao',
        link: '/oracoes'
      });
    }
  };

  const updatePrayerStatus = (id: string, status: PrayerRequest['status']) => {
    setPrayerRequests(prev => prev.map(req => req.id === id ? { ...req, status } : req));
  };

  const deletePrayerRequest = (id: string) => {
    setPrayerRequests(prev => prev.filter(req => req.id !== id));
  };

  return (
    <PrayerContext.Provider value={{ prayerRequests, addPrayerRequest, updatePrayerStatus, deletePrayerRequest }}>
      {children}
    </PrayerContext.Provider>
  );
};

export const usePrayerContext = () => {
  const context = useContext(PrayerContext);
  if (context === undefined) {
    throw new Error('usePrayerContext must be used within a PrayerProvider');
  }
  return context;
};
