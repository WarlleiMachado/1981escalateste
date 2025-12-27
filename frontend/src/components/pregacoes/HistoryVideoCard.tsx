import { Link } from 'react-router-dom';
import { Video } from '@/types/pregacoes';

interface HistoryVideoCardProps {
    video: Video & { progress: number; totalDuration: number };
}

const HistoryVideoCard = ({ video }: HistoryVideoCardProps) => {
    const progressPercentage = video.totalDuration > 0 ? (video.progress / video.totalDuration) * 100 : 0;

    return (
        <Link to={`/pregacoes/watch/${video.id}`} className="block group">
            <div className="relative aspect-video w-full rounded-md overflow-hidden bg-card shadow-lg">
                <img src={video.thumbnailUrl} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/30">
                    <div
                        className="h-full bg-brand"
                        style={{ width: `${progressPercentage}%` }}
                    ></div>
                </div>
            </div>
            <div className="mt-2">
                <h4 className="font-semibold text-sm text-foreground truncate group-hover:text-brand transition-colors">{video.title}</h4>
                <p className="text-xs text-muted-foreground">{video.category}</p>
            </div>
        </Link>
    );
};

export default HistoryVideoCard;
