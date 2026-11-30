import {
  createFormHook,
  createFormHookContexts,
  type AppFieldExtendedReactFormApi,
} from "@tanstack/react-form"
import { Activity } from "react"

import {
  DatePickerField,
  DiscardButton,
  DynamicComboboxField,
  EditButton,
  FormRow,
  InputField,
  PercentField,
  ResetButton,
  SubmitButton,
  SearchField,
  SelectField,
  SwitchField,
  TextareaField,
  CurrencyField,
} from "#/components/form"
import {
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet,
} from "#/components/ui/field"
import { Separator } from "#/components/ui/separator"
import { ButtonGroup } from "#/components/ui/button-group"

export const { fieldContext, formContext, useFieldContext, useFormContext } =
  createFormHookContexts()

export const { useAppForm, withForm } = createFormHook({
  fieldComponents: {
    InputField,
    TextareaField,
    SelectField,
    DynamicComboboxField,
    SwitchField,
    SearchField,
    DatePickerField,
    PercentField,
    CurrencyField,
  },
  formComponents: {
    FormRow,
    SubmitButton,
    EditButton,
    DiscardButton,
    FieldGroup,
    FieldSet,
    FieldLegend,
    FieldDescription,
    Separator,
    Activity,
    ButtonGroup,
    ResetButton,
  },
  fieldContext,
  formContext,
})

export type AppForm<T> = AppFieldExtendedReactFormApi<
  Partial<T>,
  any,
  any,
  any,
  any,
  any,
  any,
  any,
  any,
  any,
  any,
  any,
  any,
  any
>
