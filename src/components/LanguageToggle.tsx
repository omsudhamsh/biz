import { ui } from '../data/i18n'
import type { Lang } from '../data/types'
import { useLanguage } from '../hooks/useLanguage'

const options: { value: Lang; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'te', label: 'తెలుగు' },
]

export function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, setLang, tr } = useLanguage()

  return (
    <div className={`lang-toggle ${className}`} role="group" aria-label={tr(ui.language.label)}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          lang={option.value}
          aria-pressed={lang === option.value}
          onClick={() => setLang(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
