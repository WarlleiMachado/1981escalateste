import React, { useEffect, useState } from 'react';
import Card from '../ui/Card';
import { useThemeCustomization } from '../../contexts/ThemeCustomizationContext';
import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Sun,
  Wind,
  Loader2,
  MapPin,
  AlertCircle
} from 'lucide-react';

interface WeatherData {
  main: {
    temp: number;
    humidity: number;
  };
  weather: Array<{
    main: string;
    description: string;
    icon: string;
  }>;
  name: string;
  wind: {
    speed: number;
  };
}

const WeatherWidget: React.FC = () => {
  const { weatherCity, weatherApiKey } = useThemeCustomization();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchWeather = async () => {
      if (!weatherApiKey) return;

      setLoading(true);
      setError('');

      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${weatherCity}&units=metric&lang=pt_br&appid=${weatherApiKey}`
        );

        if (!response.ok) {
          throw new Error('Falha ao carregar clima');
        }

        const data = await response.json();
        setWeather(data);
      } catch (err) {
        setError('Erro ao carregar');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [weatherCity, weatherApiKey]);

  const getWeatherIcon = (iconCode: string) => {
    // Mapeamento básico de ícones do OpenWeatherMap para Lucide React
    switch (iconCode.slice(0, 2)) {
      case '01': return <Sun size={32} className="text-yellow-500" />; // Clear
      case '02': return <CloudSun size={32} className="text-yellow-500" />; // Few clouds
      case '03': return <Cloud size={32} className="text-gray-400" />; // Scattered clouds
      case '04': return <Cloud size={32} className="text-gray-500" />; // Broken clouds
      case '09': return <CloudDrizzle size={32} className="text-white" />; // Shower rain
      case '10': return <CloudRain size={32} className="text-white" />; // Rain
      case '11': return <CloudLightning size={32} className="text-yellow-300" />; // Thunderstorm
      case '13': return <CloudSnow size={32} className="text-white" />; // Snow
      case '50': return <CloudFog size={32} className="text-gray-300" />; // Mist
      default: return <Sun size={32} className="text-yellow-400" />;
    }
  };

  if (!weatherApiKey) {
    return (
      <Card className="h-full flex items-center justify-center p-4 bg-gradient-to-br from-primary/5 to-accent/5 dark:from-dark-800 dark:to-dark-700">
        <div className="text-center text-charcoal-500 dark:text-gray-400 text-sm">
          <CloudSun size={24} className="mx-auto mb-2 opacity-50" />
          <p>Configure a API de Clima</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="relative overflow-hidden bg-gradient-to-br from-primary to-accent text-primary-foreground border-none h-full">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mt-4 -mr-4 opacity-10">
        <Sun size={100} />
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-full min-h-[120px]">
          <Loader2 className="animate-spin" size={24} />
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center h-full min-h-[120px] text-center">
          <AlertCircle className="mb-2 opacity-80" size={24} />
          <p className="text-xs font-medium opacity-90">Verifique a API Key ou Cidade</p>
        </div>
      ) : weather ? (
        <div className="relative z-10 flex flex-col justify-between h-full min-h-[120px]">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-1 text-xs font-medium opacity-90 mb-1">
                <MapPin size={12} />
                {weather.name}
              </div>
              <p className="text-3xl font-bold">{Math.round(weather.main.temp)}°C</p>
              <p className="text-sm capitalize opacity-90">{weather.weather[0].description}</p>
            </div>
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
              {getWeatherIcon(weather.weather[0].icon)}
            </div>
          </div>

          <div className="flex items-center gap-4 mt-4 text-xs font-medium opacity-80">
            <div className="flex items-center gap-1">
              <Wind size={14} />
              {Math.round(weather.wind.speed * 3.6)} km/h
            </div>
            <div className="flex items-center gap-1">
              <CloudDrizzle size={14} />
              {weather.main.humidity}% Hum
            </div>
          </div>
        </div>
      ) : null}
    </Card>
  );
};

export default WeatherWidget;
