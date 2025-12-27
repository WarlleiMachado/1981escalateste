import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useThemeCustomization } from '../contexts/ThemeCustomizationContext';
import { useToast } from '../contexts/ToastContext';
import { CloudSun, ExternalLink } from 'lucide-react';

const ConfiguracoesGerais: React.FC = () => {
  const {
    accentColor, setAccentColor,
    logoUrl, setLogoUrl,
    weatherCity, setWeatherCity,
    weatherApiKey, setWeatherApiKey
  } = useThemeCustomization();

  const [localAccent, setLocalAccent] = useState(accentColor);
  const [localLogo, setLocalLogo] = useState(logoUrl);
  const [localCity, setLocalCity] = useState(weatherCity);
  const [localApiKey, setLocalApiKey] = useState(weatherApiKey);

  const { showToast } = useToast();

  const handleSave = () => {
    setAccentColor(localAccent);
    setLogoUrl(localLogo);
    setWeatherCity(localCity);
    setWeatherApiKey(localApiKey);
    showToast('Configurações salvas com sucesso!', 'success');
  };

  return (
    <motion.div
      key="configuracoes-gerais"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="space-y-8 max-w-3xl mx-auto"
    >
      <div>
        <h1 className="text-header font-bold text-charcoal-900 dark:text-white mb-2">
          Configurações Gerais
        </h1>
        <p className="text-charcoal-500 dark:text-gray-400">
          Personalize a aparência, identidade e integrações da sua aplicação.
        </p>
      </div>

      <Card>
        <div className="space-y-8">
          {/* Seção de Aparência */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-charcoal-900 dark:text-white border-b border-sand-200 dark:border-dark-600 pb-2">
              Aparência
            </h3>

            <div>
              <label htmlFor="logoUrl" className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-2">
                URL do Logo
              </label>
              <div className="flex items-center space-x-3">
                <img src={localLogo} alt="Logo Preview" className="w-10 h-10 rounded-lg object-cover bg-sand-100 p-1" />
                <input
                  type="text"
                  id="logoUrl"
                  value={localLogo}
                  onChange={(e) => setLocalLogo(e.target.value)}
                  placeholder="https://exemplo.com/logo.png"
                  className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent"
                />
              </div>
            </div>

            {/* Seção de Clima */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-charcoal-900 dark:text-white border-b border-sand-200 dark:border-dark-600 pb-2 flex items-center gap-2">
                <CloudSun size={24} className="text-accent" />
                Previsão do Tempo
              </h3>

              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg text-sm text-blue-800 dark:text-blue-200">
                <p className="flex items-center gap-2">
                  Para exibir o clima, você precisa de uma chave de API gratuita da OpenWeatherMap.
                  <a
                    href="https://home.openweathermap.org/users/sign_up"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-bold flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-100"
                  >
                    Obter Chave <ExternalLink size={12} />
                  </a>
                </p>
              </div>

              <div>
                <label htmlFor="weatherCity" className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-2">
                  Localização (Cidade, País)
                </label>
                <input
                  type="text"
                  id="weatherCity"
                  value={localCity}
                  onChange={(e) => setLocalCity(e.target.value)}
                  placeholder="Ex: Laranjeiras, BR"
                  className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent"
                />
              </div>

              <div>
                <label htmlFor="weatherApiKey" className="block text-sm font-medium text-charcoal-600 dark:text-gray-300 mb-2">
                  Chave da API (OpenWeatherMap)
                </label>
                <input
                  type="password"
                  id="weatherApiKey"
                  value={localApiKey}
                  onChange={(e) => setLocalApiKey(e.target.value)}
                  placeholder="Cole sua API Key aqui"
                  className="w-full px-3 py-2 bg-sand-100 dark:bg-dark-700 rounded-lg focus:ring-2 focus:ring-accent outline-none border-transparent font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Seção de Privacidade e Cookies */}
        <div className="space-y-6 pt-6 border-t border-sand-200 dark:border-dark-600 px-6">
          <h3 className="text-xl font-bold text-charcoal-900 dark:text-white pb-2 flex items-center gap-2">
            Privacidade e Cookies
          </h3>

          <div className="flex flex-col gap-4">
            <p className="text-sm text-charcoal-600 dark:text-gray-300">
              Gerencie suas preferências de privacidade e cookies.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                variant="secondary"
                onClick={() => window.dispatchEvent(new Event('open-cookie-consent'))}
              >
                Gerenciar Cookies
              </Button>
              <div className="flex items-center gap-4 text-sm pt-2">
                <a href="/termos" target="_blank" className="text-accent hover:underline">Termos de Uso</a>
                <a href="/privacidade" target="_blank" className="text-accent hover:underline">Política de Privacidade</a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-sand-200 dark:border-dark-600 flex justify-end px-6 pb-6">
          <Button onClick={handleSave}>Salvar Alterações</Button>
        </div>
      </Card>
    </motion.div>
  );
};

export default ConfiguracoesGerais;
