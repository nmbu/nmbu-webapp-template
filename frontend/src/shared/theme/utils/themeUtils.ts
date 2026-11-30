import { PALETTE_MODES } from "../constants"
import { type Palette, Theme, ThemeMode } from "../types"

export const resolvedTheme = (mode: ThemeMode): Theme =>
  mode === ThemeMode.System
    ? window.matchMedia("(prefers-color-scheme: dark)").matches
      ? Theme.Dark
      : Theme.Light
    : mode === ThemeMode.Dark
      ? Theme.Dark
      : Theme.Light

export const applyTheme = (
  mode: ThemeMode,
  darkPalette: Palette,
  lightPalette: Palette
) => {
  const theme = resolvedTheme(mode)
  const palette = theme === Theme.Dark ? darkPalette : lightPalette

  const root = window.document.documentElement

  const activePalette = (
    PALETTE_MODES[palette] as Theme[] | undefined
  )?.includes(theme)
    ? palette
    : "default"

  root.classList.remove(
    ...[...Object.values(Theme), ...Object.keys(PALETTE_MODES)]
  )
  root.classList.add(theme, activePalette)
}
