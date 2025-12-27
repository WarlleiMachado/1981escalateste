import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ToastProvider } from './contexts/ToastContext';
import { MemberProvider } from './contexts/MemberContext';
import { AvailabilityProvider } from './contexts/AvailabilityContext';
import { AppointmentProvider } from './contexts/AppointmentContext';
import { ActivityProvider } from './contexts/ActivityContext';
import { ThemeCustomizationProvider } from './contexts/ThemeCustomizationContext';
import { PrayerProvider } from './contexts/PrayerContext';
import { TaskProvider } from './contexts/TaskContext';
import Layout from './components/Layout';
import Painel from './pages/Painel';
import ConfiguracoesGerais from './pages/ConfiguracoesGerais';
import Disponibilidade from './pages/Disponibilidade';
import Login from './pages/Login';
import Register from './pages/Register';
import Membros from './pages/Membros';
import Atendimentos from './pages/Atendimentos';
import Agenda from './pages/Agenda';
import Perfil from '../../pages/Perfil';
import Relatorios from './pages/Relatorios';
import Oracoes from './pages/Oracoes';
import Tarefas from './pages/Tarefas';
import ToastContainer from './components/shared/ToastContainer';

const ProtectedRoute: React.FC<{ children: React.ReactNode; allowedRoles?: string[] }> = ({ children, allowedRoles }) => {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/painel-pastoral/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && user && user.role) {
    // Dev always has access
    if (user.role === 'dev') {
        return <>{children}</>;
    }

    if (user.role === 'pastor') {
        // If allowedRoles includes 'pastor', access granted
        if (allowedRoles.includes('pastor')) return <>{children}</>;
        
        // If user has specific pastor type and it is allowed
        if (user.pastorType && allowedRoles.includes(user.pastorType)) return <>{children}</>;
    }

    const userRoles = Array.isArray(user.role) ? user.role : [user.role];
    // Se o usuário tiver qualquer um dos papéis permitidos, acesso concedido
    if (!allowedRoles.some(role => userRoles.includes(role))) {
      return <Navigate to="/painel-pastoral/agenda" replace />;
    }
  } else if (allowedRoles) {
    return <Navigate to="/painel-pastoral/agenda" replace />;
  }

  return <>{children}</>;
};

// Definição dos grupos de permissão
const ALL_PASTORS = ['pastor'];

const ADMIN_PASTORS = [
  'Presidente',
  'Titular',
  'Interino'
];

function AppRoutes() {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />

      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/painel-pastoral/agenda" />} />
        <Route path="agenda" element={<Agenda />} />

        <Route path="painel" element={<ProtectedRoute><Painel /></ProtectedRoute>} />
        <Route path="perfil" element={<ProtectedRoute><Perfil standalone={true} /></ProtectedRoute>} />
        <Route path="oracoes" element={<ProtectedRoute><Oracoes /></ProtectedRoute>} />

        {/* Rotas Administrativas/Pastorais */}
        <Route path="membros" element={<ProtectedRoute allowedRoles={ADMIN_PASTORS}><Membros /></ProtectedRoute>} />
        <Route path="atendimentos" element={<ProtectedRoute allowedRoles={ALL_PASTORS}><Atendimentos /></ProtectedRoute>} />
        <Route path="disponibilidade" element={<ProtectedRoute allowedRoles={ALL_PASTORS}><Disponibilidade /></ProtectedRoute>} />
        <Route path="tarefas" element={<ProtectedRoute allowedRoles={ALL_PASTORS}><Tarefas /></ProtectedRoute>} />
        <Route path="relatorios" element={<ProtectedRoute allowedRoles={ADMIN_PASTORS}><Relatorios /></ProtectedRoute>} />
        <Route path="configuracoes" element={<ProtectedRoute allowedRoles={['Presidente', 'Titular']}><ConfiguracoesGerais /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/agenda" />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <ThemeCustomizationProvider>
      <ToastProvider>
        <MemberProvider>
          <ActivityProvider>
            <AuthProvider>
              <AvailabilityProvider>
                <AppointmentProvider>
                  <PrayerProvider>
                    <TaskProvider>
                      <AppRoutes />
                      <ToastContainer />
                    </TaskProvider>
                  </PrayerProvider>
                </AppointmentProvider>
              </AvailabilityProvider>
            </AuthProvider>
          </ActivityProvider>
        </MemberProvider>
      </ToastProvider>
    </ThemeCustomizationProvider>
  );
}

export default App;
