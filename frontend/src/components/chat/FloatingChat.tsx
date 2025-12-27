import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Bot, User, Sparkles, MessageCircle, X, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@/lib/utils';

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

interface FloatingChatProps {
    visible?: boolean;
}

export function FloatingChat({ visible = true }: FloatingChatProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState(initialMessages);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping, isOpen]);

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
        setMessages((prev) => [...prev, userMessage]);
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
            setMessages((prev) => [...prev, botResponse]);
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

    if (!visible && !isOpen) return null;

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-md"
                        onClick={() => setIsOpen(false)}
                    />
                )}
            </AnimatePresence>

            <div className={cn(
                "fixed bottom-24 left-6 lg:bottom-8 lg:left-80 z-50 flex flex-col items-start gap-4 pointer-events-none transition-all duration-300",
                !visible && !isOpen && "pointer-events-none"
            )}>
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="fixed inset-0 z-50 flex items-center justify-center p-4 lg:static lg:z-auto lg:block lg:p-0 pointer-events-auto"
                        >
                            <Card className="w-[350px] md:w-[400px] h-[500px] shadow-2xl border-primary/20 flex flex-col overflow-hidden">
                                {/* ... Content ... */}
                                <CardHeader className="bg-primary/5 border-b p-4 flex flex-row items-center justify-between shrink-0">
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-9 w-9 border border-primary/20">
                                            <AvatarImage src="" />
                                            <AvatarFallback className="bg-primary text-primary-foreground">
                                                <Bot className="h-5 w-5" />
                                            </AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <CardTitle className="text-sm font-bold flex items-center gap-2">
                                                Assistente Virtual
                                                <Sparkles className="h-3 w-3 text-primary" />
                                            </CardTitle>
                                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                                                Online agora
                                            </p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsOpen(false)}>
                                        <X className="h-4 w-4" />
                                    </Button>
                                </CardHeader>

                                <ScrollArea className="flex-1 p-4">
                                    <div className="space-y-4 pr-3">
                                        {messages.map((message) => (
                                            <div
                                                key={message.id}
                                                className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
                                            >
                                                <Avatar className="h-6 w-6 flex-shrink-0 mt-1">
                                                    <AvatarFallback
                                                        className={`text-[10px] ${message.type === 'bot' ? 'bg-primary text-primary-foreground' : 'bg-secondary'
                                                            }`}
                                                    >
                                                        {message.type === 'bot' ? <Bot className="h-3 w-3" /> : <User className="h-3 w-3" />}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div className={`max-w-[80%] ${message.type === 'user' ? 'text-right' : ''}`}>
                                                    <div
                                                        className={`rounded-2xl px-3 py-2 text-sm ${message.type === 'user'
                                                            ? 'bg-primary text-primary-foreground rounded-br-sm'
                                                            : 'bg-secondary rounded-bl-sm'
                                                            }`}
                                                    >
                                                        <p className="whitespace-pre-line">{message.content}</p>
                                                    </div>
                                                    <span className="text-[10px] text-muted-foreground mt-1 block px-1">
                                                        {message.time}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}

                                        {isTyping && (
                                            <div className="flex gap-3">
                                                <Avatar className="h-6 w-6 mt-1">
                                                    <AvatarFallback className="bg-primary text-primary-foreground">
                                                        <Bot className="h-3 w-3" />
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div className="bg-secondary rounded-2xl rounded-bl-sm px-4 py-3">
                                                    <div className="flex gap-1">
                                                        <span
                                                            className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce"
                                                            style={{ animationDelay: '0ms' }}
                                                        />
                                                        <span
                                                            className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce"
                                                            style={{ animationDelay: '150ms' }}
                                                        />
                                                        <span
                                                            className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce"
                                                            style={{ animationDelay: '300ms' }}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                        <div ref={messagesEndRef} />
                                    </div>
                                </ScrollArea>

                                {/* Quick Options */}
                                {messages.length <= 2 && (
                                    <div className="px-4 py-2 bg-secondary/10 border-t shrink-0">
                                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide snap-x">
                                            {quickOptions.map((option, index) => (
                                                <Badge
                                                    key={index}
                                                    variant="outline"
                                                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors whitespace-nowrap snap-start shrink-0"
                                                    onClick={() => handleSend(option)}
                                                >
                                                    {option}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="p-3 border-t bg-background shrink-0">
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
                                            className="flex-1 h-10"
                                        />
                                        <Button type="submit" size="icon" className="h-10 w-10 shrink-0">
                                            <Send className="h-4 w-4" />
                                        </Button>
                                    </form>
                                </div>
                            </Card>
                        </motion.div>
                    )}
                </AnimatePresence>

                <AnimatePresence>
                    {(visible || isOpen) && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0, y: 20 }}
                            transition={{ duration: 0.2 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="pointer-events-auto"
                        >
                            <Button
                                onClick={() => setIsOpen(!isOpen)}
                                size="icon"
                                className="h-10 w-10 rounded-full shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground relative"
                            >
                                {isOpen ? (
                                    <ChevronDown className="h-5 w-5" />
                                ) : (
                                    <>
                                        <MessageCircle className="h-5 w-5" />
                                        <span className="absolute top-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
                                    </>
                                )}
                            </Button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </>
    );
}
