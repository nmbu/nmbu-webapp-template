import * as React from "react"
import { useTranslation } from "react-i18next"
import { XIcon } from "lucide-react"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldGroup,
} from "#/components/ui/field"
import { useFieldContext } from "#/hooks/form"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "#/components/ui/popover"
import { Button } from "#/components/ui/button"
import { ButtonGroup } from "#/components/ui/button-group"
import { Calendar } from "#/components/ui/calendar"
import { formatBasicDate, getTimestamp, getYearFromNow } from "#/utils/date"
import { cn } from "#/lib/utils"
import { useI18nStore } from "#/shared/i18n"
import TimeInput from "#/components/TimeInput"

import type { FieldProps } from "../types"
import FieldValueDisplay from "./FieldValueDisplay"

interface DatePickerFieldProps
  extends FieldProps, React.ComponentPropsWithoutRef<typeof Button> {
  calendarProps?: Pick<
    React.ComponentPropsWithoutRef<typeof Calendar>,
    "disabled"
  >
  placeholder?: string
  allowClear?: boolean
  showTimestamp?: boolean
  yearsForward?: number
  yearsBack?: number
}

export default function DatePickerField({
  label,
  description,
  fieldProps,
  labelProps,
  calendarProps,
  placeholder,
  showAsText = false,
  allowClear = false,
  showTimestamp = false,
  yearsForward = 5,
  yearsBack = 5,
  ...props
}: DatePickerFieldProps) {
  const { t } = useTranslation()
  const language = useI18nStore((s) => s.language)

  const field = useFieldContext<Date | null>()

  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

  const handleSelect = (date?: Date | null) => {
    field.handleChange(date ?? null)
  }

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation()
    field.handleChange(null)
  }

  const formatButtonLabel = () => {
    if (!field.state.value) return null

    const date = new Date(field.state.value)

    if (showTimestamp) {
      return `${formatBasicDate(date, language)} ${getTimestamp(date, language)}`
    }

    return formatBasicDate(date, language)
  }

  return (
    <Field data-invalid={isInvalid} {...fieldProps}>
      {label && (
        <FieldLabel htmlFor={field.name} {...labelProps}>
          {label}
        </FieldLabel>
      )}
      {!showAsText ? (
        <Popover>
          <ButtonGroup className="w-full">
            <PopoverTrigger asChild>
              <Button
                {...props}
                id={field.name}
                name={field.name}
                aria-invalid={isInvalid}
                variant="outline"
                className="flex-1 justify-start font-normal"
              >
                {field.state.value ? (
                  formatButtonLabel()
                ) : (
                  <span>
                    {placeholder ||
                      t("shared.form.fields.datePicker.placeholder")}
                  </span>
                )}
              </Button>
            </PopoverTrigger>
            {allowClear && field.state.value && (
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={t("shared.form.fields.datePicker.clear")}
                onClick={handleClear}
              >
                <XIcon />
              </Button>
            )}
          </ButtonGroup>
          <PopoverContent
            className={cn("w-auto p-0", showTimestamp && "p-2")}
            align="start"
          >
            <Calendar
              {...calendarProps}
              mode="single"
              selected={
                field.state.value ? new Date(field.state.value) : undefined
              }
              onDayBlur={field.handleBlur}
              onSelect={handleSelect}
              captionLayout="dropdown"
              reverseYears
              showWeekNumber
              endMonth={getYearFromNow(yearsForward)}
              startMonth={getYearFromNow(yearsBack, false)}
              required
            />
            {showTimestamp && (
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor={`${field.name}-time`}>
                    {t("shared.form.fields.datePicker.timePickerLabel")}
                  </FieldLabel>
                  <TimeInput
                    date={field.state.value}
                    onChange={(updated) => field.handleChange(updated)}
                    language={language}
                  />
                </Field>
              </FieldGroup>
            )}
          </PopoverContent>
        </Popover>
      ) : (
        <FieldValueDisplay id={field.name} isEmpty={!field.state.value}>
          {field.state.value &&
            (showTimestamp
              ? `${formatBasicDate(
                  new Date(field.state.value),
                  language,
                )} ${getTimestamp(new Date(field.state.value), language)}`
              : formatBasicDate(new Date(field.state.value), language))}
        </FieldValueDisplay>
      )}
      {description && <FieldDescription>{description}</FieldDescription>}
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  )
}
