import { useContext } from 'react';
import { FavoritesContext } from '@/contexts/pregacoes/FavoritesContext';
import { getMockData } from '@/lib/pregacoes/mockData';
import VideoCard from '@/components/pregacoes/VideoCard';

const Favorites = () => {
    const { favoriteIds } = useContext(FavoritesContext);
    const allVideos = getMockData().flatMap(c => c.videos);
    const favoriteVideos = allVideos.filter(video => favoriteIds.includes(video.id));

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[60vh]">
            <h1 className="text-3xl font-bold mb-8 text-foreground">Meus Favoritos</h1>
            {favoriteVideos.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {favoriteVideos.map(video => (
                        <VideoCard key={video.id} video={video} />
                    ))}
                </div>
            ) : (
                <div className="text-center text-muted-foreground mt-12">
                    <p className="text-xl">Você ainda não tem vídeos favoritos.</p>
                </div>
            )}
        </div>
    );
};

export default Favorites;
