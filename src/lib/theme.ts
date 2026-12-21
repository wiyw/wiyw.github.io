import { useCallback, useEffect, useState } from 'react'

export type ThemeChoice = 'auto' | 'dark' | 'light'
export type Theme = 'dark' | 'light'

const KEY = 'wiyw:theme'
const ORDER: ThemeChoice[] = ['auto', 'dark', 'light']

export function readChoice(): ThemeChoice {
  try {
    const value = localStorage.getItem(KEY)
    if (value === 'auto' || value === 'dark' || value === 'light') return value
  } catch {
    return 'auto'
  }
  return 'auto'
}

export function resolveChoice(choice: ThemeChoice): Theme {
  if (choice !== 'auto') return choice
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

export function applyTheme(choice: ThemeChoice): Theme {
  const theme = resolveChoice(choice)
  const root = document.documentElement
  root.dataset.theme = theme
  root.dataset.themeChoice = choice
  root.style.colorScheme = theme
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', theme === 'light' ? '#f4f1e8' : '#07070d')
  try {
    localStorage.setItem(KEY, choice)
  } catch {
    // storage can be unavailable; the current tab still switches
  }
  return theme
}

export function useTheme() {
  const [choice, setChoice] = useState<ThemeChoice>(readChoice)
  const [theme, setTheme] = useState<Theme>(() => resolveChoice(readChoice()))

  useEffect(() => {
    setTheme(applyTheme(choice))
    if (choice !== 'auto') return
    const media = window.matchMedia('(prefers-color-scheme: light)')
    const onChange = () => setTheme(applyTheme('auto'))
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [choice])

  const cycle = useCallback(() => {
    setChoice((current) => ORDER[(ORDER.indexOf(current) + 1) % ORDER.length])
  }, [])

  const choose = useCallback((next: ThemeChoice) => setChoice(next), [])

  return { choice, theme, cycle, choose }
}
