import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Bot, User, Sparkles, MessageCircle } from 'lucide-react';

const initialMessages = [
  {
    id: 1,
    type: 'bot',
    content: 'Olá! Sou o assistente virtual da igreja. Como posso ajudar você hoje?',
    time: '10:00',
  },
];

const quickOptions = [
  'Horários dos cultos',
  'Como participar de um grupo',
  'Preciso de oração',
  'Dúvidas sobre eventos',
  'Falar com um líder',
];

export default function ChatLideres() {
  const [messages, setMessages] = useState(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (text?: string) => {
    const messageText = text || inputValue;
    if (!messageText.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: messageText,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        type: 'bot',
        content: getBotResponse(messageText),
        time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const getBotResponse = (message: string) => {
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('culto') || lowerMessage.includes('horário')) {
      return 'Nossos cultos acontecem:\n\n🙏 Domingo - 10h (Celebração)\n📖 Quarta - 19h30 (Oração)\n🎵 Sábado - 19h (Jovens)\n\nVocê pode conferir todos os horários na página de Cultos!';
    }
    if (lowerMessage.includes('grupo') || lowerMessage.includes('célula')) {
      return 'Temos diversos grupos de comunhão! Para participar, você pode:\n\n1. Acessar a página de Ministérios\n2. Falar com um líder após o culto\n3. Preencher o formulário de interesse\n\nQuer que eu direcione você para a página de Ministérios?';
    }
    if (lowerMessage.includes('oração') || lowerMessage.includes('preciso')) {
      return 'Entendo que você precisa de oração. Estamos aqui por você! 🙏\n\nVocê pode:\n1. Enviar um pedido de oração pela nossa página\n2. Participar do culto de oração (Quarta às 19h30)\n3. Solicitar uma visita pastoral\n\nComo posso ajudar mais?';
    }
    if (lowerMessage.includes('evento')) {
      return 'Temos vários eventos programados! Alguns destaques:\n\n📅 Conferência de Mulheres - Março\n💑 Retiro de Casais - Abril\n⛺ Acampamento de Jovens - Maio\n\nAcesse a página de Eventos para mais detalhes e inscrições!';
    }
    if (lowerMessage.includes('líder') || lowerMessage.includes('pastor')) {
      return 'Para falar diretamente com um líder, você pode:\n\n1. Agendar um horário pela Agenda Pastoral\n2. Procurar um líder após os cultos\n3. Enviar uma mensagem pela secretaria\n\nDeseja que eu ajude com algo específico?';
    }

    return 'Obrigado pela sua mensagem! Posso ajudar com informações sobre:\n\n• Horários de cultos\n• Grupos e ministérios\n• Pedidos de oração\n• Eventos da igreja\n• Contato com líderes\n\nSobre qual assunto você gostaria de saber mais?';
  };

  return (
    <MainLayout>
      <div className="container py-8 px-4 max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Chat com Atendente
          </h1>
          <p className="text-muted-foreground">
            Tire suas dúvidas com nosso assistente virtual
          </p>
        </div>

        <Card className="card-elevated h-[600px] flex flex-col">
          <CardHeader className="border-b bg-secondary/30 py-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 border-2 border-primary/20">
                <AvatarImage src="" />
                <AvatarFallback className="bg-primary text-primary-foreground">
                  <Bot className="h-5 w-5" />
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-base flex items-center gap-2">
                  Assistente Virtual
                  <Sparkles className="h-4 w-4 text-primary" />
                </CardTitle>
                <p className="text-xs text-muted-foreground">
                  <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-1" />
                  Online
                </p>
              </div>
            </div>
          </CardHeader>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <Avatar className="h-8 w-8 flex-shrink-0">
                    <AvatarFallback className={message.type === 'bot' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}>
                      {message.type === 'bot' ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                    </AvatarFallback>
                  </Avatar>
                  <div className={`max-w-[75%] ${message.type === 'user' ? 'text-right' : ''}`}>
                    <div
                      className={`rounded-2xl px-4 py-2.5 ${message.type === 'user'
                        ? 'bg-primary text-primary-foreground rounded-br-md'
                        : 'bg-secondary rounded-bl-md'
                        }`}
                    >
                      <p className="text-sm whitespace-pre-line">{message.content}</p>
                    </div>
                    <span className="text-xs text-muted-foreground mt-1 block">
                      {message.time}
                    </span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      <Bot className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-secondary rounded-2xl rounded-bl-md px-4 py-3">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Quick Options */}
          {messages.length <= 2 && (
            <div className="px-4 py-2 border-t">
              <p className="text-xs text-muted-foreground mb-2">Sugestões:</p>
              <div className="flex flex-wrap gap-2">
                {quickOptions.map((option, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                    onClick={() => handleSend(option)}
                  >
                    {option}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <CardContent className="border-t p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex gap-2"
            >
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Digite sua mensagem..."
                className="flex-1"
              />
              <Button type="submit" size="icon">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
