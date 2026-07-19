import type { CustomizationState, ProductTemplate } from '../types'
import { OrnamentPreview } from './OrnamentPreview'

interface ProductPageProps { product: ProductTemplate; customization: CustomizationState; onCustomize: () => void }

export function ProductPage({ product, customization, onCustomize }: ProductPageProps) {
  return (
    <main className="product-page page-shell">
      <nav className="breadcrumbs" aria-label="Breadcrumb">Home <span>/</span> Holiday keepsakes</nav>
      <div className="product-grid">
        <section className="product-visual" aria-label="Product preview">
          <span className="bestseller">Bestseller</span>
          <OrnamentPreview customization={customization} />
          <div className="thumbnail-row" aria-hidden="true">
            <div className="thumb active">Front</div><div className="thumb">Detail</div><div className="thumb">Gift</div>
          </div>
        </section>
        <section className="product-info">
          <p className="eyebrow">A keepsake made just for them</p>
          <h1>{product.name}</h1>
          <div className="rating"><span aria-label="5 out of 5 stars">★★★★★</span> <u>128 happy customers</u></div>
          <p className="price">{product.mockPrice} <span>Free shipping</span></p>
          <p className="description">{product.shortDescription}</p>
          <ul className="feature-list">
            <li><span>✓</span> Your photo, name &amp; year</li>
            <li><span>✓</span> Glossy ceramic finish</li>
            <li><span>✓</span> Includes a velvet ribbon</li>
          </ul>
          <button className="primary-button large" type="button" onClick={onCustomize}>Customize this item <span aria-hidden="true">→</span></button>
          <div className="reassurance-row"><span>♡ Thoughtfully made</span><span>♢ Preview before ordering</span></div>
        </section>
      </div>
    </main>
  )
}
