import { Toaster } from "@/components/ui/toaster";
import { useState, useEffect } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "@/contexts/AppContext";

// Pages
import Index from "./pages/Index";
import JornadaVida from "./pages/JornadaVida";
import Oracao from "./pages/Oracao";
import Biblia from "./pages/Biblia";
import Programacoes from "./pages/Programacoes";
import Perfil from "./pages/Perfil";
import NotFound from "./pages/NotFound";
import FonteNews from "./pages/FonteNews";
import Cultos from "./pages/Cultos";
import Eventos from "./pages/Eventos";
import ChatLideres from "./pages/ChatLideres";
import Agenda from "./pages/Agenda";
import Cursos from "./pages/Cursos";
import Pregacoes from "./pages/Pregacoes";
import Ministerios from "./pages/Ministerios";
import AgendaPastoral from "./pages/AgendaPastoral";
import Localizacao from "./pages/Localizacao";
import Admin from "./pages/Admin";
import Configuracoes from "./pages/Configuracoes";
import Gerenciamento from "./pages/Gerenciamento";
import PainelPastoral from "./pages/PainelPastoral";
import TermsOfUse from "@/pages/legal/TermsOfUse";
import PrivacyPolicy from "@/pages/legal/PrivacyPolicy";
import CookiePolicy from "@/pages/legal/CookiePolicy";
import CookieConsent from "@/components/shared/CookieConsent";
import { MaintenanceProvider } from "@/contexts/MaintenanceContext";
import MaintenanceGuard from "@/components/maintenance/MaintenanceGuard";
import MaintenanceModeEditPage from "@/modules/painel-pastoral/pages/MaintenanceModeEditPage";
import Lideres from "./pages/Lideres";
import RequestAccess from "./pages/RequestAccess";
import Login from "./pages/Login";
import MagicLogin from "./pages/MagicLogin";
import UpdatePassword from "./pages/UpdatePassword";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { sendAnonymousHeartbeat } from "@/services/apiService";


const queryClient = new QueryClient();

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading resources
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    // Anonymous Heartbeat
    const pingHeartbeat = () => {
      const user = localStorage.getItem('organize_user'); // Assuming this key stores user info
      if (!user) {
        let sessionId = localStorage.getItem('anonymous_sessionId');
        if (!sessionId) {
          sessionId = crypto.randomUUID();
          localStorage.setItem('anonymous_sessionId', sessionId);
        }
        sendAnonymousHeartbeat(sessionId);
      }
    };

    pingHeartbeat();
    const interval = setInterval(pingHeartbeat, 60000); // Every minute

    return () => {
        clearTimeout(timer);
        clearInterval(interval);
    };
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background transition-colors duration-300">
        <div className="flex flex-col items-center animate-pulse">
          <img src="/loading.gif" alt="Carregando..." className="w-24 h-24 object-contain" />
        </div>
      </div>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <MaintenanceProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <MaintenanceGuard>
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<Index />} />
                  <Route path="/jornada-vida" element={<JornadaVida />} />
                  <Route path="/oracao" element={<Oracao />} />
                  <Route path="/biblia" element={<Biblia />} />
                  <Route path="/programacoes" element={<Programacoes />} />
                  <Route path="/perfil" element={<Perfil />} />
                  <Route path="/fonte-news" element={<FonteNews />} />
                  <Route path="/cultos" element={<Cultos />} />
                  <Route path="/eventos" element={<Eventos />} />
                  <Route path="/chat-lideres" element={<ChatLideres />} />
                  <Route path="/agenda" element={<Agenda />} />
                  <Route path="/cursos" element={<Cursos />} />
                  <Route path="/pregacoes/*" element={<Pregacoes />} />
                  <Route path="/ministerios" element={<Ministerios />} />
                  <Route path="/localizacao" element={<Localizacao />} />
                  <Route path="/termos" element={<TermsOfUse />} />
                  <Route path="/privacidade" element={<PrivacyPolicy />} />
                  <Route path="/cookies" element={<CookiePolicy />} />
                  <Route path="/lideres" element={<Lideres />} />
                  <Route path="/solicitar-acesso" element={<RequestAccess />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/acessoautenticadorprivado" element={<Login />} />
                  <Route path="/magic-login" element={<MagicLogin />} />
                  <Route path="/update-password" element={<UpdatePassword />} />

                  {/* Dev Only */}
                  <Route element={<ProtectedRoute allowedRoles={['dev']} />}>
                    <Route path="/painel-dev" element={<Gerenciamento />} />
                    <Route path="/painel-dev/:tab" element={<Gerenciamento />} />
                  </Route>

                  {/* Admin & Dev */}
                  <Route element={<ProtectedRoute allowedRoles={['dev', 'admin']} />}>
                    <Route path="/admin" element={<Admin />} />
                    <Route path="/configuracoes" element={<Configuracoes />} />
                  </Route>

                  {/* Pastor & Dev */}
                  <Route element={<ProtectedRoute allowedRoles={['dev', 'pastor']} />}>
                    <Route path="/painel-pastoral/*" element={<PainelPastoral />} />
                    <Route path="/agenda-pastoral" element={<AgendaPastoral />} />
                  </Route>

                  <Route path="*" element={<NotFound />} />
                </Routes>
              </MaintenanceGuard>
              <CookieConsent />
            </BrowserRouter>
          </TooltipProvider>
        </MaintenanceProvider>
      </AppProvider>
    </QueryClientProvider>
  )
};

export default App;
