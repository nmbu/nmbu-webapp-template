import { useTranslation } from "react-i18next"

import { cn } from "#/lib/utils"
import PageHeader from "#/components/PageHeader"

export default function HomePage() {
  const { t } = useTranslation()

  return (
    <div
      className={cn("flex-1 flex flex-col px-3 pb-3 gap-3", "md:px-6 md:pb-6")}
    >
      <PageHeader
        title="shared.layouts.home.header.title"
        subtitle="shared.layouts.home.header.subtitle"
        className={cn("py-5", "md:py-10")}
      />
      <p className="max-w-2xl text-muted-foreground">
        {t("shared.layouts.home.content")}
      </p>
    </div>
  )
}
