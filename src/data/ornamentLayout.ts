export const ORNAMENT_LAYOUT = {
  imageOffsetRatio: 0.3,
  shadeStartRatio: 0.42,
  shadeDarkAlpha: 0.78,
  shadowOffsetYRatio: 0.0054,
  shadowBlurRatio: 0.0216,
  name: {
    baseFontSizeRatio: 0.119,
    bottomRatio: 0.176,
    maxWidthRatio: 0.76,
    averageGlyphWidthRatio: 0.62,
    fontWeight: 700,
    fontFamily: 'Playfair Display',
  },
  year: {
    fontSizeRatio: 0.049,
    bottomRatio: 0.113,
    fontWeight: 600,
    fontFamily: 'DM Sans',
    letterSpacingRatio: 0.012,
  },
} as const

export function getNameFontSizeRatio(name: string) {
  const characterCount = Math.max(1, name.trim().length)
  const fitRatio = ORNAMENT_LAYOUT.name.maxWidthRatio
    / (characterCount * ORNAMENT_LAYOUT.name.averageGlyphWidthRatio)
  return Math.min(ORNAMENT_LAYOUT.name.baseFontSizeRatio, fitRatio)
}

export function mayBeLowResolution(
  width: number | null | undefined,
  height: number | null | undefined,
  zoom: number,
  targetSize: number,
) {
  if (!width || !height) return false
  return Math.min(width, height) / zoom < targetSize
}
