import { useRef, useState } from 'react'
import type { CustomizationState, ProductTemplate } from '../types'
import { mayBeLowResolution } from '../data/ornamentLayout'
import { OrnamentPreview } from './OrnamentPreview'

interface EditorProps {
  product: ProductTemplate
  customization: CustomizationState
  onChange: (next: CustomizationState) => void
  onBack: () => void
  onConfirm: () => void
  persistenceWarning: boolean
}

export function CustomizationEditor({ product, customization, onChange, onBack, onConfirm, persistenceWarning }: EditorProps) {
  const fileInput = useRef<HTMLInputElement>(null)
  const [errors, setErrors] = useState<string[]>([])
  const [fileError, setFileError] = useState('')
  const update = (partial: Partial<CustomizationState>) => onChange({ ...customization, ...partial })
  const lowResolution = mayBeLowResolution(
    customization.imageWidth,
    customization.imageHeight,
    customization.zoom,
    Math.max(product.printDimensions.width, product.printDimensions.height),
  )

  const handleFile = (file?: File) => {
    setFileError('')
    if (!file) return
    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      setFileError('Please choose a JPG or PNG image.')
      return
    }
    if (file.size > 8 * 1024 * 1024) {
      setFileError('That image is larger than 8 MB. Please choose a smaller file.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      const imageDataUrl = String(reader.result)
      const image = new Image()
      image.onload = () => update({
        imageDataUrl,
        imageName: file.name,
        imageWidth: image.naturalWidth,
        imageHeight: image.naturalHeight,
        imagePosition: { x: 0, y: 0 },
        zoom: 1,
      })
      image.onerror = () => setFileError('We could not read that image. Please try another file.')
      image.src = imageDataUrl
    }
    reader.onerror = () => setFileError('We could not read that image. Please try another file.')
    reader.readAsDataURL(file)
  }

  const validate = () => {
    const nextErrors: string[] = []
    if (!customization.imageDataUrl) nextErrors.push('Add a photo to your ornament.')
    if (!customization.name.trim()) nextErrors.push('Enter the name you want printed.')
    if (!customization.year.trim()) nextErrors.push('Enter a year.')
    else if (!/^\d{4}$/.test(customization.year)) nextErrors.push('Enter a 4-digit year.')
    setErrors(nextErrors)
    if (nextErrors.length === 0) onConfirm()
  }

  return (
    <main className="editor-page page-shell">
      <button className="text-button back-button" type="button" onClick={onBack}>← Back to item</button>
      <div className="editor-heading">
        <div><p className="step-label">STEP 1 OF 2</p><h1>Make it one of a kind</h1></div>
        <p>Changes save automatically on this device.</p>
      </div>
      <div className="editor-grid">
        <section className="preview-panel" aria-labelledby="preview-title">
          <div className="panel-label"><h2 id="preview-title">Live preview</h2><span>Front</span></div>
          <OrnamentPreview customization={customization} interactive onPositionChange={(x, y) => update({ imagePosition: { x, y } })} />
          <p className="preview-note">The dashed line shows the printable area and won’t appear on your ornament.</p>
        </section>
        <section className="controls-panel" aria-label="Customization options">
          <div className="control-section">
            <div className="control-title"><span>1</span><div><h2>Add your photo</h2><p>JPG or PNG, up to 8 MB</p></div></div>
            <div className="upload-control">
              <input
                ref={fileInput}
                className="upload-input"
                id="photo-upload"
                type="file"
                accept="image/jpeg,image/png"
                onClick={(event) => { event.currentTarget.value = '' }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    event.currentTarget.click()
                  }
                }}
                onChange={(event) => handleFile(event.target.files?.[0])}
              />
              <label className="upload-button" htmlFor="photo-upload">
                <span aria-hidden="true">↑</span><span>{customization.imageName ? 'Replace photo' : 'Choose a photo'}<small>{customization.imageName || 'From your device'}</small></span>
              </label>
            </div>
            {fileError && <p className="field-error" role="alert">{fileError}</p>}
            {lowResolution && (
              <div className="resolution-warning" role="status">
                <strong>Low-resolution photo</strong>
                <p>This image is {customization.imageWidth} × {customization.imageHeight} px. For the sharpest {product.printDimensions.width} × {product.printDimensions.height} print, try a larger photo or reduce the zoom.</p>
              </div>
            )}
            {customization.imageDataUrl && (
              <div className="photo-controls">
                <label htmlFor="zoom">Zoom <output>{Math.round(customization.zoom * 100)}%</output></label>
                <input id="zoom" type="range" min="1" max="2.5" step="0.05" value={customization.zoom} onChange={(event) => update({ zoom: Number(event.target.value) })} />
                <button className="text-button" type="button" onClick={() => update({ imagePosition: { x: 0, y: 0 }, zoom: 1 })}>↺ Reset position &amp; zoom</button>
              </div>
            )}
          </div>
          <div className="control-section">
            <div className="control-title"><span>2</span><div><h2>Add the details</h2><p>We’ll print these exactly as entered</p></div></div>
            <div className="field-grid">
              <label>Name<input type="text" maxLength={product.textFields[0].maxLength} value={customization.name} placeholder="e.g. Sophie" onChange={(event) => update({ name: event.target.value })} /><small>{customization.name.length}/{product.textFields[0].maxLength}</small></label>
              <label>Year<input type="text" inputMode="numeric" maxLength={4} value={customization.year} onChange={(event) => update({ year: event.target.value.replace(/\D/g, '') })} /></label>
            </div>
          </div>
          {(errors.length > 0 || persistenceWarning) && (
            <div className="validation-box" role="alert">
              <strong>{errors.length ? 'A few finishing touches' : 'Your changes may not stay saved'}</strong>
              {errors.map((error) => <p key={error}>• {error}</p>)}
              {persistenceWarning && <p>• Your photo may be too large for browser storage, but you can keep designing in this session.</p>}
            </div>
          )}
          <button className="primary-button large" type="button" onClick={validate}>Confirm design <span aria-hidden="true">→</span></button>
          <p className="microcopy">You’ll review your finished design before checkout.</p>
        </section>
      </div>
    </main>
  )
}
