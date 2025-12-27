import { PlayCircle, Info, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Video } from '@/types/pregacoes';

interface HeroProps {
    video: Video;
}

const Hero = ({ video }: HeroProps) => {
    return (
        <div className="relative h-[56.25vw] min-h-[400px] max-h-[800px] w-full">
            <div className="absolute top-0 left-0 w-full h-full">
                <img src={video.thumbnailUrl.replace('hqdefault', 'maxresdefault')} alt={video.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
            </div>
            <div className="relative z-10 flex flex-col justify-center h-full container mx-auto px-4 sm:px-6 lg:px-8 text-white">
                <div className="w-full md:w-1/2 lg:w-2/5 animate-fade-in-up">
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold drop-shadow-lg tracking-tight">
                        {video.title}
                    </h1>
                    <p className="mt-4 text-sm md:text-base lg:text-lg max-w-prose line-clamp-3 drop-shadow-md text-gray-200">
                        {video.description}
                    </p>
                    <div className="flex items-center space-x-4 mt-8">
                        <Link to={`/pregacoes/watch/${video.id}`} className="flex items-center justify-center bg-primary text-primary-foreground font-bold px-8 py-3 rounded-full hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/50 hover:scale-105 active:scale-95 text-lg group">
                            <PlayCircle className="mr-2" size={24} />
                            Assistir
                        </Link>
                        <a href={video.downloadUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center bg-white/10 text-white font-semibold px-6 py-3 rounded-full hover:bg-white/20 backdrop-blur-md transition-all border border-white/20 hover:border-white/40 text-lg">
                            <Download className="mr-2" size={24} />
                            Baixar
                        </a>
                        <Link to={`/pregacoes/watch/${video.id}`} className="flex items-center justify-center w-12 h-12 rounded-full bg-white/10 text-white hover:bg-white/20 backdrop-blur-md transition-all border border-white/20 hover:border-white/40">
                            <Info size={24} />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
