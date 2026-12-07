import {
  Building2,
  CalendarCheck,
  Clock,
  FileText,
  GitBranch,
  MapPinned,
  MessageSquareWarning,
  PencilLine,
  Phone,
  Printer,
  Search,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'
import { business } from '../data/business'
import { ui } from '../data/i18n'
import { landChecklist, landGroups } from '../data/landRecords'
import type { LandIcon } from '../data/types'
import { useLanguage } from '../hooks/useLanguage'
import { primaryPhone, telHref } from '../lib/links'
import { printSection } from '../lib/print'
import { Reveal } from './Reveal'

const icons: Record<LandIcon, LucideIcon> = {
  search: Search,
  'file-text': FileText,
  'shield-check': ShieldCheck,
  clock: Clock,
  'calendar-check': CalendarCheck,
  'git-branch': GitBranch,
  'pencil-line': PencilLine,
  'building-2': Building2,
  'message-square-warning': MessageSquareWarning,
}

export function LandRecords() {
  const { lang, tr } = useLanguage()

  return (
    <section id="land-records" aria-labelledby="land-title" className="section bg-surface-2">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-lg bg-[#0F294A] px-5 py-8 text-white sm:px-8 sm:py-10 lg:px-10 dark:bg-[#0B1628]">
            <div
              aria-hidden="true"
              className="hidden"
            />
            <div
              aria-hidden="true"
              className="hidden"
            />

            <div className="relative">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl">
                  <p className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-[#17375F] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white/90">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-white/80" />
                    {tr(ui.land.eyebrow)}
                  </p>
                  <h2 id="land-title" className="mt-4 text-2xl leading-tight text-white sm:text-3xl lg:text-4xl">
                    {tr(ui.land.title)}
                  </h2>
                  <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/75 sm:text-base">
                    {tr(ui.land.intro)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => printSection('land')}
                  className="btn min-h-[44px] w-full border border-white/25 bg-[#17375F] px-5 text-white transition-colors duration-150 hover:bg-[#204572] lg:w-auto"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  {tr(ui.land.print)}
                </button>
              </div>

              <p className="mt-5 inline-flex items-start gap-2 rounded-lg border border-white/20 bg-[#17375F] px-3.5 py-2.5 text-xs leading-relaxed text-white/90">
                <MapPinned className="mt-0.5 h-4 w-4 shrink-0 text-white/90" aria-hidden="true" />
                {tr(ui.land.helper)}
              </p>

              <div className="mt-8 space-y-7">
                {landGroups.map((group) => (
                  <div key={group.id}>
                    <h3 className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-white/75">
                      {tr(group.title)}
                      <span aria-hidden="true" className="h-px flex-1 bg-white/15" />
                    </h3>
                    <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {group.services.map((service) => {
                        const Icon = icons[service.icon]
                        return (
                          <article
                            key={service.id}
                            className="group flex gap-3 rounded-lg border border-white/20 bg-[#17375F] p-3.5 transition-colors duration-150 hover:border-white/40"
                          >
                            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/20 bg-[#0F294A] text-white/90">
                              <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <div>
                              <h4
                                lang={lang}
                                className={`text-sm font-bold leading-snug text-white ${lang === 'te' ? 'font-telugu' : ''}`}
                              >
                                {service.name[lang]}
                              </h4>
                              <p
                                lang={lang}
                                className={`mt-1 text-xs leading-relaxed text-white/85 ${lang === 'te' ? 'font-telugu' : ''}`}
                              >
                                {service.description[lang]}
                              </p>
                            </div>
                          </article>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="card h-full p-5 sm:p-6">
              <h3 className="text-xl font-bold">{tr(ui.land.checklistTitle)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{tr(ui.land.checklistIntro)}</p>
              <ul className="mt-4 space-y-3">
                {landChecklist.map((item) => (
                  <li key={item.en} className="flex gap-3 text-sm leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full bg-brand"
                    />
                    <span lang={lang} className={lang === 'te' ? 'font-telugu' : undefined}>
                      {item[lang]}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => printSection('land')}
                className="btn-secondary mt-5 w-full sm:w-auto"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                {tr(ui.land.print)}
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="card flex h-full flex-col justify-between p-5 sm:p-6">
              <div>
                <h3 className="text-base font-bold text-ink">{tr(ui.docs.noteLabel)}</h3>
                <p
                  lang={lang}
                  className={`mt-2 text-sm leading-relaxed text-ink/80 ${lang === 'te' ? 'font-telugu' : ''}`}
                >
                  {tr(ui.land.note)}
                </p>
              </div>
              <a href={telHref(primaryPhone)} className="btn-primary mt-5 w-full">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {tr(ui.services.helpCall)} · {business.phoneDisplay[0]}
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <div data-print-section="land" className="printable print-only-panel">
        <p className="print-muted">{business.name}</p>
        <p className="print-title mt-1">{tr(ui.land.title)}</p>
        <p className="print-muted mt-1">
          {business.address[lang]} · {business.phoneDisplay.join(' / ')}
        </p>
        <div className="print-divider" />
        <h2 className="print-title">{tr(ui.land.checklistTitle)}</h2>
        <p className="print-muted">{tr(ui.land.checklistIntro)}</p>
        <ol className="print-list">
          {landChecklist.map((item) => (
            <li key={item.en}>{item[lang]}</li>
          ))}
        </ol>
        <div className="print-divider" />
        <p className="print-muted">{tr(ui.land.note)}</p>
      </div>
    </section>
  )
}
