import { AnimatePresence, m } from 'framer-motion'
import { Menu, Moon, Phone, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { business } from '../data/business'
import { ui } from '../data/i18n'
import { useLanguage } from '../hooks/useLanguage'
import { useScrolled } from '../hooks/useScrolled'
import { useTheme } from '../hooks/useTheme'
import { BrandMark } from '../illustrations/BrandMark'
import { asset } from '../lib/assets'
import { telHref } from '../lib/links'
import { LanguageToggle } from './LanguageToggle'

const navItems = [
  { href: '#services', label: ui.nav.services },
  { href: '#land-records', label: ui.nav.land },
  { href: '#other-services', label: ui.nav.other },
  { href: '#how-it-works', label: ui.nav.how },
  { href: '#visit-us', label: ui.nav.visit },
]

export function Navbar() {
  const { lang, tr } = useLanguage()
  const scrolled = useScrolled()
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-surface transition-colors duration-150 ${
        scrolled
          ? 'border-line shadow-nav'
          : 'border-transparent'
      }`}
    >
      <div className="shell flex h-[72px] items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <a
            href="#home"
            className="flex min-h-[44px] items-center gap-2.5 rounded-md focus-visible:outline-none"
          >
            <BrandMark className="h-10 w-10 shrink-0" />
            <span className="leading-none">
              <span className="block text-[17px] font-extrabold tracking-tight text-ink">Deepa</span>
              <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.22em] text-muted">
                MeeSeva
              </span>
            </span>
          </a>

          <span aria-hidden="true" className="hidden h-8 w-px bg-line sm:block" />
          <img
            src={asset(business.logos.modern)}
            alt="MeeSeva"
            width={32}
            height={32}
            className="hidden h-8 w-8 shrink-0 rounded-lg object-contain sm:block"
          />
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {tr(item.label)}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <LanguageToggle className="hidden sm:flex" />
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? tr(ui.theme.toLight) : tr(ui.theme.toDark)}
            title={theme === 'dark' ? tr(ui.theme.toLight) : tr(ui.theme.toDark)}
            className="icon-button"
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Moon className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? tr(ui.nav.closeMenu) : tr(ui.nav.menu)}
            className="icon-button lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-surface lg:hidden"
          >
            <nav aria-label="Mobile" className="shell flex flex-col gap-1 py-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[48px] items-center rounded-md px-3 text-[15px] font-semibold text-ink transition-colors duration-150 hover:bg-surface-2"
                >
                  {tr(item.label)}
                </a>
              ))}

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <LanguageToggle />
                <a
                  href={telHref(business.phones[0])}
                  className="btn-secondary flex-1 sm:flex-none"
                  onClick={() => setOpen(false)}
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {tr(ui.generic.call)} {business.phoneDisplay[0]}
                </a>
              </div>
              <p className="px-3 pt-1 text-xs text-muted">
                {lang === 'te' ? business.addressShort.te : business.addressShort.en}
              </p>
            </nav>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
