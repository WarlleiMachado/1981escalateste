import React, { useState, useEffect } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Users, Calendar, DollarSign, TrendingUp,
  Settings, Shield, Database, Bell,
  ChevronRight, Plus, Eye, BarChart3, Check, X, ClipboardList,
  LayoutDashboard, FileText, CheckCircle2, AlertCircle, Search, Filter,
  Wifi, Crown, GraduationCap
} from 'lucide-react';
import { getUsers, updateUserRole, createUser, getAnonymousCount } from '@/services/apiService';
import { getLeaderRequests, updateLeaderRequestStatus, createMinistry, getMinistries } from '@/services/apiService';
import { toast } from 'sonner';
import { User, useApp } from '@/contexts/AppContext';
import { X as CloseIcon } from 'lucide-react';

// Mock Data for Dashboard (Placeholders)
const recentActivities = [
  { user: 'João Silva', action: 'Novo membro cadastrado', time: 'Há 5 min' },
  { user: 'Maria Santos', action: 'Relatório financeiro gerado', time: 'Há 15 min' },
  { user: 'Pr. Carlos', action: 'Evento criado: Culto de Jovens', time: 'Há 1 hora' },
];

const pastorTypes = [
  'Presidente',
  'Titular',
  'Interino',
  'Auxiliar',
  'Missionário',
  'Emérito'
];

