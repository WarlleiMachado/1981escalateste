import { useApp } from '@/contexts/AppContext';

const Footer = () => {
    const { churchConfig } = useApp();
    const currentYear = new Date().getFullYear();
    const copyrightText = churchConfig.copyrightText || `AddLoop. Todos os direitos reservados.`;

    return (
        <footer className="py-8 mt-16 border-t border-border">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground text-sm">
                <p>&copy; {currentYear} {copyrightText}</p>
                <p className="mt-2">Fundos em loop para sua tela</p>
            </div>
        </footer>
    );
};

export default Footer;
