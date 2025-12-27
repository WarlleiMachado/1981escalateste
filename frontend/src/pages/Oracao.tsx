import { useState } from 'react';
import { Heart, Send, Lock, Globe, Users, Clock, Filter } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const categories = [
  { id: 'saude', label: 'Saúde', icon: '🏥' },
  { id: 'familia', label: 'Família', icon: '👨‍👩‍👧‍👦' },
  { id: 'financeiro', label: 'Financeiro', icon: '💰' },
  { id: 'profissional', label: 'Profissional', icon: '💼' },
  { id: 'espiritual', label: 'Espiritual', icon: '🙏' },
  { id: 'relacionamento', label: 'Relacionamento', icon: '💑' },
  { id: 'estudos', label: 'Estudos', icon: '📚' },
  { id: 'outros', label: 'Outros', icon: '✨' },
];

const prayerRequests = [
  {
    id: '1',
    author: 'Maria S.',
    category: 'saude',
    content: 'Peço oração pela recuperação do meu pai que está internado.',
    createdAt: '2024-12-10T10:00:00',
    prayerCount: 45,
    isAnonymous: false,
    visibility: 'public',
  },
  {
    id: '2',
    author: 'Anônimo',
    category: 'familia',
    content: 'Por restauração do meu casamento. Estamos passando por uma fase muito difícil.',
    createdAt: '2024-12-09T15:30:00',
    prayerCount: 32,
    isAnonymous: true,
    visibility: 'public',
  },
  {
    id: '3',
    author: 'João P.',
    category: 'profissional',
    content: 'Preciso de oração para uma entrevista de emprego importante nesta semana.',
    createdAt: '2024-12-09T08:00:00',
    prayerCount: 28,
    isAnonymous: false,
    visibility: 'public',
  },
];

export default function Oracao() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [visibility, setVisibility] = useState<'public' | 'leaders' | 'private'>('public');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [requestText, setRequestText] = useState('');

  return (
    <MainLayout>
      {/* Header */}
      <section className="relative py-10 px-4 bg-gradient-to-b from-rose-50 to-background dark:from-rose-950/20">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 mb-4">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Pedidos de Oração
            </h1>
            <p className="text-muted-foreground">
              Compartilhe seus pedidos e ore por outros irmãos. Juntos, levamos
              nossas necessidades ao Senhor.
            </p>
          </div>
        </div>
      </section>

      {/* New Request Form */}
      <section className="py-6 px-4 border-b border-border">
        <div className="container max-w-2xl">
          <div className="card-elevated p-6">
            <h2 className="font-semibold text-lg mb-4">Novo Pedido de Oração</h2>

            {/* Categories */}
            <div className="mb-4">
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                Categoria
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={cn(
                      'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
                      selectedCategory === cat.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                    )}
                  >
                    {cat.icon} {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Text */}
            <div className="mb-4">
              <textarea
                value={requestText}
                onChange={(e) => setRequestText(e.target.value)}
                placeholder="Descreva seu pedido de oração..."
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
              />
            </div>

            {/* Options */}
            <div className="flex flex-wrap gap-4 mb-4">
              {/* Visibility */}
              <div className="flex items-center gap-2">
                <label className="text-sm text-muted-foreground">Visibilidade:</label>
                <div className="flex rounded-lg border border-border overflow-hidden">
                  <button
                    onClick={() => setVisibility('public')}
                    className={cn(
                      'px-3 py-1.5 text-sm flex items-center gap-1',
                      visibility === 'public'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary hover:bg-secondary/80'
                    )}
                  >
                    <Globe className="h-3.5 w-3.5" />
                    Público
                  </button>
                  <button
                    onClick={() => setVisibility('leaders')}
                    className={cn(
                      'px-3 py-1.5 text-sm flex items-center gap-1 border-l border-border',
                      visibility === 'leaders'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary hover:bg-secondary/80'
                    )}
                  >
                    <Users className="h-3.5 w-3.5" />
                    Líderes
                  </button>
                  <button
                    onClick={() => setVisibility('private')}
                    className={cn(
                      'px-3 py-1.5 text-sm flex items-center gap-1 border-l border-border',
                      visibility === 'private'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary hover:bg-secondary/80'
                    )}
                  >
                    <Lock className="h-3.5 w-3.5" />
                    Privado
                  </button>
                </div>
              </div>

              {/* Anonymous */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
                />
                <span className="text-sm text-muted-foreground">Enviar anonimamente</span>
              </label>
            </div>

            {/* Submit */}
            <Button className="w-full" disabled={!selectedCategory || !requestText.trim()}>
              <Send className="h-4 w-4 mr-2" />
              Enviar Pedido
            </Button>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-4 px-4 border-b border-border">
        <div className="container">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-lg">Mural de Oração</h2>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filtrar
            </Button>
          </div>
        </div>
      </section>

      {/* Prayer Requests List */}
      <section className="py-6 px-4">
        <div className="container max-w-2xl">
          <div className="space-y-4">
            {prayerRequests.map((request, index) => {
              const category = categories.find((c) => c.id === request.category);

              return (
                <div
                  key={request.id}
                  className="card-elevated p-5 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center text-white font-semibold">
                        {request.isAnonymous ? '?' : request.author[0]}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{request.author}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {new Date(request.createdAt).toLocaleDateString('pt-BR', {
                            day: 'numeric',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-secondary">
                      {category?.icon} {category?.label}
                    </span>
                  </div>

                  <p className="text-foreground mb-4">{request.content}</p>

                  <div className="flex items-center justify-between">
                    <Button variant="ghost" size="sm" className="text-rose-500 hover:text-rose-600 hover:bg-rose-50">
                      <Heart className="h-4 w-4 mr-1" />
                      Orar ({request.prayerCount})
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
