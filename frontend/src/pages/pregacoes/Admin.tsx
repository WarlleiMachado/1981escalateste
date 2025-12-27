import React, { useState } from 'react';
import { useAuth } from '@/contexts/pregacoes/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'; // Using UI components from main app
import { PlusCircle, Archive, Trash, Edit } from 'lucide-react';
import { getMockData, addMockVideo, deleteMockCategory, mockCategories, addMockCategory } from '@/lib/pregacoes/mockData';
import { toast } from 'sonner';

const Admin = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    // Simple check
    if (!user?.isAdmin) {
        if (user) navigate('/pregacoes');
        else navigate('/pregacoes/login');
        return null;
    }

    const [title, setTitle] = useState('');
    const [desc, setDesc] = useState('');
    const [url, setUrl] = useState('');
    const [thumb, setThumb] = useState('');
    const [category, setCategory] = useState(mockCategories[0] || '');

    const [newCatName, setNewCatName] = useState('');

    const handleAddVideo = (e: React.FormEvent) => {
        e.preventDefault();
        if (title && url && category) {
            addMockVideo({
                title,
                description: desc,
                youtubeUrl: url,
                downloadUrl: 'https://example.com/download', // Placeholder
                thumbnailUrl: thumb || 'https://via.placeholder.com/640x360',
                category
            });
            toast.success(`Vídeo "${title}" adicionado!`);
            setTitle(''); setDesc(''); setUrl(''); setThumb('');
        } else {
            toast.error('Preencha os campos obrigatórios.');
        }
    };

    const handleAddCategory = () => {
        if (newCatName) {
            if (addMockCategory(newCatName)) setNewCatName('');
        }
    }

    const handleDeleteCategory = (name: string) => {
        deleteMockCategory(name);
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-foreground mb-8">Administração de Pregações</h1>

            <Tabs defaultValue="videos" className="w-full">
                <TabsList className="mb-8">
                    <TabsTrigger value="videos">Gerenciar Vídeos</TabsTrigger>
                    <TabsTrigger value="categories">Gerenciar Categorias</TabsTrigger>
                </TabsList>

                <TabsContent value="videos" className="space-y-8">
                    <div className="bg-card p-6 rounded-lg border border-border shadow-sm">
                        <h2 className="text-xl font-semibold mb-4 text-foreground flex items-center gap-2"><PlusCircle /> Adicionar Novo Vídeo</h2>
                        <form onSubmit={handleAddVideo} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-muted-foreground mb-1">Título</label>
                                    <input className="w-full p-2 rounded border border-input bg-background text-foreground" value={title} onChange={e => setTitle(e.target.value)} required />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-muted-foreground mb-1">Categoria</label>
                                    <select className="w-full p-2 rounded border border-input bg-background text-foreground" value={category} onChange={e => setCategory(e.target.value)}>
                                        {mockCategories.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-muted-foreground mb-1">URL Youtube</label>
                                <input className="w-full p-2 rounded border border-input bg-background text-foreground" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://youtube.com/watch?v=..." required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-muted-foreground mb-1">URL Thumbnail (Opcional)</label>
                                <input className="w-full p-2 rounded border border-input bg-background text-foreground" value={thumb} onChange={e => setThumb(e.target.value)} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-muted-foreground mb-1">Descrição</label>
                                <textarea className="w-full p-2 rounded border border-input bg-background text-foreground" rows={3} value={desc} onChange={e => setDesc(e.target.value)} />
                            </div>
                            <button type="submit" className="bg-brand text-white px-6 py-2 rounded hover:bg-brand-dark transition-colors font-semibold">Salvar Vídeo</button>
                        </form>
                    </div>
                </TabsContent>

                <TabsContent value="categories" className="space-y-8">
                    <div className="bg-card p-6 rounded-lg border border-border shadow-sm">
                        <h2 className="text-xl font-semibold mb-4 text-foreground flex items-center gap-2"><Archive /> Categorias Existentes</h2>
                        <div className="space-y-2 mb-8">
                            {mockCategories.map(cat => (
                                <div key={cat} className="flex justify-between items-center p-3 bg-muted rounded">
                                    <span className="text-foreground">{cat}</span>
                                    <button onClick={() => handleDeleteCategory(cat)} className="text-red-500 hover:text-red-700 p-1"><Trash size={18} /></button>
                                </div>
                            ))}
                        </div>
                        <div className="flex gap-2">
                            <input className="flex-1 p-2 rounded border border-input bg-background text-foreground" placeholder="Nova Categoria..." value={newCatName} onChange={e => setNewCatName(e.target.value)} />
                            <button onClick={handleAddCategory} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 font-semibold">Adicionar</button>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default Admin;
