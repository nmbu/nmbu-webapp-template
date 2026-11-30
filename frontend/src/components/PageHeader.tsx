import { cn } from "#/lib/utils"
import { useTranslation } from "react-i18next"

interface PageHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  subtitle: string
}

export default function PageHeader({
  title,
  subtitle,
  className,
  ...props
}: PageHeaderProps) {
  const { t } = useTranslation()

  return (
    <div className={cn("flex flex-col gap-2", className)} {...props}>
      <h1 className="text-3xl font-bold">{t(title)}</h1>
      <p className="text-muted-foreground">{t(subtitle)}</p>
    </div>
  )
}
