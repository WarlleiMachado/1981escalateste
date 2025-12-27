import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Clock,
  Users,
  Calendar,
  CheckCircle2,
  Lock,
  Play,
  LayoutGrid,
  List,
  Sparkles,
  Award
} from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Using consistent theme colors instead of hardcoded rainbows
const courses = [
  {
    id: 'connect',
    name: 'Connect',
    subtitle: 'Café da Manhã',
    description:
      'Um encontro leve e especial onde você conhece a visão da nossa igreja e ainda desfruta de um delicioso café da manhã.',
    duration: '2 horas',
    capacity: 30,
    nextDate: '2024-12-22',
    status: 'completed', // Example status
    color: 'from-primary/90 to-primary',
    image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600',
  },
  {
    id: 'descubra',
    name: 'Descubra',
    subtitle: 'Preparação para o Batismo',
    description:
      'Receba orientação e entendimento bíblico para tomar a decisão mais importante da sua vida cristã: o batismo.',
    duration: '4 semanas',
    capacity: 25,
    nextDate: '2025-01-15',
    status: 'available',
    color: 'from-accent/90 to-accent',
    image: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=600',
  },
  {
    id: 'avance',
    name: 'Avance',
    subtitle: 'Estudos Bíblicos',
    description:
      'Estudos bíblicos que ampliam seu conhecimento e edificam a sua jornada de fé.',
    duration: '8 semanas',
    capacity: 20,
    nextDate: '2025-02-01',
    status: 'locked',
    prerequisite: 'Descubra',
    color: 'from-primary/80 to-primary/90',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600',
  },
  {
    id: 'fundamentos',
    name: 'Fundamentos da Fé',
    subtitle: 'Doutrinas Essenciais',
    description:
      'Conheça as doutrinas que sustentam nossa igreja e firme fundamentos sólidos para sua vida cristã.',
    duration: '6 semanas',
    capacity: 20,
    nextDate: '2025-03-01',
    status: 'locked',
    prerequisite: 'Avance',
    color: 'from-accent/80 to-accent/90',
    image: 'https://images.unsplash.com/photo-1519834785169-98be25ec3f84?w=600',
  },
  {
    id: 'lideres',
    name: 'Escola de Líderes',
    subtitle: 'Formação de Líderes',
    description:
      'Desenvolva suas habilidades de liderança e prepare-se para servir no ministério.',
    duration: '12 semanas',
    capacity: 15,
    nextDate: '2025-04-01',
    status: 'locked',
    prerequisite: 'Fundamentos da Fé',
    color: 'from-primary/70 to-primary/80',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600',
  },
  {
    id: 'universidade',
    name: 'Fonte de Vida Universidade',
    subtitle: 'Formação Avançada',
    description:
      'O nível mais alto de formação teológica e ministerial da nossa igreja.',
    duration: '1 ano',
    capacity: 10,
    nextDate: '2025-06-01',
    status: 'locked',
    prerequisite: 'Escola de Líderes',
    color: 'from-primary to-accent',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600',
  },
];

