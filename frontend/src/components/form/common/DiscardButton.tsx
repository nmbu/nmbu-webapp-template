import * as React from "react"
import { XIcon } from "lucide-react"
import { useTranslation } from "react-i18next"

import { Button } from "#/components/ui/button"

interface DiscardButtonProps {
  onDiscard: React.ComponentProps<typeof Button>["onClick"]
}

export default function DiscardButton({ onDiscard }: DiscardButtonProps) {
  const { t } = useTranslation()

  return (
    <Button variant="destructive" onClick={onDiscard}>
      <XIcon />
      {t("shared.form.common.buttons.discard")}
    </Button>
  )
}
