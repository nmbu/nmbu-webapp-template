import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

import type { I18nState, Language } from "../types"
import { LANGUAGES } from "../constants"

interface I18nStore extends I18nState {
  setLanguage: (lang: Language) => Promise<void>
  hydrateI18n: (state: I18nState) => Promise<void>
}

const useI18nStore = create(
  persist<I18nStore>(
    (set, get) => ({
      language: LANGUAGES.en.code,
      setLanguage: async (language) => {
        set({ language })
      },
      hydrateI18n: async (state: I18nState) => {
        const current = get()

        const isSame = current.language === state.language

        if (isSame) return

        await set(state)
      }
    }),
    {
      name: "i18n",
      storage: createJSONStorage(() => localStorage)
    }
  )
)

export default useI18nStore
