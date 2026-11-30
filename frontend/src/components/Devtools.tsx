import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools"
import { ReactQueryDevtoolsPanel as TanStackQueryDevtoolsPanel } from "@tanstack/react-query-devtools"
import { TanStackDevtools } from "@tanstack/react-devtools"
import { FormDevtoolsPanel } from "@tanstack/react-form-devtools"

export default function Devtools() {
  return (
    <TanStackDevtools
      config={{
        position: "bottom-right"
      }}
      plugins={[
        {
          name: "Tanstack Router",
          render: <TanStackRouterDevtoolsPanel />
        },
        {
          name: "Tanstack Query",
          render: <TanStackQueryDevtoolsPanel />
        },
        {
          name: "Tanstack Form",
          render: <FormDevtoolsPanel />
        }
      ]}
    />
  )
}
