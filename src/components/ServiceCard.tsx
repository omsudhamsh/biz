import { ArrowRight, FileText } from 'lucide-react'
import { ui } from '../data/i18n'
import type { Lang, Service } from '../data/types'
import { useLanguage } from '../hooks/useLanguage'
import { ServiceIllustration } from '../illustrations/ServiceIllustration'

type ServiceCardProps = {
  service: Service
  onOpen: (service: Service) => void
  onPrefetch?: () => void
}

export function ServiceCard({ service, onOpen, onPrefetch }: ServiceCardProps) {
  const { lang, tr } = useLanguage()
  const other: Lang = lang === 'en' ? 'te' : 'en'

  return (
    <article
      data-service-id={service.id}
      data-docs-status={service.docsStatus}
      onMouseEnter={onPrefetch}
      onFocus={onPrefetch}
      className="group card flex h-full flex-col overflow-hidden p-2 transition-colors duration-150 hover:border-brand/50 focus-within:border-brand/60"
    >
      <ServiceIllustration name={service.icon} className="h-28 w-full" />

      <div className="flex flex-1 flex-col px-3 pb-3 pt-4 sm:px-4">
        <div className="flex-1">
          <h3
            lang={lang}
            className={`text-lg font-bold leading-snug text-ink ${lang === 'te' ? 'font-telugu' : ''}`}
          >
            {service.name[lang]}
          </h3>
          <p
            lang={other}
            className={`mt-0.5 text-xs font-medium text-muted ${other === 'te' ? 'font-telugu' : ''}`}
          >
            {service.name[other]}
          </p>
          <p
            lang={lang}
            className={`mt-3 text-sm leading-relaxed text-muted ${lang === 'te' ? 'font-telugu' : ''}`}
          >
            {service.summary[lang]}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
            {tr(ui.services.feeLabel)}
          </span>
          <span className="text-xs font-bold text-brand-dark">
            {tr(ui.services.askAtCounter)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onOpen(service)}
          aria-haspopup="dialog"
          aria-label={`${tr(ui.services.docsButton)} — ${service.name[lang]}`}
          className="btn-secondary mt-3 w-full justify-between px-4 text-left text-[13px] group-hover:border-brand/40 group-hover:bg-surface-2"
        >
          <span className="flex items-center gap-2">
            <FileText className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
            {tr(ui.services.docsButton)}
          </span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </article>
  )
}
