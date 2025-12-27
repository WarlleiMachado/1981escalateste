import { useEffect, useState } from 'react';
import { getMockData } from '@/lib/pregacoes/mockData';
import type { Video } from '@/types/pregacoes';
import VideoCard from '@/components/pregacoes/VideoCard';
import { Trophy } from 'lucide-react';

const MostWatched = () => {
    const [videos, setVideos] = useState<Video[]>([]);

    useEffect(() => {
        const allVideos = getMockData().flatMap(c => c.videos);
        // Sort by views descending
        const sorted = allVideos.sort((a, b) => b.views - a.views).slice(0, 20);
        setVideos(sorted);
    }, []);

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[60vh]">
            <div className="flex items-center gap-3 mb-8">
                <Trophy className="text-yellow-500" size={32} />
                <h1 className="text-3xl font-bold text-foreground">Mais Vistos</h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {videos.map(video => (
                    <VideoCard key={video.id} video={video} />
                ))}
            </div>
        </div>
    );
};

export default MostWatched;
