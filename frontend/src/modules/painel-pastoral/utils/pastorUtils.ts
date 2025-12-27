import { User } from '../types';

export const formatPastorRole = (role: string): string => {
  if (typeof role === 'string' && role.includes('Pastor')) {
    return role.replace('Pastor ', '');
  }
  return role;
};

export const getPastorTitle = (user: User): string => {
    if (user.role === 'pastor' && user.pastorType) {
        return `Pastor ${user.pastorType}`;
    }
    return formatPastorRole(user.role as string);
};

export const formatPastorNameAndRole = (name: string, role: string, pastorType?: string): string => {
  if (role === 'pastor' && pastorType) {
      return `${name} - ${pastorType}`;
  }
  if (typeof role === 'string' && role.includes('Pastor')) {
    return `${name} - ${formatPastorRole(role)}`;
  }
  return name;
};
