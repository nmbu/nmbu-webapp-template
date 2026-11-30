import * as React from "react"
import { useTranslation } from "react-i18next"
import type { LucideIcon } from "lucide-react"

import {
  AlertDialog as BaseAlertDialog,
  AlertDialogTrigger,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "#/components/ui/alert-dialog"
import TooltipWrapper from "#/components/TooltipWrapper"

interface AlertDialogProps {
  trigger: React.ReactNode
  icon: LucideIcon
  title: string
  description: string
  onConfirm: () => Promise<void>
  tooltip?: string
}

export default function AlertDialog({
  trigger,
  icon: Icon,
  title,
  description,
  onConfirm,
  tooltip,
}: AlertDialogProps) {
  const { t } = useTranslation()

  return (
    <BaseAlertDialog>
      {tooltip ? (
        <TooltipWrapper value={tooltip}>
          <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
        </TooltipWrapper>
      ) : (
        <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
      )}
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia>
            <Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>
            {t("shared.ui.alertDialog.cancel")}
          </AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>
            {t("shared.ui.alertDialog.confirm")}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </BaseAlertDialog>
  )
}
