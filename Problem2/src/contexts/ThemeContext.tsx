import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import type { Theme, ThemeContextType, ThemeProviderProps } from './ThemeContext.types'

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({
  children,
  defaultTheme = 'light',
  storageKey = 'ui-theme',
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    // Try to get theme from localStorage first
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(storageKey)
      if (stored && ['light', 'dark'].includes(stored)) {
        return stored as Theme
      }
    }
    return defaultTheme
  })

  const [isTransitioning] = useState(false)

  // Simple theme switching
  const switchTheme = useCallback((newTheme: Theme) => {
    setTheme(newTheme)
  }, [])

  // Apply theme to document
  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(theme)

    // Store theme preference
    localStorage.setItem(storageKey, theme)
  }, [theme, storageKey])

  const value: ThemeContextType = {
    theme,
    setTheme: switchTheme,
    actualTheme: theme, // actualTheme is now the same as theme
    isTransitioning,
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}