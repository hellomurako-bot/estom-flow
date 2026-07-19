export type PrintAreaShape = 'circle' | 'rectangle'
export interface TextFieldTemplate { id: 'name' | 'year'; label: string; required: boolean; maxLength: number }
export interface ProductTemplate {
  id: string
  name: string
  shortDescription: string
  printAreaShape: PrintAreaShape
  printDimensions: { width: number; height: number; unit: 'px' }
  textFields: TextFieldTemplate[]
  defaultYear: string
  mockPrice: string
}
export interface ImagePosition { x: number; y: number }
export interface CustomizationState {
  imageDataUrl: string | null
  imageName: string | null
  imageWidth: number | null
  imageHeight: number | null
  name: string
  year: string
  imagePosition: ImagePosition
  zoom: number
}
export interface ApprovedOrder extends CustomizationState {
  customizationId: string
  productTemplateId: string
  createdAt: string
}
export type AppStage = 'product' | 'editor' | 'confirmation'
