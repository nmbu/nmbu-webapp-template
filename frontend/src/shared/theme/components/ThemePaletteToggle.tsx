import { PaletteIcon } from "lucide-react"
import { useTranslation } from "react-i18next"

import { Button } from "#/components/ui/button"
import TooltipWrapper from "#/components/TooltipWrapper"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu"

import { ThemeSelector } from "./ThemeSelector"
import { Theme } from "../types"

export default function ThemePaletteToggle() {
  const { t } = useTranslation()

  return (
    <DropdownMenu>
      <TooltipWrapper value={t("shared.theme.themePaletteToggle.trigger")}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="size-7">
            <PaletteIcon />
            <span className="sr-only">
              {t("shared.theme.themePaletteToggle.trigger")}
            </span>
          </Button>
        </DropdownMenuTrigger>
      </TooltipWrapper>
      <DropdownMenuContent align="end" className={"z-999"}>
        <ThemeSelector theme={Theme.Light} />
        <DropdownMenuSeparator />
        <ThemeSelector theme={Theme.Dark} />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
