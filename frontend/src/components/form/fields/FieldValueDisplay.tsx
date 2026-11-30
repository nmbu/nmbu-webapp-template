import * as React from "react"

import { cn } from "#/lib/utils"

interface FieldValueDisplayProps {
  id: string
  isEmpty?: boolean
  multiline?: boolean
  className?: string
  children: React.ReactNode
}

export default function FieldValueDisplay({
  id,
  isEmpty = false,
  multiline = false,
  className,
  children,
}: FieldValueDisplayProps) {
  const base = cn(
    "border border-input rounded-md px-3 py-2 text-sm min-h-9",
    "flex items-center",
    isEmpty && "text-muted-foreground",
    multiline && "items-start whitespace-pre-line",
    className,
  )

  if (multiline) {
    return (
      <p id={id} className={base}>
        {children}
      </p>
    )
  }

  return (
    <div id={id} className={base}>
      <span className="truncate">{children}</span>
    </div>
  )
}
