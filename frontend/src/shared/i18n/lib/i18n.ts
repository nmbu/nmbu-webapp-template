import i18n from "i18next"
import { initReactI18next } from "react-i18next"
import HttpBackend from "i18next-http-backend"

import { LANGUAGES } from "../constants"
import sharedEn from "../locales/en/shared.json"
import sharedNb from "../locales/nb/shared.json"
import sharedNn from "../locales/nn/shared.json"

i18n
  .use(HttpBackend)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        shared: sharedEn
      },
      nb: {
        shared: sharedNb
      },
      nn: {
        shared: sharedNn
      }
    },
    fallbackLng: LANGUAGES.en.code,
    supportedLngs: Object.keys(LANGUAGES),
    load: "languageOnly",
    nonExplicitSupportedLngs: true,
    ns: ["shared"],
    defaultNS: "shared",
    fallbackNS: "shared",
    debug: false,
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ["querystring", "localStorage"],
      caches: ["localStorage"],
      lookupQuerystring: "lng",
      lookupLocalStorage: "i18nextLng"
    }
  })

export default i18n
