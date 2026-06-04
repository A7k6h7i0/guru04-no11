import { DEFAULT_SKIN_ID, getSkinById, type ColorSkin } from '../data/colorSkins'

const STORAGE_KEY = 'guru-color-skin'

export function applySkinToDocument(skin: ColorSkin) {
  const root = document.documentElement
  root.style.setProperty('--skin-primary', skin.primary)
  root.style.setProperty('--skin-primary-dark', skin.primaryDark)
  root.style.setProperty('--skin-accent', skin.accent)
  root.style.setProperty('--skin-accent-hover', skin.accentHover)
  root.dataset.skin = skin.id
}

export function applyStoredSkin() {
  let id = DEFAULT_SKIN_ID
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) id = stored
  } catch {
    /* ignore */
  }
  applySkinToDocument(getSkinById(id))
}
