import type { ProductTemplate } from '../types'

export const CHRISTMAS_ORNAMENT_2026: ProductTemplate = {
  id: 'ornament-round-christmas-2026',
  name: 'Personalized Christmas Ornament 2026',
  shortDescription: 'Turn a favorite moment into a keepsake they’ll hang on the tree for years to come.',
  printAreaShape: 'circle',
  printDimensions: { width: 1200, height: 1200, unit: 'px' },
  textFields: [
    { id: 'name', label: 'Name', required: true, maxLength: 24 },
    { id: 'year', label: 'Year', required: true, maxLength: 4 },
  ],
  defaultYear: '2026',
  mockPrice: '$24.00',
}

// Add future templates here; the editor reads settings from the active template.
export const PRODUCT_TEMPLATES: Record<string, ProductTemplate> = {
  [CHRISTMAS_ORNAMENT_2026.id]: CHRISTMAS_ORNAMENT_2026,
}
