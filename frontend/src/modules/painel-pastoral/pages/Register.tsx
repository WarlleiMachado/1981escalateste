import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { register } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await register(name, email, phone, password);
      setIsSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Falha no cadastro. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-sand-50 dark:bg-dark-950">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md p-8 text-center bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft"
        >
          <h1 className="text-2xl font-bold text-green-600 dark:text-green-400">Cadastro Enviado!</h1>
          <p className="mt-4 text-charcoal-600 dark:text-gray-300">
            Sua solicitação de cadastro foi enviada. Você receberá um e-mail quando seu acesso for aprovado pelo administrador.
          </p>
          <Link to="/login" className="mt-6 inline-block text-accent hover:underline">
            Voltar para o Login
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-sand-50 dark:bg-dark-950">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-8 space-y-6 bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft"
      >
        <div className="text-center">
          <h1 className="text-3xl font-bold text-charcoal-900 dark:text-white">Crie sua Conta</h1>
          <p className="mt-2 text-charcoal-500 dark:text-gray-400">Acesso sujeito a autorização e aprovação.</p>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            name="name" type="text" required value={name} onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 bg-sand-100 dark:bg-dark-700 border-2 border-transparent rounded-xl text-charcoal-900 dark:text-white placeholder-charcoal-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent dark:focus:ring-accent-dark transition-all"
            placeholder="Nome Completo"
          />
          <input
            name="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-sand-100 dark:bg-dark-700 border-2 border-transparent rounded-xl text-charcoal-900 dark:text-white placeholder-charcoal-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent dark:focus:ring-accent-dark transition-all"
            placeholder="Seu e-mail"
          />
          <input
            name="phone" type="tel" autoComplete="tel" required value={phone} onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-3 bg-sand-100 dark:bg-dark-700 border-2 border-transparent rounded-xl text-charcoal-900 dark:text-white placeholder-charcoal-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent dark:focus:ring-accent-dark transition-all"
            placeholder="Telefone (com DDD)"
          />
          <input
            name="password" type="password" autoComplete="new-password" required value={password} onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 bg-sand-100 dark:bg-dark-700 border-2 border-transparent rounded-xl text-charcoal-900 dark:text-white placeholder-charcoal-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent dark:focus:ring-accent-dark transition-all"
            placeholder="Crie uma senha"
          />
          {error && <p className="text-sm text-red-500 text-center">{error}</p>}
          <div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Enviando...' : 'Criar Conta'}
            </Button>
          </div>
        </form>
        <p className="text-center text-sm text-charcoal-500 dark:text-gray-400">
          Já tem uma conta?{' '}
          <Link to="/login" className="font-medium text-accent hover:underline">
            Faça login
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
