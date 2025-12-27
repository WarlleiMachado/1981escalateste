import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, FileText, Globe, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MainLayout } from '@/components/layout/MainLayout';

const TermsOfUse: React.FC = () => {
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
                        <h1 className="text-4xl font-bold text-foreground mb-4">Termos de Uso</h1>
                        <p className="text-lg text-muted-foreground">
                            Última atualização: {new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="bg-card rounded-2xl border border-border p-8 md:p-12 shadow-sm space-y-10"
                    >
                        {/* Section 1 */}
                        <section className="space-y-4">
                            <div className="flex items-center gap-3 text-primary">
                                <div className="p-2 rounded-lg bg-primary/10">
                                    <Shield className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-bold text-foreground">1. Regras de Uso</h2>
                            </div>
                            <div className="pl-0 md:pl-14 space-y-3 text-muted-foreground leading-relaxed">
                                <p>Ao utilizar o aplicativo da Igreja Fonte de Vida, você concorda em seguir estas diretrizes:</p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li>Respeitar os princípios e valores da comunidade cristã.</li>
                                    <li>Não publicar conteúdo ofensivo, difamatório ou ilegal.</li>
                                    <li>Manter a confidencialidade das suas credenciais de acesso.</li>
                                    <li>Utilizar a plataforma apenas para os fins propostos (espiritualidade, organização e comunhão).</li>
                                </ul>
                            </div>
                        </section>

                        {/* Section 2 */}
                        <section className="space-y-4">
                            <div className="flex items-center gap-3 text-primary">
                                <div className="p-2 rounded-lg bg-primary/10">
                                    <Globe className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-bold text-foreground">2. Responsabilidades</h2>
                            </div>
                            <div className="pl-0 md:pl-14 space-y-3 text-muted-foreground leading-relaxed">
                                <p>
                                    O usuário é o único responsável por todo o conteúdo que criar, transmitir ou exibir ao usar o aplicativo.
                                    Embora nos esforcemos para manter o serviço seguro e disponível:
                                </p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li>Não garantimos que o serviço será ininterrupto ou livre de erros.</li>
                                    <li>Reservamo-nos o direito de suspender contas que violem estes termos.</li>
                                    <li>Links para sites de terceiros são fornecidos por conveniência e não implicam endosso.</li>
                                </ul>
                            </div>
                        </section>

                        {/* Section 3 */}
                        <section className="space-y-4">
                            <div className="flex items-center gap-3 text-primary">
                                <div className="p-2 rounded-lg bg-primary/10">
                                    <FileText className="w-6 h-6" />
                                </div>
                                <h2 className="text-2xl font-bold text-foreground">3. Direitos Autorais</h2>
                            </div>
                            <div className="pl-0 md:pl-14 space-y-3 text-muted-foreground leading-relaxed">
                                <p>
                                    Todo o design, textos, gráficos e interfaces do aplicativo são propriedade da Igreja Fonte de Vida ou de seus licenciadores.
                                    O conteúdo que você posta permanece de sua propriedade, mas você nos concede uma licença para exibi-lo no aplicativo.
                                </p>
                            </div>
                        </section>

                        <div className="pt-8 border-t border-border flex flex-col sm:flex-row gap-4 justify-between items-center text-sm text-muted-foreground">
                            <p>Dúvidas? Entre em contato com a secretaria.</p>
                            <div className="flex gap-4">
                                <Link to="/privacidade" className="text-primary hover:underline font-medium">Política de Privacidade</Link>
                                <Link to="/cookies" className="text-primary hover:underline font-medium">Política de Cookies</Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </MainLayout>
    );
};

export default TermsOfUse;
