import { useEffect, useState, type ReactNode } from 'react'
import { ThemeContext, THEME_KEY, readStoredTheme, type Theme } from './theme'

/**
 * Holds the active theme, mirrors it onto <html data-theme> so the stylesheets
 * can scope themselves, and remembers the choice between visits.
 */
export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(readStoredTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      /* nothing to do — the theme still works for this session */
    }
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
