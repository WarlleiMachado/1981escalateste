import { useContext, useState } from 'react';
import { useAuth } from '@/contexts/pregacoes/AuthContext';
import { useHistory } from '@/contexts/pregacoes/HistoryContext';
import { FavoritesContext } from '@/contexts/pregacoes/FavoritesContext';
import { useNavigate } from 'react-router-dom';
import { User, LogOut, Clock, Heart, Settings, Edit2 } from 'lucide-react';
import { getMockData, getVideoById } from '@/lib/pregacoes/mockData';
import HistoryVideoCard from '@/components/pregacoes/HistoryVideoCard';
import { Link } from 'react-router-dom';
import ProfilePictureModal from '@/components/pregacoes/profile/ProfilePictureModal';

const Profile = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const { history } = useHistory();
    const { favoriteIds } = useContext(FavoritesContext);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Get video details for history items
    const historyVideos = history.map(item => {
        const video = getVideoById(item.videoId);
        return video ? { ...video, ...item } : null;
    }).filter(v => v !== null); // Remove nulls

    if (!user) {
        navigate('/pregacoes/login');
        return null; // or loading
    }

    const handleLogout = () => {
        logout();
        navigate('/pregacoes/login');
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[80vh]">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar / User Info */}
                <div className="w-full md:w-1/4">
                    <div className="bg-card p-6 rounded-xl shadow-lg border border-border text-center">
                        <div className="relative w-24 h-24 mx-auto mb-4 group cursor-pointer" onClick={() => setIsModalOpen(true)}>
                            <div className="w-full h-full bg-blue-500 rounded-full flex items-center justify-center text-white text-3xl font-bold overflow-hidden shadow-md">
                                {user.avatarUrl ? (
                                    <img src={user.avatarUrl} alt="Perfil" className="w-full h-full object-cover" />
                                ) : (
                                    user.email.charAt(0).toUpperCase()
                                )}
                            </div>
                            <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <Edit2 className="text-white w-6 h-6" />
                            </div>
                        </div>
                        <h2 className="text-xl font-bold text-foreground break-all">{user.email}</h2>
                        <p className="text-sm text-brand font-semibold mt-1">{user.isAdmin ? 'Administrador' : 'Membro'}</p>

                        <div className="mt-6 space-y-3">
                            <button onClick={handleLogout} className="flex items-center justify-center w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                                <LogOut size={18} className="mr-2" />
                                Sair
                            </button>
                        </div>
                    </div>

                    <ProfilePictureModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

                    <div className="mt-6 bg-card p-6 rounded-xl shadow-lg border border-border">
                        <h3 className="text-lg font-bold text-foreground mb-4">Estatísticas</h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center text-muted-foreground"><Heart size={18} className="mr-2" /> Favoritos</div>
                                <span className="font-bold text-foreground">{favoriteIds.length}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center text-muted-foreground"><Clock size={18} className="mr-2" /> Assistidos</div>
                                <span className="font-bold text-foreground">{history.length}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content / History */}
                <div className="w-full md:w-3/4">
                    <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center">
                        <Clock className="mr-3" /> Histórico de Visualização
                    </h2>

                    {historyVideos.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {historyVideos.map(video => (
                                // @ts-ignore
                                <HistoryVideoCard key={video.videoId} video={video} />
                            ))}
                        </div>
                    ) : (
                        <div className="bg-card p-8 rounded-xl shadow border border-border text-center">
                            <p className="text-muted-foreground">Você ainda não assistiu a nenhum vídeo.</p>
                            <Link to="/pregacoes" className="inline-block mt-4 text-brand hover:underline font-semibold">Começar a assistir</Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
