import * as React from "react"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "#/components/ui/field"
import { useFieldContext } from "#/hooks/form"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "#/components/ui/select"

import type { FieldProps } from "../types"
import FieldValueDisplay from "./FieldValueDisplay"

interface SelectFieldProps<T>
  extends FieldProps, React.ComponentPropsWithoutRef<typeof Select> {
  placeholder?: string
  items: T[]
  itemToValue: (item: T) => string
  itemToLabel: (item: T) => string | React.ReactNode
}

export default function SelectField<T>({
  label,
  description,
  fieldProps,
  labelProps,
  placeholder,
  items,
  itemToValue,
  itemToLabel,
  showAsText = false,
  ...props
}: SelectFieldProps<T>) {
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
        <Select
          value={field.state.value || undefined}
          aria-invalid={isInvalid}
          onValueChange={(value) => field.handleChange(value)}
          {...props}
        >
          <SelectTrigger id={field.name}>
            <SelectValue placeholder={placeholder} onBlur={field.handleBlur} />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={itemToValue(item)} value={itemToValue(item)}>
                  {itemToLabel(item)}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      ) : (
        <FieldValueDisplay id={field.name} isEmpty={!field.state.value}>
          {field.state.value &&
            itemToLabel(
              items.find((item) => itemToValue(item) === field.state.value)!,
            )}
        </FieldValueDisplay>
      )}
      {description && <FieldDescription>{description}</FieldDescription>}
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  )
}
