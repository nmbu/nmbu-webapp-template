import * as React from "react"
import { useShallow } from "zustand/shallow"

import useThemeStore from "./stores/useThemeStore"
import { applyTheme } from "./utils/themeUtils"

interface ThemeProviderProps {
  children: React.ReactNode
}

export default function ThemeProvider({ children }: ThemeProviderProps) {
  const { mode, lightPalette, darkPalette } = useThemeStore(
    useShallow((s) => ({
      mode: s.mode,
      lightPalette: s.lightPalette,
      darkPalette: s.darkPalette
    }))
  )

  React.useEffect(() => {
    applyTheme(mode, darkPalette, lightPalette)
  }, [mode, lightPalette, darkPalette])

  return children
}
