import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Filter,
  Grid3X3,
  List,
  ChevronLeft,
  ChevronRight,
  Church,
  PartyPopper,
  GraduationCap,
  Newspaper,
} from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const tabs = [
  { id: 'todos', label: 'Todos', icon: Calendar },
  { id: 'cultos', label: 'Cultos', icon: Church },
  { id: 'eventos', label: 'Eventos', icon: PartyPopper },
];

const events = [
  {
    id: '1',
    title: 'Culto de Celebração',
    type: 'culto',
    date: '2024-12-15',
    time: '19:00',
    location: 'Templo Principal',
    image: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=400',
    attendees: 0,
    recurring: true,
    days: ['Domingo', 'Quarta'],
  },
  {
    id: '2',
    title: 'Retiro de Jovens',
    type: 'evento',
    date: '2024-12-20',
    time: '08:00',
    endDate: '2024-12-22',
    location: 'Sítio Recanto da Paz',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400',
    attendees: 45,
    price: 150,
    paymentType: 'paid',
  },
  {
    id: '3',
    title: 'Connect - Café da Manhã',
    type: 'curso',
    date: '2024-12-22',
    time: '09:00',
    location: 'Salão de Eventos',
    image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=400',
    attendees: 30,
    paymentType: 'free',
  },
  {
    id: '4',
    title: 'Noite de Louvor',
    type: 'evento',
    date: '2024-12-28',
    time: '20:00',
    location: 'Templo Principal',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400',
    attendees: 200,
    paymentType: 'food',
  },
];

export default function Programacoes() {
  const [activeTab, setActiveTab] = useState('todos');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const filteredEvents =
    activeTab === 'todos'
      ? events
      : events.filter((e) => e.type === activeTab.slice(0, -1));

  const monthName = currentMonth.toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <MainLayout>
      {/* Header */}
      <section className="py-8 px-4 bg-gradient-to-b from-blue-50 to-background dark:from-blue-950/20">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Programações
              </h1>
              <p className="text-muted-foreground">
                Confira todos os eventos e cultos da nossa igreja
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <Link to="/fonte-news">
                <Button variant="outline">
                  <Newspaper className="h-4 w-4 mr-2" />
                  Fonte News
                </Button>
              </Link>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all',
                    activeTab === tab.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Calendar Navigation */}
      <section className="py-4 px-4 border-b border-border">
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() =>
                  setCurrentMonth(
                    new Date(currentMonth.setMonth(currentMonth.getMonth() - 1))
                  )
                }
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <span className="font-semibold capitalize min-w-[150px] text-center">
                {monthName}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() =>
                  setCurrentMonth(
                    new Date(currentMonth.setMonth(currentMonth.getMonth() + 1))
                  )
                }
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filtros
              </Button>
              <div className="hidden sm:flex border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('grid')}
                  className={cn(
                    'p-2',
                    viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'bg-secondary'
                  )}
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={cn(
                    'p-2 border-l border-border',
                    viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'bg-secondary'
                  )}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid/List */}
      <section className="py-6 px-4">
        <div className="container">
          <div
            className={cn(
              'gap-4',
              viewMode === 'grid'
                ? 'grid md:grid-cols-2 lg:grid-cols-3'
                : 'space-y-4'
            )}
          >
            {filteredEvents.map((event, index) => (
              <Link
                key={event.id}
                to={`/eventos/${event.id}`}
                className={cn(
                  'card-interactive overflow-hidden group animate-fade-in',
                  viewMode === 'list' && 'flex gap-4'
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image */}
                <div
                  className={cn(
                    'relative overflow-hidden',
                    viewMode === 'grid' ? 'h-48' : 'w-32 h-32 rounded-lg flex-shrink-0'
                  )}
                >
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {viewMode === 'grid' && (
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                  )}

                  {/* Type Badge */}
                  <span
                    className={cn(
                      'absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-medium',
                      event.type === 'culto' && 'bg-primary/90 text-primary-foreground',
                      event.type === 'evento' && 'bg-blue-500/90 text-white',
                      event.type === 'curso' && 'bg-emerald-500/90 text-white'
                    )}
                  >
                    {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                  </span>

                  {/* Price Badge */}
                  {event.paymentType && viewMode === 'grid' && (
                    <span
                      className={cn(
                        'absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-medium',
                        event.paymentType === 'paid' && 'bg-primary text-primary-foreground',
                        event.paymentType === 'free' && 'bg-success text-success-foreground',
                        event.paymentType === 'food' && 'bg-orange-500 text-white'
                      )}
                    >
                      {event.paymentType === 'paid' && `R$ ${event.price}`}
                      {event.paymentType === 'free' && 'Gratuito'}
                      {event.paymentType === 'food' && '1kg Alimento'}
                    </span>
                  )}

                  {/* Date (Grid only) */}
                  {viewMode === 'grid' && (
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
                  )}
                </div>

                {/* Content */}
                <div className={cn('p-4', viewMode === 'list' && 'flex-1 py-2')}>
                  <h3
                    className={cn(
                      'font-semibold text-foreground mb-2 group-hover:text-primary transition-colors',
                      viewMode === 'list' && 'text-lg'
                    )}
                  >
                    {event.title}
                  </h3>

                  <div
                    className={cn(
                      'space-y-1.5 text-sm text-muted-foreground',
                      viewMode === 'list' && 'flex flex-wrap gap-4'
                    )}
                  >
                    {viewMode === 'list' && (
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>
                          {new Date(event.date).toLocaleDateString('pt-BR', {
                            day: 'numeric',
                            month: 'short',
                          })}
                        </span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                    {event.attendees > 0 && (
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        <span>{event.attendees} inscritos</span>
                      </div>
                    )}
                  </div>

                  {event.recurring && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {event.days?.map((day) => (
                        <span
                          key={day}
                          className="px-2 py-0.5 text-xs rounded bg-secondary text-secondary-foreground"
                        >
                          {day}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
