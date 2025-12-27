import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';

const news = [
  {
    id: '1',
    title: 'Grande Conferência de Mulheres acontece em Janeiro',
    excerpt:
      'Prepare-se para um momento especial de renovação espiritual e comunhão entre as mulheres da nossa igreja.',
    image: 'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=600',
    date: '2024-12-10',
    views: 234,
    category: 'Eventos',
  },
  {
    id: '2',
    title: 'Novos horários de células para 2025',
    excerpt:
      'Confira as mudanças nos horários das células que entram em vigor a partir de janeiro.',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600',
    date: '2024-12-08',
    views: 156,
    category: 'Avisos',
  },
  {
    id: '3',
    title: 'Campanha de Natal Solidário bate recorde',
    excerpt:
      'Graças à generosidade dos membros, conseguimos arrecadar mais de 500 cestas básicas.',
    image: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=600',
    date: '2024-12-05',
    views: 412,
    category: 'Notícias',
  },
];

export function FonteNews() {
  return (
    <section className="py-8 px-4 bg-secondary/30">
      <div className="container">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">
              Fonte News
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Fique por dentro das novidades
            </p>
          </div>
          <Button variant="ghost" asChild className="hidden sm:flex">
            <Link to="/fonte-news">
              Ver mais
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {/* Featured Article */}
          <Link
            to={`/fonte-news/${news[0].id}`}
            className="md:col-span-2 card-interactive overflow-hidden group animate-fade-in"
          >
            <div className="relative h-64 md:h-80">
              <img
                src={news[0].image}
                alt={news[0].title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-primary text-primary-foreground mb-3">
                  {news[0].category}
                </span>
                <h3 className="text-xl md:text-2xl font-semibold text-white mb-2">
                  {news[0].title}
                </h3>
                <p className="text-white/80 text-sm line-clamp-2 mb-3">
                  {news[0].excerpt}
                </p>
                <div className="flex items-center gap-4 text-white/60 text-sm">
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {new Date(news[0].date).toLocaleDateString('pt-BR')}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    {news[0].views} visualizações
                  </span>
                </div>
              </div>
            </div>
          </Link>

          {/* Secondary Articles */}
          <div className="space-y-4">
            {news.slice(1).map((article, index) => (
              <Link
                key={article.id}
                to={`/fonte-news/${article.id}`}
                className="card-interactive overflow-hidden flex gap-4 group animate-fade-in"
                style={{ animationDelay: `${(index + 1) * 100}ms` }}
              >
                <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-lg">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="flex-1 py-1">
                  <span className="text-xs font-medium text-primary">
                    {article.category}
                  </span>
                  <h4 className="font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                    {article.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(article.date).toLocaleDateString('pt-BR')}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 text-center sm:hidden">
          <Button variant="outline" asChild>
            <Link to="/fonte-news">
              Ver todas as notícias
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
