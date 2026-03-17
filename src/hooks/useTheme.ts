import { useState, useEffect } from 'react'

export type ThemeId =
  | 'theme-warm-neutral-dark'
  | 'theme-warm-neutral-light'
  | 'theme-golden-dark'
  | 'theme-golden-light'
  | 'theme-forest-dark'
  | 'theme-forest-light'
  | 'theme-sage-dark'
  | 'theme-sage-light'

export interface ThemeOption {
  id: ThemeId
  name: string
  swatch: string
}

export const THEMES: ThemeOption[] = [
  { id: 'theme-warm-neutral-dark', name: 'Warm Neutral — Oscuro', swatch: '#978F87' },
  { id: 'theme-golden-dark',       name: 'Golden Earth — Oscuro', swatch: '#3C382A' },
  { id: 'theme-forest-dark',       name: 'Forest — Oscuro',       swatch: '#2B3D30' },
  { id: 'theme-sage-dark',         name: 'Sage Stone — Oscuro',   swatch: '#3B3C3B' },
  { id: 'theme-warm-neutral-light', name: 'Warm Neutral — Claro', swatch: '#DED6D6' },
  { id: 'theme-golden-light',      name: 'Golden Earth — Claro',  swatch: '#CCBF8E' },
  { id: 'theme-forest-light',      name: 'Forest — Claro',        swatch: '#B5CC8F' },
  { id: 'theme-sage-light',        name: 'Sage Stone — Claro',    swatch: '#D6DECB' },
]

const STORAGE_KEY = 'nowarspace-theme'
const DEFAULT_THEME: ThemeId = 'theme-sage-dark'

function getInitialTheme(): ThemeId {
  const stored = localStorage.getItem(STORAGE_KEY) as ThemeId | null
  if (stored && THEMES.some(t => t.id === stored)) return stored

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return prefersDark ? 'theme-sage-dark' : 'theme-sage-light'
}

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeId>(DEFAULT_THEME)

  useEffect(() => {
    const initial = getInitialTheme()
    applyTheme(initial)
    setThemeState(initial)
  }, [])

  function applyTheme(id: ThemeId) {
    const html = document.documentElement
    THEMES.forEach(t => html.classList.remove(t.id))
    html.classList.add(id)
    localStorage.setItem(STORAGE_KEY, id)
  }

  function setTheme(id: ThemeId) {
    applyTheme(id)
    setThemeState(id)
  }

  return { theme, setTheme, themes: THEMES }
}
