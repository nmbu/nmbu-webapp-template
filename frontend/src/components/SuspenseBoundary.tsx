import * as React from "react"
import { ErrorBoundary } from "react-error-boundary"
import { QueryErrorResetBoundary } from "@tanstack/react-query"

import SpinnerContainer from "#/components/SpinnerContainer"
import { Spinner } from "#/components/ui/spinner"
import ErrorPage from "#/components/ErrorPage"

interface SuspenseBoundaryProps {
  children: React.ReactNode
}

export default function SuspenseBoundary({ children }: SuspenseBoundaryProps) {
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <ErrorBoundary
          onReset={reset}
          FallbackComponent={({ error, resetErrorBoundary }) => (
            <ErrorPage
              type="error"
              error={
                error instanceof Error ? error : new Error("Unknown error")
              }
              reset={resetErrorBoundary}
            />
          )}
        >
          <React.Suspense
            fallback={
              <SpinnerContainer>
                <Spinner />
              </SpinnerContainer>
            }
          >
            {children}
          </React.Suspense>
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  )
}
