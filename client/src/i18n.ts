import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import translation files directly
import enCommon from './locales/en/common.json';
import esCommon from './locales/es/common.json';
import zhCommon from './locales/zh/common.json';
import hiCommon from './locales/hi/common.json';
import arCommon from './locales/ar/common.json';
import bnCommon from './locales/bn/common.json';
import ptCommon from './locales/pt/common.json';
import ruCommon from './locales/ru/common.json';
import jaCommon from './locales/ja/common.json';
import paCommon from './locales/pa/common.json';
import itCommon from './locales/it/common.json';
import yoCommon from './locales/yo/common.json';

const resources = {
  en: { common: enCommon },
  es: { common: esCommon },
  zh: { common: zhCommon },
  hi: { common: hiCommon },
  ar: { common: arCommon },
  bn: { common: bnCommon },
  pt: { common: ptCommon },
  ru: { common: ruCommon },
  ja: { common: jaCommon },
  pa: { common: paCommon },
  it: { common: itCommon },
  yo: { common: yoCommon }
};

// Initialize i18n
i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    defaultNS: 'common',
    supportedLngs: ['zh', 'es', 'en', 'hi', 'ar', 'bn', 'pt', 'ru', 'ja', 'pa', 'it', 'yo'],
    
    interpolation: {
      escapeValue: false,
    },
    
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    }
  });

export default i18n;
