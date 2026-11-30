import z from "zod"

export enum ThemeMode {
  System = "System",
  Light = "Light",
  Dark = "Dark"
}

export enum Theme {
  Light = "light",
  Dark = "dark"
}

export const PALETTE_KEYS = [
  "default",
  "high-contrast",
  "neon",
  "galaxy",
  "muted",
  "ocean",
  "matrix"
] as const

export const themeStateSchema = z.object({
  mode: z.enum(ThemeMode),
  lightPalette: z.enum(PALETTE_KEYS),
  darkPalette: z.enum(PALETTE_KEYS)
})

export type ThemeState = z.infer<typeof themeStateSchema>

export type Palette = ThemeState["lightPalette"] | ThemeState["darkPalette"]
