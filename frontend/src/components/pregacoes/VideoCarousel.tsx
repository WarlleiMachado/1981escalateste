import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';
import { Category } from '@/types/pregacoes';
import VideoCard from '@/components/pregacoes/VideoCard';

interface VideoCarouselProps {
    category: Category;
}

const VideoCarousel = ({ category }: VideoCarouselProps) => {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
            scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    return (
        <div className="my-8 md:my-12 animate-fade-in relative z-20">
            <h2 className="text-xl md:text-2xl font-bold text-foreground mb-4 px-4 sm:px-6 lg:px-8 flex items-center gap-2">
                <span className="w-1 h-6 bg-primary rounded-full inline-block"></span>
                {category.title}
            </h2>
            <div className="relative group">
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-30 bg-background/80 hover:bg-primary hover:text-primary-foreground h-full w-12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm border-r border-border"
                >
                    <ChevronLeft size={32} />
                </button>
                <div
                    ref={scrollRef}
                    className="flex space-x-4 md:space-x-6 overflow-x-scroll scrollbar-hide px-4 sm:px-6 lg:px-8 py-4"
                >
                    {category.videos.map(video => (
                        <div key={video.id} className="transform transition-transform duration-300 hover:scale-105 hover:z-10 origin-center">
                            <VideoCard video={video} />
                        </div>
                    ))}
                </div>
                <button
                    onClick={() => scroll('right')}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-30 bg-background/80 hover:bg-primary hover:text-primary-foreground h-full w-12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm border-l border-border"
                >
                    <ChevronRight size={32} />
                </button>
            </div>
        </div>
    );
};

export default VideoCarousel;
