import z from "zod"

import type { Language } from "../types"

export const getZodLocale = (language: Language) => {
  switch (language) {
    case "en":
      return z.locales.en()
    default:
      return z.locales.no()
  }
}

export const getCalendarLocale = async (language: Language) => {
  switch (language) {
    case "en":
      return (await import("react-day-picker/locale/en-US")).enUS

    case "nn":
      return (await import("react-day-picker/locale/nn")).nn

    default:
      return (await import("react-day-picker/locale/nb")).nb
  }
}
