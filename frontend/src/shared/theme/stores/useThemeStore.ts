import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

import { type Palette, Theme, ThemeMode, type ThemeState } from "../types"

interface ThemeStore extends ThemeState {
  setMode: (theme: ThemeMode) => Promise<void>
  setPalette: (theme: Theme, palette: Palette) => void
  hydrateTheme: (state: ThemeState) => Promise<void>
}

const useThemeStore = create(
  persist<ThemeStore>(
    (set, get) => ({
      mode: ThemeMode.System,
      lightPalette: "default",
      darkPalette: "default",
      setMode: async (mode: ThemeMode) => {
        await set({ mode })
      },
      setPalette: async (theme: Theme, palette: Palette) => {
        await set((prev) => ({
          ...prev,
          mode: theme === Theme.Dark ? ThemeMode.Dark : ThemeMode.Light,
          ...(theme === Theme.Dark
            ? { darkPalette: palette }
            : { lightPalette: palette })
        }))
      },
      hydrateTheme: async (state: ThemeState) => {
        const current = get()

        const isSame =
          current.mode === state.mode &&
          current.lightPalette === state.lightPalette &&
          current.darkPalette === state.darkPalette

        if (isSame) return

        await set(state)
      }
    }),
    {
      name: "theme",
      storage: createJSONStorage(() => localStorage)
    }
  )
)

export default useThemeStore
