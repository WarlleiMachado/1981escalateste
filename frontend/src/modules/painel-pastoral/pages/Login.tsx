import React from 'react';
import { AuthCard } from '@/components/auth/AuthCard';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-muted/20 flex flex-col">
            <div className="p-4">
                <Button variant="ghost" onClick={() => navigate('/')} className="gap-2">
                    <ArrowLeft className="w-4 h-4" />
                    Voltar para Home
                </Button>
            </div>
            
            <div className="flex-1 flex items-center justify-center p-4">
                <AuthCard 
                    title="Painel Pastoral" 
                    description="Acesso restrito a pastores e líderes"
                    redirectTo="/painel-pastoral"
                />
            </div>
        </div>
    );
};

export default Login;
