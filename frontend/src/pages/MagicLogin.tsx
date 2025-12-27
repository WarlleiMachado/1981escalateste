
import React, { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabaseClient';

const MagicLogin: React.FC = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const token = searchParams.get('token');
    const code = searchParams.get('code');
    const type = searchParams.get('type');

    useEffect(() => {
        const doExchange = async () => {
            try {
                if (code) {
                    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
                    if (error || !data.session) throw (error || new Error('Sem sessão'));
                    const u = data.user;
                    const appUser = { id: u.id, name: u.user_metadata?.name || u.email, email: u.email, role: 'visitor' };
                    localStorage.setItem('user', JSON.stringify(appUser));
                    localStorage.setItem('token', data.session.access_token);
                    toast.success('Login automático realizado com sucesso!');
                    setTimeout(() => navigate('/'), 800);
                    return;
                }

                if (token) {
                    // Compat: backend magic-link legado
                    const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/api/auth/magic-login`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ token })
                    });
                    const data = await res.json();
                    if (!res.ok) throw new Error(data.error || 'Falha ao validar link');
                    localStorage.setItem('user', JSON.stringify(data.user));
                    localStorage.setItem('token', data.token);
                    toast.success('Login automático realizado com sucesso!');
                    setTimeout(() => navigate('/'), 800);
                    return;
                }

                toast.error('Link inválido ou expirado');
                navigate('/login');
            } catch (err) {
                console.error('Magic Login Error:', err);
                toast.error('Erro ao validar link');
                navigate('/login');
            }
        };

        doExchange();
    }, [token, navigate]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
            <h2 className="text-xl font-semibold">Validando seu acesso...</h2>
            <p className="text-muted-foreground">Por favor, aguarde.</p>
        </div>
    );
};

export default MagicLogin;
