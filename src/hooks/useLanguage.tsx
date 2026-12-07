import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Lang, LocalizedString } from '../data/types'

type LanguageContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
  tr: (value: LocalizedString) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

function storedLang(): Lang | null {
  try {
    const stored = window.localStorage.getItem('dm-lang')
    if (stored === 'en' || stored === 'te') return stored
  } catch {
    // Storage can be blocked in private mode; fall through to browser language.
  }
  const browserLang = window.navigator.language?.toLowerCase() ?? ''
  return browserLang.startsWith('te') ? 'te' : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // The prerendered HTML is always English; apply the saved preference in a
  // layout effect so hydration matches and there is no visible language flash.
  const [lang, setLangState] = useState<Lang>('en')

  useIsomorphicLayoutEffect(() => {
    const preferred = storedLang()
    if (preferred) setLangState(preferred)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem('dm-lang', lang)
    } catch {
      // Ignore blocked storage.
    }
  }, [lang])

  const setLang = useCallback((next: Lang) => setLangState(next), [])
  const toggleLang = useCallback(
    () => setLangState((current) => (current === 'en' ? 'te' : 'en')),
    [],
  )
  const tr = useCallback((value: LocalizedString) => value[lang], [lang])

  const value = useMemo(
    () => ({ lang, setLang, toggleLang, tr }),
    [lang, setLang, toggleLang, tr],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider')
  }
  return context
}
