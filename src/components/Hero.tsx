import { ArrowDown, Languages, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { business } from '../data/business'
import { ui } from '../data/i18n'
import { useLanguage } from '../hooks/useLanguage'
import { asset } from '../lib/assets'
import { primaryPhone, secondaryPhone, telHref, waHref } from '../lib/links'
import { BrandIcon } from './BrandIcon'
import { Reveal } from './Reveal'
import { TrilingualLogo } from './TrilingualLogo'

const trustItems = [
  { icon: ShieldCheck, key: ui.hero.trustGovt },
  { icon: MapPin, key: ui.hero.trustLocal },
  { icon: Languages, key: ui.hero.trustHelp },
] as const

export function Hero() {
  const { lang, tr } = useLanguage()
  const whatsapp = waHref(primaryPhone, tr(ui.generic.whatsappMessage))

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-surface-2 pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24"
    >
      <div className="shell relative">
        <div className="flex flex-col items-center text-center">
          <Reveal immediate>
            <span className="inline-flex items-center gap-2 rounded-md border border-line bg-surface py-1.5 pl-2 pr-4 text-xs font-semibold text-muted">
              <img
                src={asset(business.logos.english)}
                alt="MeeSeva"
                width={38}
                height={28}
                className="h-7 w-auto rounded object-contain"
              />
              <span className="border-l border-line pl-2">{tr(ui.hero.badge)}</span>
            </span>
          </Reveal>

          <Reveal className="mt-7 w-full" delay={0.05} immediate>
            <TrilingualLogo />
          </Reveal>

          <Reveal className="mt-6 max-w-2xl" delay={0.1} immediate>
            <p className="text-[17px] leading-relaxed text-muted sm:text-lg">
              {tr(ui.hero.intro)}
            </p>
          </Reveal>

          <Reveal className="mt-7 w-full" delay={0.15} immediate>
            <div className="flex flex-col items-stretch justify-center gap-2.5 sm:flex-row">
              <a href={telHref(primaryPhone)} className="btn-primary px-7">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {tr(ui.hero.callNow)}
              </a>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp px-7"
              >
                <BrandIcon name="whatsapp" className="h-4 w-4 rounded-full bg-white p-0.5" />
                {tr(ui.hero.whatsapp)}
              </a>
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary px-7"
              >
                <BrandIcon name="googleMaps" className="h-4 w-4" />
                {tr(ui.hero.directions)}
              </a>
            </div>
            <p className="mt-3 text-xs text-muted">
              <a
                href={telHref(secondaryPhone)}
                className="inline-flex min-h-[44px] items-center font-semibold text-brand-dark underline-offset-4 hover:underline"
              >
                {business.phoneDisplay[1]}
              </a>{' '}
              · {business.addressShort[lang]}
            </p>
          </Reveal>

          <Reveal className="mt-8" delay={0.2} immediate>
            <ul className="flex flex-wrap items-center justify-center gap-2">
              {trustItems.map(({ icon: Icon, key }) => (
                <li key={key.en} className="chip min-h-[36px]">
                  <Icon className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  {tr(key)}
                </li>
              ))}
            </ul>
          </Reveal>

          <a
            href="#services"
            aria-label={tr(ui.hero.scroll)}
            className="mt-10 inline-flex h-11 w-11 items-center justify-center rounded-md border border-line bg-surface text-brand transition-colors duration-150 hover:bg-brand-soft"
          >
            <ArrowDown className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
