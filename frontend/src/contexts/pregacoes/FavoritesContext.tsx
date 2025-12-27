import React, { createContext, useState, useEffect, ReactNode } from 'react';

interface FavoritesContextType {
    favoriteIds: string[];
    addFavorite: (id: string) => void;
    removeFavorite: (id: string) => void;
    clearFavorites: () => void;
}

export const FavoritesContext = createContext<FavoritesContextType>({
    favoriteIds: [],
    addFavorite: () => { },
    removeFavorite: () => { },
    clearFavorites: () => { },
});

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
    const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
        try {
            const item = window.localStorage.getItem('pregacoes-favorites');
            return item ? JSON.parse(item) : [];
        } catch (error) {
            console.error("Failed to parse favorites from localStorage", error);
            return [];
        }
    });

    useEffect(() => {
        try {
            window.localStorage.setItem('pregacoes-favorites', JSON.stringify(favoriteIds));
        } catch (error) {
            console.error("Failed to save favorites to localStorage", error);
        }
    }, [favoriteIds]);

    const addFavorite = (id: string) => {
        setFavoriteIds((prev) => [...prev, id]);
    };

    const removeFavorite = (id: string) => {
        setFavoriteIds((prev) => prev.filter((favId) => favId !== id));
    };

    const clearFavorites = () => {
        setFavoriteIds([]);
    };

    return (
        <FavoritesContext.Provider value={{ favoriteIds, addFavorite, removeFavorite, clearFavorites }}>
            {children}
        </FavoritesContext.Provider>
    );
};
