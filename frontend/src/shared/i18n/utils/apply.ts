import z from "zod"

import i18n from "../lib/i18n"
import type { Language } from "../types"
import { getZodLocale } from "./locales"

export const applyLanguage = async (language: Language) => {
  await i18n.changeLanguage(language)

  z.config(getZodLocale(language))
}
