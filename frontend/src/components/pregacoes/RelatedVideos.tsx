import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMockData } from '@/lib/pregacoes/mockData';
import { Video } from '@/types/pregacoes';

interface RelatedVideosProps {
    currentVideoId: string;
}

const RelatedVideos = ({ currentVideoId }: RelatedVideosProps) => {
    const [related, setRelated] = useState<Video[]>([]);

    useEffect(() => {
        const allVideos = getMockData().flatMap(c => c.videos);
        // Simple logic: get other videos from the same category
        const currentVideo = allVideos.find(v => v.id === currentVideoId);
        if (currentVideo) {
            const relatedVideos = allVideos
                .filter(v => v.category === currentVideo.category && v.id !== currentVideoId)
                .slice(0, 10); // Limit to 10 related videos
            setRelated(relatedVideos);
        }
    }, [currentVideoId]);

    return (
        <div className="bg-muted dark:bg-card p-4 rounded-lg">
            <h3 className="text-lg font-bold text-foreground mb-4">Vídeos Relacionados</h3>
            <div className="space-y-4">
                {related.length > 0 ? (
                    related.map(video => (
                        <Link to={`/pregacoes/watch/${video.id}`} key={video.id} className="flex gap-3 group">
                            <img src={video.thumbnailUrl} alt={video.title} className="w-32 h-20 object-cover rounded-md flex-shrink-0" />
                            <div>
                                <h4 className="font-semibold text-sm text-foreground group-hover:text-brand line-clamp-2">{video.title}</h4>
                                <p className="text-xs text-muted-foreground mt-1">{video.category}</p>
                            </div>
                        </Link>
                    ))
                ) : (
                    <p className="text-sm text-muted-foreground">Em breve...</p>
                )}
            </div>
        </div>
    );
};

export default RelatedVideos;
