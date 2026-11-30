import * as React from "react"

import { Field, FieldLabel } from "#/components/ui/field"

export interface FieldProps {
  label?: string
  description?: string
  fieldProps?: React.ComponentProps<typeof Field>
  labelProps?: React.ComponentProps<typeof FieldLabel>
  showAsText?: boolean
}
