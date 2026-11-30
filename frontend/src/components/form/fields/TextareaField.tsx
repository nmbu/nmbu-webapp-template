import * as React from "react"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "#/components/ui/field"
import { Textarea } from "#/components/ui/textarea"
import { useFieldContext } from "#/hooks/form"
import { cn } from "#/lib/utils"

import type { FieldProps } from "../types"
import FieldValueDisplay from "./FieldValueDisplay"

interface TextareaFieldProps
  extends FieldProps, React.ComponentPropsWithoutRef<typeof Textarea> {}

export default function TextareaField({
  label,
  description,
  fieldProps,
  labelProps,
  className,
  showAsText = false,
  ...props
}: TextareaFieldProps) {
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
        <Textarea
          id={field.name}
          name={field.name}
          value={field.state.value ?? ""}
          onBlur={field.handleBlur}
          onChange={(e) => field.handleChange(e.target.value)}
          aria-invalid={isInvalid}
          autoComplete="off"
          className={cn("resize-none max-h-100", className)}
          {...props}
        />
      ) : (
        <FieldValueDisplay
          id={field.name}
          isEmpty={!field.state.value}
          multiline
        >
          {field.state.value}
        </FieldValueDisplay>
      )}
      {description && <FieldDescription>{description}</FieldDescription>}
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  )
}
