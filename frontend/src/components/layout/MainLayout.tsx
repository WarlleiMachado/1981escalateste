import { ReactNode, useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { FloatingChat } from '@/components/chat/FloatingChat';
import { LiveWidget } from '@/components/home/LiveWidget';
import { useApp } from '@/contexts/AppContext';
import { cn } from '@/lib/utils';

interface MainLayoutProps {
    children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
    const {
        churchConfig,
        isHomeSlideVisible: isSlideVisible,
        setHomeSlideVisible: setIsSlideVisible
    } = useApp();
    const { homeConfig } = churchConfig;
    const location = useLocation();
    const isHomePage = location.pathname === '/';

    const lastScrollY = useRef(0);
    const [responsiveHeight, setResponsiveHeight] = useState<number>(900);
    const [showFloatingButtons, setShowFloatingButtons] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            // Show buttons if slide is NOT visible OR if we scrolled past the header/slide
            // Use responsiveHeight - headerHeight (approx 80px) or just responsiveHeight
            // responsiveHeight is the height of the slide.
            const shouldShow = !isSlideVisible || window.scrollY >= responsiveHeight - 100;
            setShowFloatingButtons(shouldShow);
        };

        handleScroll(); // Check on mount
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isSlideVisible, responsiveHeight]);

    // Responsive height logic using Configured values
    const computeHeight = (w: number): number => {
        const hDesktop = homeConfig?.heightDesktop || 900;
        const hNotebook = homeConfig?.heightNotebook || 768;
        const hTablet = homeConfig?.heightTablet || 960;
        const hMobile = homeConfig?.heightMobile || 720;

        if (w > 1024) return hDesktop;
        if (w >= 778 && w <= 1023) return hNotebook;
        if (w >= 480 && w <= 777) return hTablet;
        return hMobile;
    };

    useEffect(() => {
        setResponsiveHeight(computeHeight(window.innerWidth));
        const onResize = () => setResponsiveHeight(computeHeight(window.innerWidth));
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, [homeConfig]);

    // Scroll to top when entering home, but RESPECT the persisted slide state in Context
    useEffect(() => {
        if (isHomePage) {
            window.scrollTo({ top: 0, behavior: 'instant' });
        }
    }, [isHomePage]);

    // Magnetic Scroll Logic
    useEffect(() => {
        if (!isHomePage || !homeConfig?.enabled) return;

        const handleScroll = () => {
            // Logic remains same, but operates on Context setter
            const currentScrollY = window.scrollY;
            // ... logic ...
            if (isSlideVisible && currentScrollY > responsiveHeight * 0.96) {
                if (currentScrollY > lastScrollY.current) {
                    setIsSlideVisible(false);
                }
            }
            lastScrollY.current = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isHomePage, isSlideVisible, responsiveHeight, homeConfig?.enabled, setIsSlideVisible]);

    const handleToggleSlide = () => {
        if (isSlideVisible) {
            // User manually wants to hide
            setIsSlideVisible(false);
        } else {
            // User manually wants to show -> Unlock and scroll to top
            setIsSlideVisible(true);
            // Small timeout to allow render, then scroll
            setTimeout(() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 50);
        }
    };

    const sliderSrc = (() => {
        if (!homeConfig?.enabled || !homeConfig?.sliderUrl) return '';
        const base = String(homeConfig.sliderUrl);
        const interval = Number(homeConfig.autoRefreshMinutes ?? 0);
        const cacheKey = interval > 0 ? Math.floor(Date.now() / (interval * 60 * 1000)).toString() : '';
        const sep = base.includes('?') ? '&' : '?';
        return cacheKey ? `${base}${sep}v=${cacheKey}` : base;
    })();

    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* Top Slider Iframe - Controlled by isSlideVisible */}
            <AnimatePresence initial={false}>
                {isHomePage && isSlideVisible && sliderSrc && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: responsiveHeight, opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeOut" }} // Snappy, no bounce
                        className="w-full overflow-hidden bg-black/5 border-b border-border shadow-sm shrink-0"
                    >
                        <iframe
                            src={sliderSrc}
                            title="Slider da Home"
                            loading="eager"
                            allow="fullscreen; autoplay"
                            style={{ width: '100%', height: '100%', border: '0', display: 'block' }}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            <Header
                showSlideToggle={!!sliderSrc}
                isSlideVisible={isSlideVisible}
                onToggleSlide={handleToggleSlide}
            />

            <div className="flex flex-1 w-full max-w-full p-0 relative">
                <div className="shrink-0">
                    <Sidebar />
                </div>

                <main className="flex-1 flex flex-col min-h-[calc(100vh-4rem)] w-full lg:w-auto overflow-hidden box-border">
                    <div className={cn(
                        "flex-1 w-full",
                        !isHomePage && "p-4 lg:p-8"
                    )}>
                        {children}
                    </div>

                    <footer className="py-6 border-t border-border/50 bg-background/50 backdrop-blur-sm shadow-sm mt-auto">
                        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
                            <p>&copy; {new Date().getFullYear()} Organize. Todos os direitos reservados.</p>
                            <div className="flex flex-wrap justify-center gap-4">
                                <a href="/termos" className="hover:text-primary transition-colors">Termos de Uso</a>
                                <a href="/privacidade" className="hover:text-primary transition-colors">Política de Privacidade</a>
                                <a href="/cookies" className="hover:text-primary transition-colors">Política de Cookies</a>
                                <button
                                    onClick={() => window.dispatchEvent(new Event('open-cookie-consent'))}
                                    className="hover:text-primary transition-colors"
                                >
                                    Gerenciar Cookies
                                </button>
                            </div>
                        </div>
                    </footer>
                </main>
            </div>

            <LiveWidget visible={showFloatingButtons} />
            <FloatingChat visible={showFloatingButtons} />
            <BottomNav />
        </div>
    );
}