export default function Admin() {
  const { churchConfig } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'requests' | 'approvals'>('overview');
  
  const [leaderRequests, setLeaderRequests] = useState<any[]>([]);
  const [allRequests, setAllRequests] = useState<any[]>([]); // Store all for history
  const [ministries, setMinistries] = useState<any[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(true);
  const [anonymousCount, setAnonymousCount] = useState(0);
  const [newMinistry, setNewMinistry] = useState({ name: '', description: '' });
  const [isCreatingMinistry, setIsCreatingMinistry] = useState(false);

  // Approval Modal State
  const [isCreateUserOpen, setIsCreateUserOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [createUserData, setCreateUserData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'leader',
    pastorType: ''
  });

  // User Management State
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    loadRequests();
    loadMinistries();
    loadUsers();
    loadAnonymousCount();
  }, []);

  const loadAnonymousCount = async () => {
    try {
        const data = await getAnonymousCount();
        setAnonymousCount(data.count || 0);
    } catch (e) {
        console.error('Failed to load anonymous count');
    }
  };

  const loadRequests = async () => {
    try {
      const data = await getLeaderRequests();
      setAllRequests(data);
      setLeaderRequests(data.filter((r: any) => r.status === 'pending'));
    } catch (error) {
      console.error('Error loading requests', error);
      toast.error('Erro ao carregar solicitações.');
    }
  };

  const loadMinistries = async () => {
    try {
      const data = await getMinistries();
      setMinistries(data);
    } catch (error) {
      console.error('Error loading ministries', error);
    }
  }

  const loadUsers = async () => {
    setIsLoadingUsers(true);
    try {
      const data = await getUsers();
      setUsers(data.filter((u: User) => u.role !== 'dev'));
    } catch (error) {
      console.error('Error loading users', error);
      toast.error('Erro ao carregar lista de usuários.');
    } finally {
      setIsLoadingUsers(false);
    }
  };

  const handleCreateMinistry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMinistry.name) return;
    setIsCreatingMinistry(true);
    try {
      await createMinistry(newMinistry);
      toast.success('Ministério criado com sucesso!');
      setNewMinistry({ name: '', description: '' });
      loadMinistries();
    } catch (error) {
      toast.error('Erro ao criar ministério.');
    } finally {
      setIsCreatingMinistry(false);
    }
  };

  const handleStatusUpdate = async (id: string, status: 'approved' | 'rejected') => {
    try {
      await updateLeaderRequestStatus(id, status);
      toast.success(`Solicitação ${status === 'approved' ? 'aprovada' : 'rejeitada'} com sucesso!`);
      loadRequests();
    } catch (error) {
      toast.error('Erro ao atualizar solicitação.');
    }
  };

  const handleRoleUpdate = async (userId: string, newRole: string) => {
    try {
      await updateUserRole(userId, newRole);
      toast.success('Função atualizada com sucesso!');
      loadUsers();
    } catch (error) {
      toast.error('Erro ao atualizar função.');
    }
  };

  const handlePastorTypeUpdate = async (userId: string, newType: string) => {
    try {
        const user = users.find(u => u.id === userId);
        if (user) {
            await updateUserRole(userId, user.role, newType);
            toast.success('Tipo de pastor atualizado!');
            loadUsers();
        }
    } catch (error) {
        toast.error('Erro ao atualizar tipo de pastor.');
    }
  };

  // Stats
  const onlineThreshold = 5 * 60 * 1000; // 5 mins
  const isOnline = (dateStr?: string) => {
    if (!dateStr) return false;
    return (new Date().getTime() - new Date(dateStr).getTime()) < onlineThreshold;
  };

  // Online breakdown
  const onlineUsersList = users.filter(u => isOnline(u.lastActiveAt as any));
  const onlineVisitorsCount = onlineUsersList.filter(u => u.role === 'visitor').length;
  const onlineMembersCount = onlineUsersList.filter(u => u.role !== 'visitor').length;

  const totalOnline = onlineUsersList.length + anonymousCount;
  
  // Total counts
  // "Membros" considered as anyone with a role other than 'visitor' (and 'dev' is already filtered out of 'users')
  const totalRealMembers = users.filter(u => u.role !== 'visitor').length;
  
  const totalUsers = users.length;
  const pastorsCount = users.filter(u => u.role === 'pastor').length;
  const leadersCount = users.filter(u => u.role === 'leader').length;
  const adminsCount = users.filter(u => u.role === 'admin').length;
  const membersCount = users.filter(u => u.role === 'member').length;
  const visitorsCount = users.filter(u => u.role === 'visitor').length;

  // Filter lists for tabs
  const pendingRequests = allRequests.filter(r => r.status === 'pending');
  const approvedRequests = allRequests.filter(r => r.status === 'approved');
  const rejectedRequests = allRequests.filter(r => r.status === 'rejected');

  // Filter Users
  const filteredUsers = users.filter(user => {
    const name = user.name || '';
    const email = user.email || '';
    const matchesSearch = name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    const isUserOnline = isOnline(user.lastActiveAt as any);
    const matchesStatus = filterStatus === 'all' || 
                          (filterStatus === 'online' && isUserOnline) || 
                          (filterStatus === 'offline' && !isUserOnline);
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <MainLayout>
      <div className="min-h-screen bg-muted/30 pb-12">
        {/* Header Section */}
        <div className="bg-card border-b px-6 py-8">
          <div className="container mx-auto">
            <h1 className="text-3xl font-bold tracking-tight mb-2">Painel Administrativo</h1>
            <p className="text-muted-foreground">Gerencie usuários, solicitações e configurações do sistema.</p>
            
            {/* Tabs Navigation */}
            <div className="flex items-center gap-1 mt-8 border-b overflow-x-auto">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'overview' 
                    ? 'border-primary text-primary' 
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
                style={activeTab === 'overview' ? { borderColor: churchConfig.primaryColor, color: churchConfig.primaryColor } : {}}
              >
                <LayoutDashboard className="h-4 w-4" />
                Visão Geral
              </button>
              <button
                onClick={() => setActiveTab('users')}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'users' 
                    ? 'border-primary text-primary' 
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
                style={activeTab === 'users' ? { borderColor: churchConfig.primaryColor, color: churchConfig.primaryColor } : {}}
              >
                <Users className="h-4 w-4" />
                Gerenciar Usuários
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 rounded-full text-[10px]">
                    {totalUsers}
                </Badge>
              </button>
              <button
                onClick={() => setActiveTab('requests')}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'requests' 
                    ? 'border-primary text-primary' 
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
                style={activeTab === 'requests' ? { borderColor: churchConfig.primaryColor, color: churchConfig.primaryColor } : {}}
              >
                <FileText className="h-4 w-4" />
                Solicitações
                {pendingRequests.length > 0 && (
                  <Badge variant="destructive" className="ml-1 h-5 w-5 p-0 flex items-center justify-center rounded-full text-[10px]">
                    {pendingRequests.length}
                  </Badge>
                )}
              </button>
              <button
                onClick={() => setActiveTab('approvals')}
                className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
                  activeTab === 'approvals' 
                    ? 'border-primary text-primary' 
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
                style={activeTab === 'approvals' ? { borderColor: churchConfig.primaryColor, color: churchConfig.primaryColor } : {}}
              >
                <CheckCircle2 className="h-4 w-4" />
                Aprovações / Histórico
              </button>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-6 py-8">
          
          {/* TAB: VISÃO GERAL */}
          {activeTab === 'overview' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              {/* Unified Stats Dashboard */}
              <Card className="mb-8 overflow-hidden card-elevated border-none shadow-md">
                <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border">
                  
                  {/* Online Status */}
                  <div className="p-6 relative group bg-gradient-to-br from-background to-muted/30">
                    <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Wifi className="w-12 h-12 text-green-500" />
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                        <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Online Agora</span>
                    </div>
                    <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-4xl font-bold text-foreground">{totalOnline}</span>
                    </div>
                    <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                            <span className="text-muted-foreground">Membros</span>
                            <span className="font-medium bg-primary/10 text-primary px-2 py-0.5 rounded-full">{onlineMembersCount}</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                            <span className="text-muted-foreground">Visitantes</span>
                            <span className="font-medium bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{onlineVisitorsCount}</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                            <span className="text-muted-foreground">Anônimos</span>
                            <span className="font-medium bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{anonymousCount}</span>
                        </div>
                    </div>
                  </div>

                  {/* Membros */}
                  <div className="p-6 flex flex-col justify-center relative group hover:bg-muted/20 transition-colors">
                     <div className="absolute top-4 right-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Users className="w-12 h-12" />
                     </div>
                     <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Total de Membros</span>
                     <span className="text-4xl font-bold text-foreground mb-1">{totalRealMembers}</span>
                     <span className="text-xs text-muted-foreground">Usuários cadastrados ativos</span>
                  </div>

                  {/* Pastores */}
                  <div className="p-6 flex flex-col justify-center relative group hover:bg-muted/20 transition-colors">
                     <div className="absolute top-4 right-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Crown className="w-12 h-12" />
                     </div>
                     <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Pastores</span>
                     <span className="text-4xl font-bold text-foreground mb-1">{pastorsCount}</span>
                     <span className="text-xs text-muted-foreground">Liderança eclesiástica</span>
                  </div>

                  {/* Líderes */}
                  <div className="p-6 flex flex-col justify-center relative group hover:bg-muted/20 transition-colors">
                     <div className="absolute top-4 right-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <GraduationCap className="w-12 h-12" />
                     </div>
                     <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Líderes</span>
                     <span className="text-4xl font-bold text-foreground mb-1">{leadersCount}</span>
                     <span className="text-xs text-muted-foreground">Responsáveis por ministérios</span>
                  </div>

                </div>
              </Card>

              {/* Ministry Management Section */}
              <div className="mb-8">
                <Card className="card-elevated border-none shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <ClipboardList className="h-5 w-5 text-primary" style={{ color: churchConfig.primaryColor }} />
                      Gerenciar Ministérios
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-8">
                      <div className="bg-muted/30 p-4 rounded-lg border">
                        <h3 className="font-medium mb-4 flex items-center gap-2">
                          <Plus className="h-4 w-4" />
                          Adicionar Novo Ministério
                        </h3>
                        <form onSubmit={handleCreateMinistry} className="space-y-4">
                          <div>
                            <label className="text-sm font-medium text-muted-foreground">Nome do Ministério</label>
                            <input
                              type="text"
                              value={newMinistry.name}
                              onChange={e => setNewMinistry({ ...newMinistry, name: e.target.value })}
                              className="w-full mt-1 p-2 border rounded-md bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                              placeholder="Ex: Louvor, Infantil..."
                              required
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium text-muted-foreground">Descrição</label>
                            <textarea
                              value={newMinistry.description}
                              onChange={e => setNewMinistry({ ...newMinistry, description: e.target.value })}
                              className="w-full mt-1 p-2 border rounded-md bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                              placeholder="Breve descrição..."
                              rows={3}
                            />
                          </div>
                          <Button 
                            type="submit" 
                            disabled={isCreatingMinistry}
                            className="w-full"
                            style={{ backgroundColor: churchConfig.primaryColor }}
                          >
                            {isCreatingMinistry ? 'Criando...' : 'Adicionar Ministério'}
                          </Button>
                        </form>
                      </div>
                      <div>
                        <h3 className="font-medium mb-4 flex items-center gap-2">
                          <Database className="h-4 w-4" />
                          Ministérios Ativos ({ministries.length})
                        </h3>
                        <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                          {ministries.map((m: any) => (
                            <div key={m.id} className="p-3 border rounded-lg bg-card hover:bg-muted/50 transition-colors flex justify-between items-center group">
                              <div>
                                <p className="font-medium text-sm">{m.name}</p>
                                {m.description && <p className="text-xs text-muted-foreground line-clamp-1">{m.description}</p>}
                              </div>
                              <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 h-8 w-8 p-0">
                                <Settings className="h-4 w-4 text-muted-foreground" />
                              </Button>
                            </div>
                          ))}
                          {ministries.length === 0 && (
                            <div className="text-center py-8 text-muted-foreground">
                              <p>Nenhum ministério cadastrado.</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Modules Grid */}
              <h2 className="text-xl font-semibold mt-8 mb-4">Módulos do Sistema</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { title: 'Usuários', desc: 'Gerenciar membros e permissões', icon: Users, count: `${totalUsers}` },
                  { title: 'Eventos', desc: 'Criar e editar eventos', icon: Calendar, count: '15' },
                  { title: 'Financeiro', desc: 'Dízimos, ofertas e pagamentos', icon: DollarSign, count: 'R$ 45k' },
                  { title: 'Relatórios', desc: 'Estatísticas e análises', icon: BarChart3, count: '12' },
                  { title: 'Notificações', desc: 'Avisos e comunicados', icon: Bell, count: '5' },
                  { title: 'Banco de Dados', desc: 'Backup e manutenção', icon: Database, count: '100%' },
                  { title: 'Segurança', desc: 'Logs e acessos', icon: Shield, count: 'OK' },
                  { title: 'Configurações', desc: 'Personalização do sistema', icon: Settings, count: '' },
                ].map((module) => {
                  const Icon = module.icon;
                  return (
                    <Card 
                      key={module.title} 
                      className="card-elevated hover:shadow-lg transition-all cursor-pointer group border-none"
                      onClick={() => {
                        if (module.title === 'Usuários') setActiveTab('users');
                      }}
                    >
                      <CardContent className="p-5">
                        <div className="flex items-center justify-between mb-3">
                          <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors" style={{ backgroundColor: `${churchConfig.primaryColor}20` }}>
                            <Icon className="h-5 w-5" style={{ color: churchConfig.primaryColor }} />
                          </div>
                          {module.count && (
                            <Badge variant="secondary" className="text-xs font-normal">
                              {module.count}
                            </Badge>
                          )}
                        </div>
                        <h3 className="font-semibold mb-1">{module.title}</h3>
                        <p className="text-xs text-muted-foreground">{module.desc}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB: USUÁRIOS (Advanced User Management) */}
          {activeTab === 'users' && (
             <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-lg p-4 mb-6 flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                    <div>
                        <h3 className="font-medium text-blue-900 dark:text-blue-300">Gerenciamento de Usuários</h3>
                        <p className="text-sm text-blue-700 dark:text-blue-400 mt-1">
                            Aqui você pode visualizar todos os usuários cadastrados, alterar suas funções (ex: promover um Membro a Líder ou Pastor) e ver quem está online.
                            Use os filtros abaixo para encontrar pessoas específicas.
                        </p>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                    <div>
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <Users className="h-5 w-5 text-muted-foreground" />
                            Lista de Usuários
                        </h2>
                    </div>
                    <div className="flex items-center gap-2 bg-card p-1 rounded-lg border shadow-sm">
                        <Badge variant="outline" className="h-7 bg-muted/50">
                            Total: {totalUsers}
                        </Badge>
                        <Badge variant="outline" className="h-7 text-green-600 bg-green-50 border-green-200">
                            Online: {totalOnline}
                        </Badge>
                    </div>
                </div>

                {/* Filters */}
                <div className="bg-card border rounded-lg p-4 mb-6 shadow-sm">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="relative md:col-span-2">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Buscar por nome ou email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-9 pr-4 py-2 border rounded-md bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            />
                        </div>
                        <div>
                            <select
                                value={filterRole}
                                onChange={(e) => setFilterRole(e.target.value)}
                                className="w-full p-2 border rounded-md bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            >
                                <option value="all">Todas as Funções</option>
                                <option value="admin">Administrador</option>
                                <option value="pastor">Pastor</option>
                                <option value="leader">Líder</option>
                                <option value="editor">Editor</option>
                                <option value="member">Membro</option>
                                <option value="visitor">Visitante</option>
                            </select>
                        </div>
                        <div>
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="w-full p-2 border rounded-md bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            >
                                <option value="all">Todos os Status</option>
                                <option value="online">Online Agora</option>
                                <option value="offline">Offline</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Users Table */}
                <Card className="card-elevated overflow-hidden border-none shadow-md">
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-muted/50 border-b">
                                    <tr>
                                        <th className="p-4 text-left font-semibold text-muted-foreground">Usuário</th>
                                        <th className="p-4 text-left font-semibold text-muted-foreground">Status</th>
                                        <th className="p-4 text-left font-semibold text-muted-foreground">Função</th>
                                        <th className="p-4 text-left font-semibold text-muted-foreground">Tipo de Pastor</th>
                                        <th className="p-4 text-right font-semibold text-muted-foreground">Última Atividade</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {isLoadingUsers ? (
                                        <tr>
                                            <td colSpan={5} className="p-12 text-center text-muted-foreground">
                                                <div className="flex flex-col items-center gap-2">
                                                    <div className="h-6 w-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                                                    <p>Carregando usuários...</p>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : filteredUsers.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="p-8 text-center text-muted-foreground">
                                                Nenhum usuário encontrado com os filtros selecionados.
                                            </td>
                                        </tr>
                                    ) : (
                                        filteredUsers.map(u => (
                                            <tr key={u.id} className="hover:bg-muted/20 transition-colors">
                                                <td className="p-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold" style={{ backgroundColor: `${churchConfig.primaryColor}20`, color: churchConfig.primaryColor }}>
                                                            {u.name.charAt(0).toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <div className="font-medium text-foreground">{u.name}</div>
                                                            <div className="text-xs text-muted-foreground">{u.email}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="p-4">
                                                    {isOnline(u.lastActiveAt as any) ? (
                                                        <div className="flex items-center gap-1.5">
                                                            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                                                            <span className="text-green-700 font-medium text-xs">Online</span>
                                                        </div>
                                                    ) : (
                                                        <div className="flex items-center gap-1.5">
                                                            <div className="h-2 w-2 rounded-full bg-muted-foreground/30" />
                                                            <span className="text-muted-foreground text-xs">Offline</span>
                                                        </div>
                                                    )}
                                                </td>
                                                <td className="p-4">
                                                    <select
                                                        className="bg-background border rounded-md px-2 py-1 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all cursor-pointer hover:bg-muted/50"
                                                        value={u.role}
                                                        onChange={(e) => handleRoleUpdate(u.id, e.target.value)}
                                                        style={{ accentColor: churchConfig.primaryColor }}
                                                    >
                                                        <option value="visitor">Visitante</option>
                                                        <option value="member">Membro</option>
                                                        <option value="leader">Líder</option>
                                                        <option value="editor">Editor</option>
                                                        <option value="admin">Administrador</option>
                                                        <option value="pastor">Pastor</option>
                                                    </select>
                                                </td>
                                                <td className="p-4">
                                                    {u.role === 'pastor' ? (
                                                        <select
                                                            className="bg-background border rounded-md px-2 py-1 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all w-full max-w-[140px]"
                                                            value={u.pastorType || ''}
                                                            onChange={(e) => handlePastorTypeUpdate(u.id, e.target.value)}
                                                        >
                                                            <option value="" disabled>Selecione...</option>
                                                            {pastorTypes.map(type => (
                                                                <option key={type} value={type}>{type}</option>
                                                            ))}
                                                        </select>
                                                    ) : (
                                                        <span className="text-muted-foreground/30 text-xs">-</span>
                                                    )}
                                                </td>
                                                <td className="p-4 text-right text-muted-foreground text-xs">
                                                    {u.lastActiveAt ? (
                                                        <div className="flex flex-col items-end">
                                                            <span>{new Date(u.lastActiveAt).toLocaleDateString()}</span>
                                                            <span className="text-[10px]">{new Date(u.lastActiveAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                                                        </div>
                                                    ) : 'Nunca'}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
             </div>
          )}

          {/* TAB: SOLICITAÇÕES */}
          {activeTab === 'requests' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-bold">Solicitações Pendentes</h2>
                  <p className="text-muted-foreground">Gerencie as solicitações de acesso à liderança.</p>
                </div>
                <Badge variant="outline" className="text-sm px-3 py-1">
                  {pendingRequests.length} pendentes
                </Badge>
              </div>

              {pendingRequests.length === 0 ? (
                <Card className="border-dashed">
                  <CardContent className="py-12 flex flex-col items-center justify-center text-center">
                    <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-4">
                      <Check className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <h3 className="font-semibold text-lg">Tudo limpo!</h3>
                    <p className="text-muted-foreground max-w-sm mt-1">Não há novas solicitações de acesso pendentes no momento.</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4">
                  {pendingRequests.map((request) => (
                    <Card key={request.id} className="card-elevated hover:shadow-md transition-all">
                      <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-bold text-lg">{request.name}</h3>
                              <Badge variant="secondary">{request.ministry}</Badge>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-1 gap-x-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">Email:</span> {request.email}
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">Tel:</span> {request.phone}
                              </div>
                              <div className="flex items-center gap-2 sm:col-span-2">
                                <span className="font-medium text-foreground">Data:</span> {new Date(request.createdAt).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 self-end md:self-center">
                            <Button 
                              variant="outline" 
                              className="border-red-200 hover:bg-red-50 text-red-600 hover:text-red-700"
                              onClick={() => handleStatusUpdate(request.id, 'rejected')}
                            >
                              <X className="h-4 w-4 mr-2" />
                              Rejeitar
                            </Button>
                            <Button 
                              className="bg-green-600 hover:bg-green-700 text-white"
                              onClick={() => handleStatusUpdate(request.id, 'approved')}
                            >
                              <Check className="h-4 w-4 mr-2" />
                              Aprovar
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB: APROVAÇÕES / HISTÓRICO */}
          {activeTab === 'approvals' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="mb-6">
                <h2 className="text-xl font-bold">Histórico de Solicitações</h2>
                <p className="text-muted-foreground">Visualize o histórico de aprovações e rejeições.</p>
              </div>

              <div className="space-y-6">
                {/* Aprovados */}
                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-green-600">
                    <CheckCircle2 className="h-5 w-5" />
                    Aprovados Recentemente
                  </h3>
                  {approvedRequests.length === 0 ? (
                    <p className="text-sm text-muted-foreground italic">Nenhum registro de aprovação.</p>
                  ) : (
                    <div className="bg-card border rounded-lg overflow-hidden">
                      <table className="w-full text-sm">
                        <thead className="bg-muted/50 border-b">
                          <tr>
                            <th className="p-3 text-left">Nome</th>
                            <th className="p-3 text-left">Ministério</th>
                            <th className="p-3 text-left">Data</th>
                            <th className="p-3 text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {approvedRequests.slice(0, 10).map((req) => (
                            <tr key={req.id}>
                              <td className="p-3 font-medium">{req.name}</td>
                              <td className="p-3">{req.ministry}</td>
                              <td className="p-3 text-muted-foreground">{new Date(req.updatedAt).toLocaleDateString()}</td>
                              <td className="p-3 text-right">
                                <Badge className="bg-green-100 text-green-800 hover:bg-green-200 border-none">Aprovado</Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Rejeitados */}
                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-red-600">
                    <AlertCircle className="h-5 w-5" />
                    Rejeitados Recentemente
                  </h3>
                  {rejectedRequests.length === 0 ? (
                    <p className="text-sm text-muted-foreground italic">Nenhum registro de rejeição.</p>
                  ) : (
                    <div className="bg-card border rounded-lg overflow-hidden">
                      <table className="w-full text-sm">
                        <thead className="bg-muted/50 border-b">
                          <tr>
                            <th className="p-3 text-left">Nome</th>
                            <th className="p-3 text-left">Ministério</th>
                            <th className="p-3 text-left">Data</th>
                            <th className="p-3 text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y">
                          {rejectedRequests.slice(0, 10).map((req) => (
                            <tr key={req.id}>
                              <td className="p-3 font-medium">{req.name}</td>
                              <td className="p-3">{req.ministry}</td>
                              <td className="p-3 text-muted-foreground">{new Date(req.updatedAt).toLocaleDateString()}</td>
                              <td className="p-3 text-right">
                                <Badge variant="destructive" className="bg-red-100 text-red-800 hover:bg-red-200 border-none">Rejeitado</Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Create User Modal */}
        {isCreateUserOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                <div className="bg-card w-full max-w-md rounded-xl shadow-xl border overflow-hidden animate-in zoom-in-95 duration-200">
                    <div className="flex justify-between items-center p-4 border-b">
                        <h3 className="font-bold text-lg">Aprovar e Criar Usuário</h3>
                        <button onClick={() => setIsCreateUserOpen(false)} className="p-1 hover:bg-muted rounded-full transition-colors">
                            <CloseIcon className="h-5 w-5 text-muted-foreground" />
                        </button>
                    </div>
                    <form onSubmit={finalizeApproval} className="p-4 space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Nome</label>
                            <input 
                                type="text" 
                                value={createUserData.name} 
                                onChange={e => setCreateUserData({...createUserData, name: e.target.value})}
                                className="w-full p-2 border rounded-md bg-background"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Email</label>
                            <input 
                                type="email" 
                                value={createUserData.email} 
                                onChange={e => setCreateUserData({...createUserData, email: e.target.value})}
                                className="w-full p-2 border rounded-md bg-background"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Senha Temporária</label>
                            <input 
                                type="text" 
                                value={createUserData.password} 
                                onChange={e => setCreateUserData({...createUserData, password: e.target.value})}
                                className="w-full p-2 border rounded-md bg-background"
                                placeholder="Defina uma senha..."
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Função</label>
                                <select 
                                    value={createUserData.role} 
                                    onChange={e => setCreateUserData({...createUserData, role: e.target.value})}
                                    className="w-full p-2 border rounded-md bg-background"
                                >
                                    <option value="member">Membro</option>
                                    <option value="leader">Líder</option>
                                    <option value="editor">Editor</option>
                                    <option value="admin">Administrador</option>
                                    <option value="pastor">Pastor</option>
                                </select>
                            </div>
                            {createUserData.role === 'pastor' && (
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Tipo</label>
                                    <select 
                                        value={createUserData.pastorType} 
                                        onChange={e => setCreateUserData({...createUserData, pastorType: e.target.value})}
                                        className="w-full p-2 border rounded-md bg-background"
                                    >
                                        <option value="">Selecione...</option>
                                        {pastorTypes.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                            )}
                        </div>
                        
                        <div className="pt-4 flex justify-end gap-2">
                            <Button type="button" variant="outline" onClick={() => setIsCreateUserOpen(false)}>Cancelar</Button>
                            <Button type="submit" style={{ backgroundColor: churchConfig.primaryColor }}>Confirmar Aprovação</Button>
                        </div>
                    </form>
                </div>
            </div>
        )}
      </div>
    </MainLayout>
  );
}
