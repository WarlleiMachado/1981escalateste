import { MainLayout } from '@/components/layout/MainLayout';
import { Settings } from 'lucide-react';

export default function Configuracoes() {
  return (
    <MainLayout>
      <div className="container py-12 px-4 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-6">
          <Settings className="h-8 w-8 text-muted-foreground" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Configurações Gerais</h1>
        <p className="text-muted-foreground max-w-md">
          As configurações administrativas foram movidas para o menu <strong>Gerenciamento</strong>.
          <br /><br />
          Esta página agora está reservada para futuras configurações pessoais ou do aplicativo.
        </p>
      </div>
    </MainLayout>
  );
}
