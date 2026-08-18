import { useTheme } from './theme/theme'
import System7Shell from './shells/System7Shell'
import XpShell from './shells/XpShell'
import PlainShell from './shells/PlainShell'

/**
 * Three shells over one set of content. The shell decides the chrome — a Mac
 * desktop, a Windows desktop, or an ordinary scrolling website — while every
 * window body comes from the same components in `src/windows.tsx`.
 */
export default function App() {
  const { theme } = useTheme()

  if (theme === 'system7') return <System7Shell />
  if (theme === 'xp') return <XpShell />
  return <PlainShell />
}
