import { useTranslation } from "react-i18next"

import { DropdownMenuRadioItem } from "#/components/ui/dropdown-menu"
import { ColorSwatch } from "#/components/ui/color-swatch"
import { cn } from "#/lib/utils"

import type { Palette, Theme } from "../types"

interface PaletteItemProps {
  palette: Palette
  theme: Theme
  currentTheme: Theme
  currentPalette: Palette
}

export function PaletteItem({
  palette,
  theme,
  currentTheme,
  currentPalette,
}: PaletteItemProps) {
  const { t } = useTranslation()

  return (
    <DropdownMenuRadioItem
      value={palette}
      disabled={currentTheme === theme && currentPalette === palette}
      onSelect={(e) => e.preventDefault()}
      className="flex-col gap-1 items-baseline"
    >
      <span>{t(`shared.theme.themePaletteToggle.palettes.${palette}`)}</span>
      <div className={cn("flex gap-1", theme, palette)}>
        <ColorSwatch color={"var(--background)"} size="sm" />
        <ColorSwatch color={"var(--primary)"} size="sm" />
        <ColorSwatch color={"var(--secondary)"} size="sm" />
        <ColorSwatch color={"var(--accent)"} size="sm" />
      </div>
    </DropdownMenuRadioItem>
  )
}
