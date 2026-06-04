import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  colorSkins,
  DEFAULT_SKIN_ID,
  getSkinById,
  type ColorSkin,
} from '../data/colorSkins'
import { applySkinToDocument } from '../utils/applySkin'

const STORAGE_KEY = 'guru-color-skin'

type ThemeContextValue = {
  skin: ColorSkin
  skinId: string
  setSkinId: (id: string) => void
  skins: ColorSkin[]
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function readStoredSkinId(): string {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored && colorSkins.some((s) => s.id === stored)) return stored
  } catch {
    /* ignore */
  }
  return DEFAULT_SKIN_ID
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [skinId, setSkinIdState] = useState(readStoredSkinId)
  const skin = useMemo(() => getSkinById(skinId), [skinId])

  useEffect(() => {
    applySkinToDocument(skin)
  }, [skin])

  const setSkinId = useCallback((id: string) => {
    const next = getSkinById(id)
    setSkinIdState(next.id)
    try {
      localStorage.setItem(STORAGE_KEY, next.id)
    } catch {
      /* ignore */
    }
    applySkinToDocument(next)
  }, [])

  const value = useMemo(
    () => ({ skin, skinId, setSkinId, skins: colorSkins }),
    [skin, skinId, setSkinId],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
