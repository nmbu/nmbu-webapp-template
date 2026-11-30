import * as React from "react"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "#/components/ui/field"
import { Input } from "#/components/ui/input"
import { useFieldContext } from "#/hooks/form"

import type { FieldProps } from "../types"
import FieldValueDisplay from "./FieldValueDisplay"

interface InputFieldProps
  extends FieldProps, React.ComponentPropsWithoutRef<typeof Input> {}

export default function InputField({
  label,
  description,
  fieldProps,
  labelProps,
  showAsText = false,
  ...props
}: InputFieldProps) {
  const field = useFieldContext<string | null>()

  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

  return (
    <Field data-invalid={isInvalid} {...fieldProps}>
      {label && (
        <FieldLabel htmlFor={field.name} {...labelProps}>
          {label}
        </FieldLabel>
      )}
      {!showAsText ? (
        <Input
          id={field.name}
          name={field.name}
          value={field.state.value ?? ""}
          onBlur={field.handleBlur}
          onChange={(e) => field.handleChange(e.target.value)}
          aria-invalid={isInvalid}
          autoComplete="off"
          {...props}
        />
      ) : (
        <FieldValueDisplay id={field.name} isEmpty={!field.state.value}>
          {field.state.value}
        </FieldValueDisplay>
      )}
      {description && <FieldDescription>{description}</FieldDescription>}
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  )
}
