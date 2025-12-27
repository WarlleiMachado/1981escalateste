import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Member, Pastor, UserRole, PastorType } from '../types';
import { initialMembers, initialAllowedEmails, mockPastorTitular, mockPastorAux } from '../data/mockData';

interface MemberContextType {
  members: (Member | Pastor)[];
  allowedEmails: string[];
  authorizeEmail: (email: string) => void;
  addMember: (member: Member) => void;
  updateMemberStatus: (id: string, status: Member['status']) => void;
  updateMemberRole: (id: string, role: UserRole, pastorType?: PastorType) => void;
  deleteMember: (id: string) => void;
}

const MemberContext = createContext<MemberContextType | undefined>(undefined);

export const MemberProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [members, setMembers] = useState<(Member | Pastor)[]>([mockPastorTitular, mockPastorAux, ...initialMembers]);
  const [allowedEmails, setAllowedEmails] = useState<string[]>(initialAllowedEmails);
  
  const authorizeEmail = (email: string) => {
    if (!allowedEmails.includes(email.toLowerCase())) {
      setAllowedEmails(prev => [...prev, email.toLowerCase()]);
    }
  };

  const addMember = (member: Member) => {
    setMembers(prev => [...prev, member]);
  };

  const updateMemberStatus = (id: string, status: Member['status']) => {
    setMembers(prev => prev.map(m => {
      if (m.id === id && 'status' in m) {
        return { ...m, status };
      }
      return m;
    }));
  };

  const updateMemberRole = (id: string, role: UserRole, pastorType?: PastorType) => {
    setMembers(prev => prev.map(m => {
      if (m.id === id) {
        const updatedUser = { ...m, role };
        if (role === 'pastor' && pastorType) {
            (updatedUser as any).pastorType = pastorType;
        } else {
            // Remove pastorType if role is not pastor
            delete (updatedUser as any).pastorType;
        }
        return updatedUser;
      }
      return m;
    }));
  };
  
  const deleteMember = (id: string) => {
    setMembers(prev => prev.filter(m => m.id !== id));
  };

  return (
    <MemberContext.Provider value={{ members, allowedEmails, authorizeEmail, addMember, updateMemberStatus, deleteMember }}>
      {children}
    </MemberContext.Provider>
  );
};

export const useMemberContext = () => {
  const context = useContext(MemberContext);
  if (context === undefined) {
    throw new Error('useMemberContext must be used within a MemberProvider');
  }
  return context;
};
