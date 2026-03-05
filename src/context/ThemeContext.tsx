import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { PRIMARY_COLORS, type ThemeName } from '../constants/theme'

type ThemeContextValue = {
  theme: ThemeName
  colors: (typeof PRIMARY_COLORS)[ThemeName]
  setTheme: (theme: ThemeName) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

type ThemeProviderProps = {
  children: ReactNode
}

const STORAGE_KEY = 'app-theme'

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<ThemeName>('dark')

  // Hydrate initial theme from localStorage or prefers-color-scheme
  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as ThemeName | null
    if (stored === 'light' || stored === 'dark') {
      setThemeState(stored)
      return
    }

    const prefersDark =
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches

    setThemeState(prefersDark ? 'dark' : 'light')
  }, [])

  const setTheme = useCallback((value: ThemeName) => {
    setThemeState(value)
    window.localStorage.setItem(STORAGE_KEY, value)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((prev: 'dark' | 'light') => (prev === 'dark' ? 'light' : 'dark'))
  }, [setThemeState])

  const colors = useMemo(() => PRIMARY_COLORS[theme], [theme])

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      colors,
      setTheme,
      toggleTheme,
    }),
    [theme, colors, setTheme, toggleTheme],
  )

  return (
    <ThemeContext.Provider value={value}>
      <div
        style={{
          backgroundColor: colors.background,
          color: colors.text,
          transition: 'background-color 200ms ease, color 200ms ease',
          minHeight: '100vh',
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return ctx
}

