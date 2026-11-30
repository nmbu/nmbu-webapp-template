import z from "zod"

export const LANGUAGE_KEYS = ["en", "nb", "nn"] as const

export const i18nStateSchema = z.object({
  language: z.enum(LANGUAGE_KEYS)
})

export type I18nState = z.infer<typeof i18nStateSchema>

export type Language = I18nState["language"]
