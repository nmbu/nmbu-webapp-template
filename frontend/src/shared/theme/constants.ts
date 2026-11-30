import { Theme, type Palette } from "./types"

export const PALETTE_MODES = {
  default: [Theme.Light, Theme.Dark],
  "high-contrast": [Theme.Light, Theme.Dark],
  neon: [Theme.Dark],
  galaxy: [Theme.Dark],
  muted: [Theme.Dark],
  ocean: [Theme.Light],
  matrix: [Theme.Dark]
} as const satisfies Record<Palette, Theme[]>

export const PRIMARY_PALETTES: readonly Palette[] = [
  "default",
  "high-contrast",
  "ocean",
  "muted"
] as const
