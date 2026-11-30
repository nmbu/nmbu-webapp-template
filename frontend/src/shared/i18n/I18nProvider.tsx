import * as React from "react"
import { useRouter } from "@tanstack/react-router"

import { queryClient } from "#/query"

import useI18nStore from "./stores/useI18nStore"
import { applyLanguage } from "./utils/apply"

interface I18nProviderProps {
  children: React.ReactNode
}

export default function I18nProvider({ children }: I18nProviderProps) {
  const language = useI18nStore((s) => s.language)
  const router = useRouter()

  React.useEffect(() => {
    const async = async () => {
      await applyLanguage(language)

      await queryClient.invalidateQueries({
        predicate: (query) => query.meta?.isLanguageSpecific === true,
      })

      await router.invalidate()
    }

    async()
  }, [language])

  return children
}
