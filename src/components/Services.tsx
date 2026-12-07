import { Loader2, Phone, Plus } from 'lucide-react'
import { lazy, Suspense, useCallback, useState } from 'react'
import { createPortal } from 'react-dom'
import { ui } from '../data/i18n'
import { services } from '../data/services'
import type { Service } from '../data/types'
import { useLanguage } from '../hooks/useLanguage'
import { primaryPhone, telHref, waHref } from '../lib/links'
import { BrandIcon } from './BrandIcon'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'
import { ServiceCard } from './ServiceCard'

const loadDocsModal = () => import('./DocsModal')
const DocsModal = lazy(loadDocsModal)

function DocsLoading({ label }: { label: string }) {
  return createPortal(
    <div className="fixed inset-0 z-[80] grid place-items-center bg-[#0f172a]/60 p-4">
      <div role="status" className="card flex items-center gap-3 px-5 py-4 text-sm font-semibold">
        <Loader2 className="h-5 w-5 animate-spin text-brand" aria-hidden="true" />
        {label}
      </div>
    </div>,
    document.body,
  )
}

function HelpCard() {
  const { tr } = useLanguage()
  const whatsapp = waHref(primaryPhone, tr(ui.generic.whatsappMessage))

  return (
    <div className="card flex h-full flex-col justify-between p-5">
      <div>
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-line bg-surface-2 text-brand">
          <Plus className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-xl font-bold leading-snug text-ink">{tr(ui.services.helpTitle)}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{tr(ui.services.helpBody)}</p>
      </div>
      <div className="mt-5 flex flex-col gap-2">
        <a href={telHref(primaryPhone)} className="btn-primary w-full">
          <Phone className="h-4 w-4" aria-hidden="true" />
          {tr(ui.services.helpCall)}
        </a>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp w-full"
        >
          <BrandIcon name="whatsapp" className="h-4 w-4 rounded-full bg-white p-0.5" />
          {tr(ui.services.helpWhatsapp)}
        </a>
      </div>
    </div>
  )
}

export function Services() {
  const { tr } = useLanguage()
  const [selected, setSelected] = useState<Service | null>(null)

  const closeModal = useCallback(() => setSelected(null), [])
  const prefetch = useCallback(() => {
    void loadDocsModal().catch(() => undefined)
  }, [])

  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <div className="shell">
        <SectionHeading
          id="services-title"
          eyebrow={ui.services.eyebrow}
          title={ui.services.title}
          intro={ui.services.intro}
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={Math.min(index * 0.035, 0.2)}>
              <ServiceCard service={service} onOpen={setSelected} onPrefetch={prefetch} />
            </Reveal>
          ))}
          <Reveal delay={0.12}>
            <HelpCard />
          </Reveal>
        </div>
      </div>

      {selected ? (
        <Suspense fallback={<DocsLoading label={tr(ui.docs.loading)} />}>
          <DocsModal service={selected} onClose={closeModal} />
        </Suspense>
      ) : null}
    </section>
  )
}
