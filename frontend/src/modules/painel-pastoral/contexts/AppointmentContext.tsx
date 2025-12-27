import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Appointment, AtendimentoType, User } from '../types';
import { initialAppointments, initialAtendimentoTypes } from '../data/mockData';
import { addHours } from 'date-fns';
import { useActivity } from './ActivityContext';
import { useAuth } from './AuthContext';

interface AppointmentContextType {
  appointments: Appointment[];
  atendimentoTypes: AtendimentoType[];
  addAppointment: (details: any) => void;
  updateAppointmentStatus: (id: string, status: Appointment['status'], reason?: string) => void;
  updateAppointmentNotes: (id: string, notes: string) => void;
  addAtendimentoType: (atendimento: AtendimentoType) => void;
  updateAtendimentoType: (atendimento: AtendimentoType) => void;
  removeAtendimentoType: (id: string) => void;
}

const AppointmentContext = createContext<AppointmentContextType | undefined>(undefined);

export const AppointmentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [atendimentoTypes, setAtendimentoTypes] = useState<AtendimentoType[]>(initialAtendimentoTypes);
  const { logActivity } = useActivity();
  const { user } = useAuth();

  const addAppointment = (details: any) => {
    const member = details.member as User;
    if(!member) return;
    
    const newAppointment: Appointment = {
      id: `appt-${Date.now()}`,
      pastor: details.pastor,
      member: details.member,
      atendimentoType: details.atendimentoType,
      startTime: details.startTime,
      endTime: addHours(new Date(details.startTime), details.atendimentoType.defaultDuration / 60).toISOString(),
      status: details.status,
      notes: details.notes,
      reason: details.reason,
      memberType: details.memberType,
      location: details.location,
      rescheduleCount: 0,
    };
    setAppointments(prev => [newAppointment, ...prev]);

    logActivity({
      user: member,
      action: 'solicitou um agendamento para',
      target: details.atendimentoType.name,
      type: 'agendamento',
      link: '/agenda'
    });
  };
  
  const updateAppointmentStatus = (id: string, status: Appointment['status'], reason?: string) => {
    let targetAppointment: Appointment | undefined;

    setAppointments(prev => prev.map(appt => {
      if (appt.id === id) {
        targetAppointment = { ...appt, status };
        return targetAppointment;
      }
      return appt;
    }));

    if (targetAppointment && user) {
      if (status === 'cancelado') {
        logActivity({
          user: user,
          action: `cancelou o agendamento de ${targetAppointment.member.name}`,
          target: `(${targetAppointment.atendimentoType.name})`,
          type: 'cancelamento',
          link: '/agenda'
        });
      }
       if (status === 'concluído') {
        logActivity({
          user: user,
          action: `concluiu o atendimento de`,
          target: targetAppointment.member.name,
          type: 'atualizacao',
          link: '/agenda'
        });
      }
    }
  };
  
  const updateAppointmentNotes = (id: string, notes: string) => {
    setAppointments(prev => prev.map(appt => (appt.id === id ? { ...appt, pastorNotes: notes } : appt)));
  };

  const addAtendimentoType = (atendimento: AtendimentoType) => {
    setAtendimentoTypes(prev => [...prev, atendimento]);
  };

  const updateAtendimentoType = (atendimento: AtendimentoType) => {
    setAtendimentoTypes(prev => prev.map(at => at.id === atendimento.id ? atendimento : at));
  };
  
  const removeAtendimentoType = (id: string) => {
    setAtendimentoTypes(prev => prev.filter(at => at.id !== id));
  };

  return (
    <AppointmentContext.Provider value={{ appointments, atendimentoTypes, addAppointment, updateAppointmentStatus, updateAppointmentNotes, addAtendimentoType, updateAtendimentoType, removeAtendimentoType }}>
      {children}
    </AppointmentContext.Provider>
  );
};

export const useAppointmentContext = () => {
  const context = useContext(AppointmentContext);
  if (context === undefined) {
    throw new Error('useAppointmentContext must be used within an AppointmentProvider');
  }
  return context;
};
