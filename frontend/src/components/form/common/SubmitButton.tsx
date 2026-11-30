import { SaveIcon } from "lucide-react"
import { useTranslation } from "react-i18next"

import { useFormContext } from "#/hooks/form"
import { ActionButton } from "#/components/ActionButton"

interface SubmitButtonProps {
  requireDirtyForm?: boolean
  type: "save" | "send" | "create" | "update"
  disabled?: boolean
}

export default function SubmitButton({
  requireDirtyForm = false,
  type,
  disabled,
}: SubmitButtonProps) {
  const { t } = useTranslation()

  const form = useFormContext()

  const mapping = {
    save: {
      default: t("shared.form.common.buttons.save.default"),
      pending: t("shared.form.common.buttons.save.pending"),
    },
    send: {
      default: t("shared.form.common.buttons.send.default"),
      pending: t("shared.form.common.buttons.send.pending"),
    },
    create: {
      default: t("shared.form.common.buttons.create.default"),
      pending: t("shared.form.common.buttons.create.pending"),
    },
    update: {
      default: t("shared.form.common.buttons.update.default"),
      pending: t("shared.form.common.buttons.update.pending"),
    },
  }

  return (
    <>
      <form.Subscribe
        selector={(state) => ({
          isSubmitting: state.isSubmitting,
          canSubmit: state.canSubmit && (!requireDirtyForm || state.isDirty),
        })}
      >
        {({ isSubmitting, canSubmit }) => (
          <ActionButton
            kind="button"
            type="submit"
            status={
              isSubmitting
                ? "loading"
                : disabled
                  ? "disabled"
                  : canSubmit
                    ? "visible"
                    : "disabled"
            }
            icon={SaveIcon}
            title={isSubmitting ? mapping[type].pending : mapping[type].default}
          />
        )}
      </form.Subscribe>
    </>
  )
}
