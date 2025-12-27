import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { CheckSquare, Plus, Trash2, Calendar as CalendarIcon, AlertCircle } from 'lucide-react';
import { useTaskContext } from '../contexts/TaskContext';
import Modal from '../components/shared/Modal';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const Tarefas: React.FC = () => {
  const { tasks, addTask, toggleTaskCompletion, deleteTask } = useTaskContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDate, setNewTaskDate] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<'baixa' | 'media' | 'alta'>('media');

  const handleAddTask = () => {
    if (!newTaskTitle) return;
    addTask({
      title: newTaskTitle,
      priority: newTaskPriority,
      dueDate: newTaskDate ? new Date(newTaskDate).toISOString() : undefined,
    });
    setNewTaskTitle('');
    setNewTaskDate('');
    setIsModalOpen(false);
  };

  const getPriorityColor = (p: string) => {
    switch (p) {
      case 'alta': return 'text-red-500 bg-red-100 dark:bg-red-900/20';
      case 'media': return 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/20';
      default: return 'text-green-500 bg-green-100 dark:bg-green-900/20';
    }
  };

  return (
    <>
      <motion.div
        key="tarefas"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="space-y-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-header font-bold text-charcoal-900 dark:text-white mb-2">
              Tarefas Pastorais
            </h1>
            <p className="text-charcoal-500 dark:text-gray-400">
              Gerencie suas atividades diárias e compromissos ministeriais.
            </p>
          </div>
          <Button onClick={() => setIsModalOpen(true)}>
            <Plus size={16} />
            <span>Nova Tarefa</span>
          </Button>
        </div>

        <div className="space-y-4">
          {tasks.length === 0 ? (
            <Card className="text-center py-10">
              <CheckSquare size={48} className="mx-auto text-charcoal-300 dark:text-gray-600 mb-4" />
              <p className="text-charcoal-500 dark:text-gray-400">Nenhuma tarefa pendente.</p>
            </Card>
          ) : (
            tasks.map(task => (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`bg-white dark:bg-dark-800 p-4 rounded-xl border border-sand-200 dark:border-dark-700 shadow-sm flex items-center justify-between group ${task.completed ? 'opacity-60' : ''}`}
              >
                <div className="flex items-center space-x-4">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTaskCompletion(task.id)}
                    className="w-5 h-5 rounded border-gray-300 text-accent focus:ring-accent cursor-pointer"
                  />
                  <div>
                    <p className={`font-medium text-charcoal-900 dark:text-white ${task.completed ? 'line-through' : ''}`}>
                      {task.title}
                    </p>
                    <div className="flex items-center space-x-3 mt-1">
                      {task.dueDate && (
                        <span className="text-xs text-charcoal-500 dark:text-gray-400 flex items-center">
                          <CalendarIcon size={12} className="mr-1" />
                          {format(new Date(task.dueDate), "d 'de' MMM", { locale: ptBR })}
                        </span>
                      )}
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="p-2 text-charcoal-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={18} />
                </button>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Nova Tarefa">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">Título</label>
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent"
              placeholder="O que precisa ser feito?"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">Data de Conclusão</label>
            <input
              type="date"
              value={newTaskDate}
              onChange={(e) => setNewTaskDate(e.target.value)}
              className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">Prioridade</label>
            <select
              value={newTaskPriority}
              onChange={(e) => setNewTaskPriority(e.target.value as any)}
              className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent"
            >
              <option value="baixa">Baixa</option>
              <option value="media">Média</option>
              <option value="alta">Alta</option>
            </select>
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
            <Button onClick={handleAddTask} disabled={!newTaskTitle}>Adicionar</Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default Tarefas;
