import { HeadContent, Outlet, createRootRouteWithContext } from "@tanstack/react-router"
import { HomeIcon } from "lucide-react"

import Devtools from "#/components/Devtools"
import { TooltipProvider } from "#/components/ui/tooltip"
import { Sidebar, SidebarProvider } from "#/shared/sidebar"
import Header from "#/components/Header"
import { Toaster } from "#/components/ui/sonner"
import type { RouterContext } from "#/router"
import { ThemeProvider } from "#/shared/theme"
import { i18n, I18nProvider } from "#/shared/i18n"

export const Route = createRootRouteWithContext<RouterContext>()({
  head: () => ({
    meta: [
      { title: i18n.t("shared.routes.home.title") },
      {
        name: "description",
        content: i18n.t("shared.routes.home.description"),
      },
    ],
  }),
  component: RouteComponent,
  loader: () => {
    return {
      breadcrumb: {
        label: "shared.routes.home.breadcrumb",
        icon: HomeIcon,
      },
    }
  },
})

function RouteLayout() {
  return (
    <>
      <HeadContent />
      <I18nProvider>
        <ThemeProvider>
          <TooltipProvider>
            <SidebarProvider>
              <Sidebar />
              <main className="flex flex-col overflow-x-hidden overflow-y-auto w-full">
                <Header />
                <Outlet />
              </main>
            </SidebarProvider>
          </TooltipProvider>
          <Toaster />
        </ThemeProvider>
      </I18nProvider>
      <Devtools />
    </>
  )
}

function RouteComponent() {
  return <RouteLayout />
}
