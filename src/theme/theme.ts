import { createContext, useContext } from 'react'

export type Theme = 'system7' | 'xp' | 'wordpress'

export const THEMES: { id: Theme; label: string; note: string }[] = [
  { id: 'system7', label: 'Macintosh System 7', note: '1991 · one bit deep' },
  { id: 'xp', label: 'Windows XP', note: '2001 · Luna blue' },
  { id: 'wordpress', label: 'Plain website', note: 'the boring one' },
]

export const THEME_KEY = 'portfolio-theme'

/** First-time visitors land on the plain site; a returning visitor keeps their pick. */
export const DEFAULT_THEME: Theme = 'wordpress'

export function readStoredTheme(): Theme {
  try {
    const v = localStorage.getItem(THEME_KEY)
    if (v === 'system7' || v === 'xp' || v === 'wordpress') return v
  } catch {
    /* private mode / storage disabled — fall through to the default */
  }
  return DEFAULT_THEME
}

type Ctx = { theme: Theme; setTheme: (t: Theme) => void }

export const ThemeContext = createContext<Ctx>({
  theme: DEFAULT_THEME,
  setTheme: () => {},
})

export const useTheme = () => useContext(ThemeContext)
