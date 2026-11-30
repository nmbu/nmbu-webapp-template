import type { Language } from "./types"

export const LANGUAGES = {
  en: {
    code: "en",
    countryCode: "US"
  },
  nb: {
    code: "nb",
    countryCode: "NO"
  },
  nn: {
    code: "nn",
    countryCode: "NO"
  }
} as const satisfies {
  [L in Language]: {
    code: L
    countryCode: string
  }
}
