import { motion } from 'framer-motion';
import { Play, Eye, ThumbsUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Video } from '@/types/pregacoes';
import { formatNumber } from '@/lib/pregacoes/utils';

interface VideoCardProps {
    video: Video;
}

const VideoCard = ({ video }: VideoCardProps) => {
    return (
        <Link to={`/pregacoes/watch/${video.id}`} className="block w-full">
            <motion.div
                whileHover="hover"
                className="group relative aspect-video w-full min-w-[200px] md:min-w-[240px] lg:min-w-[280px] rounded-md overflow-hidden cursor-pointer bg-card" // Added bg-card fallback
            >
                <img src={video.thumbnailUrl} alt={video.title} className="w-full h-full object-cover" />
                <motion.div
                    variants={{
                        hover: {
                            scale: 1.1,
                            transition: { duration: 0.3, ease: 'easeOut' }
                        }
                    }}
                    className="absolute inset-0"
                >
                    <img src={video.thumbnailUrl} alt={video.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <Play className="text-white" size={48} />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                        <h3 className="text-white font-bold text-sm truncate">{video.title}</h3>
                        <div className="flex items-center space-x-3 text-xs text-gray-300 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span className="flex items-center gap-1"><Eye size={14} /> {formatNumber(video.views)}</span>
                            <span className="flex items-center gap-1"><ThumbsUp size={14} /> {formatNumber(video.likes)}</span>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </Link>
    );
};

export default VideoCard;
