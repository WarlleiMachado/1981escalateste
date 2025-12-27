import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabaseClient';
import { MainLayout } from '@/components/layout/MainLayout';

const UpdatePassword: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const code = searchParams.get('code');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const init = async () => {
      if (!code) return;
      try {
        const { data, error } = await supabase.auth.exchangeCodeForSession(code);
        if (error || !data.session) throw (error || new Error('Falha ao abrir sessão'));
      } catch (e) {
        toast.error('Link inválido ou expirado');
        navigate('/login');
      }
    };
    init();
  }, [code, navigate]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || password.length < 8) {
      toast.warning('Informe uma senha com pelo menos 8 caracteres');
      return;
    }
    if (password !== confirm) {
      toast.warning('As senhas não coincidem');
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      toast.success('Senha alterada com sucesso!');
      navigate('/login');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Falha ao alterar senha');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="flex items-center justify-center min-h-[70vh] px-4">
        <form onSubmit={onSubmit} className="w-full max-w-md bg-card p-6 rounded-lg border">
          <h2 className="text-xl font-semibold mb-4">Definir nova senha</h2>
          <div className="space-y-3">
            <input type="password" className="w-full h-11 rounded-md border px-3" placeholder="Nova senha" value={password} onChange={(e)=>setPassword(e.target.value)} />
            <input type="password" className="w-full h-11 rounded-md border px-3" placeholder="Confirmar senha" value={confirm} onChange={(e)=>setConfirm(e.target.value)} />
            <button disabled={loading} className="w-full h-11 rounded-md bg-primary text-primary-foreground">{loading ? 'Salvando...' : 'Salvar senha'}</button>
          </div>
        </form>
      </div>
    </MainLayout>
  );
};

export default UpdatePassword;

