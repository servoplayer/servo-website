import { useCallback, useState } from 'react'

const KEY = 'servo-theme'
const current = () => (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark')

/** Light/dark theme. The initial value is applied by an inline script in index.html. */
export function useTheme() {
  const [theme, setTheme] = useState(current)
  const toggle = useCallback(() => {
    const next = current() === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem(KEY, next)
    } catch {
      // Storage may be unavailable; the theme still applies for this visit.
    }
    setTheme(next)
  }, [])
  return { theme, dark: theme === 'dark', toggle }
}
