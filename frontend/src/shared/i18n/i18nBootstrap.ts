import useI18nStore from "./stores/useI18nStore"
import { applyLanguage } from "./utils/apply"

import "./lib/i18n"

export default async function i18nBootstrap() {
  const { language } = useI18nStore.getState()

  await applyLanguage(language)
}
