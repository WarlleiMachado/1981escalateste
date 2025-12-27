import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AtendimentoType } from '../types';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Plus, Edit, Trash2, Clock, MapPin, Video } from 'lucide-react';
import AtendimentoFormModal from '../components/modals/AtendimentoFormModal';
import Modal from '../components/shared/Modal';
import { useAppointmentContext } from '../contexts/AppointmentContext';

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
  },
};

const Atendimentos: React.FC = () => {
  const { atendimentoTypes, addAtendimentoType, updateAtendimentoType, removeAtendimentoType } = useAppointmentContext();
  const [isFormModalOpen, setFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedAtendimento, setSelectedAtendimento] = useState<AtendimentoType | null>(null);

  const handleOpenForm = (atendimento: AtendimentoType | null) => {
    setSelectedAtendimento(atendimento);
    setFormModalOpen(true);
  };

  const handleOpenDelete = (atendimento: AtendimentoType) => {
    setSelectedAtendimento(atendimento);
    setDeleteModalOpen(true);
  };

  const handleDelete = () => {
    if (selectedAtendimento) {
      removeAtendimentoType(selectedAtendimento.id);
    }
    setDeleteModalOpen(false);
    setSelectedAtendimento(null);
  };

  const handleSave = (atendimentoData: AtendimentoType) => {
    if (selectedAtendimento) {
      updateAtendimentoType(atendimentoData);
    } else {
      addAtendimentoType(atendimentoData);
    }
  };

  return (
    <>
      <motion.div
        key="atendimentos"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="space-y-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-header font-bold text-charcoal-900 dark:text-white mb-2">
              Tipos de Atendimento
            </h1>
            <p className="text-charcoal-500 dark:text-gray-400">
              Crie e gerencie os tipos de atendimento disponíveis.
            </p>
          </div>
          <Button onClick={() => handleOpenForm(null)}>
            <Plus size={16} />
            <span>Novo Tipo</span>
          </Button>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {atendimentoTypes.map(at => (
            <Card key={at.id} variants={itemVariants} className="flex flex-col">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-charcoal-900 dark:text-white mb-3">{at.name}</h3>
                <div className="space-y-2 text-sm text-charcoal-600 dark:text-gray-300">
                  <div className="flex items-center space-x-2">
                    <Clock size={16} className="text-charcoal-400" />
                    <span>Durações: {at.durations.join(', ')} min</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {at.location === 'Presencial' ? <MapPin size={16} className="text-charcoal-400" /> : <Video size={16} className="text-charcoal-400" />}
                    <span>{at.location}</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-end space-x-2 border-t border-sand-100 dark:border-dark-700 pt-4">
                <Button variant="ghost" className="p-2 h-auto" onClick={() => handleOpenDelete(at)}><Trash2 size={16} className="text-red-500" /></Button>
                <Button variant="secondary" className="py-1 px-3 text-sm" onClick={() => handleOpenForm(at)}><Edit size={16} /> Editar</Button>
              </div>
            </Card>
          ))}
        </motion.div>
      </motion.div>

      <AtendimentoFormModal
        isOpen={isFormModalOpen}
        onClose={() => setFormModalOpen(false)}
        onSave={handleSave}
        atendimento={selectedAtendimento}
      />

      <Modal isOpen={isDeleteModalOpen} onClose={() => setDeleteModalOpen(false)} title="Confirmar Exclusão" size="sm">
        <p>Tem certeza que deseja excluir o atendimento "{selectedAtendimento?.name}"? Esta ação não pode ser desfeita.</p>
        <div className="flex justify-end space-x-3 mt-6">
          <Button variant="secondary" onClick={() => setDeleteModalOpen(false)}>Cancelar</Button>
          <Button variant="primary" className="!bg-red-600 hover:!bg-red-700 focus:!ring-red-500" onClick={handleDelete}>Excluir</Button>
        </div>
      </Modal>
    </>
  );
};

export default Atendimentos;
