import { useTranslation } from "react-i18next"
import { Link } from "@tanstack/react-router"
import { HomeIcon, PanelsTopLeft } from "lucide-react"

import {
  Sidebar as AppSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "#/components/ui/sidebar"
import { Route as HomeRoute } from "#/routes/index"

import MenuLink from "./MenuLink"
import { AccountDropdown } from "#/shared/auth"

export default function Sidebar() {
  const { t } = useTranslation()
  const isTestEnv = window.APP_ENV === "test"

  return (
    <AppSidebar>
      <SidebarHeader className="border-b h-12">
        <Link to={HomeRoute.to} className="h-full flex gap-2 justify-between">
          <div className="h-full aspect-square fill-sidebar-foreground">
            <PanelsTopLeft className="size-full p-1" />
          </div>
          <h1 className="flex-1 text-xl font-semibold text-center">
            {t("shared.layouts.sidebar.title")}
          </h1>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup className="pb-0 pt-2">
          <SidebarGroupContent>
            <SidebarMenuButton asChild>
              <MenuLink
                to={HomeRoute.to}
                label={t("shared.layouts.sidebar.home.label")}
                icon={<HomeIcon />}
              />
            </SidebarMenuButton>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t divide-y p-0 gap-0">
        {isTestEnv && (
          <div className="p-2 text-center text-xs font-semibold bg-accent text-accent-foreground">
            {t("shared.layouts.sidebar.testEnvBanner")}
          </div>
        )}
        <SidebarMenu className="p-2">
          <SidebarMenuItem>
            <AccountDropdown />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </AppSidebar>
  )
}
