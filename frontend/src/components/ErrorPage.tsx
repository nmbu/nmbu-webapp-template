import * as React from "react"
import { useTranslation } from "react-i18next"
import { useQueryErrorResetBoundary } from "@tanstack/react-query"
import { useRouter, type ErrorComponentProps } from "@tanstack/react-router"

import { Button } from "#/components/ui/button"
import { ApiError } from "#/shared/api"
import { Separator } from "#/components/ui/separator"
import { ForbiddenPageError } from "#/router"

type ErrorPageProps =
  | (ErrorComponentProps & {
      type: "error"
      forbiddenMessageKey?: string
    })
  | {
      type: "notFound"
      messageKey?: string
    }

export default function ErrorPage(props: ErrorPageProps) {
  const { t } = useTranslation()

  function BasicErrorPage({
    code,
    messageKey,
  }: {
    code: string
    messageKey: string
  }) {
    return (
      <div className="flex-1 flex justify-center items-center p-2">
        <div className="flex gap-2 items-center flex-wrap">
          <h1 className="font-semibold">{code}</h1>
          <Separator orientation="vertical" className="h-8" />
          <h2>{t(messageKey)}</h2>
        </div>
      </div>
    )
  }

  if (props.type === "notFound")
    return (
      <BasicErrorPage
        code="404"
        messageKey={props.messageKey ?? "pages.notFound.message"}
      />
    )

  if (
    (props.error instanceof ApiError && props.error.type === "FORBIDDEN") ||
    props.error instanceof ForbiddenPageError
  )
    return (
      <BasicErrorPage
        code="403"
        messageKey={props.forbiddenMessageKey ?? "pages.forbidden.message"}
      />
    )

  const router = useRouter()
  const queryErrorResetBoundary = useQueryErrorResetBoundary()

  React.useEffect(() => {
    queryErrorResetBoundary.reset()
  }, [queryErrorResetBoundary])

  const errorMessage =
    props.error instanceof Error ? props.error.message : "common.errors.unknown"

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-2 p-4 text-center">
      <p className="font-semibold text-destructive">{t(errorMessage)}</p>
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          props.reset()
          router.invalidate()
        }}
        className="border-destructive"
      >
        {t("shared.common.actions.retry")}
      </Button>
    </div>
  )
}
