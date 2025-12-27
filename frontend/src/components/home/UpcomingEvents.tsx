import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, ArrowRight, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const events = [
  {
    id: '1',
    title: 'Culto de Celebração',
    date: '2024-12-15',
    time: '19:00',
    location: 'Templo Principal',
    type: 'culto',
    image: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=400',
    attendees: 120,
  },
  {
    id: '2',
    title: 'Retiro de Jovens',
    date: '2024-12-20',
    time: '08:00',
    location: 'Sítio Recanto da Paz',
    type: 'evento',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400',
    attendees: 45,
    isPaid: true,
    price: 150,
  },
  {
    id: '3',
    title: 'Connect - Café da Manhã',
    date: '2024-12-22',
    time: '09:00',
    location: 'Salão de Eventos',
    type: 'jornada',
    image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400',
    attendees: 30,
  },
];

const typeColors = {
  culto: 'bg-primary/10 text-primary',
  evento: 'bg-blue-500/10 text-blue-600',
  jornada: 'bg-emerald-500/10 text-emerald-600',
};

const typeLabels = {
  culto: 'Culto',
  evento: 'Evento',
  jornada: 'Jornada Vida',
};

export function UpcomingEvents() {
  return (
    <section className="py-8 px-4">
      <div className="container">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">
              Próximas Programações
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Eventos e cultos da nossa igreja
            </p>
          </div>
          <Button variant="ghost" asChild className="hidden sm:flex">
            <Link to="/eventos">
              Ver todos
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <Link
              key={event.id}
              to={`/eventos/${event.id}`}
              className="card-interactive overflow-hidden group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />

                {/* Type Badge */}
                <span
                  className={cn(
                    "absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-medium",
                    typeColors[event.type as keyof typeof typeColors]
                  )}
                >
                  {typeLabels[event.type as keyof typeof typeLabels]}
                </span>

                {/* Price Badge */}
                {event.isPaid && (
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-medium bg-primary text-primary-foreground">
                    R$ {event.price}
                  </span>
                )}

                {/* Date Overlay */}
                <div className="absolute bottom-3 left-3 text-white">
                  <p className="text-2xl font-bold leading-none">
                    {new Date(event.date).getDate()}
                  </p>
                  <p className="text-xs uppercase tracking-wider opacity-90">
                    {new Date(event.date).toLocaleDateString('pt-BR', {
                      month: 'short',
                    })}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  {event.title}
                </h3>

                <div className="space-y-1.5 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    <span>{event.attendees} confirmados</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 text-center sm:hidden">
          <Button variant="outline" asChild>
            <Link to="/eventos">
              Ver todas as programações
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
