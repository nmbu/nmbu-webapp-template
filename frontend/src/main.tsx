import * as React from "react"
import ReactDOM from "react-dom/client"
import { RouterProvider } from "@tanstack/react-router"
import { QueryClientProvider } from "@tanstack/react-query"

import { i18nBootstrap } from "#/shared/i18n"
import { router } from "#/router"
import { queryClient } from "#/query"
import { themeBootstrap } from "#/shared/theme"

import "#/styles.css"

await i18nBootstrap()
themeBootstrap()

const rootElement = document.getElementById("root")!
if (rootElement && !rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </React.StrictMode>,
  )
}
