import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "./locales/en.json";
import ar from "./locales/ar.json";
import hi from "./locales/hi.json";
import pa from "./locales/pa.json";
import te from "./locales/te.json";
import ur from "./locales/ur.json";

const resources = {
    en: { translation: en },
    ar: { translation: ar },
    hi: { translation: hi },
    pa: { translation: pa },
    te: { translation: te },
    ur: { translation: ur },
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: "en",
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;
