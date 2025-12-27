import { Play, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useApp } from '@/contexts/AppContext';
import { SlideToggle } from '@/components/layout/SlideToggle';

export function HeroSection() {
  const { churchConfig, isHomeSlideVisible, setHomeSlideVisible } = useApp();
  const handleToggle = () => {
    if (isHomeSlideVisible) {
      setHomeSlideVisible(false);
    } else {
      setHomeSlideVisible(true);
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 50);
    }
  };

  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-sidebar via-sidebar/95 to-sidebar" />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="relative container px-4 py-12 md:py-20">
        <div className="w-full flex items-center justify-center mb-6">
          <SlideToggle isActive={!isHomeSlideVisible} onToggle={handleToggle} />
        </div>
        <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-sidebar-foreground/80 text-sm">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            {churchConfig.hero.badgeText}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-sidebar-foreground leading-tight">
            {churchConfig.hero.titlePrefix}{' '}
            <span className="text-gradient">{churchConfig.shortName}</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-sidebar-foreground/70 max-w-xl mx-auto">
            {churchConfig.hero.subtitle}
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button variant="hero" size="xl" asChild>
              <Link to="/cultos" className="gap-3">
                <Play className="h-5 w-5" />
                Assistir ao Vivo
              </Link>
            </Button>
            <Button variant="glass" size="xl" className="text-sidebar-foreground" asChild>
              <Link to="/eventos" className="gap-3">
                <Calendar className="h-5 w-5" />
                Ver Programação
              </Link>
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 pt-8 max-w-md mx-auto">
            {churchConfig.hero.stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-gradient">
                  {stat.value}
                </p>
                <p className="text-xs md:text-sm text-sidebar-foreground/60">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute -bottom-[1px] left-0 right-0 z-20">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto block border-none outline-none stroke-none"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            className="fill-background stroke-none"
          />
        </svg>
      </div>
    </section>
  );
}
