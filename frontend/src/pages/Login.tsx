import React, { useEffect } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { AuthCard } from '@/components/auth/AuthCard';
import { useNavigate, useLocation } from 'react-router-dom';

const Login: React.FC = () => {
    const navigate = useNavigate();

    const location = useLocation();

    useEffect(() => {
        // If user is already logged in, redirect them to dashboard
        // EXCEPT if they are on the secret route (allow them to switch accounts)
        if (location.pathname === '/acessoautenticadorprivado') {
            return;
        }

        const user = localStorage.getItem('user');
        if (user) {
            try {
                const parsedUser = JSON.parse(user);
                // Redirect based on role
                if (parsedUser.role === 'dev') navigate('/painel-dev');
                else if (parsedUser.role === 'admin') navigate('/admin');
                else if (parsedUser.role === 'pastor') navigate('/painel-pastoral');
                else navigate('/');
            } catch (e) {
                // Invalid user data, clear it
                localStorage.removeItem('user');
                localStorage.removeItem('token');
            }
        }
    }, [navigate, location.pathname]);

    return (
        <MainLayout>
            <div className="flex items-center justify-center min-h-[80vh] px-4">
                <AuthCard
                    title="Bem-vindo ao Organize"
                    description="Entre com sua conta para acessar o sistema"
                />
            </div>
        </MainLayout>
    );
};

export default Login;
