import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMaintenance } from '../../../contexts/MaintenanceContext';
import { Save, Monitor, Smartphone, LayoutTemplate, Palette, Type, Clock, ShieldAlert, Image as ImageIcon, ArrowLeft } from 'lucide-react';
import { MaintenanceButton, defaultMaintenanceConfig } from '../../../types/maintenance';
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import MaintenanceOverlay from '../../../components/maintenance/MaintenanceOverlay';

// Helper to render live preview in iframe or div wrapper
const LivePreview: React.FC<{ config: any, mode: 'desktop' | 'mobile' }> = ({ config, mode }) => {
    // We can't easily reuse MaintenanceOverlay directly inside here without Portal issues or fixed positioning conflicts.
    // However, we can mock it or use a transform scale.
    // Better: Render MaintenanceOverlay but override position to relative/absolute within this container.
    
    return (
        <div className={`
            border-4 border-gray-800 bg-gray-900 rounded-[2rem] overflow-hidden shadow-2xl transition-all duration-300 mx-auto
            ${mode === 'mobile' ? 'w-[375px] h-[667px]' : 'w-full h-[600px] rounded-lg border-gray-300'}
        `}>
             <div className="h-full w-full bg-white relative overflow-y-auto">
                 {/* 
                    We need to temporarily override the "fixed inset-0" class of MaintenanceOverlay 
                    to make it fit inside this preview box. 
                    Since we can't easily pass props to override classes without changing the component,
                    we will wrap it in a context or just modify the component to accept a "preview" prop.
                    
                    For now, let's assume we modified MaintenanceOverlay to accept `className` and `style`.
                 */}
                 <div className="absolute inset-0">
                     <MaintenancePreviewWrapper config={config} />
                 </div>
             </div>
        </div>
    );
};

// A wrapper that mocks the context for the overlay to use the "draft" config
// Actually, MaintenanceOverlay uses useMaintenance() context. 
// We should modify MaintenanceOverlay to accept optional config prop to override context.
const MaintenancePreviewWrapper: React.FC<{ config: any }> = ({ config }) => {
    // This is a bit tricky because Overlay uses context.
    // We will refactor Overlay in the next step to accept props.
    // For now, this placeholder reminds us to do that.
    return <MaintenanceOverlay _previewConfig={config} />;
};

