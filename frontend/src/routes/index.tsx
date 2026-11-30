import { createFileRoute } from "@tanstack/react-router"

import { HomePage } from "#/components/home"
import { i18n } from "#/shared/i18n"

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: i18n.t("shared.routes.home.title") },
      { name: "description", content: i18n.t("shared.routes.home.description") },
    ],
  }),
  component: HomePage,
})
