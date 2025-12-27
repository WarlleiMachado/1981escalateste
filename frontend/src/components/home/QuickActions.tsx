import { Link } from 'react-router-dom';
import {
  Heart,
  BookOpen,
  Calendar,
  Video,
  MapPin,
  Gift,
  Users,
  Phone,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const actions = [
  {
    icon: Heart,
    label: 'Oração',
    description: 'Pedidos de oração',
    path: '/oracao',
    color: 'from-primary/80 to-primary',
  },
  {
    icon: BookOpen,
    label: 'Jornada Vida',
    description: 'Crescimento espiritual',
    path: '/jornada-vida',
    color: 'from-accent/80 to-accent',
  },
  {
    icon: Calendar,
    label: 'Eventos',
    description: 'Programações da igreja',
    path: '/eventos',
    color: 'from-primary/70 to-primary/90',
  },
  {
    icon: Video,
    label: 'Pregações',
    description: 'Mensagens em vídeo',
    path: '/pregacoes',
    color: 'from-accent/70 to-accent/90',
  },
  {
    icon: MapPin,
    label: 'Localização',
    description: 'Como chegar',
    path: '/localizacao',
    color: 'from-primary/60 to-primary/80',
  },
  {
    icon: Gift,
    label: 'Contribuir',
    description: 'Dízimos e ofertas',
    path: '/contribuir',
    color: 'from-primary to-accent',
  },
  {
    icon: Users,
    label: 'Ministérios',
    description: 'Áreas de serviço',
    path: '/ministerios',
    color: 'from-accent/60 to-accent/80',
  },
  {
    icon: Phone,
    label: 'Contato',
    description: 'Fale conosco',
    path: '/contato',
    color: 'from-primary/80 to-primary',
  },
];

export function QuickActions() {
  return (
    <section className="py-8 px-4 border-none border-t-0 -mt-4 relative z-10">
      <div className="container">
        <h2 className="text-2xl font-semibold text-foreground mb-6">
          Acesso Rápido
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
          {actions.map((action, index) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.path}
                to={action.path}
                className="card-interactive p-4 group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div
                  className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center mb-3 bg-gradient-to-br transition-transform duration-300 group-hover:scale-110",
                    action.color
                  )}
                >
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-semibold text-foreground mb-0.5">
                  {action.label}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {action.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