const MaintenanceModeEditPage: React.FC = () => {
    const navigate = useNavigate();
    const { toast } = useToast();
    const { config, updateConfig, isLoading } = useMaintenance();
    const [isSaving, setIsSaving] = useState(false);
    
    // Local state for editing form
    const [settings, setSettings] = useState(defaultMaintenanceConfig);
    const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');

    // Load config into local state when available
    useEffect(() => {
        if (config) {
            setSettings(config);
        }
    }, [config]);

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await updateConfig(settings);
            toast({
                title: "Configurações salvas",
                description: "O modo manutenção foi atualizado com sucesso.",
            });
        } catch (error) {
            console.error('Erro ao salvar:', error);
            toast({
                variant: "destructive",
                title: "Erro ao salvar",
                description: error instanceof Error ? error.message : "Não foi possível salvar as alterações.",
            });
        } finally {
            setIsSaving(false);
        }
    };

    const updateField = (field: string, value: any) => {
        setSettings(prev => ({ ...prev, [field]: value }));
    };

    if (isLoading) return <div className="p-8 text-center">Carregando configurações...</div>;

    return (
        <div className="container mx-auto p-4 space-y-6 max-w-[1600px]">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" onClick={() => navigate('/painel-dev')}>
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Modo Manutenção</h1>
                        <p className="text-muted-foreground">Configure a página de bloqueio temporário do site.</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 mr-4 bg-muted px-3 py-1 rounded-md">
                        <Switch 
                            checked={settings.isActive}
                            onCheckedChange={async (checked) => {
                                updateField('isActive', checked);
                                try {
                                    await updateConfig({ isActive: checked });
                                    toast({
                                        title: checked ? "Modo manutenção ativado" : "Modo manutenção desativado",
                                        description: "Aplicado instantaneamente para todos os usuários.",
                                    });
                                } catch (error) {
                                    toast({
                                        variant: "destructive",
                                        title: "Falha ao aplicar instantaneamente",
                                        description: "Ainda assim você pode salvar as mudanças.",
                                    });
                                }
                            }}
                            id="maintenance-active"
                        />
                        <Label htmlFor="maintenance-active" className="font-medium cursor-pointer">
                            {settings.isActive ? 'Ativado' : 'Desativado'}
                        </Label>
                    </div>

                    <Button variant="outline" size="icon" onClick={() => setPreviewMode('desktop')} className={previewMode === 'desktop' ? 'bg-primary/10' : ''}>
                        <Monitor className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={() => setPreviewMode('mobile')} className={previewMode === 'mobile' ? 'bg-primary/10' : ''}>
                        <Smartphone className="h-4 w-4" />
                    </Button>
                    <Button onClick={handleSave} disabled={isSaving}>
                        <Save className="mr-2 h-4 w-4" />
                        {isSaving ? 'Salvando...' : 'Salvar Alterações'}
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-12rem)]">
                {/* Editor Column */}
                <Card className="lg:col-span-5 h-full overflow-hidden flex flex-col border-0 shadow-md">
                    <Tabs defaultValue="geral" className="flex-1 flex flex-col overflow-hidden">
                        <div className="px-6 pt-6">
                            <TabsList className="w-full justify-start overflow-x-auto no-scrollbar">
                                <TabsTrigger value="geral">Geral</TabsTrigger>
                                <TabsTrigger value="aparencia">Aparência</TabsTrigger>
                                <TabsTrigger value="conteudo">Conteúdo</TabsTrigger>
                                <TabsTrigger value="botoes">Botões</TabsTrigger>
                            </TabsList>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6">
                            <TabsContent value="geral" className="space-y-4 mt-0">
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label>Título da Página (SEO)</Label>
                                        <Input 
                                            value={settings.title} 
                                            onChange={(e) => updateField('title', e.target.value)}
                                            placeholder="Site em Manutenção"
                                        />
                                    </div>
                                    
                                    <div className="space-y-2 pt-4 border-t">
                                        <div className="flex items-center justify-between">
                                            <Label>Redirecionamento Automático</Label>
                                            <Switch 
                                                checked={settings.useRedirect}
                                                onCheckedChange={(v) => updateField('useRedirect', v)}
                                            />
                                        </div>
                                        {settings.useRedirect && (
                                            <Input 
                                                value={settings.redirectUrl} 
                                                onChange={(e) => updateField('redirectUrl', e.target.value)}
                                                placeholder="https://outro-site.com"
                                            />
                                        )}
                                    </div>

                                    <div className="space-y-4 pt-4 border-t">
                                        <div className="flex items-center justify-between">
                                            <Label>Countdown (Novo)</Label>
                                            <Switch 
                                                checked={settings.countdown?.enabled || false}
                                                onCheckedChange={(v) => updateField('countdown', { ...(settings.countdown || {}), enabled: v })}
                                            />
                                        </div>
                                        {settings.countdown?.enabled && (
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label>Data e Hora Alvo</Label>
                                                    <Input 
                                                        type="datetime-local"
                                                        value={settings.countdown?.target || ''} 
                                                        onChange={(e) => updateField('countdown', { ...(settings.countdown || {}), target: e.target.value })}
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Estilo</Label>
                                                    <Select 
                                                        value={settings.countdown?.style || 'blocks'} 
                                                        onValueChange={(v) => updateField('countdown', { ...(settings.countdown || {}), style: v })}
                                                    >
                                                        <SelectTrigger>
                                                            <SelectValue />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="blocks">Blocos</SelectItem>
                                                            <SelectItem value="compact">Compacto</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Cor dos Dígitos</Label>
                                                    <div className="flex gap-2">
                                                        <Input 
                                                            type="color" 
                                                            value={settings.countdown?.color || '#ffffff'} 
                                                            onChange={(e) => updateField('countdown', { ...(settings.countdown || {}), color: e.target.value })}
                                                            className="w-12 h-10 p-1"
                                                        />
                                                        <Input 
                                                            value={settings.countdown?.color || '#ffffff'} 
                                                            onChange={(e) => updateField('countdown', { ...(settings.countdown || {}), color: e.target.value })}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Cor dos Rótulos</Label>
                                                    <div className="flex gap-2">
                                                        <Input 
                                                            type="color" 
                                                            value={settings.countdown?.labelColor || '#ffffff'} 
                                                            onChange={(e) => updateField('countdown', { ...(settings.countdown || {}), labelColor: e.target.value })}
                                                            className="w-12 h-10 p-1"
                                                        />
                                                        <Input 
                                                            value={settings.countdown?.labelColor || '#ffffff'} 
                                                            onChange={(e) => updateField('countdown', { ...(settings.countdown || {}), labelColor: e.target.value })}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </TabsContent>

                            <TabsContent value="aparencia" className="space-y-4 mt-0">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Cor de Fundo</Label>
                                        <div className="flex gap-2">
                                            <Input 
                                                type="color" 
                                                value={settings.backgroundColor} 
                                                onChange={(e) => updateField('backgroundColor', e.target.value)}
                                                className="w-12 h-10 p-1"
                                            />
                                            <Input 
                                                value={settings.backgroundColor} 
                                                onChange={(e) => updateField('backgroundColor', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Cor do Texto</Label>
                                        <div className="flex gap-2">
                                            <Input 
                                                type="color" 
                                                value={settings.titleColor} 
                                                onChange={(e) => updateField('titleColor', e.target.value)}
                                                className="w-12 h-10 p-1"
                                            />
                                            <Input 
                                                value={settings.titleColor} 
                                                onChange={(e) => updateField('titleColor', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Cor da Mensagem</Label>
                                        <div className="flex gap-2">
                                            <Input 
                                                type="color" 
                                                value={settings.messageColor} 
                                                onChange={(e) => updateField('messageColor', e.target.value)}
                                                className="w-12 h-10 p-1"
                                            />
                                            <Input 
                                                value={settings.messageColor} 
                                                onChange={(e) => updateField('messageColor', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    {/* Countdown agora possui suas cores dentro da seção específica */}
                                </div>

                                <div className="space-y-2">
                                    <Label>Imagem de Fundo (URL)</Label>
                                    <Input 
                                        value={settings.backgroundImage || ''} 
                                        onChange={(e) => updateField('backgroundImage', e.target.value)}
                                        placeholder="https://..."
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label>Logo (URL)</Label>
                                    <Input 
                                        value={settings.logoUrl || ''} 
                                        onChange={(e) => updateField('logoUrl', e.target.value)}
                                        placeholder="https://..."
                                    />
                                </div>
                                
                                <div className="space-y-2">
                                    <Label>Tamanho do Logo</Label>
                                    <Select 
                                        value={settings.logoSize} 
                                        onValueChange={(v) => updateField('logoSize', v)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="small">Pequeno</SelectItem>
                                            <SelectItem value="md">Médio</SelectItem>
                                            <SelectItem value="large">Grande</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </TabsContent>

                            <TabsContent value="conteudo" className="space-y-4 mt-0">
                                <div className="space-y-2">
                                    <Label>Título Principal</Label>
                                    <Input 
                                        value={settings.title} 
                                        onChange={(e) => updateField('title', e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Mensagem</Label>
                                    <Textarea 
                                        value={settings.message} 
                                        onChange={(e) => updateField('message', e.target.value)}
                                        rows={4}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Alinhamento</Label>
                                    <Select 
                                        value={settings.titleAlign} 
                                        onValueChange={(v) => updateField('titleAlign', v)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="left">Esquerda</SelectItem>
                                            <SelectItem value="center">Centro</SelectItem>
                                            <SelectItem value="right">Direita</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </TabsContent>

                            <TabsContent value="botoes" className="space-y-4 mt-0">
                                <div className="flex justify-between items-center">
                                    <Label>Botões de Ação</Label>
                                    <Button size="sm" variant="outline" onClick={() => {
                                        const newBtn: MaintenanceButton = {
                                            id: Date.now().toString(),
                                            text: 'Novo Botão',
                                            link: '#',
                                            backgroundColor: '#000000',
                                            textColor: '#ffffff',
                                            borderRadius: 'md'
                                        };
                                        updateField('buttons', [...settings.buttons, newBtn]);
                                    }}>
                                        Adicionar
                                    </Button>
                                </div>
                                
                                {settings.buttons.map((btn, idx) => (
                                    <Card key={btn.id} className="p-4 relative group">
                                        <Button 
                                            variant="ghost" 
                                            size="icon" 
                                            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                                            onClick={() => {
                                                const newBtns = settings.buttons.filter(b => b.id !== btn.id);
                                                updateField('buttons', newBtns);
                                            }}
                                        >
                                            <ShieldAlert className="h-4 w-4 text-destructive" />
                                        </Button>
                                        <div className="grid gap-4">
                                            <div className="grid grid-cols-2 gap-2">
                                                <Input 
                                                    value={btn.text} 
                                                    onChange={(e) => {
                                                        const newBtns = [...settings.buttons];
                                                        newBtns[idx].text = e.target.value;
                                                        updateField('buttons', newBtns);
                                                    }} 
                                                    placeholder="Texto"
                                                />
                                                <Input 
                                                    value={btn.link} 
                                                    onChange={(e) => {
                                                        const newBtns = [...settings.buttons];
                                                        newBtns[idx].link = e.target.value;
                                                        updateField('buttons', newBtns);
                                                    }} 
                                                    placeholder="Link"
                                                />
                                            </div>
                                            <div className="flex gap-2">
                                                <Input 
                                                    type="color" 
                                                    value={btn.backgroundColor} 
                                                    onChange={(e) => {
                                                        const newBtns = [...settings.buttons];
                                                        newBtns[idx].backgroundColor = e.target.value;
                                                        updateField('buttons', newBtns);
                                                    }} 
                                                    className="w-full h-8"
                                                />
                                                <Input 
                                                    type="color" 
                                                    value={btn.textColor} 
                                                    onChange={(e) => {
                                                        const newBtns = [...settings.buttons];
                                                        newBtns[idx].textColor = e.target.value;
                                                        updateField('buttons', newBtns);
                                                    }} 
                                                    className="w-full h-8"
                                                />
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                            </TabsContent>
                        </div>
                    </Tabs>
                </Card>

                {/* Preview Column */}
                <div className="lg:col-span-7 h-full bg-muted/30 rounded-lg flex items-center justify-center p-8 relative">
                    <div className="absolute top-4 right-4 text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                        Preview ({previewMode})
                    </div>
                    <LivePreview config={settings} mode={previewMode} />
                </div>
            </div>
        </div>
    );
};

export default MaintenanceModeEditPage;
