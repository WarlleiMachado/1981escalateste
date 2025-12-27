import { useParams, Link } from 'react-router-dom';
import { useEffect, useState, useContext, useRef } from 'react';
import ReactPlayer from 'react-player';
import { ThumbsUp, Download, Eye, Heart, Share2 } from 'lucide-react';
import { getVideoById } from '@/lib/pregacoes/mockData';
import type { Video } from '@/types/pregacoes';
import CommentSection from '@/components/pregacoes/comments/CommentSection';
import { AnimatePresence, motion } from 'framer-motion';
import { FavoritesContext } from '@/contexts/pregacoes/FavoritesContext';
import { toast } from 'sonner';
import copy from 'copy-to-clipboard';
import RelatedVideos from '@/components/pregacoes/RelatedVideos';
import { formatNumber } from '@/lib/pregacoes/utils';
import { useHistory } from '@/contexts/pregacoes/HistoryContext';

const Player = () => {
    const { id } = useParams<{ id: string }>();
    const [video, setVideo] = useState<Video | null>(null);
    const [loading, setLoading] = useState(true);
    const { favoriteIds, addFavorite, removeFavorite } = useContext(FavoritesContext);
    const { addOrUpdateHistory, getHistoryItem } = useHistory();

    const playerRef = useRef<any>(null);
    const [currentProgress, setCurrentProgress] = useState(0);

    const [isLiked, setIsLiked] = useState(false);
    const [localLikes, setLocalLikes] = useState(0);
    const [loop, setLoop] = useState(false);
    const [showSettings, setShowSettings] = useState(false);

    const isFavorited = id ? favoriteIds.includes(id) : false;

    useEffect(() => {
        setLoading(true);
        if (id) {
            const foundVideo = getVideoById(id);
            setTimeout(() => {
                if (foundVideo) {
                    setVideo(foundVideo);
                    setLocalLikes(foundVideo.likes);
                }
                setLoading(false);
            }, 500);
        } else {
            setLoading(false);
        }

        // Cleanup function to save progress on unmount
        return () => {
            if (video && currentProgress > 1) {
                const duration = playerRef.current?.getDuration() || 0;
                // Save only if it's not almost finished
                if (duration > 0 && (currentProgress / duration) < 0.95) {
                    addOrUpdateHistory({ videoId: video.id, progress: currentProgress, totalDuration: duration });
                }
            }
        };
    }, [id]);

    const handleLike = () => {
        setIsLiked(!isLiked);
        setLocalLikes(prev => isLiked ? prev - 1 : prev + 1);
        toast(isLiked ? 'Curtida removida' : 'Você curtiu o vídeo!');
    };

    const handleFavorite = () => {
        if (!id) return;
        if (isFavorited) {
            removeFavorite(id);
            toast('Removido dos favoritos.');
        } else {
            addFavorite(id);
            toast('Adicionado aos favoritos!');
        }
    };

    const handleShare = async () => {
        const shareData = {
            title: video!.title,
            text: `Assista a "${video!.title}" no AddLoop!`,
            url: window.location.href,
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (error) {
                if (error instanceof DOMException && error.name === 'AbortError') {
                    // User cancelled
                } else {
                    copy(window.location.href);
                    toast.error('Falha ao compartilhar. Link copiado!');
                }
            }
        } else {
            copy(window.location.href);
            toast.success('Compartilhamento nativo não suportado. Link copiado!');
        }
    };

    const handleProgress = (state: any) => {
        setCurrentProgress(state.playedSeconds);
    };

    const handleReady = () => {
        if (id) {
            const historyItem = getHistoryItem(id);
            if (historyItem && historyItem.progress > 1) {
                playerRef.current?.seekTo(historyItem.progress, 'seconds');
                toast('Continuando de onde você parou.');
            }
        }
    };

    const ReactPlayerAny = ReactPlayer as any;

    return (
        <AnimatePresence mode="wait">
            {loading ? (
                <motion.div key="loader" exit={{ opacity: 0 }} className="flex items-center justify-center min-h-[calc(100vh-80px)]">
                    <div className="w-16 h-16 border-4 border-brand border-t-transparent rounded-full animate-spin"></div>
                </motion.div>
            ) : !video ? (
                <motion.div key="not-found" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] text-center px-4">
                    <h2 className="text-2xl font-bold text-foreground">Vídeo não encontrado</h2>
                    <p className="mt-2 text-muted-foreground">O vídeo que você está procurando não existe ou foi movido.</p>
                    <Link to="/pregacoes" className="mt-6 px-4 py-2 bg-brand text-white font-semibold rounded-md hover:bg-brand-dark transition-colors">
                        Voltar para o Início
                    </Link>
                </motion.div>
            ) : (
                <motion.div key="player" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
                        <div className="lg:col-span-2">
                            <div className="aspect-video bg-black rounded-lg overflow-hidden shadow-2xl shadow-black/30 dark:shadow-brand/20 mb-4 relative group">
                                <ReactPlayerAny
                                    ref={playerRef}
                                    url={video.youtubeUrl}
                                    playing={true}
                                    loop={loop}
                                    controls={true}
                                    width="100%"
                                    height="100%"
                                    onProgress={handleProgress}
                                    onReady={handleReady}
                                />
                                {/* Settings Overlay (simplistic approach - would be cleaner with a dropdown component) */}
                                {showSettings && (
                                    <div className="absolute top-4 right-4 bg-black/80 backdrop-blur text-white p-4 rounded-lg shadow-xl z-20 w-48 animate-in fade-in zoom-in-95 duration-200">
                                        <h4 className="text-sm font-bold mb-3 border-b border-gray-700 pb-2">Configurações</h4>
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm">Loop</span>
                                            <button
                                                onClick={() => setLoop(!loop)}
                                                className={`w-10 h-5 rounded-full relative transition-colors ${loop ? 'bg-brand' : 'bg-gray-600'}`}
                                            >
                                                <div className={`w-3 h-3 bg-white rounded-full absolute top-1 transition-all ${loop ? 'left-6' : 'left-1'}`} />
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="py-2">
                                <span className="inline-block bg-green-200 text-green-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full dark:bg-green-900 dark:text-green-300 mb-3">
                                    {video.category}
                                </span>

                                <h1 className="text-2xl md:text-3xl font-bold text-foreground">{video.title}</h1>

                                <div className="flex items-center gap-x-4 gap-y-2 text-sm text-muted-foreground flex-wrap mt-2">
                                    <span className="flex items-center gap-1.5"><Eye size={16} /><span>{formatNumber(video.views)} visualizações</span></span>
                                    <span className="flex items-center gap-1.5"><ThumbsUp size={16} /><span>{formatNumber(localLikes)} curtidas</span></span>
                                </div>

                                <div className="flex items-center gap-2 md:gap-3 my-4 border-y border-border py-3">
                                    <button onClick={handleLike} className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-3 py-2 rounded-md transition-colors ${isLiked ? 'bg-blue-500 text-white' : 'bg-muted hover:bg-muted/80'}`}>
                                        <ThumbsUp size={18} /> <span className="font-semibold">Curtir</span>
                                    </button>
                                    <button onClick={handleFavorite} className="flex-1 md:flex-none flex items-center justify-center gap-2 px-3 py-2 rounded-md bg-muted hover:bg-muted/80 transition-colors">
                                        <Heart size={18} className={isFavorited ? 'fill-red-500 text-red-500' : ''} /> <span className="font-semibold">Favorito</span>
                                    </button>
                                    <button
                                        onClick={() => setShowSettings(!showSettings)}
                                        className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-3 py-2 rounded-md transition-colors ${showSettings ? 'bg-brand text-white' : 'bg-muted hover:bg-muted/80'}`}
                                    >
                                        <Share2 size={18} className="hidden" /> {/* Using share icon space for consistency/size - replacing with valid one below */}
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-settings"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></svg>
                                        <span className="font-semibold">Opções</span>
                                    </button>
                                    <button onClick={handleShare} className="flex-1 md:flex-none flex items-center justify-center gap-2 px-3 py-2 rounded-md bg-muted hover:bg-muted/80 transition-colors">
                                        <Share2 size={18} /> <span className="font-semibold">Compartilhar</span>
                                    </button>
                                </div>

                                <div className="p-4 bg-muted dark:bg-card rounded-lg">
                                    <h2 className="font-bold text-lg mb-2 text-foreground">Descrição</h2>
                                    <p className="text-sm text-foreground/80 whitespace-pre-wrap leading-relaxed">{video.description}</p>
                                </div>

                                <CommentSection videoId={video.id} />
                            </div>
                        </div>

                        <div className="lg:col-span-1 mt-8 lg:mt-0">
                            <RelatedVideos currentVideoId={video.id} />
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Player;
