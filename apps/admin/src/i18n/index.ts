import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import Backend from 'i18next-http-backend';
import { initReactI18next } from 'react-i18next';

export const SUPPORTED_LANGUAGES = ['en', 'ar'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const toSupportedLanguage = (lng?: string): SupportedLanguage => (lng?.startsWith('ar') ? 'ar' : 'en');

const syncDocumentDirection = (lng?: string) => {
  if (typeof document === 'undefined') return;
  const language = toSupportedLanguage(lng);
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
};

i18n.on('languageChanged', syncDocumentDirection);

void i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    supportedLngs: [...SUPPORTED_LANGUAGES],
    defaultNS: 'common',
    ns: ['common', 'sidebar', 'classrooms', 'teachers', 'system-settings'],
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false,
    },
  })
  .then(() => {
    syncDocumentDirection(i18n.resolvedLanguage ?? i18n.language);
  });

export default i18n;
