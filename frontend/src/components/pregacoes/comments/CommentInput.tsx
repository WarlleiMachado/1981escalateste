import { useState } from 'react';
import { useAuth } from '@/contexts/pregacoes/AuthContext';
import { toast } from 'sonner';

interface CommentInputProps {
    onSubmit: (text: string) => void;
    placeholder?: string;
    autoFocus?: boolean;
    onCancel?: () => void;
}

const CommentInput = ({ onSubmit, placeholder = "Adicionar um comentário...", autoFocus = false, onCancel }: CommentInputProps) => {
    const { user } = useAuth();
    const [text, setText] = useState('');
    const [isFocused, setIsFocused] = useState(autoFocus);

    const handleSubmit = () => {
        if (!text.trim()) return;
        if (!user) {
            toast.error("Faça login para comentar");
            return;
        }
        onSubmit(text);
        setText('');
        setIsFocused(false);
    };

    return (
        <div className="flex items-start space-x-3 sm:space-x-4">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 overflow-hidden">
                {user?.avatarUrl ? (
                    <img src={user.avatarUrl} alt="Seu perfil" className="w-full h-full object-cover" />
                ) : user ? (
                    user.email.charAt(0).toUpperCase()
                ) : (
                    'P'
                )}
            </div>
            <div className="flex-grow">
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-full bg-muted dark:bg-card p-3 rounded-lg focus:ring-2 focus:ring-brand focus:outline-none transition-all duration-300 text-sm text-foreground placeholder-muted-foreground"
                    placeholder={placeholder}
                    rows={isFocused || text ? 3 : 1}
                    onFocus={() => setIsFocused(true)}
                    autoFocus={autoFocus}
                />
                {(isFocused || text) && (
                    <div className="flex justify-end mt-2 gap-2 opacity-100 transition-opacity">
                        {onCancel && (
                            <button
                                onClick={onCancel}
                                className="px-4 py-2 text-foreground font-semibold rounded-md hover:bg-muted transition-colors text-sm"
                            >
                                Cancelar
                            </button>
                        )}
                        <button
                            onClick={handleSubmit}
                            disabled={!text.trim()}
                            className="px-4 py-2 bg-brand text-white font-semibold rounded-md hover:bg-brand-dark transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Comentar
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
export default CommentInput;
