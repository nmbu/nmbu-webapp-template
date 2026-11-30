import axios from "axios"

import { msal, setupAuthInterceptor} from "#/shared/auth"
import { setupI18nInterceptor } from "#/shared/i18n"

const api = axios.create({
  timeout: 30_000
})

setupAuthInterceptor(api, msal.loginRequest.scopes)

setupI18nInterceptor(api)

export default api
