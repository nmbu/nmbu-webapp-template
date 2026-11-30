import { Moon, Sun } from "lucide-react"
import { useTranslation } from "react-i18next"
import { useShallow } from "zustand/shallow"

import { Button } from "#/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu"
import TooltipWrapper from "#/components/TooltipWrapper"

import useThemeStore from "../stores/useThemeStore"
import { ThemeMode } from "../types"

export default function ThemeModeToggle() {
  const { t } = useTranslation()
  const { mode, setMode } = useThemeStore(
    useShallow((s) => ({ mode: s.mode, setMode: s.setMode })),
  )

  return (
    <DropdownMenu>
      <TooltipWrapper
        value={t(
          `shared.theme.themeModeToggle.items.${mode.toLowerCase()}.tooltip`,
        )}
      >
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="size-7">
            <Sun className="rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">
              {t("shared.theme.themeModeToggle.trigger")}
            </span>
          </Button>
        </DropdownMenuTrigger>
      </TooltipWrapper>
      <DropdownMenuContent align="end" className={"z-999"}>
        <DropdownMenuItem onClick={() => setMode(ThemeMode.Light)}>
          {t("shared.theme.themeModeToggle.items.light.text")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setMode(ThemeMode.Dark)}>
          {t("shared.theme.themeModeToggle.items.dark.text")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setMode(ThemeMode.System)}>
          {t("shared.theme.themeModeToggle.items.system.text")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
