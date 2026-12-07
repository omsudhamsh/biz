import { Info, Printer, Share2, X } from 'lucide-react'
import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { m } from 'framer-motion'
import { business } from '../data/business'
import { ui } from '../data/i18n'
import type { DocGroup, Lang, Service } from '../data/types'
import { useLanguage } from '../hooks/useLanguage'
import { ServiceIllustration } from '../illustrations/ServiceIllustration'
import { buildChecklistText } from '../lib/format'
import { printSection } from '../lib/print'
import { shareOnWhatsApp } from '../lib/links'

type DocsModalProps = {
  service: Service
  onClose: () => void
}

const focusableSelector = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

export default function DocsModal({ service, onClose }: DocsModalProps) {
  const { lang, tr } = useLanguage()
  const [activeId, setActiveId] = useState(service.groups[0]?.id ?? '')
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)
  const tabRefs = useRef(new Map<string, HTMLButtonElement>())
  const rawId = useId()
  const id = rawId.replace(/[^a-zA-Z0-9_-]/g, '')

  const activeGroup = service.groups.find((group) => group.id === activeId) ?? service.groups[0]
  const hasTabs = service.groups.length > 1
  const other: Lang = lang === 'en' ? 'te' : 'en'
  const titleId = `docs-title-${id}`

  useEffect(() => {
    setActiveId(service.groups[0]?.id ?? '')
  }, [service])

  useEffect(() => {
    previousFocus.current = document.activeElement as HTMLElement | null
    const body = document.body
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    const originalOverflow = body.style.overflow
    const originalPaddingRight = body.style.paddingRight
    body.style.overflow = 'hidden'
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
    document.documentElement.classList.add('lenis-stopped')

    const focusTimer = window.requestAnimationFrame(() => closeRef.current?.focus())

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const panel = panelRef.current
      if (!panel) return
      const items = Array.from(panel.querySelectorAll<HTMLElement>(focusableSelector)).filter(
        (element) => element.offsetParent !== null || element === document.activeElement,
      )
      if (items.length === 0) {
        event.preventDefault()
        panel.focus()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      const current = document.activeElement

      if (!panel.contains(current)) {
        event.preventDefault()
        first.focus()
        return
      }
      if (event.shiftKey && current === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && current === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      window.cancelAnimationFrame(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      body.style.overflow = originalOverflow
      body.style.paddingRight = originalPaddingRight
      document.documentElement.classList.remove('lenis-stopped')
      previousFocus.current?.focus()
    }
  }, [onClose])

  const selectGroup = (group: DocGroup) => setActiveId(group.id)

  const onTabKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    const lastIndex = service.groups.length - 1
    let nextIndex: number | null = null
    if (event.key === 'ArrowRight') nextIndex = index === lastIndex ? 0 : index + 1
    if (event.key === 'ArrowLeft') nextIndex = index === 0 ? lastIndex : index - 1
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = lastIndex
    if (nextIndex === null) return
    event.preventDefault()
    const nextGroup = service.groups[nextIndex]
    selectGroup(nextGroup)
    tabRefs.current.get(nextGroup.id)?.focus()
  }

  if (!activeGroup) return null

  const checklist = buildChecklistText(service, activeGroup, lang)
  const itemCount = activeGroup.items.length

  return createPortal(
    <div className="modal-shell fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-4">
      <m.div
        className="modal-backdrop absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        aria-hidden="true"
      />

      <m.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="modal-dialog"
      >
        <div className="flex items-start gap-3 border-b border-line p-4 pr-3 sm:p-5">
          <ServiceIllustration name={service.icon} className="h-16 w-20 shrink-0" />
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand">
              {tr(ui.docs.title)}
            </p>
            <h2 id={titleId} lang={lang} className="mt-0.5 text-lg font-bold leading-snug sm:text-xl">
              {service.name[lang]}
            </h2>
            <p lang={other} className={`mt-0.5 text-xs text-muted ${other === 'te' ? 'font-telugu' : ''}`}>
              {service.name[other]}
            </p>
            <p className="mt-2 inline-flex rounded-md border border-line bg-brand-soft px-2.5 py-1 text-[11px] font-semibold text-brand-dark">
              {tr(ui.docs.priceNote)}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={tr(ui.docs.close)}
            className="icon-button -mr-1 -mt-1"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {hasTabs ? (
          <div className="border-b border-line px-4 pt-3 sm:px-5">
            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {tr(ui.docs.choose)}
            </p>
            <div role="tablist" aria-label={tr(ui.docs.choose)} className="flex gap-1 overflow-x-auto">
              {service.groups.map((group, index) => {
                const selected = group.id === activeGroup.id
                return (
                  <button
                    key={group.id}
                    ref={(element) => {
                      if (element) tabRefs.current.set(group.id, element)
                      else tabRefs.current.delete(group.id)
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${id}-${group.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${id}-${group.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => selectGroup(group)}
                    onKeyDown={(event) => onTabKeyDown(event, index)}
                    className={`min-h-[44px] shrink-0 rounded-t-md border-b-2 px-3 py-2 text-sm font-semibold transition-colors duration-150 ${
                      selected
                        ? 'border-accent text-ink'
                        : 'border-transparent text-muted hover:text-ink'
                    }`}
                  >
                    {tr(group.label)}
                  </button>
                )
              })}
            </div>
          </div>
        ) : null}

        <div
          role={hasTabs ? 'tabpanel' : undefined}
          id={hasTabs ? `panel-${id}-${activeGroup.id}` : undefined}
          aria-labelledby={hasTabs ? `tab-${id}-${activeGroup.id}` : undefined}
          tabIndex={0}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain focus-visible:outline-none"
        >
          <div data-print-section="docs" className="printable px-4 py-4 sm:px-5 sm:py-5">
            <div className="print-only mb-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand">
                {business.name}
              </p>
              <p className="print-title mt-1">{service.name[lang]}</p>
              <p className="print-muted mt-1">
                {tr(ui.docs.printHeading)} · {tr(activeGroup.label)} · {itemCount}{' '}
                {tr(ui.docs.documentsCount)}
              </p>
              <p className="print-muted">
                {business.address[lang]} · {business.phoneDisplay.join(' / ')}
              </p>
              <div className="print-divider" />
            </div>

            {service.intro?.length ? (
              <div className="mb-4 space-y-2 rounded-lg border border-line bg-surface-2 p-3.5 text-sm leading-relaxed text-ink">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-dark">
                  {tr(ui.docs.howLabel)}
                </p>
                {service.intro.map((paragraph) => (
                  <p key={paragraph.en}>{paragraph[lang]}</p>
                ))}
              </div>
            ) : null}

            {hasTabs ? (
              <div className="mb-2 flex items-center justify-between gap-3">
                <h3 className="text-sm font-bold text-ink">{tr(activeGroup.label)}</h3>
                <span className="chip">
                  {itemCount} {tr(ui.docs.documentsCount)}
                </span>
              </div>
            ) : (
              <div className="mb-2 flex items-center justify-between gap-3">
                <h3 className="text-sm font-bold text-ink">{tr(ui.docs.title)}</h3>
                <span className="chip">
                  {itemCount} {tr(ui.docs.documentsCount)}
                </span>
              </div>
            )}

            <ol className="doc-list mt-1">
              {activeGroup.items.map((item, index) => (
                <li key={item.en} className="doc-item">
                  <span aria-hidden="true" className="doc-number">
                    {index + 1}
                  </span>
                  <span lang={lang} className={lang === 'te' ? 'font-telugu' : undefined}>
                    {item[lang]}
                  </span>
                </li>
              ))}
            </ol>

            {service.note ? (
              <div className="mt-4 flex gap-2.5 rounded-lg border border-line bg-surface-2 p-3.5 text-sm leading-relaxed text-ink">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <p>
                  <span className="font-bold">{tr(ui.docs.noteLabel)}: </span>
                  <span lang={lang} className={lang === 'te' ? 'font-telugu' : undefined}>
                    {service.note[lang]}
                  </span>
                </p>
              </div>
            ) : null}

            <p className="mt-4 text-xs leading-relaxed text-muted">{tr(ui.docs.modalHint)}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-line bg-surface p-3 sm:flex-row sm:justify-end sm:p-4">
          <button
            type="button"
            onClick={() => printSection('docs')}
            className="btn-secondary px-3 text-xs sm:text-sm"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            {tr(ui.docs.print)}
          </button>
          <a
            href={shareOnWhatsApp(checklist)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp px-3 text-xs sm:text-sm"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            {tr(ui.docs.share)}
          </a>
        </div>
      </m.div>
    </div>,
    document.body,
  )
}
