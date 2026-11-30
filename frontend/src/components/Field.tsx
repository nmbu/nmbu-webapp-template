import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "#/lib/utils"

const fieldVariants = cva("flex gap-2 gap-y-0.5 flex-wrap", {
  variants: {
    orientation: {
      horizontal: "flex-row items-center",
      vertical: "flex-col items-start",
    },
    size: {
      xs: "text-xs",
      sm: "text-sm",
      default: "text-base",
    },
  },
  defaultVariants: {
    orientation: "horizontal",
    size: "default",
  },
})

interface FieldProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof fieldVariants> {
  label: string
  value: React.ReactNode
  valueClassName?: string
}

export default function Field({
  label,
  value,
  className,
  size,
  orientation,
  valueClassName,
  ...props
}: FieldProps) {
  return (
    <div
      className={cn(
        fieldVariants({
          size,
          orientation,
          className: cn("min-w-0 flex items-center", className),
        }),
      )}
      {...props}
    >
      <span className="font-semibold text-muted-foreground whitespace-nowrap shrink-0">
        {label}:
      </span>
      <span
        className={cn(
          "min-w-0 truncate flex gap-2 items-center",
          valueClassName,
        )}
      >
        {value}
      </span>
    </div>
  )
}
