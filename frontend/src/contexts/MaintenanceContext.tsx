import React, { createContext, useContext, ReactNode } from 'react';
import { MaintenanceConfig, defaultMaintenanceConfig } from '../types/maintenance';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

interface MaintenanceContextType {
    config: MaintenanceConfig;
    updateConfig: (config: Partial<MaintenanceConfig>) => Promise<void>;
    isLoading: boolean;
    refreshConfig: () => Promise<void>;
}

const MaintenanceContext = createContext<MaintenanceContextType | undefined>(undefined);

export const MaintenanceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const queryClient = useQueryClient();
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';
    const storageConfig = (() => {
        try {
            const raw = localStorage.getItem('maintenanceConfig');
            return raw ? JSON.parse(raw) as MaintenanceConfig : undefined;
        } catch {
            return undefined;
        }
    })();
    const migrate = (cfg: any): MaintenanceConfig => {
        const merged = { ...defaultMaintenanceConfig, ...cfg };
        if (!merged.countdown && (cfg?.showCountdown || cfg?.countdownDate || cfg?.countdownColor)) {
            merged.countdown = {
                enabled: !!cfg?.showCountdown,
                target: cfg?.countdownDate || '',
                color: cfg?.countdownColor || '#ffffff',
                labelColor: merged.messageColor || '#ffffff',
                style: 'blocks'
            };
        }
        delete (merged as any).showCountdown;
        delete (merged as any).countdownDate;
        delete (merged as any).countdownColor;
        return merged;
    };

    // Query for fetching settings
    const { data: config, isLoading, refetch } = useQuery({
        queryKey: ['maintenanceConfig'],
        queryFn: async () => {
            const response = await fetch(`${API_URL}/api/settings/maintenance`);
            if (!response.ok) throw new Error('Failed to fetch settings');
            const data = await response.json();
            const merged = migrate(data);
            try { localStorage.setItem('maintenanceConfig', JSON.stringify(merged)); } catch {}
            return merged;
        },
        initialData: storageConfig ? migrate(storageConfig) : defaultMaintenanceConfig,
        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: true,
        refetchOnReconnect: true,
        refetchOnMount: 'always',
        onSuccess: (data) => {
            try { localStorage.setItem('maintenanceConfig', JSON.stringify(data)); } catch {}
        }
    });

    // Mutation for updating settings
    const updateMutation = useMutation({
        mutationFn: async (newConfig: Partial<MaintenanceConfig>) => {
            const mergedConfig = migrate({ ...config, ...newConfig });
            const response = await fetch(`${API_URL}/api/settings/maintenance`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ maintenanceMode: mergedConfig }),
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || 'Failed to update settings');
            }
            
            return mergedConfig;
        },
        onSuccess: (newConfig) => {
            // Update cache immediately
            queryClient.setQueryData(['maintenanceConfig'], newConfig);
            // Force refetch to ensure synchronization
            queryClient.invalidateQueries({ queryKey: ['maintenanceConfig'] });
            try { localStorage.setItem('maintenanceConfig', JSON.stringify(newConfig)); } catch {}
        }
    });

    const updateConfig = async (newConfig: Partial<MaintenanceConfig>) => {
        await updateMutation.mutateAsync(newConfig);
    };

    React.useEffect(() => {
        const sse = new EventSource(`${API_URL}/api/settings/maintenance/stream`);
        sse.onmessage = (event) => {
            try {
                const payload = JSON.parse(event.data);
                const merged = migrate(payload);
                queryClient.setQueryData(['maintenanceConfig'], merged);
                try { localStorage.setItem('maintenanceConfig', JSON.stringify(merged)); } catch {}
            } catch {}
        };
        sse.onerror = () => {
            // Let the browser auto-reconnect; optionally we could close and recreate
        };
        return () => {
            sse.close();
        };
    }, [API_URL, queryClient]);

    return (
        <MaintenanceContext.Provider value={{ 
            config, 
            updateConfig, 
            isLoading, 
            refreshConfig: async () => { await refetch(); } 
        }}>
            {children}
        </MaintenanceContext.Provider>
    );
};

export const useMaintenance = () => {
    const context = useContext(MaintenanceContext);
    if (context === undefined) {
        throw new Error('useMaintenance must be used within a MaintenanceProvider');
    }
    return context;
};
