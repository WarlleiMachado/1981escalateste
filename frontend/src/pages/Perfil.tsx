import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { useApp } from '@/contexts/AppContext';
import { cn } from '@/lib/utils';
import {
  User,
  Settings,
  Shield,
  LogOut,
  Camera,
  Bell,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Lock,
  ChevronRight,
  Eye,
  EyeOff,
  History,
  FileText,
  Cookie
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface PerfilProps {
  standalone?: boolean;
}

export default function Perfil({ standalone = false }: PerfilProps) {
  const { user, logout } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Mock data for demonstration - in real app would come from user context/api
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '(11) 99999-9999',
    address: 'Rua Exemplo, 123',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleSave = () => {
    // Implement save logic
    setIsEditing(false);
  };

  const Content = (
    <div className="container max-w-4xl mx-auto py-8 px-4 space-y-8 animate-fade-in">
      {/* Header Section */}
      <div className="relative">
        <div className="h-48 rounded-2xl bg-gradient-hero overflow-hidden">
          <div className="absolute inset-0 bg-primary/10 backdrop-blur-3xl" />
        </div>

        <div className="absolute -bottom-16 left-8 flex items-end gap-6">
          <div className="relative group">
            <div className="w-32 h-32 rounded-2xl bg-card border-4 border-background shadow-elevated flex items-center justify-center overflow-hidden">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <User className="w-12 h-12 text-muted-foreground" />
              )}
            </div>
            <button className="absolute bottom-2 right-2 p-2 rounded-lg bg-primary text-primary-foreground shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-105">
              <Camera className="w-4 h-4" />
            </button>
          </div>

          <div className="mb-4 space-y-1">
            <h1 className="text-3xl font-bold text-foreground">{user?.name || 'Usuário'}</h1>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Shield className="w-4 h-4 text-primary" />
              <span className="font-medium">{user?.role || 'Membro'}</span>
            </div>
          </div>
        </div>

        <div className="absolute top-4 right-4 flex gap-2">
          <Button
            variant={isEditing ? "default" : "outline"}
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className="gap-2"
          >
            {isEditing ? (
              <>Salvar Alterações</>
            ) : (
              <>
                <Settings className="w-4 h-4" />
                Editar Perfil
              </>
            )}
          </Button>
          <Button variant="destructive" size="icon" onClick={logout}>
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Spacing for absolute header */}
      <div className="h-12" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column - Menu */}
        <div className="space-y-6">
          <div className="bg-card rounded-xl p-4 shadow-card space-y-1">
            <h3 className="px-4 py-2 text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Conta
            </h3>
            <button className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-secondary text-primary font-medium transition-colors">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5" />
                <span>Dados Pessoais</span>
              </div>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-secondary/50 text-muted-foreground transition-colors">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5" />
                <span>Segurança</span>
              </div>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-secondary/50 text-muted-foreground transition-colors">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5" />
                <span>Notificações</span>
              </div>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-card rounded-xl p-4 shadow-card space-y-1">
            <h3 className="px-4 py-2 text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Atividades
            </h3>
            <Link to="/painel-pastoral/pregacoes" className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-secondary/50 text-muted-foreground transition-colors">
              <div className="flex items-center gap-3">
                <History className="w-5 h-5" />
                <span>Histórico de Pregações</span>
              </div>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-card rounded-xl p-4 shadow-card space-y-1">
            <h3 className="px-4 py-2 text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Privacidade
            </h3>
            <Link to="/privacidade" className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-secondary/50 text-muted-foreground transition-colors">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5" />
                <span>Política de Privacidade</span>
              </div>
              <ChevronRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => window.dispatchEvent(new Event('open-cookie-consent'))}
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-secondary/50 text-muted-foreground transition-colors"
            >
              <div className="flex items-center gap-3">
                <Cookie className="w-5 h-5" />
                <span>Preferências de Cookies</span>
              </div>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Column - Content */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-card rounded-xl p-6 shadow-card space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Informações Pessoais</h2>
              <span className="text-sm text-muted-foreground">Última atualização: Hoje</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Nome Completo</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={formData.name}
                    disabled={!isEditing}
                    className="w-full pl-10 pr-4 py-2 rounded-lg bg-secondary/30 border border-border focus:ring-2 focus:ring-primary/20 outline-none disabled:opacity-50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="email"
                    value={formData.email}
                    disabled={!isEditing}
                    className="w-full pl-10 pr-4 py-2 rounded-lg bg-secondary/30 border border-border focus:ring-2 focus:ring-primary/20 outline-none disabled:opacity-50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Telefone</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="tel"
                    value={formData.phone}
                    disabled={!isEditing}
                    className="w-full pl-10 pr-4 py-2 rounded-lg bg-secondary/30 border border-border focus:ring-2 focus:ring-primary/20 outline-none disabled:opacity-50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Data de Nascimento</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="date"
                    disabled={!isEditing}
                    className="w-full pl-10 pr-4 py-2 rounded-lg bg-secondary/30 border border-border focus:ring-2 focus:ring-primary/20 outline-none disabled:opacity-50"
                  />
                </div>
              </div>

              <div className="col-span-1 md:col-span-2 space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Endereço</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={formData.address}
                    disabled={!isEditing}
                    className="w-full pl-10 pr-4 py-2 rounded-lg bg-secondary/30 border border-border focus:ring-2 focus:ring-primary/20 outline-none disabled:opacity-50"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-card p-4 rounded-xl shadow-card border border-border/50 text-center space-y-1">
              <h4 className="text-3xl font-bold text-primary">12</h4>
              <p className="text-sm text-muted-foreground">Cultos Presenciais</p>
            </div>
            <div className="bg-card p-4 rounded-xl shadow-card border border-border/50 text-center space-y-1">
              <h4 className="text-3xl font-bold text-accent">5</h4>
              <p className="text-sm text-muted-foreground">Cursos Concluídos</p>
            </div>
            <div className="bg-card p-4 rounded-xl shadow-card border border-border/50 text-center space-y-1">
              <h4 className="text-3xl font-bold text-blue-500">8</h4>
              <p className="text-sm text-muted-foreground">Orações Feitas</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (standalone) {
    return Content;
  }

  return (
    <MainLayout>
      {Content}
    </MainLayout>
  );
}
