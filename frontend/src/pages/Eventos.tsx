import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Clock, MapPin, Users, Ticket, Apple, CreditCard } from 'lucide-react';

const eventos = [
  {
    id: 1,
    title: 'Conferência de Mulheres 2024',
    description: 'Um encontro especial para edificação e comunhão entre as mulheres da igreja.',
    date: '2024-03-15',
    time: '09:00 - 18:00',
    location: 'Templo Principal',
    capacity: 300,
    registered: 187,
    price: 50,
    paymentType: 'paid',
    category: 'Conferência',
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800',
  },
  {
    id: 2,
    title: 'Retiro de Casais',
    description: 'Fortaleça seu casamento em um final de semana especial.',
    date: '2024-04-20',
    time: 'Sábado e Domingo',
    location: 'Hotel Fazenda',
    capacity: 50,
    registered: 42,
    price: 0,
    paymentType: 'food',
    category: 'Retiro',
    image: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800',
  },
  {
    id: 3,
    title: 'Workshop de Louvor',
    description: 'Aprenda técnicas e cresça no ministério de louvor.',
    date: '2024-02-28',
    time: '14:00 - 18:00',
    location: 'Sala de Música',
    capacity: 40,
    registered: 35,
    price: 0,
    paymentType: 'free',
    category: 'Workshop',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
  },
  {
    id: 4,
    title: 'Acampamento de Jovens',
    description: 'Uma experiência transformadora para a juventude.',
    date: '2024-05-10',
    time: '3 dias',
    location: 'Sítio Água Viva',
    capacity: 100,
    registered: 67,
    price: 150,
    paymentType: 'paid',
    category: 'Acampamento',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800',
  },
];

const getPaymentBadge = (type: string, price: number) => {
  switch (type) {
    case 'free':
      return <Badge className="bg-green-500/10 text-green-600 border-green-500/20">Gratuito</Badge>;
    case 'food':
      return <Badge className="bg-orange-500/10 text-orange-600 border-orange-500/20">1kg Alimento</Badge>;
    case 'paid':
      return <Badge className="bg-primary/10 text-primary border-primary/20">R$ {price}</Badge>;
    default:
      return null;
  }
};

export default function Eventos() {
  const [filter, setFilter] = useState('all');

  const filteredEventos = eventos.filter(e => {
    if (filter === 'all') return true;
    return e.paymentType === filter;
  });

  return (
    <MainLayout>
      <div className="container py-8 px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Eventos
          </h1>
          <p className="text-muted-foreground">
            Confira nossa programação especial de eventos
          </p>
        </div>

        {/* Filters */}
        <Tabs defaultValue="all" className="mb-8" onValueChange={setFilter}>
          <TabsList className="grid w-full grid-cols-4 max-w-md">
            <TabsTrigger value="all">Todos</TabsTrigger>
            <TabsTrigger value="free">Gratuitos</TabsTrigger>
            <TabsTrigger value="paid">Pagos</TabsTrigger>
            <TabsTrigger value="food">Alimento</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredEventos.map((evento) => (
            <Card key={evento.id} className="overflow-hidden card-elevated group">
              <div className="grid sm:grid-cols-2 gap-0">
                <div className="relative aspect-video sm:aspect-auto overflow-hidden">
                  <img
                    src={evento.image}
                    alt={evento.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <Badge className="absolute top-3 left-3" variant="secondary">
                    {evento.category}
                  </Badge>
                </div>
                <CardContent className="p-4 flex flex-col">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold line-clamp-2">{evento.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {evento.description}
                  </p>
                  <div className="space-y-1.5 text-xs text-muted-foreground mb-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(evento.date).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-3 w-3" />
                      <span>{evento.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3 w-3" />
                      <span>{evento.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-3 w-3" />
                      <span>{evento.registered}/{evento.capacity} inscritos</span>
                    </div>
                  </div>

                  <div className="mt-auto space-y-3">
                    <div className="flex items-center gap-2">
                      {getPaymentBadge(evento.paymentType, evento.price)}
                    </div>
                    <Button className="w-full" size="sm">
                      <Ticket className="h-4 w-4 mr-2" />
                      Inscrever-se
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>

        {/* Payment Info */}
        <Card className="mt-8 p-6 bg-secondary/30">
          <h3 className="font-semibold mb-4">Formas de Pagamento</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-background">
              <div className="p-2 rounded-lg bg-primary/10">
                <CreditCard className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-sm">Cartão</p>
                <p className="text-xs text-muted-foreground">Crédito ou Débito</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-background">
              <div className="p-2 rounded-lg bg-green-500/10">
                <span className="text-green-600 font-bold text-sm">PIX</span>
              </div>
              <div>
                <p className="font-medium text-sm">PIX</p>
                <p className="text-xs text-muted-foreground">Pagamento instantâneo</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-background">
              <div className="p-2 rounded-lg bg-orange-500/10">
                <Apple className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="font-medium text-sm">Alimento</p>
                <p className="text-xs text-muted-foreground">Doação solidária</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
