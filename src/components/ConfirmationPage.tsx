import { useState } from 'react'
import type { ApprovedOrder, ProductTemplate } from '../types'
import { downloadOrderJson, downloadPrintPng } from '../lib/exportDesign'
import { OrnamentPreview } from './OrnamentPreview'

interface ConfirmationProps { order: ApprovedOrder; product: ProductTemplate; onEdit: () => void; onStartOver: () => void }

export function ConfirmationPage({ order, product, onEdit, onStartOver }: ConfirmationProps) {
  const [downloadError, setDownloadError] = useState('')
  const handlePng = async () => {
    setDownloadError('')
    try { await downloadPrintPng(order, product) }
    catch { setDownloadError('We could not create the PNG. Please try again.') }
  }

  return (
    <main className="confirmation-page page-shell">
      <div className="success-heading">
        <div className="success-mark" aria-hidden="true">✓</div>
        <p className="step-label">DESIGN APPROVED</p><h1>Your keepsake is ready</h1>
        <p>Everything looks lovely. Download your files or continue to checkout when integrations are connected.</p>
      </div>
      <div className="confirmation-grid">
        <section className="approved-preview">
          <span className="approved-ribbon">Your approved design</span>
          <OrnamentPreview customization={order} compact />
        </section>
        <section className="order-card">
          <div className="order-product"><div><p>PERSONALIZED FOR</p><h2>{order.name}</h2><span>{product.name}</span></div><strong>{product.mockPrice}</strong></div>
          <dl className="order-meta">
            <div><dt>Year</dt><dd>{order.year}</dd></div><div><dt>Customization ID</dt><dd>{order.customizationId}</dd></div>
          </dl>
          <div className="status-list">
            <div><span>✓</span><p><strong>Ready for Etsy checkout</strong><small>Design data prepared for the future listing order.</small></p></div>
            <div><span>✓</span><p><strong>Ready for POD fulfillment</strong><small>High-resolution artwork and production details are ready.</small></p></div>
          </div>
          <div className="download-actions">
            <button className="primary-button" type="button" onClick={handlePng}>↓ Download print-ready PNG</button>
            <button className="secondary-button" type="button" onClick={() => downloadOrderJson(order)}>↓ Download order JSON</button>
          </div>
          {downloadError && <p className="field-error" role="alert">{downloadError}</p>}
          {/* Future Etsy integration: create or attach the personalized listing order here. */}
          {/* Future POD integration: send the generated PNG and JSON to fulfillment here. */}
          <div className="edit-actions"><button className="text-button" type="button" onClick={onEdit}>← Edit design</button><button className="text-button muted" type="button" onClick={onStartOver}>Start over</button></div>
        </section>
      </div>
    </main>
  )
}
