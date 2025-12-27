import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Search, Bell, Menu, PlusCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SearchModal from './SearchModal';
import { useAuth } from '@/contexts/pregacoes/AuthContext';

const PregacoesHeader = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { user } = useAuth();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `transition-opacity text-sm font-medium ${isActive ? 'font-semibold opacity-100' : 'opacity-80 hover:opacity-100'
        }`;

    const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
        `block py-3 px-4 text-base rounded-md ${isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'
        }`;

    return (
        <>
            <header className={`sticky top-0 left-0 right-0 z-40 transition-colors duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-lg shadow-md text-foreground' : 'bg-gradient-to-b from-background/90 to-transparent text-foreground'}`}>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 md:h-20">
                        <div className="flex items-center space-x-8">
                            <Link to="/pregacoes" className="text-2xl font-extrabold text-primary tracking-wider">
                                PREGAÇÕES
                            </Link>
                            <nav className="hidden md:flex items-center space-x-6">
                                <NavLink to="/pregacoes" end className={navLinkClass}>Início</NavLink>
                                <NavLink to="/pregacoes/favorites" className={navLinkClass}>Favoritos</NavLink>
                                <NavLink to="/pregacoes/most-watched" className={navLinkClass}>+ Vistos</NavLink>
                            </nav>
                        </div>

                        <div className="flex items-center space-x-4">
                            <div className="hidden md:flex items-center space-x-4">
                                {user?.isAdmin && (
                                    <Link to="/pregacoes/admin" title="Adicionar Vídeo" className="flex items-center gap-2 transition-opacity opacity-80 hover:opacity-100 bg-primary px-3 py-1.5 rounded-md text-primary-foreground text-sm font-semibold">
                                        <PlusCircle size={18} />
                                        <span className="hidden lg:inline">Adicionar Vídeo</span>
                                    </Link>
                                )}
                                <button onClick={() => setIsSearchOpen(true)} className="transition-opacity opacity-80 hover:opacity-100 hover:text-primary"><Search size={22} /></button>
                                {/* Bell icon removed as notifications might be global */}
                                <Link to="/pregacoes/profile">
                                    <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center text-primary-foreground font-bold overflow-hidden ring-2 ring-transparent hover:ring-primary/50 transition-all">
                                        {user?.avatarUrl ? (
                                            <img src={user.avatarUrl} alt="Perfil" className="w-full h-full object-cover" />
                                        ) : user ? (
                                            user.email.charAt(0).toUpperCase()
                                        ) : (
                                            'P'
                                        )}
                                    </div>
                                </Link>
                            </div>
                            <div className="md:hidden">
                                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="transition-opacity opacity-80 hover:opacity-100 text-foreground">
                                    <Menu size={28} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="md:hidden bg-background absolute top-0 left-0 right-0 pt-16 shadow-lg z-50 border-b"
                        >
                            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                                <NavLink to="/pregacoes" end className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>Início</NavLink>
                                <NavLink to="/pregacoes/favorites" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>Favoritos</NavLink>
                                <NavLink to="/pregacoes/most-watched" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>+ Vistos</NavLink>
                                {user?.isAdmin && (
                                    <NavLink to="/pregacoes/admin" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>Adicionar Vídeo</NavLink>
                                )}
                            </div>
                            <div className="py-4 px-4 border-t border-border flex items-center justify-between">
                                <div className="flex items-center space-x-4">
                                    <button onClick={() => { setIsMenuOpen(false); setIsSearchOpen(true); }} className="text-muted-foreground hover:text-primary"><Search size={22} /></button>
                                </div>
                                <Link to="/pregacoes/profile" onClick={() => setIsMenuOpen(false)}>
                                    <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center text-primary-foreground font-bold overflow-hidden">
                                        {user?.avatarUrl ? (
                                            <img src={user.avatarUrl} alt="Perfil" className="w-full h-full object-cover" />
                                        ) : user ? (
                                            user.email.charAt(0).toUpperCase()
                                        ) : (
                                            'P'
                                        )}
                                    </div>
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>
            <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
        </>
    );
};

export default PregacoesHeader;
