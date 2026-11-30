import { QueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import ToastText from "#/components/ToastText"

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      gcTime: 1 * 60 * 1_000, // 1 minute
    },
    mutations: {
      onSuccess: (_data, _variables, _context, mutation) => {
        if (mutation.meta?.invalidateQueries) {
          const queries = mutation.meta.invalidateQueries as string[][]
          queries.forEach((queryKey) => {
            queryClient.invalidateQueries({ queryKey })
          })
        }
      },
      onSettled: (_data, error, _variables, _context, mutation) => {
        if (error) {
          if (mutation.meta?.errorMessage) {
            toast.error(
              <ToastText message={mutation.meta.errorMessage as string} />,
            )
          }
          return
        }

        if (mutation.meta?.successMessage) {
          toast.success(
            <ToastText message={mutation.meta.successMessage as string} />,
          )
        }
      },
    },
  },
})

declare module "@tanstack/react-query" {
  interface Register {
    queryMeta: {
      isLanguageSpecific: boolean
      successMessage?: string
      errorMessage?: string
      invalidateQueries?: string[]
    }
  }
}
