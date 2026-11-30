import * as React from "react"
import { AlertCircleIcon, type LucideIcon } from "lucide-react"

import { Button } from "#/components/ui/button"
import { Spinner } from "#/components/ui/spinner"
import { cn } from "#/lib/utils"

type Status = "visible" | "loading" | "error" | "disabled"

interface ActionButtonBaseProps extends Pick<
  React.ComponentProps<typeof Button>,
  "size" | "className" | "type" | "onClick"
> {
  status?: Status
  variant?: Extract<
    React.ComponentProps<typeof Button>["variant"],
    "default" | "secondary" | "destructive" | "outline" | "ghost"
  >
}

interface ActionButtonBasicProps extends ActionButtonBaseProps {
  kind: "button"
  icon?: LucideIcon
  screenReaderLabel?: never
  title: string
  description?: string
}

interface ActionButtonIconProps extends ActionButtonBaseProps {
  kind: "icon"
  icon: LucideIcon
  screenReaderLabel: string
  title?: never
  description?: never
}

export type ActionButtonProps = ActionButtonBasicProps | ActionButtonIconProps

export function ActionButton(props: ActionButtonProps) {
  const getIcon = (status: Status, icon: LucideIcon): LucideIcon => {
    switch (status) {
      case "loading":
        return Spinner as unknown as LucideIcon
      case "error":
        return AlertCircleIcon
      default:
        return icon
    }
  }

  if (props.kind === "icon") {
    const {
      icon: BaseIcon,
      status = "visible",
      screenReaderLabel,
      onClick,
      variant = "default",
      size = "icon",
      className,
    } = props

    const ResolvedIcon = getIcon(status, BaseIcon)

    return (
      <Button
        variant={variant}
        size={size}
        onClick={onClick}
        disabled={status === "loading" || status === "disabled"}
        aria-label={screenReaderLabel}
        className={cn(
          className,
          status === "loading" && "animate-pulse disabled:opacity-100",
        )}
      >
        <span className="sr-only">{screenReaderLabel}</span>
        <ResolvedIcon className="size-4" />
      </Button>
    )
  }

  const {
    icon: BaseIcon,
    status = "visible",
    title,
    description,
    onClick,
    variant = "default",
    size,
    className,
  } = props

  const ResolvedIcon = BaseIcon ? getIcon(status, BaseIcon) : null

  return (
    <Button
      variant={variant}
      size={size}
      onClick={onClick}
      disabled={status === "loading" || status === "disabled"}
      className={cn(
        "h-fit px-4 whitespace-normal overflow-hidden",
        ResolvedIcon
          ? "grid grid-cols-[auto_1fr] items-center"
          : "flex justify-start",
        description && "gap-4",
        className,
        status === "loading" && "animate-pulse disabled:opacity-100",
      )}
    >
      {ResolvedIcon && <ResolvedIcon className="size-4" />}
      {description ? (
        <div className="flex flex-col text-left">
          <span className="text-sm">{title}</span>
          <span
            className={cn(
              "text-xs text-muted-foreground",
              variant === "default" && "text-primary-muted-foreground",
              variant === "secondary" && "text-secondary-muted-foreground",
              variant === "destructive" && "text-destructive-muted-foreground",
            )}
          >
            {description}
          </span>
        </div>
      ) : (
        <span className="text-sm">{title}</span>
      )}
    </Button>
  )
}
