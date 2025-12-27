import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, CheckCircle, User, Mail, Phone, Users } from 'lucide-react';
import { getMinistries, createLeaderRequest } from '../services/apiService';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/MainLayout';
import { useApp } from '@/contexts/AppContext';

const RequestAccessPage: React.FC = () => {
    const navigate = useNavigate();
    const { churchConfig } = useApp();
    const [ministries, setMinistries] = useState<any[]>([]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        ministry: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        getMinistries().then(setMinistries).catch(console.error);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await createLeaderRequest(formData);
            setIsSubmitted(true);
        } catch (error) {
            console.error('Failed to submit', error);
            alert('Erro ao enviar solicitação.');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Dynamic style for primary color
    const primaryStyle = {
        '--primary': churchConfig.primaryColor,
        '--primary-foreground': '#ffffff', // Assuming white text on primary
    } as React.CSSProperties;

    if (isSubmitted) {
        return (
            <MainLayout>
                <div className="min-h-[80vh] flex items-center justify-center py-12 px-4" style={primaryStyle}>
                    <div className="max-w-md w-full text-center bg-card p-8 rounded-xl border shadow-lg animate-in fade-in zoom-in duration-500">
                        <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                            <CheckCircle className="h-10 w-10 text-green-600" />
                        </div>
                        <h2 className="text-3xl font-bold text-foreground mb-3">Solicitação Enviada!</h2>
                        <p className="text-muted-foreground leading-relaxed mb-8">
                            Sua solicitação de acesso foi enviada para a secretaria com sucesso.
                            <br /><br />
                            Por gentileza, aguarde a aprovação. Você será notificado assim que seu acesso for liberado.
                        </p>
                        <Button 
                            onClick={() => navigate('/login')} 
                            className="w-full h-12 text-lg font-medium transition-all hover:scale-[1.02]"
                            style={{ backgroundColor: churchConfig.primaryColor }}
                        >
                            Voltar para o Login
                        </Button>
                    </div>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className="min-h-screen py-12 bg-muted/30" style={primaryStyle}>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-8 animate-in slide-in-from-left duration-500">
                        <Link 
                            to="/login" 
                            className="inline-flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors mb-6 group"
                        >
                            <div className="p-2 rounded-full bg-background border group-hover:border-primary/50 transition-colors">
                                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                            </div>
                            <span className="font-medium">Voltar para o Login</span>
                        </Link>
                        <h1 className="text-4xl font-bold text-foreground tracking-tight mb-2">Solicitar Acesso de Líder</h1>
                        <p className="text-lg text-muted-foreground">Junte-se à equipe de liderança e tenha acesso às ferramentas administrativas.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 items-start">
                        {/* Info Card */}
                        <div className="md:col-span-1 space-y-6 animate-in slide-in-from-bottom duration-500 delay-100">
                            <div className="bg-card rounded-xl border p-6 shadow-sm">
                                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                                    <span className="w-1 h-6 rounded-full" style={{ backgroundColor: churchConfig.primaryColor }}></span>
                                    Informações Importantes
                                </h3>
                                <div className="space-y-4 text-sm text-muted-foreground">
                                    <p>
                                        O acesso à área administrativa é restrito a líderes, pastores e editores autorizados.
                                    </p>
                                    <p>
                                        Após o envio, sua solicitação passará por uma análise da secretaria da igreja.
                                    </p>
                                    <div className="p-3 bg-muted rounded-lg border border-border/50">
                                        <p className="font-medium text-foreground text-xs uppercase tracking-wider mb-1">Dica</p>
                                        <p>Mantenha seu cadastro atualizado para facilitar a comunicação.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form Card */}
                        <div className="md:col-span-2 animate-in slide-in-from-bottom duration-500 delay-200">
                            <div className="bg-card rounded-xl border p-8 shadow-lg">
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="space-y-4">
                                        <div>
                                            <label htmlFor="name" className="text-sm font-medium text-foreground mb-1.5 block">Nome Completo</label>
                                            <div className="relative">
                                                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                                <input
                                                    type="text"
                                                    id="name"
                                                    required
                                                    value={formData.name}
                                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                                    className="w-full pl-10 pr-4 py-2.5 border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:border-transparent transition-all"
                                                    style={{ '--tw-ring-color': churchConfig.primaryColor } as React.CSSProperties}
                                                    placeholder="Seu nome completo"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label htmlFor="email" className="text-sm font-medium text-foreground mb-1.5 block">E-mail</label>
                                            <div className="relative">
                                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                                <input
                                                    type="email"
                                                    id="email"
                                                    required
                                                    value={formData.email}
                                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                                    className="w-full pl-10 pr-4 py-2.5 border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:border-transparent transition-all"
                                                    style={{ '--tw-ring-color': churchConfig.primaryColor } as React.CSSProperties}
                                                    placeholder="seu@email.com"
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <label htmlFor="phone" className="text-sm font-medium text-foreground mb-1.5 block">Telefone (WhatsApp)</label>
                                                <div className="relative">
                                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                                    <input
                                                        type="tel"
                                                        id="phone"
                                                        required
                                                        value={formData.phone}
                                                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                                        className="w-full pl-10 pr-4 py-2.5 border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:border-transparent transition-all"
                                                        style={{ '--tw-ring-color': churchConfig.primaryColor } as React.CSSProperties}
                                                        placeholder="(00) 00000-0000"
                                                    />
                                                </div>
                                            </div>

                                            <div>
                                                <label htmlFor="ministry" className="text-sm font-medium text-foreground mb-1.5 block">Ministério / Departamento</label>
                                                <div className="relative">
                                                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                                    <select
                                                        id="ministry"
                                                        required
                                                        value={formData.ministry}
                                                        onChange={e => setFormData({ ...formData, ministry: e.target.value })}
                                                        className="w-full pl-10 pr-4 py-2.5 border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:border-transparent transition-all appearance-none"
                                                        style={{ '--tw-ring-color': churchConfig.primaryColor } as React.CSSProperties}
                                                    >
                                                        <option value="">Selecione...</option>
                                                        {ministries.map((group: any) => (
                                                            <option key={group.id} value={group.name}>{group.name}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-4">
                                        <Button 
                                            type="submit" 
                                            disabled={isSubmitting} 
                                            className="w-full h-11 text-base font-medium shadow-md transition-all hover:scale-[1.01] active:scale-[0.99]"
                                            style={{ backgroundColor: churchConfig.primaryColor }}
                                        >
                                            <Send className="mr-2 h-4 w-4" />
                                            <span>{isSubmitting ? 'Enviando Solicitação...' : 'Enviar Solicitação de Acesso'}</span>
                                        </Button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default RequestAccessPage;
