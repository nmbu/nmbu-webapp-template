import { GlobeIcon } from "lucide-react"
import { ReactCountryFlag } from "react-country-flag"
import { useTranslation } from "react-i18next"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu"
import { Button } from "#/components/ui/button"
import TooltipWrapper from "#/components/TooltipWrapper"

import useI18nStore from "../stores/useI18nStore"
import { LANGUAGES } from "../constants"

export default function LanguageToggle() {
  const setLanguage = useI18nStore((s) => s.setLanguage)
  const { t } = useTranslation()

  return (
    <DropdownMenu>
      <TooltipWrapper value={t("shared.i18n.languageToggle.tooltip")}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="size-7">
            <GlobeIcon />
            <span className="sr-only">
              {t("shared.i18n.languageToggle.tooltip")}
            </span>
          </Button>
        </DropdownMenuTrigger>
      </TooltipWrapper>
      <DropdownMenuContent className={"z-999"} align="end">
        {Object.values(LANGUAGES).map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className="flex items-center gap-2"
          >
            <ReactCountryFlag countryCode={lang.countryCode} svg />
            {t(`shared.i18n.languages.${lang.code}`)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
