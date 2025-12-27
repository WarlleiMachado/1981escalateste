import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { getMockData } from '@/lib/pregacoes/mockData';
import type { Video } from '@/types/pregacoes';
import { Link } from 'react-router-dom';

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const SearchModal = ({ isOpen, onClose }: SearchModalProps) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<Video[]>([]);
    const allVideos = getMockData().flatMap(c => c.videos);

    useEffect(() => {
        if (query.trim() === '') {
            setResults([]);
            return;
        }

        const filtered = allVideos.filter(video =>
            video.title.toLowerCase().includes(query.toLowerCase()) ||
            video.category.toLowerCase().includes(query.toLowerCase())
        );
        setResults(filtered);
    }, [query]);

    useEffect(() => {
        // Reset query when modal is closed
        if (!isOpen) {
            setTimeout(() => setQuery(''), 300);
        }
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-center p-4 pt-[20vh]"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ y: -50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -50, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className="w-full max-w-2xl h-fit"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="relative">
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Pesquisar por título ou categoria..."
                                className="w-full pl-12 pr-4 py-4 bg-muted text-foreground placeholder-muted-foreground rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-brand"
                                autoFocus
                            />
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={24} />
                            <button onClick={onClose} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                                <X size={24} />
                            </button>
                        </div>

                        {query && (
                            <div className="mt-4 bg-card rounded-lg max-h-[50vh] overflow-y-auto">
                                {results.length > 0 ? (
                                    results.map(video => (
                                        <Link to={`/pregacoes/watch/${video.id}`} key={video.id} onClick={onClose} className="flex items-center p-3 hover:bg-muted transition-colors">
                                            <img src={video.thumbnailUrl} alt={video.title} className="w-24 h-14 object-cover rounded-md" />
                                            <div className="ml-4">
                                                <p className="font-bold text-foreground">{video.title}</p>
                                                <p className="text-sm text-muted-foreground">{video.category}</p>
                                            </div>
                                        </Link>
                                    ))
                                ) : (
                                    <p className="p-4 text-center text-muted-foreground">Nenhum resultado encontrado.</p>
                                )}
                            </div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default SearchModal;
