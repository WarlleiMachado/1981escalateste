import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Eye, Share2, Heart, ArrowRight } from 'lucide-react';

const newsArticles = [
  {
    id: 1,
    title: 'Grande Conferência de Jovens acontece neste final de semana',
    excerpt: 'Prepare-se para um encontro poderoso com Deus. Inscrições abertas para jovens de 14 a 30 anos.',
    image: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=800',
    category: 'Eventos',
    date: '2024-01-15',
    readTime: '3 min',
    views: 234,
    featured: true,
  },
  {
    id: 2,
    title: 'Novo curso de Fundamentos da Fé inicia em março',
    excerpt: 'Aprofunde seu conhecimento bíblico e fortaleça sua caminhada com Cristo.',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800',
    category: 'Cursos',
    date: '2024-01-12',
    readTime: '2 min',
    views: 156,
    featured: false,
  },
  {
    id: 3,
    title: 'Campanha de arrecadação de alimentos supera meta',
    excerpt: 'Graças à generosidade da comunidade, conseguimos ajudar mais de 100 famílias.',
    image: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?w=800',
    category: 'Ação Social',
    date: '2024-01-10',
    readTime: '4 min',
    views: 312,
    featured: false,
  },
  {
    id: 4,
    title: 'Batismo nas águas: próxima data confirmada',
    excerpt: 'Se você deseja descer às águas, participe do curso Descubra e faça sua inscrição.',
    image: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=800',
    category: 'Celebrações',
    date: '2024-01-08',
    readTime: '2 min',
    views: 189,
    featured: false,
  },
];

export default function FonteNews() {
  const featuredNews = newsArticles.find(n => n.featured);
  const regularNews = newsArticles.filter(n => !n.featured);

  return (
    <MainLayout>
      <div className="container py-8 px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Fonte News
          </h1>
          <p className="text-muted-foreground">
            Fique por dentro de tudo que acontece na nossa igreja
          </p>
        </div>

        {/* Featured Article */}
        {featuredNews && (
          <Card className="mb-8 overflow-hidden card-elevated group">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative aspect-video md:aspect-auto overflow-hidden">
                <img
                  src={featuredNews.image}
                  alt={featuredNews.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                  Destaque
                </Badge>
              </div>
              <CardContent className="p-6 flex flex-col justify-center">
                <Badge variant="outline" className="w-fit mb-3">
                  {featuredNews.category}
                </Badge>
                <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {featuredNews.title}
                </h2>
                <p className="text-muted-foreground mb-4">
                  {featuredNews.excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {featuredNews.readTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {featuredNews.views} views
                  </span>
                </div>
                <Button className="w-fit group/btn">
                  Ler mais
                  <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </CardContent>
            </div>
          </Card>
        )}

        {/* News Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularNews.map((article) => (
            <Card key={article.id} className="overflow-hidden card-elevated group cursor-pointer">
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <Badge className="absolute top-3 left-3" variant="secondary">
                  {article.category}
                </Badge>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {article.readTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      {article.views}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Heart className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Share2 className="h-4 w-4" />
                    </Button>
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
