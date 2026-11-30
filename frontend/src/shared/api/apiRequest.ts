import { notFound } from "@tanstack/react-router"
import { AxiosError, type AxiosInstance, type AxiosResponse } from "axios"
import { z, ZodError, type _ZodType } from "zod"

import { ApiError } from "./types"
import api from "./api"

interface ApiRequestWithSchema<S extends _ZodType, R = z.infer<S>> {
  fn: (api: AxiosInstance) => Promise<AxiosResponse>
  schema: S
  select?: (data: z.infer<S>) => R
  throwNotFound?: boolean
  nullableNotFound?: boolean
  api?: AxiosInstance
}

interface ApiRequestWithoutSchema {
  fn: (api: AxiosInstance) => Promise<AxiosResponse>
  schema?: undefined
  select?: undefined
  throwNotFound?: boolean
  nullableNotFound?: boolean
  api?: AxiosInstance
}

function apiRequest<S extends _ZodType, R = z.infer<S>>(
  props: ApiRequestWithSchema<S, R> & { nullableNotFound: true }
): Promise<R | null>

function apiRequest<S extends _ZodType, R = z.infer<S>>(
  props: ApiRequestWithSchema<S, R>
): Promise<R>

function apiRequest(
  props: ApiRequestWithoutSchema & { nullableNotFound: true }
): Promise<unknown>

function apiRequest(props: ApiRequestWithoutSchema): Promise<unknown>

async function apiRequest<S extends _ZodType, R = z.infer<S>>(
  props: ApiRequestWithSchema<S, R> | ApiRequestWithoutSchema
): Promise<unknown> {
  try {
    const res = await props.fn(props.api ?? api)

    if ("schema" in props && props.schema) {
      const parsed = await props.schema.parseAsync(res.data)
      return props.select ? props.select(parsed) : parsed
    }

    return res.data
  } catch (err) {
    if (err instanceof ZodError) {
      throw new ApiError({
        type: "VALIDATION",
        messageKey: "shared.api.errors.invalidResponse",
        cause: err
      })
    }

    if (err instanceof AxiosError) {
      if (!err.response) {
        throw new ApiError({
          type: "NETWORK",
          messageKey: "shared.api.errors.network",
          cause: err
        })
      }

      if (err.response.status === 404) {
        if (props.throwNotFound) {
          throw notFound()
        }

        if (props.nullableNotFound) {
          return null
        }

        throw new ApiError({
          type: "HTTP",
          status: 404,
          messageKey: "shared.api.errors.notFound",
          cause: err
        })
      }

      if (err.response.status === 403) {
        throw new ApiError({
          type: "FORBIDDEN",
          status: 403,
          messageKey: "shared.api.errors.forbidden",
          cause: err
        })
      }

      if (err.response.status === 400 && err.response.data?.errors) {
        throw new ApiError({
          type: "VALIDATION",
          status: 400,
          messageKey: "shared.api.errors.validation",
          cause: err
        })
      }

      if (err.response.status === 409) {
        throw new ApiError({
          type: "VALIDATION",
          status: 409,
          messageKey: "shared.api.errors.duplicate",
          cause: err
        })
      }

      throw new ApiError({
        type: "HTTP",
        status: err.response.status,
        messageKey:
          err.response.status >= 500
            ? "shared.api.errors.serverError"
            : "shared.api.errors.requestFailed",
        cause: err
      })
    }

    throw new ApiError({
      type: "UNKNOWN",
      messageKey: "shared.api.errors.unexpectedError",
      cause: err
    })
  }
}

export default apiRequest
