import useThemeStore from "./stores/useThemeStore"
import { applyTheme } from "./utils/themeUtils"

export default function themeBootstrap() {
  const { mode, lightPalette, darkPalette } = useThemeStore.getState()

  applyTheme(mode, darkPalette, lightPalette)
}
