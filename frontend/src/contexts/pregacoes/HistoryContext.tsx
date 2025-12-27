import React, { createContext, useState, useEffect, ReactNode, useContext } from 'react';

const MAX_HISTORY_ITEMS = 20;

export interface HistoryItem {
    videoId: string;
    progress: number; // in seconds
    totalDuration: number; // in seconds
    watchedAt: string; // ISO string
}

interface HistoryContextType {
    history: HistoryItem[];
    addOrUpdateHistory: (item: Omit<HistoryItem, 'watchedAt'>) => void;
    getHistoryItem: (videoId: string) => HistoryItem | undefined;
    clearHistory: () => void;
}

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

export const HistoryProvider = ({ children }: { children: ReactNode }) => {
    const [history, setHistory] = useState<HistoryItem[]>(() => {
        try {
            const item = window.localStorage.getItem('pregacoes-history');
            return item ? JSON.parse(item) : [];
        } catch (error) {
            console.error("Failed to parse history from localStorage", error);
            return [];
        }
    });

    useEffect(() => {
        try {
            window.localStorage.setItem('pregacoes-history', JSON.stringify(history));
        } catch (error) {
            console.error("Failed to save history to localStorage", error);
        }
    }, [history]);

    const addOrUpdateHistory = (item: Omit<HistoryItem, 'watchedAt'>) => {
        setHistory(prevHistory => {
            const now = new Date().toISOString();
            const existingIndex = prevHistory.findIndex(h => h.videoId === item.videoId);

            let newHistory = [...prevHistory];

            if (existingIndex > -1) {
                // Update existing item
                newHistory[existingIndex] = { ...item, watchedAt: now };
            } else {
                // Add new item
                newHistory.push({ ...item, watchedAt: now });
            }

            // Sort by most recently watched
            newHistory.sort((a, b) => new Date(b.watchedAt).getTime() - new Date(a.watchedAt).getTime());

            // Limit the number of items
            if (newHistory.length > MAX_HISTORY_ITEMS) {
                newHistory = newHistory.slice(0, MAX_HISTORY_ITEMS);
            }

            return newHistory;
        });
    };

    const getHistoryItem = (videoId: string): HistoryItem | undefined => {
        return history.find(item => item.videoId === videoId);
    };

    const clearHistory = () => {
        setHistory([]);
    };

    return (
        <HistoryContext.Provider value={{ history, addOrUpdateHistory, getHistoryItem, clearHistory }}>
            {children}
        </HistoryContext.Provider>
    );
};

export const useHistory = () => {
    const context = useContext(HistoryContext);
    if (context === undefined) {
        throw new Error('useHistory must be used within a HistoryProvider');
    }
    return context;
};