export default function JornadaVida() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');

  return (
    <MainLayout>
      <div className="container py-8 px-4">
        {/* Hero Section Container - Bounded Card Style */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-primary/80 p-6 md:p-10 mb-10 text-white shadow-lg">
          {/* Decorative blurs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

          <div className="relative z-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Jornada Vida
            </h1>
            <p className="text-white/90 text-lg max-w-2xl mb-6">
              Um caminho completo para quem deseja crescer espiritualmente e avançar no propósito de Deus.
            </p>

            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&fit=crop&crop=faces" alt="Participante" className="w-8 h-8 rounded-full object-cover ring-2 ring-primary" />
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=64&h=64&fit=crop&crop=faces" alt="Participante" className="w-8 h-8 rounded-full object-cover ring-2 ring-primary" />
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=faces" alt="Participante" className="w-8 h-8 rounded-full object-cover ring-2 ring-primary" />
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=faces" alt="Participante" className="w-8 h-8 rounded-full object-cover ring-2 ring-primary" />
              </div>
              <span className="text-sm font-medium text-white/90">+120 pessoas participando</span>
            </div>
          </div>
        </div>

        {/* View Toggles & Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Seu Caminho</h2>
            <p className="text-sm text-muted-foreground">Acompanhe seu progresso passo a passo</p>
          </div>

          <div className="flex items-center gap-2 border border-border rounded-lg p-1 bg-card">
            <button
              onClick={() => setViewMode('list')}
              className={cn(
                'p-2 rounded-md transition-all flex items-center gap-2 text-sm',
                viewMode === 'list'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted'
              )}
            >
              <List size={18} />
              <span className="hidden sm:inline">Timeline</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                'p-2 rounded-md transition-all flex items-center gap-2 text-sm',
                viewMode === 'grid'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted'
              )}
            >
              <LayoutGrid size={18} />
              <span className="hidden sm:inline">Grade</span>
            </button>
          </div>
        </div>

        {/* Content */}
        {viewMode === 'list' ? (
          /* Timeline View (Stretched Rectangles) */
          <div className="relative max-w-4xl mx-auto space-y-2">

            {/* Vertical Line Background - Positioned to align with markers */}
            <div className="absolute left-[19px] top-6 bottom-6 w-[2px] bg-border z-0 md:left-[27px]" />

            {courses.map((course, index) => (
              <div
                key={course.id}
                className={cn(
                  "relative z-10 flex gap-4 md:gap-6 group animate-fade-in",
                  course.status === 'locked' && "opacity-70"
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Status Marker */}
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      "w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center border-4 border-primary/20 shadow-sm transition-all duration-300 z-10",
                      course.status === 'completed' ? "bg-success text-success-foreground" :
                        course.status === 'available' ? "bg-primary text-primary-foreground scale-110 ring-4 ring-primary/10" :
                          "bg-muted text-muted-foreground"
                    )}
                  >
                    {course.status === 'completed' ? <CheckCircle2 size={20} /> :
                      course.status === 'locked' ? <Lock size={18} /> :
                        <span className="font-bold text-lg">{index + 1}</span>}
                  </div>
                </div>

                {/* Card - Stretched Rectangle */}
                <div
                  className={cn(
                    "flex-1 bg-card border border-border hover:border-primary/50 rounded-xl p-4 md:p-6 shadow-sm transition-all duration-300 mb-6",
                    course.status === 'available' && "shadow-md ring-1 ring-primary/20"
                  )}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      {/* Course Icon/Logo Placeholder */}
                      <div className={cn(
                        "w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-br text-white shadow-sm",
                        course.color
                      )}>
                        {index === 0 ? <Users size={20} /> :
                          index === 1 ? <Sparkles size={20} /> :
                            index === 2 ? <Clock size={20} /> :
                              index === 3 ? <Calendar size={20} /> :
                                <Award size={20} />}
                      </div>

                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-bold text-foreground uppercase tracking-wide">
                            {course.name}
                          </h3>
                          {course.status === 'available' && (
                            <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
                              Atual
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-medium text-muted-foreground mb-1">
                          {course.subtitle}
                        </p>
                        <p className="text-xs text-muted-foreground/80 md:hidden">
                          {course.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-end md:min-w-[200px]">
                      {course.status === 'completed' ? (
                        <Button variant="ghost" className="w-full md:w-auto text-success hover:text-success/80 hover:bg-success/10 font-medium">
                          Ver Certificado
                          <ChevronRight size={16} className="ml-1" />
                        </Button>
                      ) : course.status === 'locked' ? (
                        <div className="flex items-center text-muted-foreground text-sm gap-2 px-4 py-2 bg-muted/50 rounded-lg w-full md:w-auto justify-center">
                          <Lock size={14} />
                          Bloqueado
                        </div>
                      ) : (
                        <Button className="w-full md:w-auto group/btn">
                          Acessar Conteúdo
                          <ChevronRight size={16} className="ml-1 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Desktop Description */}
                  <p className="hidden md:block text-sm text-muted-foreground mt-4 ml-16 border-t border-border/50 pt-3">
                    {course.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Grid View (Existing Layout with minor tweaks) */
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course, index) => (
              <div
                key={course.id}
                className={cn(
                  'card-interactive overflow-hidden group animate-fade-in relative flex flex-col',
                  course.status === 'locked' && 'opacity-60 grayscale-[0.5]'
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.name}
                    className={cn(
                      'w-full h-full object-cover transition-transform duration-500',
                      course.status !== 'locked' && 'group-hover:scale-110'
                    )}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />

                  {/* Badge */}
                  <div
                    className={cn(
                      'absolute top-4 left-4 w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br shadow-lg',
                      course.color
                    )}
                  >
                    <span className="text-white font-bold text-lg">{index + 1}</span>
                  </div>

                  {/* Title overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white mb-1">
                      {course.name}
                    </h3>
                    <p className="text-white/80 text-xs font-medium uppercase tracking-wider">{course.subtitle}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-muted-foreground text-sm mb-4 flex-1">
                    {course.description}
                  </p>

                  <div className="flex flex-wrap gap-3 mb-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1 bg-secondary px-2 py-1 rounded">
                      <Clock className="h-3 w-3" />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1 bg-secondary px-2 py-1 rounded">
                      <Users className="h-3 w-3" />
                      {course.capacity}
                    </span>
                  </div>

                  <Button
                    variant={course.status === 'locked' ? 'secondary' : 'default'}
                    className="w-full mt-auto"
                    disabled={course.status === 'locked'}
                  >
                    {course.status === 'locked'
                      ? 'Bloqueado'
                      : course.status === 'completed'
                        ? 'Ver Certificado'
                        : 'Inscrever-se'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
