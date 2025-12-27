import { MainLayout } from '@/components/layout/MainLayout';
import { HeroSection } from '@/components/home/HeroSection';
import { QuickActions } from '@/components/home/QuickActions';
import { UpcomingEvents } from '@/components/home/UpcomingEvents';
import { FonteNews } from '@/components/home/FonteNews';
import { JornadaVidaBanner } from '@/components/home/JornadaVidaBanner';


const Index = () => {
    return (
        <MainLayout>
            <HeroSection />
            <QuickActions />
            <UpcomingEvents />
            <FonteNews />
            <JornadaVidaBanner />

        </MainLayout>
    );
};

export default Index;
