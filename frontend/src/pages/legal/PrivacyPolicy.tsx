import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Lock, Eye, Database, Server } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/MainLayout';

const PrivacyPolicy: React.FC = () => {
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
                        <h1 className="text-4xl font-bold text-foreground mb-4">Política de Privacidade</h1>
                        <p className="text-lg text-muted-foreground">
                            Saiba como tratamos seus dados pessoais. Última atualização: {new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="bg-card rounded-2xl border border-border p-8 md:p-12 shadow-sm space-y-10"
                    >
                        <div className="bg-secondary/50 p-6 rounded-xl border border-secondary">
                            <p className="text-foreground leading-relaxed">
                                A sua privacidade é fundamental para nós. Esta política descreve de forma transparente quais dados coletamos,
                                como os utilizamos para melhorar sua experiência na comunidade e como protegemos essas informações.
                            </p>
                        </div>

                        {/* Section 1 */}
                        <section className="space-y-4">
                            <div className="flex items-center gap-3 text-primary">
                                <div className="p-2 rounded-lg bg-primary/10">
                                    <Database className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-bold text-foreground">1. Dados que Coletamos</h2>
                            </div>
                            <div className="pl-0 md:pl-14 grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-background p-4 rounded-lg border border-border">
                                    <h3 className="font-semibold text-foreground mb-2">Dados de Identificação</h3>
                                    <p className="text-sm text-muted-foreground">Nome completo, e-mail, telefone, data de nascimento e endereço.</p>
                                </div>
                                <div className="bg-background p-4 rounded-lg border border-border">
                                    <h3 className="font-semibold text-foreground mb-2">Dados Eclesiásticos</h3>
                                    <p className="text-sm text-muted-foreground">Seu papel na igreja (membro, líder, pastor), ministérios que participa e histórico de atividades.</p>
                                </div>
                                <div className="bg-background p-4 rounded-lg border border-border">
                                    <h3 className="font-semibold text-foreground mb-2">Dados Técnicos</h3>
                                    <p className="text-sm text-muted-foreground">Logs de acesso, tipo de dispositivo e endereço IP para segurança e auditoria.</p>
                                </div>
                            </div>
                        </section>

                        {/* Section 2 */}
                        <section className="space-y-4">
                            <div className="flex items-center gap-3 text-primary">
                                <div className="p-2 rounded-lg bg-primary/10">
                                    <Eye className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-bold text-foreground">2. Uso das Informações</h2>
                            </div>
                            <div className="pl-0 md:pl-14 space-y-3 text-muted-foreground leading-relaxed">
                                <ul className="list-disc pl-5 space-y-2">
                                    <li>Gerenciar seu cadastro e acesso aos sistemas da igreja.</li>
                                    <li>Facilitar a comunicação entre líderes e membros.</li>
                                    <li>Organizar escalas de voluntariado e eventos.</li>
                                    <li>Garantir a segurança da plataforma e prevenir fraudes.</li>
                                </ul>
                            </div>
                        </section>

                        {/* Section 3 */}
                        <section className="space-y-4">
                            <div className="flex items-center gap-3 text-primary">
                                <div className="p-2 rounded-lg bg-primary/10">
                                    <Server className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-bold text-foreground">3. Compartilhamento e Segurança</h2>
                            </div>
                            <div className="pl-0 md:pl-14 space-y-3 text-muted-foreground leading-relaxed">
                                <p>
                                    Não vendemos seus dados. Compartilhamos informações apenas com serviços essenciais de infraestrutura (como provedores de nuvem e autenticação)
                                    ou quando exigido por lei. Utilizamos criptografia e controles de acesso rigorosos para proteger seus dados.
                                </p>
                            </div>
                        </section>

                        {/* Section 4 */}
                        <section className="space-y-4">
                            <div className="flex items-center gap-3 text-primary">
                                <div className="p-2 rounded-lg bg-primary/10">
                                    <Lock className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-bold text-foreground">4. Seus Direitos</h2>
                            </div>
                            <div className="pl-0 md:pl-14 space-y-3 text-muted-foreground leading-relaxed">
                                <p>
                                    Você tem o direito de solicitar o acesso, correção ou exclusão dos seus dados pessoais a qualquer momento.
                                    Para isso, entre em contato com a secretaria da igreja ou utilize as ferramentas de perfil no aplicativo.
                                </p>
                            </div>
                        </section>

                        <div className="pt-8 border-t border-border flex flex-col sm:flex-row gap-4 justify-between items-center text-sm text-muted-foreground">
                            <p>DPO/Encarregado de Dados: secretaria@fontedevida.com.br</p>
                            <div className="flex gap-4">
                                <Link to="/termos" className="text-primary hover:underline font-medium">Termos de Uso</Link>
                                <Link to="/cookies" className="text-primary hover:underline font-medium">Política de Cookies</Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </MainLayout>
    );
};

export default PrivacyPolicy;
