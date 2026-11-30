import * as React from "react"
import { PercentIcon } from "lucide-react"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "#/components/ui/field"
import { Input } from "#/components/ui/input"
import { useFieldContext } from "#/hooks/form"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "#/components/ui/input-group"

import type { FieldProps } from "../types"
import FieldValueDisplay from "./FieldValueDisplay"

interface PercentFieldProps
  extends FieldProps, React.ComponentPropsWithoutRef<typeof Input> {}

export default function PercentField({
  label,
  description,
  fieldProps,
  labelProps,
  showAsText = false,
  ...props
}: PercentFieldProps) {
  const field = useFieldContext<number | null>()

  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

  return (
    <Field data-invalid={isInvalid} {...fieldProps}>
      {label && (
        <FieldLabel htmlFor={field.name} {...labelProps}>
          {label}
        </FieldLabel>
      )}
      {!showAsText ? (
        <InputGroup>
          <InputGroupInput
            type="number"
            id={field.name}
            name={field.name}
            onBlur={field.handleBlur}
            value={field.state.value ?? ""}
            onChange={(e) =>
              field.setValue(
                e.target.value === "" ? null : Number.parseInt(e.target.value),
              )
            }
            aria-invalid={isInvalid}
            autoComplete="off"
            {...props}
          />
          <InputGroupAddon align="inline-end">
            <PercentIcon />
          </InputGroupAddon>
        </InputGroup>
      ) : (
        <FieldValueDisplay id={field.name} isEmpty={field.state.value == null}>
          {field.state.value != null && `${field.state.value}%`}
        </FieldValueDisplay>
      )}
      {description && <FieldDescription>{description}</FieldDescription>}
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  )
}
