import * as React from "react"
import { useTranslation } from "react-i18next"
import { isMatch, Link, useMatches, useRouter } from "@tanstack/react-router"

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "#/components/ui/breadcrumb"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu"
import TooltipWrapper from "#/components/TooltipWrapper"
import { Home } from "lucide-react"

export default function Breadcrumbs() {
  const { t } = useTranslation()
  const matches = useMatches()
  const router = useRouter()

  const breadcrumbs = matches
    .filter((match) => isMatch(match, "loaderData.breadcrumb"))
    .map((match) => ({
      fullPath: match.fullPath as
        | (typeof matches)[number]["fullPath"]
        | undefined,
      item: match.loaderData!.breadcrumb,
    }))

  if (router.hasNotFoundMatch()) {
    breadcrumbs.push({
      fullPath: undefined,
      item: {
        label: "shared.routes.notFound.breadcrumbs",
        icon: Home,
      },
    })
  }

  if (breadcrumbs.length === 0) {
    return <Breadcrumb className="flex-1" />
  }

  const current = breadcrumbs[breadcrumbs.length - 1]
  const parents = breadcrumbs.slice(0, -1)

  const firstParent = parents[0]
  const lastParent =
    parents.length > 1 ? parents[parents.length - 1] : undefined
  const middleParents = parents.length > 2 ? parents.slice(1, -1) : []

  return (
    <Breadcrumb className="flex-1 overflow-hidden">
      <BreadcrumbList className="flex-nowrap">
        {firstParent && (
          <>
            <BreadcrumbItem className="max-md:hidden">
              <TooltipWrapper value={t(firstParent.item.label)}>
                <BreadcrumbLink asChild>
                  <Link from={firstParent.fullPath}>
                    {"icon" in firstParent.item ? (
                      <>
                        {React.createElement(firstParent.item.icon, {
                          className: "size-4",
                        })}
                        <span className="sr-only">
                          {t(firstParent.item.label)}
                        </span>
                      </>
                    ) : (
                      t(firstParent.item)
                    )}
                  </Link>
                </BreadcrumbLink>
              </TooltipWrapper>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="max-md:hidden" />
          </>
        )}
        {middleParents.length > 0 && (
          <>
            <BreadcrumbItem className="max-md:hidden">
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1">
                  <BreadcrumbEllipsis className="size-4" />
                  <span className="sr-only">
                    {t("shared.layouts.header.breadcrumbs.toggleMenu")}
                  </span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {middleParents.map((parent) => (
                    <DropdownMenuItem key={parent.fullPath} asChild>
                      <Link from={parent.fullPath}>{t(parent.item.label)}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="max-md:hidden" />
          </>
        )}
        {lastParent && (
          <>
            <BreadcrumbItem className="max-md:hidden">
              <BreadcrumbLink asChild>
                <Link from={lastParent.fullPath}>
                  {t(lastParent.item.label)}
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="max-md:hidden" />
          </>
        )}
        {current && (
          <TooltipWrapper value={t(current.item.label)}>
            <BreadcrumbItem className="truncate">
              <BreadcrumbPage className="font-semibold truncate">
                {t(current.item.label)}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </TooltipWrapper>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
