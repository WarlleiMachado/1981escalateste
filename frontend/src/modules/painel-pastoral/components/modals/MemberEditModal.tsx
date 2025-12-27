import React, { useState, useEffect } from 'react';
import Modal from '../shared/Modal';
import Button from '../ui/Button';
import { Member, Pastor, UserRole, PastorType } from '../../types';
import { useMemberContext } from '../../contexts/MemberContext';
import { useToast } from '../../contexts/ToastContext';

interface MemberEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  member: Member | Pastor | null;
}

const MemberEditModal: React.FC<MemberEditModalProps> = ({ isOpen, onClose, member }) => {
  const { updateMemberRole } = useMemberContext();
  const { showToast } = useToast();
  
  const [role, setRole] = useState<UserRole>('member');
  const [pastorType, setPastorType] = useState<PastorType>('Auxiliar');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (member) {
      setRole((member.role as UserRole) || 'member');
      if (member.role === 'pastor' && member.pastorType) {
        setPastorType(member.pastorType as PastorType);
      }
    }
  }, [member]);

  const handleSave = () => {
    if (!member) return;
    setIsLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      updateMemberRole(member.id, role, role === 'pastor' ? pastorType : undefined);
      showToast('Função do usuário atualizada com sucesso!', 'success');
      setIsLoading(false);
      onClose();
    }, 500);
  };

  if (!member) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Editar Usuário: ${member.name}`}>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">
            Função no Sistema
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as UserRole)}
            className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent text-charcoal-900 dark:text-white"
          >
            <option value="member">Membro</option>
            <option value="leader">Líder</option>
            <option value="pastor">Pastor</option>
            <option value="visitor">Visitante</option>
            <option value="admin">Administrador (Geral)</option>
          </select>
        </div>

        {role === 'pastor' && (
          <div className="bg-sand-50 dark:bg-dark-800/50 p-4 rounded-lg border border-sand-200 dark:border-dark-600">
            <label className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">
              Tipo de Pastor
            </label>
            <p className="text-xs text-charcoal-500 dark:text-gray-400 mb-3">
              Define o nível de acesso e título pastoral.
            </p>
            <select
              value={pastorType}
              onChange={(e) => setPastorType(e.target.value as PastorType)}
              className="w-full px-3 py-2 bg-white dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border border-sand-200 dark:border-dark-600 text-charcoal-900 dark:text-white"
            >
              <option value="Presidente">Pastor Presidente</option>
              <option value="Titular">Pastor Titular</option>
              <option value="Interino">Pastor Interino</option>
              <option value="Auxiliar">Pastor Auxiliar</option>
              <option value="Missionário">Pastor Missionário</option>
              <option value="Emérito">Pastor Emérito</option>
            </select>
            
            <div className="mt-3 text-xs text-charcoal-500">
              <p><strong>Presidente/Titular/Interino:</strong> Acesso total administrativo.</p>
              <p><strong>Outros:</strong> Acesso às funcionalidades pastorais básicas.</p>
            </div>
          </div>
        )}

        <div className="flex justify-end pt-4 space-x-3">
           <Button variant="secondary" onClick={onClose}>Cancelar</Button>
           <Button onClick={handleSave} disabled={isLoading}>
             {isLoading ? 'Salvando...' : 'Salvar Alterações'}
           </Button>
        </div>
      </div>
    </Modal>
  );
};

export default MemberEditModal;
