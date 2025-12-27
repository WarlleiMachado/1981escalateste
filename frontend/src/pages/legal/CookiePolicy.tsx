import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Cookie, Settings, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/MainLayout';

const CookiePolicy: React.FC = () => {
    return (
        <MainLayout>
            <div className="min-h-[80vh] bg-background py-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="mb-8"
                    >
                        <Link to="/">
                            <Button variant="ghost" className="pl-0 hover:pl-2 transition-all gap-2 text-muted-foreground mb-4">
                                <ArrowLeft className="w-4 h-4" />
                                Voltar para o Início
                            </Button>
                        </Link>
                        <div className="flex items-center gap-3 mb-4">
                            <span className="text-4xl">🍪</span>
                            <h1 className="text-4xl font-bold text-foreground">Política de Cookies</h1>
                        </div>
                        <p className="text-lg text-muted-foreground">
                            Transparência sobre como usamos tecnologias de rastreamento.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="bg-card rounded-2xl border border-border p-8 md:p-12 shadow-sm space-y-10"
                    >

                        {/* Intro */}
                        <div className="prose prose-neutral dark:prose-invert max-w-none">
                            <p className="text-lg leading-relaxed text-muted-foreground">
                                Cookies são pequenos arquivos de texto armazenados no seu dispositivo quando você visita nosso site.
                                Eles servem para lembrar suas preferências, manter você conectado e nos ajudar a entender como a plataforma é utilizada.
                            </p>
                        </div>

                        {/* Types of Cookies */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-secondary/30 p-6 rounded-xl border border-border hover:border-primary/30 transition-colors">
                                <div className="p-3 bg-background rounded-lg mb-4 inline-block shadow-sm">
                                    <CheckCircle className="w-6 h-6 text-green-500" />
                                </div>
                                <h3 className="text-lg font-bold text-foreground mb-2">Necessários</h3>
                                <p className="text-sm text-muted-foreground">
                                    Essenciais para o site funcionar. Incluem login, segurança e preferências básicas. Não podem ser desligados.
                                </p>
                            </div>

                            <div className="bg-secondary/30 p-6 rounded-xl border border-border hover:border-primary/30 transition-colors">
                                <div className="p-3 bg-background rounded-lg mb-4 inline-block shadow-sm">
                                    <Settings className="w-6 h-6 text-blue-500" />
                                </div>
                                <h3 className="text-lg font-bold text-foreground mb-2">Desempenho</h3>
                                <p className="text-sm text-muted-foreground">
                                    Nos ajudam a contar visitas e fontes de tráfego para medir e melhorar a performance do site.
                                </p>
                            </div>

                            <div className="bg-secondary/30 p-6 rounded-xl border border-border hover:border-primary/30 transition-colors">
                                <div className="p-3 bg-background rounded-lg mb-4 inline-block shadow-sm">
                                    <Cookie className="w-6 h-6 text-amber-500" />
                                </div>
                                <h3 className="text-lg font-bold text-foreground mb-2">Funcionais</h3>
                                <p className="text-sm text-muted-foreground">
                                    Permitem funcionalidades aprimoradas e personalização, como lembrar seu nome de usuário.
                                </p>
                            </div>
                        </div>

                        {/* Management */}
                        <section className="bg-primary/5 rounded-xl p-8 text-center space-y-6 border border-primary/10">
                            <h2 className="text-2xl font-bold text-foreground">Gerencie suas Preferências</h2>
                            <p className="text-muted-foreground max-w-2xl mx-auto">
                                Você pode alterar suas escolhas de cookies a qualquer momento clicando no botão abaixo.
                                Isso abrirá novamente o banner de consentimento.
                            </p>
                            <Button
                                size="lg"
                                onClick={() => window.dispatchEvent(new Event('open-cookie-consent'))}
                                className="font-semibold shadow-glow"
                            >
                                <Settings className="w-4 h-4 mr-2" />
                                Configurar Cookies
                            </Button>
                        </section>

                        <div className="pt-8 border-t border-border flex flex-col sm:flex-row gap-4 justify-between items-center text-sm text-muted-foreground">
                            <p>Última atualização: {new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}</p>
                            <div className="flex gap-4">
                                <Link to="/termos" className="text-primary hover:underline font-medium">Termos de Uso</Link>
                                <Link to="/privacidade" className="text-primary hover:underline font-medium">Política de Privacidade</Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </MainLayout>
    );
};

export default CookiePolicy;
