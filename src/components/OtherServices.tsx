import {
  Baby,
  Camera,
  Car,
  FileEdit,
  Fingerprint,
  Printer,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { ui } from '../data/i18n'
import { otherServices } from '../data/otherServices'
import type { OtherIcon } from '../data/types'
import { useLanguage } from '../hooks/useLanguage'
import { primaryPhone, telHref } from '../lib/links'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const icons: Record<OtherIcon, LucideIcon> = {
  fingerprint: Fingerprint,
  baby: Baby,
  car: Car,
  zap: Zap,
  'file-edit': FileEdit,
  printer: Printer,
  camera: Camera,
}

export function OtherServices() {
  const { lang, tr } = useLanguage()
  const enabled = otherServices.filter((service) => service.enabled)

  return (
    <section id="other-services" aria-labelledby="other-title" className="section">
      <div className="shell">
        <SectionHeading
          id="other-title"
          eyebrow={ui.other.eyebrow}
          title={ui.other.title}
          intro={ui.other.intro}
        />

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {enabled.map((service, index) => {
            const Icon = icons[service.icon]
            return (
              <Reveal key={service.id} delay={Math.min(index * 0.03, 0.18)}>
                <article className="card flex h-full items-start gap-3 p-4 transition-colors duration-150 hover:border-brand/50">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-line bg-surface-2 text-brand">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3
                      lang={lang}
                      className={`text-sm font-bold leading-snug ${lang === 'te' ? 'font-telugu' : ''}`}
                    >
                      {service.name[lang]}
                    </h3>
                    <p
                      lang={lang}
                      className={`mt-1 text-xs leading-relaxed text-muted ${lang === 'te' ? 'font-telugu' : ''}`}
                    >
                      {service.description[lang]}
                    </p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-6 text-sm text-muted">
            {tr(ui.other.callNote)}{' '}
            <a
              href={telHref(primaryPhone)}
              className="inline-flex min-h-[44px] items-center font-semibold text-brand-dark underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
            >
              {tr(ui.services.helpCall)}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
