import * as React from "react"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "#/components/ui/field"
import { Input } from "#/components/ui/input"
import { useFieldContext } from "#/hooks/form"
import { formatNumber, useI18nStore } from "#/shared/i18n"
import { InputGroup, InputGroupText } from "#/components/ui/input-group"

import type { FieldProps } from "../types"
import FieldValueDisplay from "./FieldValueDisplay"

interface CurrencyFieldProps
  extends FieldProps, React.ComponentPropsWithoutRef<typeof Input> {
  currency?: string
  step?: string
}

export default function CurrencyField({
  label,
  description,
  fieldProps,
  labelProps,
  showAsText = false,
  currency = "NOK",
  step = "1",
  ...props
}: CurrencyFieldProps) {
  const language = useI18nStore((s) => s.language)

  const field = useFieldContext<number | null>()

  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

  const displayValue =
    field.state.value != null
      ? formatNumber(field.state.value, language, {
          style: "currency",
          currency,
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        })
      : ""

  const handleChange = (value: string) => {
    if (value === "") {
      field.handleChange(null)
      return
    }

    const numeric = Number(value)

    field.handleChange(Number.isNaN(numeric) ? null : numeric)
  }

  return (
    <Field data-invalid={isInvalid} {...fieldProps}>
      {label && (
        <FieldLabel htmlFor={field.name} {...labelProps}>
          {label}
        </FieldLabel>
      )}
      {!showAsText ? (
        <InputGroup>
          <InputGroupText className="px-2">{currency}</InputGroupText>
          <Input
            id={field.name}
            type="number"
            step={step}
            name={field.name}
            value={field.state.value ?? ""}
            onBlur={field.handleBlur}
            onChange={(e) => handleChange(e.target.value)}
            aria-invalid={isInvalid}
            autoComplete="off"
            inputMode="decimal"
            {...props}
          />
        </InputGroup>
      ) : (
        <FieldValueDisplay id={field.name} isEmpty={field.state.value == null}>
          {displayValue}
        </FieldValueDisplay>
      )}
      {description && <FieldDescription>{description}</FieldDescription>}
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  )
}
