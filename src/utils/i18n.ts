import pt from '@/locales/pt';
import en from '@/locales/en';

type Language = 'pt' | 'en';
type TranslationKey = string;

const translations = {
  pt,
  en,
} as const;

export function getTranslation(language: Language, key: TranslationKey): string {
  const keys = key.split('.');
  let value: any = translations[language] || translations['pt'];


  for (const k of keys) {
    value = value?.[k];
  }

  return value || key;
}

export function interpolateTranslation(text: string, variables: Record<string, string | number>): string {
  return text.replace(/{(\w+)}/g, (match, key) => {
    return variables[key]?.toString() || match;
  });
}

export function t(language: Language, key: TranslationKey, variables?: Record<string, string | number>): string {
  const text = getTranslation(language, key);
  return variables ? interpolateTranslation(text, variables) : text;
}

// Force reload timestamp: 123456789
