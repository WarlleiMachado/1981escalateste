import { useEffect, useState } from 'react';
import { getMockData, getFeaturedVideo } from '@/lib/pregacoes/mockData';
import type { Category, Video } from '@/types/pregacoes';
import Hero from '@/components/pregacoes/Hero';
import VideoCarousel from '@/components/pregacoes/VideoCarousel';
import { AnimatePresence, motion } from 'framer-motion';

const Home = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [featuredVideo, setFeaturedVideo] = useState<Video | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setCategories(getMockData());
        setFeaturedVideo(getFeaturedVideo());
        setLoading(false);
    }, []);

    return (
        <AnimatePresence>
            {loading ? (
                <motion.div
                    key="loader"
                    exit={{ opacity: 0 }}
                    className="flex items-center justify-center h-screen"
                >
                    <p className="text-foreground">Carregando...</p>
                </motion.div>
            ) : (
                <motion.div
                    key="content"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="overflow-x-hidden pb-16"
                >
                    {featuredVideo && <Hero video={featuredVideo} />}
                    <main className="relative -mt-16 md:-mt-24 z-10">
                        {categories.map(category => (
                            <VideoCarousel key={category.title} category={category} />
                        ))}
                    </main>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Home;
