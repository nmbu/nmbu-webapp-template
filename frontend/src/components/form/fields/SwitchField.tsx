import * as React from "react"
import { useTranslation } from "react-i18next"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "#/components/ui/field"
import { useFieldContext } from "#/hooks/form"
import { Switch } from "#/components/ui/switch"

import type { FieldProps } from "../types"
import FieldValueDisplay from "./FieldValueDisplay"

interface SwitchFieldProps
  extends FieldProps, React.ComponentPropsWithoutRef<typeof Switch> {
  showSwitchWithText?: boolean
}

export default function SwitchField({
  label,
  description,
  fieldProps,
  labelProps,
  showAsText = false,
  showSwitchWithText = true,
  ...props
}: SwitchFieldProps) {
  const { t } = useTranslation()
  const field = useFieldContext<boolean | null>()

  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

  return (
    <Field data-invalid={isInvalid} {...fieldProps}>
      {label && (
        <FieldLabel htmlFor={field.name} {...labelProps}>
          {label}
        </FieldLabel>
      )}
      {!showAsText ? (
        <div className="flex gap-2 items-center">
          <Switch
            id={field.name}
            name={field.name}
            checked={field.state.value ?? undefined}
            onBlur={field.handleBlur}
            onCheckedChange={(value) => field.handleChange(value)}
            aria-invalid={isInvalid}
            {...props}
          />
          {showSwitchWithText && (
            <span>
              {field.state.value == null
                ? null
                : field.state.value
                  ? t("shared.form.fields.switch.yes")
                  : t("shared.form.fields.switch.no")}
            </span>
          )}
        </div>
      ) : (
        <FieldValueDisplay id={field.name} isEmpty={field.state.value == null}>
          {field.state.value == null
            ? null
            : field.state.value
              ? t("shared.form.fields.switch.yes")
              : t("shared.form.fields.switch.no")}
        </FieldValueDisplay>
      )}
      {description && <FieldDescription>{description}</FieldDescription>}
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  )
}
