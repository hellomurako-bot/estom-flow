import type { CSSProperties } from 'react'
import { ORNAMENT_LAYOUT, getNameFontSizeRatio } from '../data/ornamentLayout'
import type { CustomizationState } from '../types'

interface OrnamentPreviewProps {
  customization: CustomizationState
  interactive?: boolean
  onPositionChange?: (x: number, y: number) => void
  compact?: boolean
}

const clamp = (value: number) => Math.min(1, Math.max(-1, value))

export function OrnamentPreview({ customization, interactive, onPositionChange, compact }: OrnamentPreviewProps) {
  const layoutStyle = {
    '--name-font-size': `${getNameFontSizeRatio(customization.name || 'Your name') * 100}cqi`,
    '--name-bottom': `${ORNAMENT_LAYOUT.name.bottomRatio * 100}%`,
    '--year-font-size': `${ORNAMENT_LAYOUT.year.fontSizeRatio * 100}cqi`,
    '--year-bottom': `${ORNAMENT_LAYOUT.year.bottomRatio * 100}%`,
    '--year-letter-spacing': `${ORNAMENT_LAYOUT.year.letterSpacingRatio * 100}cqi`,
    '--copy-max-width': `${ORNAMENT_LAYOUT.name.maxWidthRatio * 100}%`,
  } as CSSProperties
  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !customization.imageDataUrl || !onPositionChange) return
    event.currentTarget.setPointerCapture(event.pointerId)
    const startX = event.clientX
    const startY = event.clientY
    const initial = customization.imagePosition
    const rect = event.currentTarget.getBoundingClientRect()
    const move = (moveEvent: PointerEvent) => {
      const sensitivity = 2.2 / rect.width
      onPositionChange(
        clamp(initial.x + (moveEvent.clientX - startX) * sensitivity),
        clamp(initial.y + (moveEvent.clientY - startY) * sensitivity),
      )
    }
    const finish = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', finish)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', finish)
  }

  return (
    <div className={`ornament-scene${compact ? ' compact' : ''}`}>
      <div className="ornament-string" aria-hidden="true" />
      <div className="ornament-cap" aria-hidden="true"><span /></div>
      <div
        className={`ornament${interactive ? ' draggable' : ''}`}
        style={layoutStyle}
        onPointerDown={handlePointerDown}
        role={interactive ? 'application' : 'img'}
        aria-label={interactive ? 'Ornament photo. Drag to reposition the image.' : `Preview of ${customization.name || 'your'} ornament`}
      >
        {customization.imageDataUrl ? (
          <img
            src={customization.imageDataUrl}
            alt="Uploaded customization"
            draggable={false}
            style={{ transform: `translate(calc(-50% + ${customization.imagePosition.x * ORNAMENT_LAYOUT.imageOffsetRatio * 100}%), calc(-50% + ${customization.imagePosition.y * ORNAMENT_LAYOUT.imageOffsetRatio * 100}%)) scale(${customization.zoom})` }}
          />
        ) : (
          <div className="ornament-placeholder" aria-hidden="true">
            <span className="placeholder-sprig">✣</span><span className="placeholder-stars">· ✦ ·</span>
          </div>
        )}
        <div className="ornament-shade" />
        <div className="ornament-copy">
          <strong className="ornament-name">{customization.name || 'Your name'}</strong>
          <span className="ornament-year">{customization.year || '2026'}</span>
        </div>
      </div>
      {interactive && customization.imageDataUrl && <p className="drag-hint">Drag photo to reposition</p>}
    </div>
  )
}
