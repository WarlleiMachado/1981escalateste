import React, { useState, useRef } from 'react';
import { useAuth } from '@/contexts/pregacoes/AuthContext';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Upload, Link as LinkIcon } from 'lucide-react';
import { toast } from 'sonner';

interface ProfilePictureModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ProfilePictureModal = ({ isOpen, onClose }: ProfilePictureModalProps) => {
    const { updateAvatar } = useAuth();
    const [url, setUrl] = useState('');
    const [preview, setPreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
            setUrl(''); // clear url input
        }
    };

    const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUrl(e.target.value);
        setPreview(e.target.value);
    };

    const handleSave = () => {
        if (!preview) {
            toast.error('Por favor, faça upload de uma imagem ou insira uma URL.');
            return;
        }
        updateAvatar(preview);
        toast.success('Foto de perfil atualizada!');
        onClose();
    };

    const handleClose = () => {
        setPreview(null);
        setUrl('');
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
                    onClick={handleClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-card rounded-xl w-full max-w-md p-6 border border-border shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-foreground">Alterar Foto de Perfil</h2>
                            <button onClick={handleClose} className="text-muted-foreground hover:text-foreground transition-colors"><X /></button>
                        </div>

                        <div className="space-y-4">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Cole a URL da imagem aqui"
                                    value={url}
                                    onChange={handleUrlChange}
                                    className="w-full pl-10 pr-4 py-2 bg-muted rounded-md focus:ring-2 focus:ring-brand focus:outline-none text-foreground placeholder-muted-foreground border-transparent"
                                />
                                <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                            </div>

                            <div className="flex items-center justify-center space-x-2">
                                <span className="h-px w-full bg-border"></span>
                                <span className="text-sm text-muted-foreground">OU</span>
                                <span className="h-px w-full bg-border"></span>
                            </div>

                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                accept="image/*"
                                className="hidden"
                            />
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-border rounded-lg text-muted-foreground hover:border-brand hover:text-brand transition-colors"
                            >
                                <Upload size={20} />
                                Fazer Upload de Imagem
                            </button>

                            {preview && (
                                <div className="text-center">
                                    <p className="text-sm font-medium text-foreground mb-2">Pré-visualização:</p>
                                    <img src={preview} alt="Pré-visualização" className="w-24 h-24 rounded-full mx-auto object-cover border-2 border-brand" />
                                </div>
                            )}
                        </div>

                        <div className="mt-6 flex justify-end gap-3">
                            <button onClick={handleClose} className="px-4 py-2 rounded-md text-foreground bg-muted hover:bg-muted/80 transition-colors">Cancelar</button>
                            <button onClick={handleSave} className="px-4 py-2 rounded-md bg-brand text-white font-semibold hover:bg-brand-dark transition-colors">Salvar</button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ProfilePictureModal;
