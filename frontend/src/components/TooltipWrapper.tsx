import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "#/components/ui/tooltip"
import { cn } from "#/lib/utils.ts"

interface TooltipWrapperProps {
  value?: React.ReactNode
  contentProps?: React.ComponentPropsWithoutRef<typeof TooltipContent>
  children: React.ReactNode
}

export default function TooltipWrapper({
  value,
  contentProps,
  children,
}: TooltipWrapperProps) {
  return value ? (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent
        {...contentProps}
        className={cn("z-9999", contentProps?.className)}
      >
        <pre>{value}</pre>
      </TooltipContent>
    </Tooltip>
  ) : (
    children
  )
}
