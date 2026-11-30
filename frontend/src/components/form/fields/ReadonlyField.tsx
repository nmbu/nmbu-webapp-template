import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "#/components/ui/field"

import type { FieldProps } from "../types"
import FieldValueDisplay from "./FieldValueDisplay"

interface ReadonlyFieldProps extends FieldProps {
  id: string
  value: string | number | null | undefined
  invalidMessage?: string
}

export default function ReadonlyField({
  id,
  label,
  description,
  fieldProps,
  labelProps,
  value,
  invalidMessage,
}: ReadonlyFieldProps) {
  return (
    <Field {...fieldProps}>
      {label && (
        <FieldLabel htmlFor={id} {...labelProps}>
          {label}
        </FieldLabel>
      )}
      <FieldValueDisplay id={id} isEmpty={!value}>
        {value}
      </FieldValueDisplay>
      {description && <FieldDescription>{description}</FieldDescription>}
      {invalidMessage && <FieldError>{invalidMessage}</FieldError>}
    </Field>
  )
}
