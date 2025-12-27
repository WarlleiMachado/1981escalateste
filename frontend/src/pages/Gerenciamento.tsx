import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useApp } from '@/contexts/AppContext';
import { useMaintenance } from '@/contexts/MaintenanceContext';
import { useToast } from '@/components/ui/use-toast';
import { cn } from '@/lib/utils';
import MaintenanceModeEditPage from '@/modules/painel-pastoral/pages/MaintenanceModeEditPage';
import {
    Settings, Palette, Bell, Shield,
    Church, Image, Save, AlertTriangle,
    RotateCcw, LayoutTemplate,
    Users, MessageSquare, LayoutGrid, FilePlus, Mic, Youtube,
    Menu, ChevronRight, Home, ArrowLeft, LayoutDashboard, CheckCircle2, XCircle
} from 'lucide-react';
import React from 'react';

export default function Gerenciamento() {
    const { tab } = useParams<{ tab: string }>();
    const navigate = useNavigate();
    const { churchConfig, updateChurchConfig, theme, toggleTheme } = useApp();
    const { config: maintenanceConfig } = useMaintenance();
    const { toast } = useToast();

    // Local state to manage form inputs before saving
    const [formData, setFormData] = useState(churchConfig);

    // Sync local state when churchConfig changes
    useEffect(() => {
        setFormData(churchConfig);
    }, [churchConfig]);

    const handleInputChange = (field: keyof typeof churchConfig, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleNestedChange = (parent: keyof typeof churchConfig, field: string, value: any) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        setFormData(prev => ({ ...prev, [parent]: { ...(prev[parent] as any), [field]: value } }));
    };

    const handleStatChange = (index: number, field: 'value' | 'label', value: string) => {
        setFormData(prev => {
            const newStats = [...prev.hero.stats];
            newStats[index] = { ...newStats[index], [field]: value };
            return {
                ...prev,
                hero: {
                    ...prev.hero,
                    stats: newStats
                }
            };
        });
    };

    const handleSave = () => {
        updateChurchConfig(formData);
        toast({
            title: "Configurações salvas",
            description: "As alterações foram aplicadas com sucesso.",
        });
    };

    const DEFAULT_PRIMARY_COLOR = '#778899';

    const menuGroups = [
        {
            title: "Geral",
            items: [
                { id: 'geral', label: 'Informações Básicas', icon: Settings, description: 'Dados da igreja e contatos' },
                { id: 'aparencia', label: 'Aparência', icon: Palette, description: 'Cores e tema do sistema' },
                { id: 'notificacoes', label: 'Notificações', icon: Bell, description: 'Alertas e avisos' },
                { id: 'seguranca', label: 'Segurança', icon: Shield, description: 'Senhas e acesso' },
            ]
        },
        {
            title: "Conteúdo",
            items: [
                { id: 'inicio', label: 'Home Config', icon: LayoutTemplate, description: 'Banner e layout da home' },
                { id: 'ministerios', label: 'Ministérios', icon: Users, description: 'Gestão de grupos' },
                { id: 'culto-blocos', label: 'Culto Blocos', icon: LayoutGrid, description: 'Estrutura dos cultos' },
                { id: 'curso-slide', label: 'Curso Slide', icon: Image, description: 'Slides para cursos' },
                { id: 'biblia-add', label: 'Versões Bíblia', icon: FilePlus, description: 'Adicionar versões' },
            ]
        },
        {
            title: "Mídia & Transmissão",
            items: [
                { id: 'voz', label: 'Voz Config', icon: Mic, description: 'Reconhecimento de voz' },
                { id: 'fonte-live', label: 'Fonte Live', icon: Youtube, description: 'Integração YouTube' },
                { id: 'midias', label: 'Mídias', icon: Image, description: 'Banco de imagens, vídeos e áudios' },
            ]
        },
        {
            title: "Comunicação",
            items: [
                { id: 'lider-chat', label: 'Líder Chat', icon: MessageSquare, description: 'Chat da liderança' },
            ]
        },
        {
            title: "Sistema",
            items: [
                { id: 'manutencao', label: 'Modo Manutenção', icon: AlertTriangle, className: 'text-amber-600', description: 'Bloqueio temporário do site' },
            ]
        }
    ];

    // Flatten items for dashboard view
    const allItems = menuGroups.flatMap(g => g.items);

    const renderSidebarContent = () => (
        <div className="py-4">
            <div className="px-6 mb-6 flex items-center gap-2 font-semibold text-lg text-primary cursor-pointer" onClick={() => navigate('/painel-dev')}>
                <Settings className="w-6 h-6" />
                <span>Painel Dev</span>
            </div>
            
            <div className="px-3 mb-4">
                 <Button
                    variant={!tab ? "secondary" : "ghost"}
                    className={cn("w-full justify-start gap-3 h-10", !tab && "bg-secondary font-medium")}
                    onClick={() => navigate('/painel-dev')}
                >
                    <LayoutDashboard className="w-4 h-4" />
                    Visão Geral
                </Button>
            </div>

            <div className="space-y-6 px-3">
                {menuGroups.map((group, idx) => (
                    <div key={idx}>
                        <h4 className="mb-2 px-2 text-xs font-semibold uppercase text-muted-foreground tracking-wider">
                            {group.title}
                        </h4>
                        <div className="space-y-1">
                            {group.items.map((item) => (
                                <Button
                                    key={item.id}
                                    variant={tab === item.id ? "secondary" : "ghost"}
                                    className={cn(
                                        "w-full justify-start gap-3 h-10", 
                                        tab === item.id && "bg-secondary font-medium",
                                        item.className
                                    )}
                                    onClick={() => navigate(`/painel-dev/${item.id}`)}
                                >
                                    <item.icon className="w-4 h-4" />
                                    {item.label}
                                </Button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    const renderDashboard = () => (
        <div className="p-6 md:p-8 space-y-8 animate-in fade-in duration-500">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Visão Geral</h2>
                <p className="text-muted-foreground mt-2">
                    Status do sistema e acesso rápido às configurações.
                </p>
            </div>
            
            {/* Status Widgets */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-l-4 border-l-amber-500">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Modo Manutenção</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                {maintenanceConfig.isActive ? (
                                    <CheckCircle2 className="w-5 h-5 text-amber-600" />
                                ) : (
                                    <XCircle className="w-5 h-5 text-muted-foreground" />
                                )}
                                <span className={cn("text-2xl font-bold", maintenanceConfig.isActive ? "text-amber-600" : "text-foreground")}>
                                    {maintenanceConfig.isActive ? 'Ativo' : 'Inativo'}
                                </span>
                            </div>
                            <Button variant="outline" size="sm" onClick={() => navigate('/painel-dev/manutencao')}>
                                Gerenciar
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-blue-500">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Tema do Sistema</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Palette className="w-5 h-5 text-blue-500" />
                                <span className="text-2xl font-bold capitalize">{theme}</span>
                            </div>
                            <Switch checked={theme === 'dark'} onCheckedChange={toggleTheme} />
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-green-500">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Igreja</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between">
                            <div className="truncate pr-4">
                                <span className="text-xl font-bold truncate block">{formData.name || 'Não configurado'}</span>
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => navigate('/painel-dev/geral')}>
                                <Settings className="w-4 h-4" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Separator />

            <div>
                <h3 className="text-lg font-semibold mb-4">Todas as Configurações</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {allItems.map((item) => (
                        <Card 
                            key={item.id} 
                            className="cursor-pointer hover:shadow-md transition-all hover:border-primary/50 group"
                            onClick={() => navigate(`/painel-dev/${item.id}`)}
                        >
                            <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                                <div className={cn("p-2 rounded-lg bg-secondary group-hover:bg-primary/10 transition-colors", item.className)}>
                                    <item.icon className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <CardTitle className="text-base">{item.label}</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="line-clamp-2 text-xs">
                                    {item.description}
                                </CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );

    const renderContent = () => {
        if (!tab) return renderDashboard();

        // Special Full Page Modules
        if (tab === 'manutencao') {
            return (
                <div className="h-full">
                     {/* MaintenanceModeEditPage handles its own layout, but we wrap it to ensure it fits */}
                    <MaintenanceModeEditPage />
                </div>
            );
        }

        const activeItem = allItems.find(i => i.id === tab);

        // Common Header for Forms
        const ContentHeader = () => (
            <div className="flex items-center justify-between mb-6 pb-4 border-b">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
                        {activeItem?.icon && <activeItem.icon className="w-6 h-6" />}
                        {activeItem?.label || 'Configuração'}
                    </h2>
                    <p className="text-muted-foreground">
                        {activeItem?.description}
                    </p>
                </div>
                <Button onClick={handleSave} className="gap-2">
                    <Save className="w-4 h-4" />
                    Salvar Alterações
                </Button>
            </div>
        );

        switch (tab) {
            case 'midias':
                return (
                    <div className="p-6 md:p-8 max-w-6xl mx-auto animate-in slide-in-from-right-4 duration-300">
                        <div className="flex items-center justify-between mb-6 pb-4 border-b">
                            <div>
                                <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
                                    <Image className="w-6 h-6" />
                                    Mídias
                                </h2>
                                <p className="text-muted-foreground">
                                    Armazene imagens, vídeos e áudios por upload ou URL. Cada mídia gera uma URL utilizável no App.
                                </p>
                            </div>
                        </div>
                        <MediaManager />
                    </div>
                );
            case 'geral':
                return (
                    <div className="p-6 md:p-8 max-w-4xl mx-auto animate-in slide-in-from-right-4 duration-300">
                        <ContentHeader />
                        
                        <Tabs defaultValue="identidade" className="w-full">
                            <TabsList className="w-full justify-start h-auto flex-wrap p-1 bg-muted/50 gap-1 mb-6">
                                <TabsTrigger value="identidade" className="flex-1 min-w-[120px]">Identidade</TabsTrigger>
                                <TabsTrigger value="contato" className="flex-1 min-w-[120px]">Contato</TabsTrigger>
                                <TabsTrigger value="home" className="flex-1 min-w-[120px]">Home & Bem-vindo</TabsTrigger>
                                <TabsTrigger value="sistema" className="flex-1 min-w-[120px]">Login & Rodapé</TabsTrigger>
                            </TabsList>

                            <TabsContent value="identidade" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Informações da Igreja</CardTitle>
                                        <CardDescription>Dados principais exibidos no rodapé e cabeçalho.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label>Nome da Igreja</Label>
                                                <Input value={formData.name || ''} onChange={e => handleInputChange('name', e.target.value)} />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Nome Curto</Label>
                                                <Input value={formData.shortName || ''} onChange={e => handleInputChange('shortName', e.target.value)} />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Slogan</Label>
                                            <Input value={formData.slogan || ''} onChange={e => handleInputChange('slogan', e.target.value)} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Descrição</Label>
                                            <Textarea value={formData.description || ''} onChange={e => handleInputChange('description', e.target.value)} rows={3} />
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardHeader>
                                        <CardTitle>Logo</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="space-y-2">
                                            <Label>Logo URL</Label>
                                            <div className="flex gap-4 items-start">
                                                <Input value={formData.logo || ''} onChange={e => handleInputChange('logo', e.target.value)} className="flex-1" />
                                                {formData.logo && (
                                                    <div className="w-16 h-16 border rounded bg-muted/50 flex items-center justify-center p-1">
                                                        <img src={formData.logo} alt="Preview" className="max-w-full max-h-full object-contain" />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="contato" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Contato & Localização</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label>Endereço</Label>
                                                <Input value={formData.address || ''} onChange={e => handleInputChange('address', e.target.value)} />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Email de Contato</Label>
                                                <Input value={formData.email || ''} onChange={e => handleInputChange('email', e.target.value)} />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Telefone / WhatsApp</Label>
                                            <Input value={formData.phone || ''} onChange={e => handleInputChange('phone', e.target.value)} />
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardHeader>
                                        <CardTitle>Redes Sociais</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid gap-4">
                                            <div className="space-y-2">
                                                <Label>Instagram URL</Label>
                                                <Input placeholder="https://instagram.com/..." value={formData.socialMedia?.instagram || ''} onChange={e => handleNestedChange('socialMedia', 'instagram', e.target.value)} />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Facebook URL</Label>
                                                <Input placeholder="https://facebook.com/..." value={formData.socialMedia?.facebook || ''} onChange={e => handleNestedChange('socialMedia', 'facebook', e.target.value)} />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>YouTube URL</Label>
                                                <Input placeholder="https://youtube.com/..." value={formData.socialMedia?.youtube || ''} onChange={e => handleNestedChange('socialMedia', 'youtube', e.target.value)} />
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="home" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Bloco de Boas-vindas (Hero)</CardTitle>
                                        <CardDescription>Personalize os textos principais da página inicial.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-6">
                                        <div className="space-y-2">
                                            <Label>Texto do Badge (Topo)</Label>
                                            <Input 
                                                value={formData.hero?.badgeText || ''} 
                                                onChange={e => handleNestedChange('hero', 'badgeText', e.target.value)}
                                                placeholder="Ex: Culto ao vivo às Quartas e Domingos"
                                            />
                                        </div>
                                        
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label>Prefixo do Título</Label>
                                                <Input 
                                                    value={formData.hero?.titlePrefix || ''} 
                                                    onChange={e => handleNestedChange('hero', 'titlePrefix', e.target.value)}
                                                    placeholder="Ex: Bem-vindo à"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Nome da Igreja (Destaque)</Label>
                                                <Input disabled value={formData.shortName || ''} placeholder="Configurado em Identidade" className="bg-muted" />
                                                <p className="text-xs text-muted-foreground">O nome destacado vem da aba Identidade (Nome Curto).</p>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label>Subtítulo / Descrição</Label>
                                            <Textarea 
                                                value={formData.hero?.subtitle || ''} 
                                                onChange={e => handleNestedChange('hero', 'subtitle', e.target.value)}
                                                rows={3}
                                                placeholder="Ex: Água viva para uma vida plena..."
                                            />
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card>
                                    <CardHeader>
                                        <CardTitle>Estatísticas (Numerais)</CardTitle>
                                        <CardDescription>Números exibidos abaixo dos botões de ação.</CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-6">
                                        {formData.hero?.stats.map((stat, idx) => (
                                            <div key={idx} className="grid sm:grid-cols-2 gap-4 items-end p-4 border rounded-lg bg-muted/20">
                                                <div className="space-y-2">
                                                    <Label>Valor (Estatística {idx + 1})</Label>
                                                    <Input 
                                                        value={stat.value} 
                                                        onChange={e => handleStatChange(idx, 'value', e.target.value)}
                                                        placeholder="Ex: 500+"
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Rótulo (Estatística {idx + 1})</Label>
                                                    <Input 
                                                        value={stat.label} 
                                                        onChange={e => handleStatChange(idx, 'label', e.target.value)}
                                                        placeholder="Ex: Membros"
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <TabsContent value="sistema" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Personalização do Sistema</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="space-y-2">
                                            <Label>Texto de Login</Label>
                                            <Input 
                                                value={formData.loginMessage || ''} 
                                                onChange={e => handleInputChange('loginMessage', e.target.value)}
                                                placeholder="Ex: Bem-vindo à Igreja..." 
                                            />
                                            <p className="text-xs text-muted-foreground">Exibido no topo do cartão de login.</p>
                                        </div>
                                        <Separator />
                                        <div className="space-y-2">
                                            <Label>Texto de Copyright (Rodapé)</Label>
                                            <Input 
                                                value={formData.copyrightText || ''} 
                                                onChange={e => handleInputChange('copyrightText', e.target.value)} 
                                                placeholder="Ex: Igreja X. Todos os direitos reservados."
                                            />
                                            <p className="text-xs text-muted-foreground">Exibido no rodapé de todas as páginas.</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        </Tabs>
                    </div>
                );

            case 'aparencia':
                return (
                    <div className="p-6 md:p-8 max-w-4xl mx-auto animate-in slide-in-from-right-4 duration-300">
                        <ContentHeader />
                        <Card>
                            <CardHeader>
                                <CardTitle>Tema do Sistema</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label className="text-base">Modo Escuro</Label>
                                        <p className="text-sm text-muted-foreground">Alternar entre tema claro e escuro</p>
                                    </div>
                                    <Switch checked={theme === 'dark'} onCheckedChange={toggleTheme} />
                                </div>
                                <Separator />
                                <div className="space-y-2">
                                    <Label>Cor Principal</Label>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="color"
                                            value={formData.primaryColor || DEFAULT_PRIMARY_COLOR}
                                            onChange={e => handleInputChange('primaryColor', e.target.value)}
                                            className="h-10 w-16 rounded cursor-pointer border-0 p-0"
                                        />
                                        <Input 
                                            value={formData.primaryColor || DEFAULT_PRIMARY_COLOR} 
                                            onChange={e => handleInputChange('primaryColor', e.target.value)}
                                            className="w-32 font-mono"
                                        />
                                        <Button variant="ghost" size="icon" onClick={() => handleInputChange('primaryColor', DEFAULT_PRIMARY_COLOR)}>
                                            <RotateCcw className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                );

            case 'inicio':
                return (
                    <div className="p-6 md:p-8 max-w-4xl mx-auto animate-in slide-in-from-right-4 duration-300">
                        <ContentHeader />
                        <Card>
                            <CardHeader>
                                <CardTitle>Slide Superior (Iframe)</CardTitle>
                                <CardDescription>Configurações do banner rotativo da home.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <Label className="text-base">Ativar Slide</Label>
                                    <Switch 
                                        checked={formData.homeConfig?.enabled} 
                                        onCheckedChange={v => handleNestedChange('homeConfig', 'enabled', v)} 
                                    />
                                </div>
                                {formData.homeConfig?.enabled && (
                                    <div className="space-y-4 pt-4 border-t">
                                        <div className="space-y-2">
                                            <Label>URL do Slide</Label>
                                            <Input 
                                                value={formData.homeConfig?.sliderUrl || ''} 
                                                onChange={e => handleNestedChange('homeConfig', 'sliderUrl', e.target.value)}
                                                placeholder="https://..."
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                            {['Desktop', 'Notebook', 'Tablet', 'Mobile'].map((device) => {
                                                const key = `height${device}` as keyof typeof formData.homeConfig;
                                                return (
                                                    <div key={device} className="space-y-2">
                                                        <Label>{device}</Label>
                                                        <Input 
                                                            type="number" 
                                                            value={formData.homeConfig?.[key] || 0} 
                                                            onChange={e => handleNestedChange('homeConfig', key, parseInt(e.target.value))} 
                                                        />
                                                    </div>
                                                )
                                            })}
                                        </div>
                                        <div className="space-y-2 max-w-xs">
                                            <Label>Auto Refresh (minutos)</Label>
                                            <Input 
                                                type="number" 
                                                value={formData.homeConfig?.autoRefreshMinutes || 0} 
                                                onChange={e => handleNestedChange('homeConfig', 'autoRefreshMinutes', parseInt(e.target.value))} 
                                            />
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                );
            
            case 'notificacoes':
                return (
                    <div className="p-6 md:p-8 max-w-4xl mx-auto animate-in slide-in-from-right-4 duration-300">
                        <ContentHeader />
                        <Card>
                            <CardHeader>
                                <CardTitle>Preferências de Notificação</CardTitle>
                                <CardDescription>Gerencie como e quando você deseja ser notificado.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between py-2">
                                    <div>
                                        <p className="font-medium">Notificações Push</p>
                                        <p className="text-sm text-muted-foreground">Receber notificações no dispositivo</p>
                                    </div>
                                    <Switch 
                                        checked={formData.notifications?.push} 
                                        onCheckedChange={v => handleNestedChange('notifications', 'push', v)} 
                                    />
                                </div>
                                <Separator />
                                <div className="flex items-center justify-between py-2">
                                    <div>
                                        <p className="font-medium">Lembretes de Eventos</p>
                                        <p className="text-sm text-muted-foreground">Lembrar antes dos eventos começarem</p>
                                    </div>
                                    <Switch 
                                        checked={formData.notifications?.events} 
                                        onCheckedChange={v => handleNestedChange('notifications', 'events', v)} 
                                    />
                                </div>
                                <Separator />
                                <div className="flex items-center justify-between py-2">
                                    <div>
                                        <p className="font-medium">Novos Pedidos de Oração</p>
                                        <p className="text-sm text-muted-foreground">Notificar sobre novos pedidos da comunidade</p>
                                    </div>
                                    <Switch 
                                        checked={formData.notifications?.prayers} 
                                        onCheckedChange={v => handleNestedChange('notifications', 'prayers', v)} 
                                    />
                                </div>
                                <Separator />
                                <div className="flex items-center justify-between py-2">
                                    <div>
                                        <p className="font-medium">Atualizações do Sistema</p>
                                        <p className="text-sm text-muted-foreground">Informar sobre novidades no app</p>
                                    </div>
                                    <Switch 
                                        checked={formData.notifications?.updates} 
                                        onCheckedChange={v => handleNestedChange('notifications', 'updates', v)} 
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                );

            case 'seguranca':
                return (
                    <div className="p-6 md:p-8 max-w-4xl mx-auto animate-in slide-in-from-right-4 duration-300">
                        <ContentHeader />
                        <Card>
                            <CardHeader>
                                <CardTitle>Segurança e Privacidade</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between py-2">
                                    <div>
                                        <p className="font-medium">Autenticação em Dois Fatores</p>
                                        <p className="text-sm text-muted-foreground">Adicione uma camada extra de segurança</p>
                                    </div>
                                    <Switch 
                                        checked={formData.security?.twoFactor} 
                                        onCheckedChange={v => handleNestedChange('security', 'twoFactor', v)} 
                                    />
                                </div>
                                <Separator />
                                <div className="flex items-center justify-between py-2">
                                    <div>
                                        <p className="font-medium">Alterar Senha</p>
                                        <p className="text-sm text-muted-foreground">Atualize sua senha regularmente</p>
                                    </div>
                                    <Button variant="outline">Alterar</Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                );

            default:
                return (
                    <div className="p-6 md:p-8 flex flex-col items-center justify-center h-[60vh] text-center animate-in fade-in">
                         <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
                            {activeItem?.icon ? <activeItem.icon className="w-10 h-10 text-muted-foreground" /> : <Settings className="w-10 h-10" />}
                         </div>
                         <h2 className="text-2xl font-bold mb-2">{activeItem?.label || 'Em construção'}</h2>
                         <p className="text-muted-foreground max-w-md mb-8">
                             Esta funcionalidade está sendo desenvolvida. Em breve você poderá configurar {activeItem?.label?.toLowerCase()} por aqui.
                         </p>
                         <Button variant="outline" onClick={() => navigate('/painel-dev')}>
                            Voltar para o Painel
                         </Button>
                    </div>
                );
        }
    };

    return (
        <MainLayout>
            <div className="min-h-[calc(100vh-6rem)] bg-background">
                {/* Mobile Header */}
                <div className="md:hidden border-b bg-card p-4 flex items-center gap-4 sticky top-0 z-20">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Menu className="w-5 h-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="w-72 p-0">
                            <ScrollArea className="h-full">
                                {renderSidebarContent()}
                            </ScrollArea>
                        </SheetContent>
                    </Sheet>
                    <h1 className="font-semibold text-lg truncate">
                        {tab ? allItems.find(i => i.id === tab)?.label : 'Painel Dev'}
                    </h1>
                </div>

                <div className="container max-w-[1800px] p-0 md:p-6 lg:p-8 mx-auto">
                    <div className="flex flex-col md:flex-row bg-card md:border md:rounded-xl md:shadow-sm overflow-hidden min-h-[800px]">
                        {/* Desktop Sidebar */}
                        <aside className="hidden md:block w-64 lg:w-72 border-r bg-muted/10">
                            <ScrollArea className="h-full max-h-[calc(100vh-10rem)]">
                                {renderSidebarContent()}
                            </ScrollArea>
                        </aside>

                        {/* Main Content */}
                        <main className="flex-1 bg-background/50 relative overflow-y-auto max-h-[calc(100vh-10rem)]">
                            {renderContent()}
                        </main>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}

function MediaManager() {
    const API_URL = (import.meta as any).env.VITE_API_URL || 'http://localhost:3001';
    const { toast } = useToast();
    const { user } = useApp();
    const [activeType, setActiveType] = React.useState<'image' | 'video' | 'audio'>('image');
    const [items, setItems] = React.useState<any[]>([]);
    const [isLoading, setIsLoading] = React.useState(false);
    const [page, setPage] = React.useState(1);
    const [sourceUrl, setSourceUrl] = React.useState('');
    const pageSize = 24;

    const loadItems = async (reset = false) => {
        setIsLoading(true);
        try {
            const res = await fetch(`${API_URL}/api/media?type=${activeType}&page=${reset ? 1 : page}&pageSize=${pageSize}`);
            const data = await res.json();
            setItems(data.items || []);
            if (reset) setPage(1);
        } catch (e) {
            toast({ variant: 'destructive', title: 'Erro', description: 'Falha ao carregar mídias.' });
        } finally {
            setIsLoading(false);
        }
    };

    React.useEffect(() => {
        loadItems(true);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activeType]);

    const onUpload = async (file: File) => {
        const form = new FormData();
        form.append('type', activeType);
        form.append('file', file);
        try {
            const token = user?.jwt || localStorage.getItem('token') || '';
            if (!token) {
                toast({ variant: 'destructive', title: 'Não autenticado', description: 'Faça login como dev/admin para enviar mídias.' });
                return;
            }
            const res = await fetch(`${API_URL}/api/media/upload`, {
                method: 'POST',
                headers: { Authorization: token ? `Bearer ${token}` : '' },
                body: form
            });
            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                throw new Error(err.error || 'Upload falhou');
            }
            await loadItems(true);
            toast({ title: 'Upload concluído', description: 'URL gerada e disponível na lista.' });
        } catch (e: any) {
            toast({ variant: 'destructive', title: 'Erro', description: e.message || 'Falha ao enviar arquivo.' });
        }
    };

    const onAddUrl = async () => {
        if (!sourceUrl) return;
        try {
            const token = user?.jwt || localStorage.getItem('token') || '';
            if (!token) {
                toast({ variant: 'destructive', title: 'Não autenticado', description: 'Faça login como dev/admin para adicionar mídias por URL.' });
                return;
            }
            const res = await fetch(`${API_URL}/api/media/add-url`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: token ? `Bearer ${token}` : '' },
                body: JSON.stringify({ type: activeType, url: sourceUrl })
            });
            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                throw new Error(err.error || 'Operação falhou');
            }
            setSourceUrl('');
            await loadItems(true);
            toast({ title: 'Mídia adicionada', description: 'URL gerada e disponível na lista.' });
        } catch (e: any) {
            toast({ variant: 'destructive', title: 'Erro', description: e.message || 'Falha ao adicionar URL.' });
        }
    };

    const copyUrl = async (url: string) => {
        try {
            await navigator.clipboard.writeText(url);
            toast({ title: 'URL copiada', description: 'Use a URL diretamente no App.' });
        } catch {
            toast({ variant: 'destructive', title: 'Erro', description: 'Não foi possível copiar.' });
        }
    };

    const deleteItem = async (id: string) => {
        try {
            const token = user?.jwt || localStorage.getItem('token') || '';
            if (!token) {
                toast({ variant: 'destructive', title: 'Não autenticado', description: 'Faça login como dev/admin para excluir mídias.' });
                return;
            }
            const res = await fetch(`${API_URL}/api/media/${id}`, {
                method: 'DELETE',
                headers: { Authorization: token ? `Bearer ${token}` : '' }
            });
            if (!res.ok) throw new Error('Falha ao excluir');
            await loadItems(true);
            toast({ title: 'Removido', description: 'Mídia excluída com sucesso.' });
        } catch (e: any) {
            toast({ variant: 'destructive', title: 'Erro', description: e.message || 'Falha ao excluir.' });
        }
    };

    return (
        <div className="space-y-8">
            <Tabs value={activeType} onValueChange={(v: any) => setActiveType(v)}>
                <TabsList className="w-full justify-start h-auto flex-wrap p-1 bg-muted/50 gap-1 mb-6">
                    <TabsTrigger value="image" className="flex items-center gap-2"><Image className="w-4 h-4" />Imagens</TabsTrigger>
                    <TabsTrigger value="video" className="flex items-center gap-2"><Youtube className="w-4 h-4" />Vídeos</TabsTrigger>
                    <TabsTrigger value="audio" className="flex items-center gap-2"><Mic className="w-4 h-4" />Áudios</TabsTrigger>
                </TabsList>
                <div className="grid lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1 space-y-6">
                        <div className="border rounded-lg p-4 space-y-4">
                            <div className="font-semibold">Adicionar por Upload</div>
                            <input type="file" accept={activeType === 'image' ? 'image/*' : activeType === 'video' ? 'video/*' : 'audio/*'} onChange={(e) => e.target.files && onUpload(e.target.files[0])} />
                            <div className="text-xs text-muted-foreground">Tipos permitidos: imagens (PNG, JPEG, WEBP), vídeos (MP4, WEBM), áudios (MP3, WAV, OGG). Máx 50MB.</div>
                        </div>
                        <div className="border rounded-lg p-4 space-y-4">
                            <div className="font-semibold">Adicionar por URL</div>
                            <Input placeholder="https://..." value={sourceUrl} onChange={(e) => setSourceUrl(e.target.value)} />
                            <Button onClick={onAddUrl}>Adicionar</Button>
                            <div className="text-xs text-muted-foreground">A URL é baixada e validada no servidor antes de gerar a sua própria URL.</div>
                        </div>
                    </div>
                    <div className="lg:col-span-2">
                        <div className="flex items-center justify-between mb-3">
                            <div className="font-semibold">Biblioteca</div>
                            <Button variant="outline" size="sm" onClick={() => loadItems(true)} disabled={isLoading}>Atualizar</Button>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {items.map((m) => (
                                <div key={m.id} className="border rounded-lg overflow-hidden">
                                    <div className="aspect-video bg-muted flex items-center justify-center">
                                        {m.type === 'image' ? (
                                            <img src={`${API_URL}${m.path || ''}`} alt={m.originalName} className="w-full h-full object-cover" />
                                        ) : m.type === 'video' ? (
                                            <div className="text-xs text-muted-foreground">Vídeo</div>
                                        ) : (
                                            <div className="text-xs text-muted-foreground">Áudio</div>
                                        )}
                                    </div>
                                    <div className="p-3 space-y-2">
                                        <div className="text-xs break-all">{m.originalName}</div>
                                        <div className="flex gap-2">
                                            <Button size="sm" onClick={() => copyUrl(`${API_URL}${m.path || ''}`)}>Copiar URL</Button>
                                            <Button size="sm" variant="destructive" onClick={() => deleteItem(m.id)}>Excluir</Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Tabs>
        </div>
    );
}
