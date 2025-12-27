import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Availability, BlockedSlot } from '../types';
import { initialAvailability } from '../data/mockData';
import { useAuth } from './AuthContext';

interface AvailabilityContextType {
  availabilityRules: Availability[];
  blockedSlots: BlockedSlot[];
  addAvailability: (rule: Omit<Availability, 'id' | 'pastorId'>) => void;
  removeAvailability: (id: string) => void;
  addBlockedSlot: (slot: Omit<BlockedSlot, 'id' | 'pastorId'>) => void;
  removeBlockedSlot: (id: string) => void;
}

const AvailabilityContext = createContext<AvailabilityContextType | undefined>(undefined);

export const AvailabilityProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [availabilityRules, setAvailabilityRules] = useState<Availability[]>(initialAvailability);
  const [blockedSlots, setBlockedSlots] = useState<BlockedSlot[]>([]);
  const { user } = useAuth();

  const addAvailability = (rule: Omit<Availability, 'id' | 'pastorId'>) => {
    if (!user) return;
    const newRule: Availability = {
      ...rule,
      id: `avail-${Date.now()}`,
      pastorId: user.id,
    };
    setAvailabilityRules(prev => [...prev, newRule]);
  };

  const removeAvailability = (id: string) => {
    setAvailabilityRules(prev => prev.filter(rule => rule.id !== id));
  };
  
  const addBlockedSlot = (slot: Omit<BlockedSlot, 'id' | 'pastorId'>) => {
    if (!user) return;
    const newSlot: BlockedSlot = {
      ...slot,
      id: `block-${Date.now()}`,
      pastorId: user.id,
    };
    setBlockedSlots(prev => [...prev, newSlot]);
  };

  const removeBlockedSlot = (id: string) => {
    setBlockedSlots(prev => prev.filter(slot => slot.id !== id));
  };

  return (
    <AvailabilityContext.Provider value={{ availabilityRules, blockedSlots, addAvailability, removeAvailability, addBlockedSlot, removeBlockedSlot }}>
      {children}
    </AvailabilityContext.Provider>
  );
};

export const useAvailability = () => {
  const context = useContext(AvailabilityContext);
  if (context === undefined) {
    throw new Error('useAvailability must be used within an AvailabilityProvider');
  }
  return context;
};
