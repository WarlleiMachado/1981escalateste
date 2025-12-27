import { useState } from 'react';
import { Play, Radio, ExternalLink, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';

interface LiveWidgetProps {
  visible?: boolean;
}

export function LiveWidget({ visible = true }: LiveWidgetProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLive] = useState(true); // This would come from API

  if (!isLive) return null;

  return (
    <>
      <AnimatePresence>
        {visible && !isExpanded && (
          <motion.button
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsExpanded(true)}
            className="fixed bottom-24 right-4 z-30 lg:bottom-8 flex items-center gap-2 px-4 py-3 rounded-full bg-destructive text-destructive-foreground shadow-lg hover:scale-105"
          >
            <Radio className="h-5 w-5 animate-pulse" />
            <span className="font-medium">AO VIVO</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Expanded Widget */}
      <AnimatePresence>
        {isExpanded && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-md"
              onClick={() => setIsExpanded(false)}
            />
            <div className="fixed bottom-24 right-4 left-4 z-50 lg:bottom-8 lg:left-auto lg:w-96 animate-scale-in pointer-events-auto">
              <div className="card-elevated overflow-hidden border border-border">
                {/* Header */}
                <div className="flex items-center justify-between p-4 bg-destructive/10 border-b border-border">
                  <div className="flex items-center gap-2">
                    <Radio className="h-5 w-5 text-destructive animate-pulse" />
                    <span className="font-semibold text-foreground">Culto ao Vivo</span>
                  </div>
                  <button
                    onClick={() => setIsExpanded(false)}
                    className="p-1 rounded-full hover:bg-secondary transition-colors"
                  >
                    <X className="h-5 w-5 text-muted-foreground" />
                  </button>
                </div>

                {/* Video Preview */}
                <div className="relative aspect-video bg-sidebar">
                  <img
                    src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=600"
                    alt="Culto ao vivo"
                    className="w-full h-full object-cover opacity-50"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Button variant="hero" size="lg" className="gap-2">
                      <Play className="h-5 w-5" />
                      Assistir Agora
                    </Button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <p className="font-medium text-foreground mb-1">
                    Culto de Celebração
                  </p>
                  <p className="text-sm text-muted-foreground mb-3">
                    Pr. José Silva • 234 assistindo
                  </p>
                  <Button variant="outline" className="w-full gap-2" asChild>
                    <a
                      href="https://youtube.com/@fontedevida/live"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Abrir no YouTube
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
