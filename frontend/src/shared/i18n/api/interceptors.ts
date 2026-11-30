import type { AxiosInstance } from "axios"

import useI18nStore from "../stores/useI18nStore"

export const setupI18nInterceptor = (api: AxiosInstance) => {
  api.interceptors.request.use(async (config) => {
    config.headers["Accept-Language"] = useI18nStore.getState().language
    return config
  })
}
