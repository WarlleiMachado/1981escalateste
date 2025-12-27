import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock, Phone, Mail, Navigation, Car, Bus, ExternalLink } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

const horarios = [
  { day: 'Domingo', times: ['10:00 - Culto de Celebração'] },
  { day: 'Segunda', times: ['Sem atividades'] },
  { day: 'Terça', times: ['06:00 - Oração Matinal'] },
  { day: 'Quarta', times: ['19:30 - Culto de Oração'] },
  { day: 'Quinta', times: ['20:00 - Ensaio de Louvor'] },
  { day: 'Sexta', times: ['19:00 - Reunião de Jovens'] },
  { day: 'Sábado', times: ['09:00 - Cursos', '19:00 - Culto de Jovens'] },
];

export default function Localizacao() {
  const { churchConfig } = useApp();

  const openMaps = () => {
    const address = encodeURIComponent('Rua Exemplo, 123 - Centro - São Paulo, SP');
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
  };

  return (
    <MainLayout>
      <div className="container py-8 px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Onde Estamos
          </h1>
          <p className="text-muted-foreground">
            Venha nos visitar! Será um prazer recebê-lo
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map */}
          <Card className="overflow-hidden card-elevated">
            <div className="aspect-video lg:aspect-auto lg:h-full min-h-[300px] bg-secondary relative">
              <div className="absolute inset-0 flex items-center justify-center flex-col gap-4">
                <MapPin className="h-12 w-12 text-primary" />
                <p className="text-muted-foreground text-center px-4">
                  Clique para abrir no Google Maps
                </p>
                <Button onClick={openMaps} className="gap-2">
                  <Navigation className="h-4 w-4" />
                  Abrir no Maps
                </Button>
              </div>
            </div>
          </Card>

          {/* Info */}
          <div className="space-y-6">
            {/* Address */}
            <Card className="card-elevated">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Endereço
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground mb-4">
                  Rua Exemplo, 123 - Centro<br />
                  São Paulo - SP, 01234-567
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={openMaps} className="gap-2">
                    <Navigation className="h-4 w-4" />
                    Como Chegar
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <ExternalLink className="h-4 w-4" />
                    Ver no Maps
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card className="card-elevated">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Phone className="h-5 w-5 text-primary" />
                  Contato
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>(11) 1234-5678</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>contato@fontedevida.com.br</span>
                </div>
              </CardContent>
            </Card>

            {/* How to get there */}
            <Card className="card-elevated">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Como Chegar</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/10">
                    <Bus className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Transporte Público</p>
                    <p className="text-xs text-muted-foreground">
                      Ônibus: Linhas 123, 456 (parada em frente)<br />
                      Metrô: Estação Centro (5 min a pé)
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-green-500/10">
                    <Car className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">Carro</p>
                    <p className="text-xs text-muted-foreground">
                      Estacionamento próprio com 50 vagas<br />
                      Entrada pela Rua Lateral, 50
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Schedule */}
        <Card className="mt-8 card-elevated">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Horários de Funcionamento
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {horarios.map((item) => (
                <div key={item.day} className="p-3 rounded-lg bg-secondary/50">
                  <p className="font-medium mb-1">{item.day}</p>
                  <div className="space-y-0.5">
                    {item.times.map((time, i) => (
                      <p key={i} className="text-xs text-muted-foreground">{time}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <Card className="mt-8 p-8 text-center bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
          <h2 className="text-2xl font-bold mb-2">
            Venha nos visitar!
          </h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Será uma alegria recebê-lo em nossa igreja. Esperamos você no próximo culto!
          </p>
          <Button size="lg" onClick={openMaps}>
            <Navigation className="h-4 w-4 mr-2" />
            Traçar Rota
          </Button>
        </Card>
      </div>
    </MainLayout>
  );
}
