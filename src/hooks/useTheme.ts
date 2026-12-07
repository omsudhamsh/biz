import { useCallback, useSyncExternalStore } from 'react'

type Theme = 'light' | 'dark'

const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((listener) => listener())
}

function getSnapshot(): Theme {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

function apply(theme: Theme, persist = true) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  if (persist) {
    try {
      window.localStorage.setItem('dm-theme', theme)
    } catch {
      // Ignore blocked storage.
    }
  }
  emit()
}

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  const media = window.matchMedia('(prefers-color-scheme: dark)')
  const onSystemChange = (event: MediaQueryListEvent) => {
    let stored: string | null = null
    try {
      stored = window.localStorage.getItem('dm-theme')
    } catch {
      // Ignore storage errors.
    }
    if (!stored) apply(event.matches ? 'dark' : 'light', false)
  }
  media.addEventListener('change', onSystemChange)
  return () => {
    listeners.delete(onChange)
    media.removeEventListener('change', onSystemChange)
  }
}

/**
 * Theme is an external store backed by the `dark` class on <html>, which the
 * inline head script sets before paint. The server snapshot is always light so
 * hydration matches; React then re-renders with the visitor's real theme.
 */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, () => 'light' as const)

  const toggleTheme = useCallback(() => {
    apply(getSnapshot() === 'dark' ? 'light' : 'dark')
  }, [])

  return { theme, toggleTheme }
}
