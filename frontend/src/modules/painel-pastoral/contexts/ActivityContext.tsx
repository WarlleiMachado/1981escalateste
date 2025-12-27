import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { Activity, Notification, User } from '../types';
import { initialActivities, initialNotifications } from '../data/mockData';

interface LogActivityPayload {
  user: User;
  action: string;
  target?: string;
  type: Activity['type'];
  link: string;
}

interface ActivityContextType {
  activities: Activity[];
  notifications: Notification[];
  logActivity: (payload: LogActivityPayload) => void;
  markAsRead: (id: string) => void;
}

const ActivityContext = createContext<ActivityContextType | undefined>(undefined);

export const ActivityProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activities, setActivities] = useState<Activity[]>(initialActivities);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  const logActivity = useCallback((payload: LogActivityPayload) => {
    const newActivity: Activity = {
      id: `act-${Date.now()}`,
      user: payload.user,
      action: payload.action,
      target: payload.target,
      timestamp: new Date(),
      type: payload.type,
    };
    setActivities(prev => [newActivity, ...prev]);

    // Also create a notification
    const newNotification: Notification = {
      ...newActivity,
      read: false,
      link: payload.link,
    };
    setNotifications(prev => [newNotification, ...prev]);
  }, []);

  const markAsRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  return (
    <ActivityContext.Provider value={{ activities, notifications, logActivity, markAsRead }}>
      {children}
    </ActivityContext.Provider>
  );
};

export const useActivity = () => {
  const context = useContext(ActivityContext);
  if (context === undefined) {
    throw new Error('useActivity must be used within an ActivityProvider');
  }
  return context;
};
