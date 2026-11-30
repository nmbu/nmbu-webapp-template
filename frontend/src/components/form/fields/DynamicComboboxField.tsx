import * as React from "react"
import { useTranslation } from "react-i18next"
import {
  useQuery,
  type QueryKey,
  type UseQueryOptions,
} from "@tanstack/react-query"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "#/components/ui/field"
import { useFieldContext } from "#/hooks/form"
import { useDebounce } from "#/hooks/useDebounce"
import { Spinner } from "#/components/ui/spinner"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "#/components/ui/combobox"
import type { ApiError } from "#/shared/api"
import SpinnerContainer from "#/components/SpinnerContainer"
import { Badge } from "#/components/ui/badge"

import type { FieldProps } from "../types"
import FieldValueDisplay from "./FieldValueDisplay"

type StaticQueryProps<TItem> = {
  queryOptions: UseQueryOptions<TItem[], ApiError, TItem[], QueryKey>
}

type ServerQueryProps<TItem> = {
  queryOptions: (
    search: string,
  ) => UseQueryOptions<TItem[], ApiError, TItem[], QueryKey>
}

type DynamicComboboxFieldProps<TItem> = FieldProps &
  Omit<
    React.ComponentProps<typeof Combobox<TItem>>,
    | "items"
    | "value"
    | "onValueChange"
    | "itemToStringValue"
    | "itemToStringLabel"
    | "filter"
    | "onInputValueChange"
  > &
  (StaticQueryProps<TItem> | ServerQueryProps<TItem>) & {
    enableQuery: boolean
    itemToLabel: (item: TItem) => string
    itemToCode?: (item: TItem) => string
    itemToKey: (item: TItem) => string | number
    itemToTag?: (item: TItem) => string | undefined
    placeholder?: string
  }

export default function DynamicComboboxField<TItem>({
  label,
  description,
  fieldProps,
  labelProps,
  queryOptions,
  enableQuery,
  itemToLabel,
  itemToCode,
  itemToKey,
  itemToTag,
  placeholder,
  disabled,
  showAsText = false,
  ...props
}: DynamicComboboxFieldProps<TItem>) {
  const { t } = useTranslation()
  const field = useFieldContext<TItem | null>()
  const [searchInput, setSearchInput] = React.useState("")
  const debouncedSearch = useDebounce(searchInput, 300)

  const isServerSearch = typeof queryOptions === "function"
  const isQueryEnabled =
    enableQuery && (isServerSearch ? true : (queryOptions?.enabled ?? true))

  const effectiveOptions = React.useMemo(
    () =>
      isServerSearch ? queryOptions(debouncedSearch.trim()) : queryOptions!,
    [queryOptions, debouncedSearch, isServerSearch],
  )

  const { data, isLoading, isError } = useQuery({
    ...effectiveOptions,
    enabled: isQueryEnabled,
  })

  const items = React.useMemo(() => data ?? [], [data])
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
  const isInputDisabled = disabled || isError || (!isServerSearch && isLoading)

  const selectedItem = React.useMemo(() => {
    if (!field.state.value) return null
    if (!isQueryEnabled || items.length === 0) return field.state.value

    const valueKey =
      typeof field.state.value === "object"
        ? itemToKey(field.state.value)
        : (field.state.value as string | number)

    return (
      items.find((item) => itemToKey(item) === valueKey) ?? field.state.value
    )
  }, [field.state.value, items, itemToKey, isQueryEnabled])

  return (
    <Field data-invalid={isInvalid} {...fieldProps}>
      {label && (
        <FieldLabel htmlFor={field.name} {...labelProps}>
          {label}
        </FieldLabel>
      )}
      {!showAsText ? (
        <Combobox<TItem>
          {...props}
          items={items}
          value={selectedItem}
          itemToStringLabel={
            itemToCode
              ? (item) => `${itemToCode(item)} ${itemToLabel(item)}`
              : itemToLabel
          }
          aria-invalid={isInvalid}
          onValueChange={(item) => field.handleChange(item ?? null)}
          disabled={isInputDisabled}
          filter={isServerSearch ? null : undefined}
          onInputValueChange={
            isServerSearch ? (val) => setSearchInput(val.trimEnd()) : undefined
          }
        >
          <ComboboxInput
            id={field.name}
            placeholder={placeholder}
            onBlur={field.handleBlur}
            disabled={isInputDisabled}
            showClear={!disabled && !!selectedItem}
          />
          <ComboboxContent>
            {isServerSearch && isLoading ? (
              <SpinnerContainer className="p-2.5">
                <Spinner />
              </SpinnerContainer>
            ) : (
              <>
                <ComboboxEmpty>
                  {isServerSearch && !debouncedSearch
                    ? t("shared.form.fields.dynamicCombobox.search")
                    : t("shared.form.fields.dynamicCombobox.empty")}
                </ComboboxEmpty>
                <ComboboxList>
                  {(item) => (
                    <ComboboxItem key={itemToKey(item)} value={item}>
                      {itemToCode ? (
                        <>
                          <Badge
                            variant="secondary"
                            className="font-mono tabular-nums border border-border"
                          >
                            {itemToCode(item)}
                          </Badge>
                          <span className="truncate">{itemToLabel(item)}</span>
                        </>
                      ) : (
                        itemToLabel(item)
                      )}
                      {itemToTag?.(item) && (
                        <Badge variant="outline" className="ml-auto shrink-0">
                          {itemToTag(item)}
                        </Badge>
                      )}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </>
            )}
          </ComboboxContent>
        </Combobox>
      ) : (
        <FieldValueDisplay id={field.name} isEmpty={!selectedItem}>
          {selectedItem &&
            (itemToCode ? (
              <>
                <Badge
                  variant="secondary"
                  className="font-mono tabular-nums border border-border mr-2"
                >
                  {itemToCode(selectedItem)}
                </Badge>
                <span className="truncate">{itemToLabel(selectedItem)}</span>
              </>
            ) : (
              itemToLabel(selectedItem)
            ))}
        </FieldValueDisplay>
      )}
      {description && <FieldDescription>{description}</FieldDescription>}
      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  )
}
