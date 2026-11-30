import * as React from "react"
import { SearchIcon, XIcon } from "lucide-react"
import { useTranslation } from "react-i18next"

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
  InputGroupButton,
  InputGroupInput,
} from "#/components/ui/input-group"
import TooltipWrapper from "#/components/TooltipWrapper"

import type { FieldProps } from "../types"

interface SearchFieldProps
  extends FieldProps, React.ComponentPropsWithoutRef<typeof Input> {
  onSearch: () => void
}

export default function SearchField({
  label,
  description,
  fieldProps,
  labelProps,
  onSearch,
  ...props
}: SearchFieldProps) {
  const { t } = useTranslation()

  const field = useFieldContext<string | null>()

  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid

  return (
    <Field data-invalid={isInvalid} {...fieldProps}>
      {label && (
        <FieldLabel htmlFor={field.name} {...labelProps}>
          {label}
        </FieldLabel>
      )}
      <InputGroup>
        <InputGroupInput
          id={field.name}
          name={field.name}
          onBlur={field.handleBlur}
          value={field.state.value ?? ""}
          onChange={(e) => field.setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSearch()}
          aria-invalid={isInvalid}
          autoComplete="off"
          {...props}
        />
        <InputGroupAddon align="inline-end" className="gap-1">
          {field.state.value && (
            <TooltipWrapper value={t("shared.form.fields.search.clear")}>
              <InputGroupButton
                size="icon-xs"
                onClick={() => {
                  field.setValue("")
                  onSearch()
                }}
                aria-label={t("shared.form.fields.search.clear")}
                className="p-0"
              >
                <XIcon />
                <span className="sr-only">
                  {t("shared.form.fields.search.clear")}
                </span>
              </InputGroupButton>
            </TooltipWrapper>
          )}
          <TooltipWrapper value={t("shared.form.fields.search.search")}>
            <InputGroupButton
              size="icon-xs"
              onClick={onSearch}
              aria-label={t("shared.form.fields.search.search")}
            >
              <SearchIcon />
              <span className="sr-only">
                {t("shared.form.fields.search.search")}
              </span>
            </InputGroupButton>
          </TooltipWrapper>
        </InputGroupAddon>
      </InputGroup>
      {description && <FieldDescription>{description}</FieldDescription>}
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  )
}
