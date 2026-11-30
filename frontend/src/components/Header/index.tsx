import { useTranslation } from "react-i18next"

import { LanguageToggle } from "#/shared/i18n"
import { ThemePaletteToggle, ThemeModeToggle } from "#/shared/theme"
import { Separator } from "#/components/ui/separator"
import { SidebarTrigger } from "#/components/ui/sidebar"
import TooltipWrapper from "#/components/TooltipWrapper"
import Breadcrumbs from "./Breadcrumbs"

export default function Header() {
  const { t } = useTranslation()

  return (
    <header className="z-1 sticky top-0 w-full border-b flex items-center gap-2 p-2 min-h-12 h-12 backdrop-blur-md">
      <TooltipWrapper value={t("shared.ui.sidebar.toggleSidebar")}>
        <SidebarTrigger />
      </TooltipWrapper>
      <Separator orientation="vertical" />
      <Breadcrumbs />
      <ThemePaletteToggle />
      <ThemeModeToggle />
      <LanguageToggle />
    </header>
  )
}
