import { useState, useEffect } from 'react'

export type FontId = 'font-cormorant' | 'font-capriola' | 'font-syne' | 'font-playfair'

export interface FontOption {
  id: FontId
  name: string
  display: string
  body: string
}

export const FONTS: FontOption[] = [
  { id: 'font-cormorant', name: 'Elegante — Autor',    display: 'Cormorant Garamond', body: 'Lora' },
  { id: 'font-capriola',  name: 'Capriola — Lora',     display: 'Capriola',           body: 'Lora' },
  { id: 'font-syne',      name: 'Moderno — Geométrico', display: 'Syne',              body: 'DM Sans' },
  { id: 'font-playfair',  name: 'Clásico Editorial',   display: 'Playfair Display',   body: 'Lora' },
]

const STORAGE_KEY = 'nowarspace-font'
const DEFAULT_FONT: FontId = 'font-cormorant'

export function useFont() {
  const [font, setFontState] = useState<FontId>(DEFAULT_FONT)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as FontId | null
    const initial = stored && FONTS.some(f => f.id === stored) ? stored : DEFAULT_FONT
    applyFont(initial)
    setFontState(initial)
  }, [])

  function applyFont(id: FontId) {
    const html = document.documentElement
    FONTS.forEach(f => html.classList.remove(f.id))
    html.classList.add(id)
    localStorage.setItem(STORAGE_KEY, id)
  }

  function setFont(id: FontId) {
    applyFont(id)
    setFontState(id)
  }

  return { font, setFont, fonts: FONTS }
}
