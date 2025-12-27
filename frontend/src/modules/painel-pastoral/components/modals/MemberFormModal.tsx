import React, { useState } from 'react';
import Modal from '../shared/Modal';
import Button from '../ui/Button';
import { useMemberContext } from '../../contexts/MemberContext';
import { useToast } from '../../contexts/ToastContext';

const MemberFormModal: React.FC<{isOpen: boolean, onClose: () => void}> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { authorizeEmail } = useMemberContext();
  const { showToast } = useToast();

  const handleAddEmail = () => {
    if (!email) return;
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      authorizeEmail(email);
      showToast(`E-mail ${email} autorizado para cadastro.`, 'success');
      setIsLoading(false);
      onClose();
      setEmail('');
    }, 500);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Autorizar E-mail para Cadastro">
      <div className="space-y-4">
        <p className="text-sm text-charcoal-600 dark:text-gray-300">
          Insira o e-mail do membro que você deseja autorizar o cadastro.
          Após o cadastro, você ainda precisará aprovar o acesso no painel.
        </p>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-1">E-mail do Membro</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@exemplo.com"
            className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent"
          />
        </div>
        <div className="flex justify-end pt-4 space-x-3">
           <Button variant="secondary" onClick={onClose}>Cancelar</Button>
           <Button onClick={handleAddEmail} disabled={!email || isLoading}>
             {isLoading ? 'Adicionando...' : 'Adicionar E-mail'}
           </Button>
        </div>
      </div>
    </Modal>
  );
};

export default MemberFormModal;
