'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { t } from '@/utils/i18n';

type Theme = 'light' | 'dark';
type Language = 'pt' | 'en';

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, variables?: Record<string, string | number>) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [language, setLanguage] = useState<Language>('pt');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedTheme = localStorage.getItem('rendafacil-theme') as Theme;
    if (storedTheme) {
      setTheme(storedTheme);
    }

    const storedLanguage = localStorage.getItem('rendafacil-language');
    if (storedLanguage === 'pt' || storedLanguage === 'en') {
      setLanguage(storedLanguage);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    // Apply theme to document
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    // Save to localStorage
    localStorage.setItem('rendafacil-theme', theme);
  }, [theme, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem('rendafacil-language', language);
  }, [language, mounted]);

  // Prevent hydration mismatch by not rendering children until mounted if necessary, 
  // OR just accept that the first render is default. 
  // For theme/language, it's better to render default and update.
  // However, to avoid "flash", we might want to return null until mounted? 
  // No, that hurts SEO and UX. Better to have consistent default.
  
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const translate = (key: string, variables?: Record<string, string | number>): string => {
    // If not mounted yet, we could default to server lang (pt), but state is already 'pt'.
    return t(language, key, variables);
  };



  return (
    <AppContext.Provider value={{ theme, toggleTheme, language, setLanguage, t: translate }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
