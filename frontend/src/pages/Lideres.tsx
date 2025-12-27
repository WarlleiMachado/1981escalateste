import React from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Shield, Lock } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

export default function Lideres() {
    // Assuming 'isAuthenticated' or 'user' is available in AppContext. 
    // If not, we'll check how auth is handled. For now assuming non-authenticated state leads to "Solicitar Acesso".
    // Let's assume there's a user object.
    const { user } = useApp();
    const navigate = useNavigate();

    const isAuthenticated = !!user;

    if (!isAuthenticated) {
        return (
            <MainLayout>
                <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
                    <div className="bg-primary/10 p-6 rounded-full mb-6">
                        <Lock className="w-16 h-16 text-primary" />
                    </div>
                    <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Área de Líderes</h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mb-8">
                        Este é um espaço exclusivo para gestão e acompanhamento dos ministérios.
                        Se você é um líder e ainda não tem acesso, solicite agora mesmo.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button size="lg" onClick={() => navigate('/login')} variant="outline">
                            Já tenho conta (Login)
                        </Button>
                        <Button size="lg" onClick={() => navigate('/solicitar-acesso')}>
                            Solicitar Acesso
                        </Button>
                    </div>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className="container py-8 px-4">
                <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 bg-primary/10 rounded-lg">
                        <Shield className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold">Painel do Líder</h1>
                        <p className="text-muted-foreground">Bem-vindo, {user?.name || 'Líder'}</p>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {/* Placeholder for Leader Dashboard content */}
                    <div className="p-6 border rounded-lg bg-card shadow-sm">
                        <h3 className="font-semibold mb-2">Meus Membros</h3>
                        <p className="text-sm text-muted-foreground">Gerencie os membros do seu ministério.</p>
                    </div>
                    <div className="p-6 border rounded-lg bg-card shadow-sm">
                        <h3 className="font-semibold mb-2">Escalas</h3>
                        <p className="text-sm text-muted-foreground">Visualize e edite as escalas de voluntários.</p>
                    </div>
                    <div className="p-6 border rounded-lg bg-card shadow-sm">
                        <h3 className="font-semibold mb-2">Relatórios</h3>
                        <p className="text-sm text-muted-foreground">Acompanhe o desempenho e presença.</p>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
