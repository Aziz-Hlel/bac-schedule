import { useTranslation } from 'react-i18next';

import { toSupportedLanguage, type SupportedLanguage } from '@/i18n';

/** Current UI language, re-rendering the caller whenever it changes. */
export function useLanguage() {
  const { i18n } = useTranslation();
  const language = toSupportedLanguage(i18n.resolvedLanguage ?? i18n.language);
  const isArabic = language === 'ar';
  const dir = isArabic ? 'rtl' : 'ltr';

  return {
    language,
    isArabic,
    dir,
    changeLanguage: (lng: SupportedLanguage) => i18n.changeLanguage(lng),
  } as const;
}
