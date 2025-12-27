import { useState, useEffect } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Users, Music, Heart, BookOpen, Baby, Paintbrush, Coffee, Mic2, Globe, ChevronRight } from 'lucide-react';
import { getMinistries } from '@/services/apiService';

// Fallback/Static data for mapping icons/images if names match, otherwise defaults
const staticData: any = {
  'Louvor e Adoração': { icon: Music, image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800' },
  'Intercessão': { icon: Heart, image: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?w=800' },
  'Infantil': { icon: Baby, image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800' },
  'Jovens': { icon: Users, image: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=800' },
  'Ensino': { icon: BookOpen, image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800' },
  'Artes': { icon: Paintbrush, image: 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=800' },
  'Recepção': { icon: Coffee, image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800' },
  'Mídia': { icon: Mic2, image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=800' },
  'Missões': { icon: Globe, image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800' },
};

export default function Ministerios() {
  const [ministerios, setMinisterios] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMinistries();
  }, []);

  const loadMinistries = async () => {
    try {
      const data = await getMinistries();
      // Map API data to UI structure
      const mapped = data.map((m: any) => {
        const staticInfo = staticData[m.name] || {};
        return {
          id: m.id,
          name: m.name,
          description: m.description || 'Sem descrição.',
          icon: staticInfo.icon || Users,
          leader: m.leaderName || 'A definir',
          members: Math.floor(Math.random() * 50) + 5, // Mock members count
          meetingDay: 'Domingo', // Mock
          meetingTime: '18:00', // Mock
          color: 'bg-primary/10 text-primary',
          image: staticInfo.image || 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=800',
          departments: m.departments || [],
        };
      });
      setMinisterios(mapped);
    } catch (error) {
      console.error('Failed to load ministries', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <MainLayout><div className="p-8 text-center">Carregando ministérios...</div></MainLayout>;
  }

  return (
    <MainLayout>
      <div className="container py-8 px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Ministérios
          </h1>
          <p className="text-muted-foreground">
            Encontre seu lugar de serviço e faça parte da nossa família
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <Card className="text-center p-4 card-elevated">
            <p className="text-3xl font-bold text-primary">{ministerios.length}</p>
            <p className="text-sm text-muted-foreground">Ministérios</p>
          </Card>
          <Card className="text-center p-4 card-elevated">
            <p className="text-3xl font-bold text-primary">
              {ministerios.reduce((acc, m) => acc + m.members, 0)}
            </p>
            <p className="text-sm text-muted-foreground">Voluntários</p>
          </Card>
          <Card className="text-center p-4 card-elevated">
            <p className="text-3xl font-bold text-primary">7</p>
            <p className="text-sm text-muted-foreground">Dias Ativos</p>
          </Card>
        </div>

        {/* Ministries Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ministerios.map((ministerio) => {
            const Icon = ministerio.icon;
            return (
              <Card key={ministerio.id} className="overflow-hidden card-elevated group hover:shadow-lg transition-all">
                <div className="relative h-32 overflow-hidden">
                  <img
                    src={ministerio.image}
                    alt={ministerio.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                  <div className={`absolute bottom-3 left-3 p-2 rounded-lg ${ministerio.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-1">{ministerio.name}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                    {ministerio.description}
                  </p>

                  <div className="flex items-center gap-2 mb-3">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-xs bg-secondary">
                        {ministerio.leader.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-muted-foreground">{ministerio.leader}</span>
                  </div>

                  {ministerio.departments && ministerio.departments.length > 0 && (
                    <div className="mb-3">
                        <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Departamentos</p>
                        <div className="flex flex-wrap gap-1">
                            {ministerio.departments.map((dept: any) => (
                                <Badge key={dept.id} variant="secondary" className="text-[10px] px-1.5 py-0 h-5 font-normal">
                                    {dept.name}
                                </Badge>
                            ))}
                        </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {ministerio.members} membros
                    </span>
                    <span>{ministerio.meetingDay} • {ministerio.meetingTime}</span>
                  </div>

                  <Button variant="outline" className="w-full group/btn" size="sm">
                    Conhecer mais
                    <ChevronRight className="h-4 w-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        <Card className="mt-12 p-8 text-center bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
          <h2 className="text-2xl font-bold mb-2">
            Quer fazer parte de um ministério?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Preencha o formulário de interesse e entraremos em contato com você!
          </p>
          <Button size="lg">
            Quero Servir
          </Button>
        </Card>
      </div>
    </MainLayout>
  );
}
