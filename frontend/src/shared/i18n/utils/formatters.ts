import type { Language } from "../types"

export const formatNumber = (
  value: number,
  language: Language,
  options?: Intl.NumberFormatOptions
) => new Intl.NumberFormat(language, options).format(value)

export const relativeTimeFormatter = (
  language: Language,
  options?: Intl.RelativeTimeFormatOptions
) => new Intl.RelativeTimeFormat(language, options)

export const formatDateTime = (
  date: Date,
  language: Language,
  options?: Intl.DateTimeFormatOptions
) => new Intl.DateTimeFormat(language, options).format(date)

export const dateTimeFormat = (
  language: Language,
  options?: Intl.DateTimeFormatOptions
) => new Intl.DateTimeFormat(language, options)
