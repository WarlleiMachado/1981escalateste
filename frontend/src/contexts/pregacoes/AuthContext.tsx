import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

interface AuthUser {
    email: string;
    isAdmin: boolean;
    avatarUrl: string | null;
}

interface AuthContextType {
    user: AuthUser | null;
    login: (email: string) => void;
    logout: () => void;
    updateAvatar: (url: string) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<AuthUser | null>(null);

    useEffect(() => {
        const storedEmail = localStorage.getItem('pregacoes-user-email'); // Renamed key to avoid conflict or keep unique
        const storedAvatar = localStorage.getItem('pregacoes-user-avatar');
        if (storedEmail) {
            setUser({
                email: storedEmail,
                isAdmin: storedEmail === 'machado.warllei@gmail.com',
                avatarUrl: storedAvatar,
            });
        }
    }, []);

    const login = (email: string) => {
        const isAdmin = email === 'machado.warllei@gmail.com';
        const storedAvatar = localStorage.getItem(`pregacoes-user-avatar-${email}`);
        const loggedInUser = { email, isAdmin, avatarUrl: storedAvatar };
        setUser(loggedInUser);
        localStorage.setItem('pregacoes-user-email', email);
        if (storedAvatar) localStorage.setItem('pregacoes-user-avatar', storedAvatar);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('pregacoes-user-email');
        localStorage.removeItem('pregacoes-user-avatar');
    };

    const updateAvatar = (url: string) => {
        if (user) {
            const updatedUser = { ...user, avatarUrl: url };
            setUser(updatedUser);
            localStorage.setItem('pregacoes-user-avatar', url);
            // Store avatar per-user
            localStorage.setItem(`pregacoes-user-avatar-${user.email}`, url);
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, updateAvatar }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
