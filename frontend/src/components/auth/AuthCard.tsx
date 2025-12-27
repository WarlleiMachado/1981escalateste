import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
// Supabase only auth (email/password and magic link)
import { supabase } from '@/lib/supabaseClient';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { Mail, ArrowRight, Loader2, ShieldCheck, UserPlus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useApp } from '@/contexts/AppContext';

interface AuthCardProps {
    title?: string;
    description?: string;
    redirectTo?: string;
    showLeaderRequest?: boolean;
}

export const AuthCard: React.FC<AuthCardProps> = ({ 
    title, 
    description = "Entre com sua conta para continuar",
    redirectTo,
    showLeaderRequest = true
}) => {
    const navigate = useNavigate();
    const { churchConfig } = useApp();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [mode, setMode] = useState<'login'|'signup'|'reset'>('login');
    const [isLoading, setIsLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);

    // Use configured title if not provided, fallback to default
    const displayTitle = title || churchConfig.loginMessage || "Bem-vindo";


    // Google removido: apenas Supabase

    const handleMagicLink = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) {
            toast.warning('Por favor, digite seu email.');
            return;
        }

        setIsLoading(true);
        try {
            const redirectTo = `${window.location.origin}/magic-login`;
            const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo } });
            if (error) throw error;
            toast.success('Link de acesso enviado! Verifique seu email.');
            setEmail('');
        } catch (error) {
            console.error('Magic Link Error:', error);
            toast.error(error instanceof Error ? error.message : 'Erro ao enviar link');
        } finally {
            setIsLoading(false);
        }
    };

    const handlePasswordLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) {
            toast.warning('Informe email e senha.');
            return;
        }
        setIsLoading(true);
        try {
            const { data, error } = await supabase.auth.signInWithPassword({ email, password });
            if (error || !data.session) throw (error || new Error('Sem sessão'));
            const supaUser = data.user;
            const session = data.session;
            const appUser = { id: supaUser.id, name: supaUser.user_metadata?.name || supaUser.email, email: supaUser.email, role: 'visitor' };
            loginUser({ user: appUser, token: session.access_token });
        } catch (error) {
            console.error('Password Login Error:', error);
            toast.error(error instanceof Error ? error.message : 'Erro ao entrar');
        } finally {
            setIsLoading(false);
        }
    };

    const loginUser = (data: any) => {
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('token', data.token);
        
        toast.success(`Bem-vindo, ${data.user.name.split(' ')[0]}!`);

        // Check user role and redirect
        setTimeout(() => {
            if (redirectTo) {
                window.location.href = redirectTo;
                return;
            }

            const role = data.user.role;
            if (role === 'dev') window.location.href = '/painel-dev';
            else if (role === 'admin') window.location.href = '/admin';
            else if (role === 'pastor') window.location.href = '/painel-pastoral';
            else if (role === 'leader') window.location.href = '/lideres';
            else window.location.href = '/';
        }, 800);
    };

    const oauthLogin = async (provider: 'google'|'facebook'|'github') => {
        try {
            await supabase.auth.signInWithOAuth({ provider, options: { redirectTo: `${window.location.origin}/magic-login` } });
        } catch (e) {
            toast.error('Falha ao iniciar provedor');
        }
    };

    const signUp = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) { toast.warning('Informe email e senha'); return; }
        if (password !== confirm) { toast.warning('As senhas não coincidem'); return; }
        setIsLoading(true);
        try {
            const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/magic-login` } });
            if (error) throw error;
            toast.success('Cadastro criado! Confirme pelo email para entrar.');
            setEmail(''); setPassword(''); setConfirm(''); setMode('login');
        } catch (err) {
            toast.error(err instanceof Error ? err.message : 'Erro ao cadastrar');
        } finally {
            setIsLoading(false);
        }
    };

    const resetPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) { toast.warning('Informe seu email'); return; }
        setIsLoading(true);
        try {
            const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/update-password` });
            if (error) throw error;
            toast.success('Email de recuperação enviado!');
            setEmail(''); setMode('login');
        } catch (err) {
            toast.error(err instanceof Error ? err.message : 'Erro ao enviar recuperação');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card className="w-full max-w-md mx-auto shadow-lg border-muted/40">
            <CardHeader className="space-y-1 text-center pb-8">
                <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <ShieldCheck className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl font-bold tracking-tight">{displayTitle}</CardTitle>
                <CardDescription className="text-base">{description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-2">
                        <Button variant="secondary" className="w-full" onClick={() => oauthLogin('google')}>Google</Button>
                        <Button variant="secondary" className="w-full" onClick={() => oauthLogin('facebook')}>Facebook</Button>
                        <Button variant="secondary" className="w-full" onClick={() => oauthLogin('github')}>GitHub</Button>
                    </div>
                    
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-card px-2 text-muted-foreground">Ou entre com Email</span>
                        </div>
                    </div>

                    {mode==='login' && (
                    <form onSubmit={handlePasswordLogin} className="space-y-4">
                        <div className="space-y-2">
                            <Input
                                type="email"
                                placeholder="seu@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={isLoading || isGoogleLoading}
                                className="h-11"
                            />
                            <Input
                                type="password"
                                placeholder="Senha"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={isLoading || isGoogleLoading}
                                className="h-11"
                            />
                        </div>
                        <Button 
                            type="submit" 
                            className="w-full h-11" 
                            disabled={isLoading || isGoogleLoading || !email || !password}
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Entrando...
                                </>
                            ) : (
                                <>
                                    <Mail className="mr-2 h-4 w-4" />
                                    Entrar
                                </>
                            )}
                        </Button>
                        <div className="flex justify-between text-sm">
                          <button className="text-primary" type="button" onClick={()=>setMode('signup')}>Criar conta</button>
                          <button className="text-primary" type="button" onClick={()=>setMode('reset')}>Esqueci minha senha</button>
                        </div>
                    </form>
                    )}

                    {mode==='reset' && (
                    <form onSubmit={resetPassword} className="space-y-4">
                        <div className="space-y-2">
                            <Input
                                type="email"
                                placeholder="seu@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={isLoading || isGoogleLoading}
                                className="h-11"
                            />
                        </div>
                        <Button 
                            type="submit" 
                            className="w-full h-11" 
                            disabled={isLoading || isGoogleLoading || !email}
                            variant="outline"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Enviando recuperação...
                                </>
                            ) : (
                                <>
                                    <Mail className="mr-2 h-4 w-4" />
                                    Receber recuperação por Email
                                </>
                            )}
                        </Button>
                        <div className="text-sm">
                          <button className="text-primary" type="button" onClick={()=>setMode('login')}>Voltar ao login</button>
                        </div>
                    </form>
                    )}

                    {mode==='signup' && (
                    <form onSubmit={signUp} className="space-y-4">
                        <div className="space-y-2">
                            <Input type="email" placeholder="seu@email.com" value={email} onChange={(e)=>setEmail(e.target.value)} className="h-11" />
                            <Input type="password" placeholder="Senha" value={password} onChange={(e)=>setPassword(e.target.value)} className="h-11" />
                            <Input type="password" placeholder="Confirmar senha" value={confirm} onChange={(e)=>setConfirm(e.target.value)} className="h-11" />
                        </div>
                        <Button type="submit" className="w-full h-11" disabled={isLoading || !email || !password || !confirm}>
                            {isLoading ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" />Criando...</>) : (<>Cadastrar</>)}
                        </Button>
                        <div className="text-sm">
                          <button className="text-primary" type="button" onClick={()=>setMode('login')}>Já tenho conta</button>
                        </div>
                    </form>
                    )}
                </div>
            </CardContent>
            
            {showLeaderRequest && (
                <CardFooter className="flex flex-col gap-4 border-t pt-6 bg-muted/5">
                    <div className="flex items-center justify-between w-full text-sm">
                        <span className="text-muted-foreground">Você é Líder?</span>
                        <Button 
                            variant="link" 
                            className="p-0 h-auto font-semibold text-primary"
                            onClick={() => navigate('/solicitar-acesso')}
                        >
                            Solicitar Acesso como Líder
                            <ArrowRight className="ml-1 w-3 h-3" />
                        </Button>
                    </div>
                </CardFooter>
            )}
        </Card>
    );
};
