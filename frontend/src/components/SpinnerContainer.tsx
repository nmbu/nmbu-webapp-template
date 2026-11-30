import { cn } from "#/lib/utils"

interface SpinnerContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export default function SpinnerContainer({
  className,
  children,
  ...props
}: SpinnerContainerProps) {
  return (
    <div
      className={cn("flex-1 flex justify-center items-center p-4", className)}
      {...props}
    >
      {children}
    </div>
  )
}
