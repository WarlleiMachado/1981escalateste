// import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Clock, Users, GraduationCap, BookOpen, Award, Filter } from 'lucide-react';

const cursos = [


  {
    id: 2,
    title: 'Liderança Cristã',
    description: 'Desenvolva habilidades de liderança baseadas em princípios bíblicos.',
    instructor: 'Pra. Maria Santos',
    duration: '12 semanas',
    startDate: '2024-04-15',
    schedule: 'Terças às 19:30',
    enrolled: 18,
    capacity: 20,
    price: 80,
    level: 'Intermediário',
    category: 'Liderança',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800',
  },
  {
    id: 3,
    title: 'Música e Adoração',
    description: 'Aprenda técnicas vocais e instrumentais para o ministério de louvor.',
    instructor: 'Min. Carlos',
    duration: '16 semanas',
    startDate: '2024-03-10',
    schedule: 'Quintas às 20:00',
    enrolled: 12,
    capacity: 15,
    price: 120,
    level: 'Todos os níveis',
    category: 'Ministério',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
  },
  {
    id: 4,
    title: 'Aconselhamento Bíblico',
    description: 'Capacitação para ajudar pessoas através da Palavra de Deus.',
    instructor: 'Pr. Pedro Lima',
    duration: '10 semanas',
    startDate: '2024-05-01',
    schedule: 'Sextas às 19:00',
    enrolled: 8,
    capacity: 12,
    price: 150,
    level: 'Avançado',
    category: 'Pastoral',
    image: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?w=800',
  },
];

const meusCursos = [
  {
    id: 101,
    title: 'Escola de Líderes',
    progress: 65,
    nextClass: 'Sábado, 10:00',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800',
  },
];

export default function Cursos() {
  return (
    <MainLayout>
      <div className="container py-8 px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Cursos
          </h1>
          <p className="text-muted-foreground">
            Cresça no conhecimento e no serviço ao Reino
          </p>
        </div>

        <Tabs defaultValue="available" className="space-y-6">
          <TabsList className="w-full justify-start overflow-x-auto">
            <TabsTrigger value="available" className="gap-2">
              <BookOpen className="h-4 w-4" />
              Disponíveis
            </TabsTrigger>

            <TabsTrigger value="my-courses" className="gap-2">
              <GraduationCap className="h-4 w-4" />
              Meus Cursos
            </TabsTrigger>
            <TabsTrigger value="completed" className="gap-2">
              <Award className="h-4 w-4" />
              Concluídos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="available">
            <div className="grid md:grid-cols-2 gap-6">
              {cursos.map((curso) => (
                <Card key={curso.id} className="overflow-hidden card-elevated group">
                  <div className="grid sm:grid-cols-2 gap-0">
                    <div className="relative h-48 sm:h-full sm:min-h-[16rem] overflow-hidden">
                      <img
                        src={curso.image}
                        alt={curso.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                        <Badge variant="secondary">{curso.category}</Badge>
                        <Badge variant="outline" className="bg-background/80">
                          {curso.level}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-4 flex flex-col">
                      <h3 className="font-semibold mb-1">{curso.title}</h3>
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                        {curso.description}
                      </p>

                      <div className="space-y-1.5 text-xs text-muted-foreground mb-3">
                        <div className="flex items-center gap-2">
                          <GraduationCap className="h-3 w-3" />
                          <span>{curso.instructor}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-3 w-3" />
                          <span>{curso.duration} • {curso.schedule}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-3 w-3" />
                          <span>Início: {new Date(curso.startDate).toLocaleDateString('pt-BR')}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-3 w-3" />
                          <span>{curso.enrolled}/{curso.capacity} inscritos</span>
                        </div>
                      </div>

                      <div className="mt-auto space-y-3">
                        <Badge className={curso.price === 0 ? 'bg-green-500/10 text-green-600' : 'bg-primary/10 text-primary'}>
                          {curso.price === 0 ? 'Gratuito' : `R$ ${curso.price}`}
                        </Badge>
                        <Button className="w-full" size="sm">
                          Inscrever-se
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="my-courses">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {meusCursos.map((curso) => (
                <Card key={curso.id} className="overflow-hidden card-elevated">
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={curso.image}
                      alt={curso.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-2">{curso.title}</h3>
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progresso</span>
                        <span className="font-medium">{curso.progress}%</span>
                      </div>
                      <Progress value={curso.progress} className="h-2" />
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">
                      Próxima aula: {curso.nextClass}
                    </p>
                    <Button className="w-full" size="sm">
                      Continuar
                    </Button>
                  </CardContent>
                </Card>
              ))}

              {meusCursos.length === 0 && (
                <div className="col-span-full text-center py-12">
                  <GraduationCap className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="font-semibold mb-2">Nenhum curso em andamento</h3>
                  <p className="text-muted-foreground mb-4">
                    Explore nossos cursos disponíveis e comece sua jornada de aprendizado!
                  </p>
                  <Button>Ver Cursos Disponíveis</Button>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="completed">
            <div className="text-center py-12">
              <Award className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="font-semibold mb-2">Nenhum curso concluído ainda</h3>
              <p className="text-muted-foreground">
                Seus certificados aparecerão aqui após concluir um curso.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
