import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const steps = [
  { name: 'Connect', description: 'Conheça nossa visão', color: 'from-primary/90 to-primary' },
  { name: 'Descubra', description: 'Prepare-se para o batismo', color: 'from-accent/90 to-accent' },
  { name: 'Avance', description: 'Estudos bíblicos', color: 'from-primary/80 to-primary/90' },
  { name: 'Fundamentos', description: 'Doutrinas da fé', color: 'from-accent/80 to-accent/90' },
  { name: 'Líderes', description: 'Escola de líderes', color: 'from-primary/70 to-primary/80' },
  { name: 'Universidade', description: 'Formação avançada', color: 'from-primary to-accent' },
];

export function JornadaVidaBanner() {
  return (
    <section className="py-12 px-4">
      <div className="container">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-sidebar via-sidebar/95 to-sidebar p-6 md:p-10">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />

          <div className="relative">
            {/* Header */}
            <div className="flex items-start justify-between mb-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <span className="text-primary font-medium">Jornada Vida</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-sidebar-foreground mb-2">
                  Seu caminho de crescimento espiritual
                </h2>
                <p className="text-sidebar-foreground/70 max-w-xl">
                  Da chegada ao ministério, a Jornada Vida caminha com você em cada
                  passo do seu desenvolvimento na fé.
                </p>
              </div>
              <Button variant="hero" className="hidden md:flex" asChild>
                <Link to="/jornada-vida">
                  Começar Jornada
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </div>

            {/* Steps */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {steps.map((step, index) => (
                <div
                  key={step.name}
                  className="relative group animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="glass-dark rounded-xl p-4 transition-all duration-300 group-hover:bg-sidebar-accent">
                    <div
                      className={`w-10 h-10 rounded-lg bg-gradient-to-br ${step.color} flex items-center justify-center mb-3`}
                    >
                      <span className="text-white font-bold">{index + 1}</span>
                    </div>
                    <h4 className="font-semibold text-sidebar-foreground text-sm mb-0.5">
                      {step.name}
                    </h4>
                    <p className="text-xs text-sidebar-foreground/60">
                      {step.description}
                    </p>
                  </div>

                  {/* Connector */}
                  {index < steps.length - 1 && (
                    <div className="hidden md:flex absolute top-1/2 -right-4 w-5 h-4 items-center justify-center -translate-y-1/2 z-10 pointer-events-none">
                      <svg
                        width="100%"
                        height="2"
                        viewBox="0 0 20 2"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="text-sidebar-border"
                      >
                        <line
                          x1="0"
                          y1="1"
                          x2="20"
                          y2="1"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeDasharray="4 2"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile CTA */}
            <div className="mt-6 md:hidden">
              <Button variant="hero" className="w-full" asChild>
                <Link to="/jornada-vida">
                  Começar Jornada
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
