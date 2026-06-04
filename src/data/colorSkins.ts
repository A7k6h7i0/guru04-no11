export type ColorSkin = {
  id: string
  name: string
  primary: string
  primaryDark: string
  accent: string
  accentHover: string
}

/** 15 predefined color skins — mirrors Guru WordPress theme BPanel skins */
export const colorSkins: ColorSkin[] = [
  {
    id: 'corporate',
    name: 'Corporate Blue',
    primary: '#2c3e50',
    primaryDark: '#243342',
    accent: '#e67e22',
    accentHover: '#d35400',
  },
  {
    id: 'ocean',
    name: 'Ocean Teal',
    primary: '#16a085',
    primaryDark: '#117a65',
    accent: '#1abc9c',
    accentHover: '#148f77',
  },
  {
    id: 'royal',
    name: 'Royal Purple',
    primary: '#5b2c6f',
    primaryDark: '#4a235a',
    accent: '#9b59b6',
    accentHover: '#8e44ad',
  },
  {
    id: 'forest',
    name: 'Forest Green',
    primary: '#1e8449',
    primaryDark: '#186a3b',
    accent: '#27ae60',
    accentHover: '#229954',
  },
  {
    id: 'ruby',
    name: 'Ruby Red',
    primary: '#922b21',
    primaryDark: '#7b241c',
    accent: '#e74c3c',
    accentHover: '#c0392b',
  },
  {
    id: 'sunset',
    name: 'Sunset Orange',
    primary: '#873600',
    primaryDark: '#6e2c00',
    accent: '#f39c12',
    accentHover: '#d68910',
  },
  {
    id: 'midnight',
    name: 'Midnight Blue',
    primary: '#1b4f72',
    primaryDark: '#154360',
    accent: '#3498db',
    accentHover: '#2980b9',
  },
  {
    id: 'rose',
    name: 'Rose Gold',
    primary: '#475163',
    primaryDark: '#3a4252',
    accent: '#cd9d89',
    accentHover: '#b8876f',
  },
  {
    id: 'slate',
    name: 'Slate Coral',
    primary: '#566573',
    primaryDark: '#424949',
    accent: '#e59866',
    accentHover: '#dc7633',
  },
  {
    id: 'sky',
    name: 'Sky Blue',
    primary: '#2471a3',
    primaryDark: '#1a5276',
    accent: '#5dade2',
    accentHover: '#3498db',
  },
  {
    id: 'lemon',
    name: 'Lemon Yellow',
    primary: '#7d6608',
    primaryDark: '#6c5b0f',
    accent: '#f4d03f',
    accentHover: '#f1c40f',
  },
  {
    id: 'indigo',
    name: 'Indigo',
    primary: '#2c3e99',
    primaryDark: '#1f2d72',
    accent: '#6a89cc',
    accentHover: '#4a69bd',
  },
  {
    id: 'mint',
    name: 'Fresh Mint',
    primary: '#0e6655',
    primaryDark: '#0b5345',
    accent: '#48c9b0',
    accentHover: '#1abc9c',
  },
  {
    id: 'wine',
    name: 'Wine Violet',
    primary: '#512e5f',
    primaryDark: '#4a235a',
    accent: '#af7ac5',
    accentHover: '#9b59b6',
  },
  {
    id: 'gold',
    name: 'Charcoal Gold',
    primary: '#2d3436',
    primaryDark: '#1e272e',
    accent: '#fdcb6e',
    accentHover: '#f39c12',
  },
]

export const DEFAULT_SKIN_ID = 'corporate'

export function getSkinById(id: string): ColorSkin {
  return colorSkins.find((s) => s.id === id) ?? colorSkins[0]
}
