import type { ApprovedOrder, ProductTemplate } from '../types'
import { ORNAMENT_LAYOUT, getNameFontSizeRatio } from '../data/ornamentLayout'

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = reject
    image.src = src
  })
}

export async function renderPrintCanvas(order: ApprovedOrder, template: ProductTemplate) {
  const canvas = document.createElement('canvas')
  canvas.width = template.printDimensions.width
  canvas.height = template.printDimensions.height
  const context = canvas.getContext('2d')
  if (!context || !order.imageDataUrl) throw new Error('Unable to render this design.')
  const size = canvas.width
  const image = await loadImage(order.imageDataUrl)

  if ('fonts' in document) {
    await Promise.all([
      document.fonts.load(`${ORNAMENT_LAYOUT.name.fontWeight} 120px "${ORNAMENT_LAYOUT.name.fontFamily}"`),
      document.fonts.load(`${ORNAMENT_LAYOUT.year.fontWeight} 60px "${ORNAMENT_LAYOUT.year.fontFamily}"`),
    ])
  }

  context.save()
  context.beginPath()
  context.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2)
  context.clip()
  const baseScale = Math.max(size / image.width, size / image.height)
  const drawWidth = image.width * baseScale * order.zoom
  const drawHeight = image.height * baseScale * order.zoom
  const offsetX = order.imagePosition.x * size * ORNAMENT_LAYOUT.imageOffsetRatio
  const offsetY = order.imagePosition.y * size * ORNAMENT_LAYOUT.imageOffsetRatio
  context.drawImage(image, size / 2 - drawWidth / 2 + offsetX, size / 2 - drawHeight / 2 + offsetY, drawWidth, drawHeight)

  const gradient = context.createLinearGradient(0, size * ORNAMENT_LAYOUT.shadeStartRatio, 0, size)
  gradient.addColorStop(0, 'rgba(10, 28, 24, 0)')
  gradient.addColorStop(1, `rgba(10, 28, 24, ${ORNAMENT_LAYOUT.shadeDarkAlpha})`)
  context.fillStyle = gradient
  context.fillRect(0, 0, size, size)

  const highlight = context.createRadialGradient(size * 0.28, size * 0.18, 0, size * 0.28, size * 0.18, size * 0.25)
  highlight.addColorStop(0, 'rgba(255, 255, 255, 0.22)')
  highlight.addColorStop(1, 'rgba(255, 255, 255, 0)')
  context.fillStyle = highlight
  context.fillRect(0, 0, size, size)

  context.textAlign = 'center'
  context.textBaseline = 'bottom'
  context.fillStyle = '#fffaf1'
  context.shadowColor = 'rgba(0,0,0,.35)'
  context.shadowOffsetY = size * ORNAMENT_LAYOUT.shadowOffsetYRatio
  context.shadowBlur = size * ORNAMENT_LAYOUT.shadowBlurRatio

  const nameFontSize = size * getNameFontSizeRatio(order.name)
  context.font = `${ORNAMENT_LAYOUT.name.fontWeight} ${nameFontSize}px "${ORNAMENT_LAYOUT.name.fontFamily}", Georgia, serif`
  context.fillText(order.name, size / 2, size * (1 - ORNAMENT_LAYOUT.name.bottomRatio), size * ORNAMENT_LAYOUT.name.maxWidthRatio)

  context.font = `${ORNAMENT_LAYOUT.year.fontWeight} ${size * ORNAMENT_LAYOUT.year.fontSizeRatio}px "${ORNAMENT_LAYOUT.year.fontFamily}", Arial, sans-serif`
  context.letterSpacing = `${size * ORNAMENT_LAYOUT.year.letterSpacingRatio}px`
  context.fillText(order.year, size / 2, size * (1 - ORNAMENT_LAYOUT.year.bottomRatio))
  context.restore()
  return canvas
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export async function downloadPrintPng(order: ApprovedOrder, template: ProductTemplate) {
  const canvas = await renderPrintCanvas(order, template)
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))
  if (!blob) throw new Error('Could not create the PNG.')
  downloadBlob(blob, `${order.customizationId}-print.png`)
}

export function downloadOrderJson(order: ApprovedOrder) {
  const payload = {
    customizationId: order.customizationId,
    productTemplateId: order.productTemplateId,
    name: order.name,
    year: order.year,
    imagePosition: order.imagePosition,
    zoom: order.zoom,
    creationDate: order.createdAt,
  }
  downloadBlob(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }), `${order.customizationId}-order.json`)
}
