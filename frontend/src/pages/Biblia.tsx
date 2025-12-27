import { useState } from 'react';
import {
  Book,
  ChevronLeft,
  ChevronRight,
  Search,
  Bookmark,
  Share2,
  Volume2,
  Settings,
  List,
} from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const versions = [
  { id: 'nvi', name: 'NVI', fullName: 'Nova Versão Internacional' },
  { id: 'ara', name: 'ARA', fullName: 'Almeida Revista e Atualizada' },
  { id: 'acf', name: 'ACF', fullName: 'Almeida Corrigida Fiel' },
  { id: 'ntlh', name: 'NTLH', fullName: 'Nova Tradução na Linguagem de Hoje' },
];

const books = [
  { id: 'genesis', name: 'Gênesis', chapters: 50, testament: 'old' },
  { id: 'exodus', name: 'Êxodo', chapters: 40, testament: 'old' },
  { id: 'salmos', name: 'Salmos', chapters: 150, testament: 'old' },
  { id: 'proverbios', name: 'Provérbios', chapters: 31, testament: 'old' },
  { id: 'mateus', name: 'Mateus', chapters: 28, testament: 'new' },
  { id: 'joao', name: 'João', chapters: 21, testament: 'new' },
  { id: 'romanos', name: 'Romanos', chapters: 16, testament: 'new' },
  { id: 'apocalipse', name: 'Apocalipse', chapters: 22, testament: 'new' },
];

// Sample verses for demonstration
const sampleVerses = [
  { number: 1, text: 'No princípio, Deus criou os céus e a terra.' },
  { number: 2, text: 'A terra era sem forma e vazia; havia trevas sobre a face do abismo, e o Espírito de Deus pairava sobre as águas.' },
  { number: 3, text: 'Disse Deus: "Haja luz", e houve luz.' },
  { number: 4, text: 'Deus viu que a luz era boa, e separou a luz das trevas.' },
  { number: 5, text: 'Deus chamou à luz "dia" e às trevas chamou "noite". Houve tarde e houve manhã; foi o primeiro dia.' },
  { number: 6, text: 'Disse Deus: "Haja um firmamento no meio das águas para separar águas de águas".' },
  { number: 7, text: 'Assim Deus fez o firmamento e separou as águas que estavam embaixo do firmamento das que estavam por cima dele. E assim foi.' },
  { number: 8, text: 'Ao firmamento Deus chamou "céu". Houve tarde e houve manhã; foi o segundo dia.' },
];

export default function Biblia() {
  const [selectedVersion, setSelectedVersion] = useState('nvi');
  const [selectedBook, setSelectedBook] = useState('genesis');
  const [selectedChapter, setSelectedChapter] = useState(1);
  const [showBookList, setShowBookList] = useState(false);
  const [fontSize, setFontSize] = useState(16);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentBook = books.find((b) => b.id === selectedBook);
  const currentVersion = versions.find((v) => v.id === selectedVersion);

  return (
    <MainLayout>
      {/* Header */}
      <section className="sticky top-16 z-20 bg-background border-b border-border">
        <div className="container px-4">
          {/* Top Bar */}
          <div className="flex items-center justify-between py-3">
            <button
              onClick={() => setShowBookList(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <Book className="h-4 w-4" />
              <span className="font-medium">{currentBook?.name}</span>
              <span className="text-muted-foreground">{selectedChapter}</span>
            </button>

            <div className="flex items-center gap-2">
              {/* Version Selector */}
              <select
                value={selectedVersion}
                onChange={(e) => setSelectedVersion(e.target.value)}
                className="px-3 py-2 rounded-lg bg-secondary border-none text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {versions.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>

              <Button variant="ghost" size="icon">
                <Search className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between py-2 border-t border-border">
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsPlaying(!isPlaying)}
                className={cn(isPlaying && 'text-primary')}
              >
                <Volume2 className="h-4 w-4 mr-1" />
                {isPlaying ? 'Pausar' : 'Ouvir'}
              </Button>
              <Button variant="ghost" size="sm">
                <Bookmark className="h-4 w-4 mr-1" />
                Salvar
              </Button>
              <Button variant="ghost" size="sm">
                <Share2 className="h-4 w-4 mr-1" />
                Compartilhar
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setFontSize((s) => Math.max(12, s - 2))}
              >
                <span className="text-xs font-bold">A-</span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setFontSize((s) => Math.min(24, s + 2))}
              >
                <span className="text-lg font-bold">A+</span>
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-6 px-4">
        <div className="container max-w-2xl">
          {/* Chapter Title */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-foreground mb-1">
              {currentBook?.name} {selectedChapter}
            </h1>
            <p className="text-sm text-muted-foreground">
              {currentVersion?.fullName}
            </p>
          </div>

          {/* Verses */}
          <div className="space-y-4" style={{ fontSize: `${fontSize}px` }}>
            {sampleVerses.map((verse) => (
              <p key={verse.number} className="leading-relaxed text-foreground">
                <sup className="text-primary font-semibold mr-1 text-sm">
                  {verse.number}
                </sup>
                {verse.text}
              </p>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-10 pt-6 border-t border-border">
            <Button
              variant="outline"
              onClick={() => setSelectedChapter((c) => Math.max(1, c - 1))}
              disabled={selectedChapter === 1}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Anterior
            </Button>
            <span className="text-muted-foreground">
              Capítulo {selectedChapter} de {currentBook?.chapters}
            </span>
            <Button
              variant="outline"
              onClick={() =>
                setSelectedChapter((c) =>
                  Math.min(currentBook?.chapters || 1, c + 1)
                )
              }
              disabled={selectedChapter === currentBook?.chapters}
            >
              Próximo
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      </section>

      {/* Book List Modal */}
      {showBookList && (
        <div className="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm">
          <div className="fixed inset-x-4 top-20 bottom-20 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-lg bg-card rounded-2xl shadow-elevated overflow-hidden animate-scale-in">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="text-lg font-semibold">Selecionar Livro</h2>
              <Button variant="ghost" size="icon" onClick={() => setShowBookList(false)}>
                ×
              </Button>
            </div>

            <div className="overflow-y-auto h-full pb-20">
              {/* Old Testament */}
              <div className="p-4">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                  Antigo Testamento
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {books
                    .filter((b) => b.testament === 'old')
                    .map((book) => (
                      <button
                        key={book.id}
                        onClick={() => {
                          setSelectedBook(book.id);
                          setSelectedChapter(1);
                          setShowBookList(false);
                        }}
                        className={cn(
                          'px-3 py-2 rounded-lg text-left text-sm font-medium transition-colors',
                          selectedBook === book.id
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-secondary hover:bg-secondary/80'
                        )}
                      >
                        {book.name}
                      </button>
                    ))}
                </div>
              </div>

              {/* New Testament */}
              <div className="p-4 pt-0">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                  Novo Testamento
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {books
                    .filter((b) => b.testament === 'new')
                    .map((book) => (
                      <button
                        key={book.id}
                        onClick={() => {
                          setSelectedBook(book.id);
                          setSelectedChapter(1);
                          setShowBookList(false);
                        }}
                        className={cn(
                          'px-3 py-2 rounded-lg text-left text-sm font-medium transition-colors',
                          selectedBook === book.id
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-secondary hover:bg-secondary/80'
                        )}
                      >
                        {book.name}
                      </button>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
