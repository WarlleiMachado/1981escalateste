import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { HeartHandshake, Plus, Lock, Globe, CheckCircle2, Clock } from 'lucide-react';
import { usePrayerContext } from '../contexts/PrayerContext';
import { useAuth } from '../contexts/AuthContext';
import Modal from '../components/shared/Modal';
import { PrayerRequest } from '../types';
import { useToast } from '../contexts/ToastContext';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const Oracoes: React.FC = () => {
  const { prayerRequests, addPrayerRequest, updatePrayerStatus, deletePrayerRequest } = usePrayerContext();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState<'todos' | 'pendente' | 'orando' | 'respondido'>('todos');

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);

  const isPastor = user && user.role && user.role.includes('Pastor');

  const filteredRequests = prayerRequests.filter(req => {
    if (filter !== 'todos' && req.status !== filter) return false;
    if (req.isPrivate && !isPastor && req.memberId !== user?.id) return false;
    return true;
  });

  const handleSubmit = () => {
    if (!user) return;
    addPrayerRequest({
      memberId: user.id,
      requesterName: user.name,
      title,
      description,
      isPrivate,
      tags: []
    });
    showToast('Pedido de oração enviado.', 'success');
    setIsModalOpen(false);
    setTitle('');
    setDescription('');
    setIsPrivate(false);
  };

  const getStatusColor = (status: PrayerRequest['status']) => {
    switch (status) {
      case 'respondido': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'orando': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      default: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
    }
  };

  return (
    <>
      <motion.div
        key="oracoes"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="space-y-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-header font-bold text-charcoal-900 dark:text-white mb-2">
              Pedidos de Oração
            </h1>
            <p className="text-charcoal-500 dark:text-gray-400">
              Compartilhe seus pedidos e interceda pelos irmãos.
            </p>
          </div>
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus size={16} />
            <span>Novo Pedido</span>
          </Button>
        </div>

        <div className="flex space-x-2 overflow-x-auto pb-2">
          {['todos', 'pendente', 'orando', 'respondido'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === f
                ? 'bg-accent text-accent-foreground'
                : 'bg-sand-100 dark:bg-dark-700 text-charcoal-600 dark:text-gray-300 hover:bg-sand-200 dark:hover:bg-dark-600'
                }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredRequests.map((req) => (
            <Card key={req.id} className="flex flex-col h-full">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center space-x-2">
                  {req.isPrivate ? <Lock size={16} className="text-red-500" /> : <Globe size={16} className="text-blue-500" />}
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusColor(req.status)}`}>
                    {req.status}
                  </span>
                </div>
                <span className="text-xs text-charcoal-400 dark:text-gray-500">
                  {format(new Date(req.date), "d MMM", { locale: ptBR })}
                </span>
              </div>

              <h3 className="text-lg font-bold text-charcoal-900 dark:text-white mb-2">{req.title}</h3>
              <p className="text-charcoal-600 dark:text-gray-300 text-sm mb-4 flex-1">
                {req.description}
              </p>

              <div className="border-t border-sand-100 dark:border-dark-700 pt-4 mt-auto flex items-center justify-between">
                <span className="text-sm font-medium text-charcoal-500 dark:text-gray-400">
                  Por: {req.requesterName}
                </span>

                {isPastor && (
                  <div className="flex space-x-2">
                    {req.status !== 'respondido' && (
                      <button
                        onClick={() => updatePrayerStatus(req.id, 'respondido')}
                        className="p-2 text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-full transition-colors"
                        title="Marcar como Respondido"
                      >
                        <CheckCircle2 size={18} />
                      </button>
                    )}
                    {req.status === 'pendente' && (
                      <button
                        onClick={() => updatePrayerStatus(req.id, 'orando')}
                        className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-full transition-colors"
                        title="Marcar como Orando"
                      >
                        <HeartHandshake size={18} />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </Card>
          ))}
          {filteredRequests.length === 0 && (
            <div className="col-span-full text-center py-10">
              <p className="text-charcoal-500 dark:text-gray-400">Nenhum pedido de oração encontrado.</p>
            </div>
          )}
        </div>
      </motion.div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Novo Pedido de Oração">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">Título</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent"
              placeholder="Ex: Saúde da família"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">Descrição</label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent"
              placeholder="Detalhe seu pedido..."
            />
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="private"
              checked={isPrivate}
              onChange={(e) => setIsPrivate(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-accent focus:ring-accent"
            />
            <label htmlFor="private" className="text-sm text-charcoal-600 dark:text-gray-300">
              Privado (Apenas pastores podem ver)
            </label>
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
            <Button onClick={handleSubmit} disabled={!title}>Enviar Pedido</Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default Oracoes;
