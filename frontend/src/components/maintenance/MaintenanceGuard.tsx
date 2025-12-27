import React from 'react';
import { useLocation } from 'react-router-dom';
import { useMaintenance } from '../../contexts/MaintenanceContext';
import { useApp } from '@/contexts/AppContext';
import MaintenanceOverlay from './MaintenanceOverlay';

interface MaintenanceGuardProps {
    children: React.ReactNode;
}

const MaintenanceGuard: React.FC<MaintenanceGuardProps> = ({ children }) => {
    const { config, isLoading } = useMaintenance();
    const { user } = useApp();
    const location = useLocation();

    // Fallback: Check localStorage directly if user context is missing
    // This ensures that even if Context hasn't synced yet, we don't block valid users
    let currentUser = user;
    if (!currentUser) {
        try {
            const storedUser = localStorage.getItem('user');
            if (storedUser) {
                currentUser = JSON.parse(storedUser);
            }
        } catch (e) {
            console.error('Failed to parse user from localStorage', e);
        }
    }

    // 1. Secret Backdoor Route - ALWAYS ALLOWED
    // This allows access to Login page even when everything else is blocked
    const normalizedPath = location.pathname.endsWith('/') ? location.pathname.slice(0, -1) : location.pathname;
    if (normalizedPath === '/acessoautenticadorprivado') {
        return <>{children}</>;
    }

    // 2. Privileged Users - ALWAYS ALLOWED (Dev, Admin, Pastor)
    // Using currentUser (from Context or LocalStorage)
    const isPrivilegedUser = currentUser && ['dev', 'admin', 'pastor'].includes(currentUser.role);
    if (isPrivilegedUser) {
        return <>{children}</>;
    }

    // Allow if maintenance is disabled
    if (!config.isActive) {
        return <>{children}</>;
    }

    // If loading, show nothing or spinner. 
    if (isLoading) {
        return <div className="h-screen w-screen bg-background flex items-center justify-center">Carregando...</div>;
    }

    // Handle Redirect Mode
    if (config.useRedirect && config.redirectUrl) {
        window.location.href = config.redirectUrl;
        return null;
    }

    // Show Maintenance Overlay
    return <MaintenanceOverlay />;
};

export default MaintenanceGuard;
