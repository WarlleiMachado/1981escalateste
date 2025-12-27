import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useOutletContext } from 'react-router-dom';
import { Member, Pastor } from '../types';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Check, Clock, Search, UserPlus, Trash2, Lock, Unlock, MessageSquare, Edit2 } from 'lucide-react';
import MemberFormModal from '../components/modals/MemberFormModal';
import MemberEditModal from '../components/modals/MemberEditModal';
import { useMemberContext } from '../contexts/MemberContext';
import { useActivity } from '../contexts/ActivityContext';
import { useAuth } from '../contexts/AuthContext';
import { getPastorTitle } from '../utils/pastorUtils';

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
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

const Membros: React.FC = () => {
  const { searchTerm } = useOutletContext<{ searchTerm: string }>();
  const { user } = useAuth();
  const { members, updateMemberStatus, deleteMember } = useMemberContext();
  const { logActivity } = useActivity();
  const [filter, setFilter] = useState('todos');
  const [isModalOpen, setModalOpen] = useState(false);
  
  // Edit Modal State
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | Pastor | null>(null);

  const handleUpdateStatus = (member: Member, newStatus: Member['status']) => {
    updateMemberStatus(member.id, newStatus);
    let actionText = '';
    if (newStatus === 'aprovado') actionText = `aprovou o cadastro de`;
    if (newStatus === 'bloqueado') actionText = `bloqueou o acesso de`;
    if (newStatus === 'pendente') actionText = `redefiniu o acesso de`;

    if (actionText && user) {
      logActivity({
        user: user,
        action: actionText,
        target: member.name,
        type: 'membro',
        link: '/membros'
      });
    }
  };
  
  const handleEditMember = (member: Member | Pastor) => {
    setSelectedMember(member);
    setEditModalOpen(true);
  };

  const filteredMembers = useMemo(() => {
    return members.filter(member => {
      // Handle status filter for Members only (Pastors might not have status in this simple check, but in strict types they do or don't)
      // We assume if it has status, we filter. If not (like basic User/Pastor), we include if 'todos'.
      const statusMatch = filter === 'todos' || ('status' in member && member.status === filter);
      const searchMatch = searchTerm === '' ||
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(searchTerm.toLowerCase());
      return statusMatch && searchMatch;
    });
  }, [members, filter, searchTerm]);

  const getStatusChip = (member: Member | Pastor) => {
    if (member.role === 'pastor') {
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400">Pastor</span>;
    }
    if ('status' in member) {
        switch (member.status) {
        case 'aprovado':
            return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"><Check size={12} className="mr-1" /> Aprovado</span>;
        case 'pendente':
            return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"><Clock size={12} className="mr-1" /> Pendente</span>;
        case 'bloqueado':
            return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"><Lock size={12} className="mr-1" /> Bloqueado</span>;
        }
    }
    return null;
  }

  return (
    <>
      <motion.div
        key="membros"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="space-y-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-header font-bold text-charcoal-900 dark:text-white mb-2">
              Gerenciamento de Membros
            </h1>
            <p className="text-charcoal-500 dark:text-gray-400">
              Aprove, gerencie e autorize os usuários do sistema.
            </p>
          </div>
          <Button onClick={() => setModalOpen(true)}>
            <UserPlus size={16} />
            <span>Autorizar E-mail</span>
          </Button>
        </div>

        <Card>
          <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
            <div className="flex items-center space-x-1 sm:space-x-2">
              <Button size="sm" variant={filter === 'todos' ? 'primary' : 'secondary'} onClick={() => setFilter('todos')}>Todos</Button>
              <Button size="sm" variant={filter === 'pendente' ? 'primary' : 'secondary'} onClick={() => setFilter('pendente')}>Pendentes</Button>
              <Button size="sm" variant={filter === 'aprovado' ? 'primary' : 'secondary'} onClick={() => setFilter('aprovado')}>Aprovados</Button>
              <Button size="sm" variant={filter === 'bloqueado' ? 'primary' : 'secondary'} onClick={() => setFilter('bloqueado')}>Bloqueados</Button>
            </div>
            <p className="text-sm text-charcoal-500 dark:text-gray-400">
              {filteredMembers.length} membro(s) encontrado(s).
            </p>
          </div>

          <div className="overflow-x-auto">
            <motion.table
              className="w-full text-left"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <thead className="border-b-2 border-sand-200 dark:border-dark-600">
                <tr>
                  <th className="p-4 text-sm font-semibold text-charcoal-500 dark:text-gray-400">Nome</th>
                  <th className="p-4 text-sm font-semibold text-charcoal-500 dark:text-gray-400">Contato</th>
                  <th className="p-4 text-sm font-semibold text-charcoal-500 dark:text-gray-400">Status</th>
                  <th className="p-4 text-sm font-semibold text-charcoal-500 dark:text-gray-400 text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.map(member => (
                  <motion.tr
                    key={member.id}
                    className="border-b border-sand-100 dark:border-dark-700"
                    variants={itemVariants}
                  >
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full object-cover" />
                        <div>
                            <span className="font-medium text-charcoal-900 dark:text-white block">{member.name}</span>
                            {member.role === 'pastor' && (
                                <span className="text-xs text-purple-600 dark:text-purple-400 font-medium">
                                    {getPastorTitle(member)}
                                </span>
                            )}
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-charcoal-600 dark:text-gray-300">
                      <div>{member.email}</div>
                      <div className="text-xs text-charcoal-500">{member.phone}</div>
                    </td>
                    <td className="p-4">{getStatusChip(member)}</td>
                    <td className="p-4 text-right">
                      {'status' in member && member.status === 'pendente' && (
                        <Button variant="primary" onClick={() => handleUpdateStatus(member as Member, 'aprovado')} className="py-1 px-3 text-sm mr-1">
                          <Check size={16} />
                        </Button>
                      )}
                      {'status' in member && member.status === 'aprovado' && (
                        <Button variant="secondary" onClick={() => handleUpdateStatus(member as Member, 'bloqueado')} className="py-1 px-3 text-sm mr-1">
                          <Lock size={16} />
                        </Button>
                      )}
                      {'status' in member && member.status === 'bloqueado' && (
                        <Button variant="secondary" onClick={() => handleUpdateStatus(member as Member, 'aprovado')} className="py-1 px-3 text-sm mr-1">
                          <Unlock size={16} />
                        </Button>
                      )}
                      
                      <Button variant="ghost" className="p-2 h-auto mr-1 text-charcoal-500 hover:text-accent" onClick={() => handleEditMember(member)}>
                        <Edit2 size={16} />
                      </Button>

                      <a href={`https://wa.me/${member.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="inline-block p-2 h-auto mr-1 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30">
                        <MessageSquare size={16} className="text-green-500" />
                      </a>
                      <Button variant="ghost" className="p-2 h-auto" onClick={() => deleteMember(member.id)}><Trash2 size={16} className="text-red-500" /></Button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </motion.table>
          </div>
        </Card>
      </motion.div>
      <MemberFormModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />
      <MemberEditModal 
        isOpen={isEditModalOpen} 
        onClose={() => {
            setEditModalOpen(false);
            setSelectedMember(null);
        }} 
        member={selectedMember} 
      />
    </>
  );
};

export default Membros;
