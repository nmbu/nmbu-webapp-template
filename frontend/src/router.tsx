import type { QueryClient } from "@tanstack/react-query"
import { createRouter } from "@tanstack/react-router"

import { routeTree } from "#/routeTree.gen"
import ErrorPage from "#/components/ErrorPage"
import SpinnerContainer from "#/components/SpinnerContainer"
import { Spinner } from "#/components/ui/spinner"
import { queryClient } from "#/query"

export interface RouterContext {
  queryClient: QueryClient
}

export const router = createRouter({
  routeTree,
  context: {
    queryClient,
  },
  defaultPreload: "intent",
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPreloadStaleTime: 0,
  defaultNotFoundComponent: () => <ErrorPage type="notFound" />,
  defaultPendingComponent: () => (
    <SpinnerContainer>
      <Spinner />
    </SpinnerContainer>
  ),
  defaultErrorComponent: (props) => <ErrorPage type="error" {...props} />,
})

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
  interface StaticDataRouteOption {
    bannerTags?: string[]
  }
}

export class ForbiddenPageError extends Error {
  constructor(message?: string) {
    super(message)
    this.name = "ForbiddenPageError"
  }
}
