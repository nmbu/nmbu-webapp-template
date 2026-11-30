import * as React from "react"
import { UndoDotIcon } from "lucide-react"
import { useTranslation } from "react-i18next"

import { Button } from "#/components/ui/button"

interface ResetButtonProps {
  onReset: React.ComponentProps<typeof Button>["onClick"]
}

export default function ResetButton({ onReset }: ResetButtonProps) {
  const { t } = useTranslation()

  return (
    <Button variant="outline" onClick={onReset}>
      <UndoDotIcon />
      {t("shared.form.common.buttons.reset")}
    </Button>
  )
}
