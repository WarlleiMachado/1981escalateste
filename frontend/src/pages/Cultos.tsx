import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, MapPin, Users, Play, Bell } from 'lucide-react';

const cultos = [
  {
    id: 1,
    name: 'Culto de Celebração',
    description: 'Nosso culto principal de adoração e palavra',
    day: 'Domingo',
    time: '10:00',
    location: 'Templo Principal',
    capacity: 500,
    isLive: true,
    image: 'https://images.unsplash.com/photo-1438032005730-c779502df39b?w=800',
  },
  {
    id: 2,
    name: 'Culto de Oração',
    description: 'Momento de busca e intercessão',
    day: 'Quarta-feira',
    time: '19:30',
    location: 'Templo Principal',
    capacity: 300,
    isLive: false,
    image: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?w=800',
  },
  {
    id: 3,
    name: 'Culto de Jovens',
    description: 'Encontro especial para a juventude',
    day: 'Sábado',
    time: '19:00',
    location: 'Salão Multiuso',
    capacity: 200,
    isLive: false,
    image: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=800',
  },
  {
    id: 4,
    name: 'Culto de Ensino',
    description: 'Estudos bíblicos aprofundados',
    day: 'Quinta-feira',
    time: '20:00',
    location: 'Sala de Estudos',
    capacity: 100,
    isLive: false,
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800',
  },
];

const nextCulto = cultos[0];

export default function Cultos() {
  return (
    <MainLayout>
      <div className="container py-8 px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Cultos
          </h1>
          <p className="text-muted-foreground">
            Nossos horários de culto e celebrações
          </p>
        </div>

        {/* Next Culto - Featured */}
        <Card className="mb-8 overflow-hidden card-elevated border-primary/20">
          <div className="grid md:grid-cols-2 gap-0">
            <div className="relative aspect-video md:aspect-auto overflow-hidden">
              <img
                src={nextCulto.image}
                alt={nextCulto.name}
                className="w-full h-full object-cover"
              />
              {nextCulto.isLive && (
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <Badge className="bg-destructive text-destructive-foreground animate-pulse">
                    <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
                    AO VIVO
                  </Badge>
                </div>
              )}
            </div>
            <CardContent className="p-6 flex flex-col justify-center">
              <Badge variant="outline" className="w-fit mb-3">
                Próximo Culto
              </Badge>
              <h2 className="text-2xl font-bold mb-2">
                {nextCulto.name}
              </h2>
              <p className="text-muted-foreground mb-4">
                {nextCulto.description}
              </p>
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span>{nextCulto.day}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>{nextCulto.time}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>{nextCulto.location}</span>
                </div>
              </div>
              <div className="flex gap-3">
                {nextCulto.isLive ? (
                  <Button className="flex-1">
                    <Play className="h-4 w-4 mr-2" />
                    Assistir ao Vivo
                  </Button>
                ) : (
                  <Button className="flex-1">
                    <Bell className="h-4 w-4 mr-2" />
                    Lembrar-me
                  </Button>
                )}
              </div>
            </CardContent>
          </div>
        </Card>

        {/* All Cultos */}
        <h2 className="text-xl font-semibold mb-4">
          Programação Semanal
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cultos.map((culto) => (
            <Card key={culto.id} className="card-elevated hover:shadow-lg transition-shadow">
              <div className="relative aspect-video overflow-hidden rounded-t-lg">
                <img
                  src={culto.image}
                  alt={culto.name}
                  className="w-full h-full object-cover"
                />
                {culto.isLive && (
                  <Badge className="absolute top-2 right-2 bg-destructive text-destructive-foreground text-xs">
                    AO VIVO
                  </Badge>
                )}
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-1">{culto.name}</h3>
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                  {culto.description}
                </p>
                <div className="space-y-1.5 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3 w-3" />
                    <span>{culto.day}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-3 w-3" />
                    <span>{culto.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-3 w-3" />
                    <span>Capacidade: {culto.capacity}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
