import * as React from "react"
import { PenIcon } from "lucide-react"
import { useTranslation } from "react-i18next"

import { Button } from "#/components/ui/button"

interface EditButtonProps {
  onEdit: React.ComponentProps<typeof Button>["onClick"]
}

export default function EditButton({ onEdit }: EditButtonProps) {
  const { t } = useTranslation()

  return (
    <Button variant="default" onClick={onEdit}>
      <PenIcon />
      {t("shared.form.common.buttons.edit")}
    </Button>
  )
}
