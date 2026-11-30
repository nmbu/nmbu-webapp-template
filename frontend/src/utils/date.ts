import {
  dateTimeFormat,
  formatDateTime,
  relativeTimeFormatter,
  type Language
} from "#/shared/i18n"

export const formatDateOnly = (date: Date) => {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

export const formatRelativeDate = (date: Date, language: Language) => {
  const now = new Date()
  const last = new Date(date)
  const diffMs = now.getTime() - last.getTime()

  const seconds = Math.round(diffMs / 1000)
  const minutes = Math.round(seconds / 60)
  const hours = Math.round(minutes / 60)
  const days = Math.round(hours / 24)

  const fullFormat = formatFullDate(last, language)

  const rtf = relativeTimeFormatter(language, { numeric: "auto" })

  let relativeFormat = null
  if (days > 0 && days <= 7) {
    relativeFormat = rtf.format(-days, "day")
  } else if (hours > 0 && days === 0) {
    relativeFormat = rtf.format(-hours, "hour")
  } else if (minutes > 0 && hours === 0) {
    relativeFormat = rtf.format(-minutes, "minute")
  } else if (seconds > 0 && minutes === 0) {
    relativeFormat = rtf.format(-seconds, "second")
  }

  return { fullFormat, relativeFormat }
}

export const formatFullDate = (date: Date, language: Language) =>
  date.toLocaleDateString(language, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  })

export const formatBasicDate = (date: Date, language: Language) =>
  formatDateTime(date, language, {
    year: "numeric",
    month: "short",
    day: "numeric"
  })

export const getTimeValue = (date: Date): string => {
  const hh = String(date.getHours()).padStart(2, "0")
  const mm = String(date.getMinutes()).padStart(2, "0")
  const ss = String(date.getSeconds()).padStart(2, "0")
  return `${hh}:${mm}:${ss}`
}

export const applyTimeToDate = (date: Date, time: string): Date => {
  const [hours, minutes, seconds] = time.split(":").map(Number)

  const updated = new Date(date)
  updated.setHours(hours || 0)
  updated.setMinutes(minutes || 0)
  updated.setSeconds(seconds || 0)

  return updated
}

export const detect12Hour = (language: Language) => {
  try {
    const parts = dateTimeFormat(language, { hour: "numeric" }).formatToParts(
      new Date()
    )

    return parts.some((p) => p.type === "dayPeriod")
  } catch {
    return false
  }
}

export const getTimestamp = (
  date: Date,
  language: Language,
  showSeconds = false
) =>
  formatDateTime(date, language, {
    hour: "2-digit",
    minute: "2-digit",
    second: showSeconds ? "2-digit" : undefined
  })

export const getYearFromNow = (years: number, future: boolean = true) => {
  const currentYear = new Date().getFullYear()
  return new Date(future ? currentYear + years : currentYear - years, 0, 1)
}

export const startOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate())

export const now = new Date()
