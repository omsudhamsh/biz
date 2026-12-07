import { ArrowUp, MapPin, Phone } from 'lucide-react'
import { business } from '../data/business'
import { ui } from '../data/i18n'
import { useLanguage } from '../hooks/useLanguage'
import { asset } from '../lib/assets'
import { telHref, waHref } from '../lib/links'
import { BrandIcon } from './BrandIcon'

const footerLinks = [
  { href: '#services', label: ui.nav.services },
  { href: '#land-records', label: ui.nav.land },
  { href: '#other-services', label: ui.nav.other },
  { href: '#how-it-works', label: ui.nav.how },
  { href: '#visit-us', label: ui.nav.visit },
]

export function Footer() {
  const { lang, tr } = useLanguage()
  const year = new Date().getFullYear()
  const whatsappMessage = tr(ui.generic.whatsappMessage)

  return (
    <footer className="bg-[#0F294A] text-white dark:bg-[#0B1628]">
      <div className="shell pb-28 pt-12 md:pb-12">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.65fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="rounded-lg border border-white/20 bg-white p-2">
                <img
                  src={asset(business.logos.telugu)}
                  alt="MeeSeva (Telugu)"
                  width={52}
                  height={53}
                  loading="lazy"
                  className="h-[52px] w-auto object-contain"
                />
              </span>
              <div>
                <p className="text-lg font-extrabold leading-tight">{business.name}</p>
                <p lang="te" className="font-telugu text-sm text-white/70">
                  {business.nameTe}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              {business.tagline[lang]}
            </p>
            <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-white/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/80" aria-hidden="true" />
              <span lang={lang} className={lang === 'te' ? 'font-telugu' : undefined}>
                {business.address[lang]}
              </span>
            </p>
          </div>

          <nav aria-label={tr(ui.footer.quickLinks)}>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white/65">
              {tr(ui.footer.quickLinks)}
            </h2>
            <ul className="mt-3 space-y-1">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-white/75 transition hover:text-white"
                  >
                    {tr(link.label)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white/65">
              {tr(ui.footer.contact)}
            </h2>
            <ul className="mt-3 space-y-2">
              {business.phones.map((phone, index) => (
                <li key={phone} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a
                    href={telHref(phone)}
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-white/80 hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-white/80" aria-hidden="true" />
                    {business.phoneDisplay[index]}
                  </a>
                  <a
                    href={waHref(phone, whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${tr(ui.generic.whatsapp)} ${business.phoneDisplay[index]}`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-white/10 text-white transition-colors duration-150 hover:bg-white/20"
                  >
                    <BrandIcon name="whatsapp" className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-white/80 hover:text-white"
            >
              <BrandIcon name="googleMaps" className="h-4 w-4 rounded-sm bg-white p-0.5" />
              {tr(ui.visit.directions)}
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-3 md:grid-cols-2">
          <div className="rounded-lg border border-white/20 bg-white/5 p-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-white/75">
              {tr(ui.footer.disclaimerLabel)}
            </h2>
            <p
              lang={lang}
              className={`mt-2 text-xs leading-relaxed text-white/80 ${lang === 'te' ? 'font-telugu' : ''}`}
            >
              {business.disclaimer[lang]}
            </p>
          </div>

          <div className="rounded-lg border border-white/20 bg-white/5 p-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-white/85">
              {tr(ui.footer.chargesLabel)}
            </h2>
            {/* VERIFY with official source before changing these numbers. */}
            <p
              lang={lang}
              className={`mt-2 text-xs leading-relaxed text-white/75 ${lang === 'te' ? 'font-telugu' : ''}`}
            >
              {business.chargesNotice[lang]}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-5 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {business.name}. {tr(ui.footer.copyright)}
          </p>
          <a
            href="#home"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-white/70 transition hover:text-white"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            {tr(ui.footer.backToTop)}
          </a>
        </div>
      </div>
    </footer>
  )
}
