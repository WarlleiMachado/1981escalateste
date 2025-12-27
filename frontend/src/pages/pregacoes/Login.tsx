import React, { useState } from 'react';
import { useAuth } from '@/contexts/pregacoes/AuthContext';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const { login, user } = useAuth();
    const navigate = useNavigate();

    // Redirect if already logged in
    if (user) {
        navigate('/pregacoes');
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            login(email);
            toast.success(`Bem-vindo, ${email}!`);
            navigate('/pregacoes');
        } else {
            toast.error('Por favor, digite seu e-mail.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[80vh] bg-background">
            <div className="w-full max-w-md p-8 space-y-8 bg-card rounded-xl shadow-2xl border border-border">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-brand tracking-wider">PREGAÇÕES</h1>
                    <h2 className="mt-6 text-3xl font-bold text-foreground">Entrar na sua conta</h2>
                    <p className="mt-2 text-sm text-muted-foreground">
                        Acesse seus favoritos e histórico
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="rounded-md shadow-sm -space-y-px">
                        <div>
                            <label htmlFor="email-address" className="sr-only">Endereço de E-mail</label>
                            <input
                                id="email-address"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-brand focus:border-brand focus:z-10 sm:text-sm"
                                placeholder="Endereço de E-mail"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-brand hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand"
                        >
                            Entrar
                        </button>
                    </div>

                    <div className="text-center mt-4 text-xs text-muted-foreground">
                        <p>Simulação de login. Qualquer e-mail funciona.</p>
                        <p>Para admin use: <code className="bg-muted px-1 rounded">machado.warllei@gmail.com</code></p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
