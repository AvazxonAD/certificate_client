import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import uzLatnTranslation from "./locales/latn.json";
import uzCyrlTranslation from "./locales/cyrl.json";
import ruTranslation from "./locales/ru.json";

const resources = {
  "cyrl": {
    translation: uzCyrlTranslation,
  },
  latn: {
    translation: uzLatnTranslation,
  },
  ru: {
    translation: ruTranslation,
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "cyrl", // Asosiy til o'zbek kirill
    lng: "cyrl", // Boshlang'ich til o'zbek kirill
    debug: false,

    detection: {
      order: ["localStorage", "sessionStorage", "navigator", "htmlTag"],
      caches: ["localStorage", "sessionStorage"],
    },

    interpolation: {
      escapeValue: false,
    },

    keySeparator: ".",
    nsSeparator: ":",
  });

export default i18n;
