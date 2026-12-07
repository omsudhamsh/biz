import { BadgeCheck, FolderOpen, Phone, Upload } from 'lucide-react'
import { ui } from '../data/i18n'
import { useLanguage } from '../hooks/useLanguage'
import { primaryPhone, telHref } from '../lib/links'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const stepIcons = [FolderOpen, Upload, BadgeCheck]

export function HowItWorks() {
  const { lang, tr } = useLanguage()

  return (
    <section id="how-it-works" aria-labelledby="how-title" className="section bg-surface-2">
      <div className="shell">
        <SectionHeading
          id="how-title"
          eyebrow={ui.how.eyebrow}
          title={ui.how.title}
          intro={ui.how.intro}
        />

        <div className="relative mt-10 grid gap-4 md:grid-cols-3">
          <div
            aria-hidden="true"
            className="absolute left-[16%] right-[16%] top-12 hidden border-t border-brand/25 md:block"
          />
          {ui.how.steps.map((step, index) => {
            const Icon = stepIcons[index]
            return (
              <Reveal key={step.title.en} delay={index * 0.07}>
                <article className="card relative h-full p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-md border border-line bg-surface-2 text-brand">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
                      {tr(ui.how.stepLabel)} {index + 1}
                    </span>
                  </div>
                  <h3
                    lang={lang}
                    className={`mt-5 text-lg font-bold leading-snug ${lang === 'te' ? 'font-telugu' : ''}`}
                  >
                    {tr(step.title)}
                  </h3>
                  <p
                    lang={lang}
                    className={`mt-2 text-sm leading-relaxed text-muted ${lang === 'te' ? 'font-telugu' : ''}`}
                  >
                    {tr(step.body)}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.12}>
          <div className="mt-8 flex justify-center">
            <a href={telHref(primaryPhone)} className="btn-primary px-7">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {tr(ui.how.cta)}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
