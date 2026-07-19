import type { AppStage, ApprovedOrder, CustomizationState } from '../types'

const STORAGE_KEY = 'estom-flow:current-customization'
export interface PersistedState { stage: AppStage; customization: CustomizationState; approvedOrder: ApprovedOrder | null }

export function loadPersistedState(): PersistedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as PersistedState) : null
  } catch { return null }
}
export function savePersistedState(state: PersistedState): boolean {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); return true } catch { return false }
}
export function clearPersistedState() { localStorage.removeItem(STORAGE_KEY) }
