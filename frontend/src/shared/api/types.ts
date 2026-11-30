import i18n from "../i18n/lib/i18n"

type ApiErrorType = "NETWORK" | "HTTP" | "VALIDATION" | "UNKNOWN" | "FORBIDDEN"

export class ApiError extends Error {
  type: ApiErrorType
  status?: number
  cause?: unknown
  messageKey: string

  constructor(opts: {
    messageKey: string
    type: ApiErrorType
    status?: number
    cause?: unknown
  }) {
    super(i18n.t(opts.messageKey))
    this.name = "ApiError"
    this.messageKey = opts.messageKey
    this.type = opts.type
    this.status = opts.status
    this.cause = opts.cause
  }
}
