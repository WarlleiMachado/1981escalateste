import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface ThemeCustomizationContextType {
  accentColor: string;
  accentTextColor: string;
  logoUrl: string;
  weatherCity: string;
  weatherApiKey: string;
  setAccentColor: (color: string) => void;
  setLogoUrl: (url: string) => void;
  setWeatherCity: (city: string) => void;
  setWeatherApiKey: (key: string) => void;
}

const ThemeCustomizationContext = createContext<ThemeCustomizationContextType | undefined>(undefined);

function getContrastColor(hex: string): string {
  if (hex.indexOf('#') === 0) {
    hex = hex.slice(1);
  }
  if (hex.length === 3) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }
  if (hex.length !== 6) {
    return '#FFFFFF'; // Default to white for invalid hex
  }
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);

  // Using the YIQ formula to determine brightness
  const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
  // Using a threshold of 150 for better results with mid-range colors
  return (yiq >= 150) ? '#1A1A1A' : '#FFFFFF';
}

export const ThemeCustomizationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [accentColor, setAccentColorState] = useState(() => localStorage.getItem('accentColor_v2') || '#7d8d9d');
  const [accentTextColor, setAccentTextColorState] = useState(() => getContrastColor(localStorage.getItem('accentColor_v2') || '#7d8d9d'));
  const [logoUrl, setLogoUrlState] = useState(() => localStorage.getItem('logoUrl') || 'https://i.ibb.co/67X3xfS/studioboard-preview.png');

  // Novos estados para o Clima
  const [weatherCity, setWeatherCityState] = useState(() => localStorage.getItem('weatherCity') || 'Laranjeiras, BR');
  const [weatherApiKey, setWeatherApiKeyState] = useState(() => localStorage.getItem('weatherApiKey') || '');

  useEffect(() => {
    localStorage.setItem('accentColor_v2', accentColor);
    document.documentElement.style.setProperty('--color-accent', accentColor);
    setAccentTextColorState(getContrastColor(accentColor));

    try {
      const hex = accentColor.replace('#', '');
      const r = parseInt(hex.substring(0, 2), 16);
      const g = parseInt(hex.substring(2, 4), 16);
      const b = parseInt(hex.substring(4, 6), 16);
      const darkerColor = `rgb(${Math.max(0, r - 20)}, ${Math.max(0, g - 20)}, ${Math.max(0, b - 20)})`;
      document.documentElement.style.setProperty('--color-accent-dark', darkerColor);
    } catch (e) {
      console.error("Failed to parse accent color for darken effect:", e);
      document.documentElement.style.setProperty('--color-accent-dark', accentColor);
    }
  }, [accentColor]);

  useEffect(() => {
    localStorage.setItem('logoUrl', logoUrl);
  }, [logoUrl]);

  useEffect(() => {
    localStorage.setItem('weatherCity', weatherCity);
  }, [weatherCity]);

  useEffect(() => {
    localStorage.setItem('weatherApiKey', weatherApiKey);
  }, [weatherApiKey]);

  const setAccentColor = (color: string) => setAccentColorState(color);
  const setLogoUrl = (url: string) => setLogoUrlState(url);
  const setWeatherCity = (city: string) => setWeatherCityState(city);
  const setWeatherApiKey = (key: string) => setWeatherApiKeyState(key);

  return (
    <ThemeCustomizationContext.Provider value={{
      accentColor,
      accentTextColor,
      logoUrl,
      weatherCity,
      weatherApiKey,
      setAccentColor,
      setLogoUrl,
      setWeatherCity,
      setWeatherApiKey
    }}>
      {children}
    </ThemeCustomizationContext.Provider>
  );
};

export const useThemeCustomization = () => {
  const context = useContext(ThemeCustomizationContext);
  if (context === undefined) {
    throw new Error('useThemeCustomization must be used within a ThemeCustomizationProvider');
  }
  return context;
};
