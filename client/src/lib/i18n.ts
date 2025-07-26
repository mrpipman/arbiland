import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import translation files
import enCommon from '../locales/en/common.json';
import itCommon from '../locales/it/common.json';
import esCommon from '../locales/es/common.json';
import frCommon from '../locales/fr/common.json';
import deCommon from '../locales/de/common.json';
import ptCommon from '../locales/pt/common.json';
import zhCommon from '../locales/zh/common.json';
import arCommon from '../locales/ar/common.json';

export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'pt', name: 'Português', flag: '🇧🇷' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
];

const resources = {
  en: { common: enCommon },
  it: { common: itCommon },
  es: { common: esCommon },
  fr: { common: frCommon },
  de: { common: deCommon },
  pt: { common: ptCommon },
  zh: { common: zhCommon },
  ar: { common: arCommon },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('language') || 'it', // Default to Italian
    fallbackLng: 'en',
    ns: ['common'],
    defaultNS: 'common',
    
    interpolation: {
      escapeValue: false, // React already does escaping
    },
    
    react: {
      useSuspense: false, // Disable suspense to avoid loading issues
    },
    
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  });

// Set document direction for RTL languages
i18n.on('languageChanged', (lng) => {
  const isRTL = lng === 'ar';
  document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('lang', lng);
  localStorage.setItem('language', lng);
});

export default i18n;