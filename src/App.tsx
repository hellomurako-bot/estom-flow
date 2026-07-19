import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import { ProductPage } from './components/ProductPage'
import { CustomizationEditor } from './components/CustomizationEditor'
import { ConfirmationPage } from './components/ConfirmationPage'
import { CHRISTMAS_ORNAMENT_2026 } from './data/productTemplates'
import { clearPersistedState, loadPersistedState, savePersistedState } from './lib/storage'
import type { ApprovedOrder, AppStage, CustomizationState } from './types'

const product = CHRISTMAS_ORNAMENT_2026
const createInitialCustomization = (): CustomizationState => ({ imageDataUrl: null, imageName: null, imageWidth: null, imageHeight: null, name: '', year: product.defaultYear, imagePosition: { x: 0, y: 0 }, zoom: 1 })
function createCustomizationId() {
  const token = typeof crypto.randomUUID === 'function' ? crypto.randomUUID().split('-')[0] : Math.random().toString(36).slice(2, 10)
  return `EST-${token.toUpperCase()}`
}

export default function App() {
  const persisted = loadPersistedState()
  const [stage, setStage] = useState<AppStage>(persisted?.stage ?? 'product')
  const [customization, setCustomization] = useState<CustomizationState>(persisted?.customization ?? createInitialCustomization())
  const [approvedOrder, setApprovedOrder] = useState<ApprovedOrder | null>(persisted?.approvedOrder ?? null)
  const [persistenceWarning, setPersistenceWarning] = useState(false)

  useEffect(() => { setPersistenceWarning(!savePersistedState({ stage, customization, approvedOrder })) }, [stage, customization, approvedOrder])
  const confirm = () => {
    const order: ApprovedOrder = { ...customization, customizationId: approvedOrder?.customizationId ?? createCustomizationId(), productTemplateId: product.id, createdAt: approvedOrder?.createdAt ?? new Date().toISOString() }
    setApprovedOrder(order); setStage('confirmation'); window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const startOver = () => {
    clearPersistedState(); setCustomization(createInitialCustomization()); setApprovedOrder(null); setStage('product'); window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app">
      <Header onHome={() => setStage('product')} />
      {stage === 'product' && <ProductPage product={product} customization={customization} onCustomize={() => setStage('editor')} />}
      {stage === 'editor' && <CustomizationEditor product={product} customization={customization} onChange={setCustomization} onBack={() => setStage('product')} onConfirm={confirm} persistenceWarning={persistenceWarning} />}
      {stage === 'confirmation' && approvedOrder && <ConfirmationPage order={approvedOrder} product={product} onEdit={() => setStage('editor')} onStartOver={startOver} />}
      <footer><span>Estom Flow</span><p>Made to turn meaningful moments into effortless orders.</p><small>Prototype · No payment collected</small></footer>
    </div>
  )
}
