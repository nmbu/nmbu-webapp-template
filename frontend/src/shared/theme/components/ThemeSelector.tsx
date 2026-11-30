import { useTranslation } from "react-i18next"
import { useShallow } from "zustand/shallow"

import {
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "#/components/ui/dropdown-menu"

import useThemeStore from "../stores/useThemeStore"
import { PALETTE_KEYS, type Palette, Theme } from "../types"
import { PALETTE_MODES, PRIMARY_PALETTES } from "../constants"
import { resolvedTheme } from "../utils/themeUtils"
import { PaletteItem } from "./PaletteItem"

interface ThemeSelectorProps {
  theme: Theme
}

export function ThemeSelector({ theme }: ThemeSelectorProps) {
  const { t } = useTranslation()

  const { mode, darkPalette, lightPalette, setPalette } = useThemeStore(
    useShallow((s) => ({
      mode: s.mode,
      darkPalette: s.darkPalette,
      lightPalette: s.lightPalette,
      setPalette: s.setPalette,
    })),
  )

  const currentTheme = resolvedTheme(mode)

  const currentPalette = theme === Theme.Dark ? darkPalette : lightPalette

  const availablePalettes = PALETTE_KEYS.filter((k) =>
    (PALETTE_MODES[k] as Theme[]).includes(theme),
  )

  const primaryPalettes = availablePalettes.filter((k) =>
    PRIMARY_PALETTES.includes(k),
  )
  const morePalettes = availablePalettes.filter(
    (k) => !PRIMARY_PALETTES.includes(k),
  )

  return (
    <>
      <DropdownMenuLabel>
        {t(`shared.theme.themePaletteToggle.themes.${theme}`)}
      </DropdownMenuLabel>
      <DropdownMenuGroup>
        <DropdownMenuRadioGroup
          value={currentPalette}
          onValueChange={(value) => setPalette(theme, value as Palette)}
        >
          {primaryPalettes.map((palette) => (
            <PaletteItem
              key={`${theme}-${palette}`}
              palette={palette}
              theme={theme}
              currentTheme={currentTheme}
              currentPalette={currentPalette}
            />
          ))}
          {morePalettes.length > 0 && (
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                {t("shared.theme.themePaletteToggle.more")}
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                {morePalettes.map((palette) => (
                  <PaletteItem
                    key={`${theme}-${palette}`}
                    palette={palette}
                    theme={theme}
                    currentTheme={currentTheme}
                    currentPalette={currentPalette}
                  />
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          )}
        </DropdownMenuRadioGroup>
      </DropdownMenuGroup>
    </>
  )
}
