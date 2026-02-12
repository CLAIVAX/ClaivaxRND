import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Translation files
import translationEN from './locales/en/translation.json';
import translationAR from './locales/ar/translation.json';
import translationTZ from './locales/tz/translation.json';
import translationFR from './locales/fr/translation.json';

const resources = {
    ar: {
        translation: translationAR,
    },
    tz: {
        translation: translationTZ,
    },
    en: {
        translation: translationEN,
    },
    fr: {
        translation: translationFR,
    },
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en', // Default fallback
        supportedLngs: ['ar', 'tz', 'en', 'fr'], // Supported languages
        detection: {
            order: ['querystring', 'cookie', 'localStorage', 'navigator', 'htmlTag', 'path', 'subdomain'],
            caches: ['localStorage', 'cookie'],
            convertDetectedLanguage: (lng) => {
                if (lng.startsWith('ar')) return 'ar';
                if (lng.startsWith('kab') || lng.startsWith('zgh') || lng.startsWith('ber') || lng.startsWith('tzm')) return 'tz';
                return lng;
            }
        },
        interpolation: {
            escapeValue: false, // React already safes from xss
        },
        react: {
            useSuspense: false
        }
    });

export default i18n;
