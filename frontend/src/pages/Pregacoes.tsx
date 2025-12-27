import { Routes, Route } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
// Sub-app components
import Header from '@/components/pregacoes/PregacoesHeader';
// Footer removed
import Home from '@/pages/pregacoes/Home';
import Player from '@/pages/pregacoes/Player';
import Profile from '@/pages/pregacoes/Profile';
import Login from '@/pages/pregacoes/Login';
import Favorites from '@/pages/pregacoes/Favorites';
import MostWatched from '@/pages/pregacoes/MostWatched';
import Admin from '@/pages/pregacoes/Admin';

// Contexts
import { AuthProvider } from '@/contexts/pregacoes/AuthContext';
import { FavoritesProvider } from '@/contexts/pregacoes/FavoritesContext';
import { HistoryProvider } from '@/contexts/pregacoes/HistoryContext';

export default function Pregacoes() {
  return (
    <MainLayout>
      {/* We wrap the sub-app with its own providers */}
      <AuthProvider>
        <FavoritesProvider>
          <HistoryProvider>
            <div className="flex flex-col min-h-[calc(100vh-4rem)] bg-background">
              <Header />
              <div className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/watch/:id" element={<Player />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/favorites" element={<Favorites />} />
                  <Route path="/most-watched" element={<MostWatched />} />
                  <Route path="/admin" element={<Admin />} />
                </Routes>
              </div>
              {/* Footer removed to use global Layout footer */}
            </div>
          </HistoryProvider>
        </FavoritesProvider>
      </AuthProvider>
    </MainLayout>
  );
}
