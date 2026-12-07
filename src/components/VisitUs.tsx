import { Clock, ExternalLink, MapPin, Phone, X } from 'lucide-react'
import { useRef } from 'react'
import googleReviewQr from '../../Images/Google Rvw.png'
import { business } from '../data/business'
import { ui } from '../data/i18n'
import { useLanguage } from '../hooks/useLanguage'
import { useLazyVisible } from '../hooks/useLazyVisible'
import { telHref, waHref } from '../lib/links'
import { BrandIcon } from './BrandIcon'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const mapEmbed = `https://maps.google.com/maps?q=${business.coordinates.lat},${business.coordinates.lng}&z=17&output=embed`
const googleReviewUrl = 'https://g.page/r/CXU8zviOB4siEBM/review'

export function VisitUs() {
  const { lang, tr } = useLanguage()
  const { ref: mapRef, visible } = useLazyVisible<HTMLDivElement>()
  const qrDialogRef = useRef<HTMLDialogElement>(null)
  const whatsappMessage = tr(ui.generic.whatsappMessage)

  return (
    <section id="visit-us" aria-labelledby="visit-title" className="section">
      <div className="shell">
        <SectionHeading
          id="visit-title"
          eyebrow={ui.visit.eyebrow}
          title={ui.visit.title}
          intro={ui.visit.intro}
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="card h-full p-5 sm:p-6">
              <div className="space-y-5">
                <div className="flex gap-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-line bg-surface-2 text-brand">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-muted">
                      {tr(ui.visit.addressLabel)}
                    </h3>
                    <p lang={lang} className={`mt-1 text-[15px] leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                      {business.address[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-line bg-surface-2 text-brand">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-muted">
                      {tr(ui.visit.hoursLabel)}
                    </h3>
                    <p lang={lang} className={`mt-1 text-[15px] leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                      {business.hours.display[lang]}
                    </p>
                    <a
                      href={telHref(business.phones[0])}
                      className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-brand-dark underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      {tr(ui.visit.hoursPrompt)}
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-muted">
                    {tr(ui.visit.phonesLabel)}
                  </h3>
                  <div className="mt-2 space-y-2">
                    {business.phones.map((phone, index) => (
                      <div
                        key={phone}
                        className="flex items-center justify-between gap-3 rounded-lg border border-line bg-surface-2 px-3 py-2"
                      >
                        <a
                          href={telHref(phone)}
                          className="min-h-[44px] py-2 text-[15px] font-bold text-ink underline-offset-4 hover:text-brand-dark hover:underline"
                        >
                          {business.phoneDisplay[index]}
                        </a>
                        <div className="flex items-center gap-1.5">
                          <a
                            href={telHref(phone)}
                            aria-label={`${tr(ui.visit.call)} ${business.phoneDisplay[index]}`}
                            className="icon-button"
                          >
                            <Phone className="h-4 w-4" aria-hidden="true" />
                          </a>
                          <a
                            href={waHref(phone, whatsappMessage)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${tr(ui.visit.whatsapp)} ${business.phoneDisplay[index]}`}
                            className="icon-button text-[#0e7166] dark:text-[#5ed6c4]"
                          >
                            <BrandIcon name="whatsapp" className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-lg border border-line bg-surface-2 p-3">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={tr(ui.visit.reviewQrExpand)}
                    onClick={() => qrDialogRef.current?.showModal()}
                    className="shrink-0 rounded-lg"
                  >
                    <img
                      src={googleReviewQr}
                      alt=""
                      width={454}
                      height={509}
                      loading="lazy"
                      className="h-32 w-32 rounded-lg bg-white object-contain p-1"
                    />
                  </button>
                  <div>
                    <h3 className="text-sm font-bold text-ink">
                      {tr(ui.visit.reviewPrompt)}
                    </h3>
                    <p className="mt-1 text-xs text-muted">{tr(ui.visit.reviewQrExpand)}</p>
                    <a
                      href={googleReviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-brand-dark underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
                    >
                      {tr(ui.visit.reviewLink)}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <a
                  href={business.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  <BrandIcon name="googleMaps" className="h-4 w-4 rounded-sm bg-white p-0.5" />
                  {tr(ui.visit.directions)}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="card flex h-full flex-col overflow-hidden p-2">
              <div ref={mapRef} className="relative min-h-[300px] flex-1 overflow-hidden rounded-lg bg-surface-2 lg:min-h-[420px]">
                {visible ? (
                  <iframe
                    src={mapEmbed}
                    title={tr(ui.visit.mapTitle)}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="h-full min-h-[300px] w-full border-0 lg:min-h-[420px]"
                  />
                ) : (
                  <div className="flex h-full min-h-[300px] flex-col items-center justify-center gap-3 p-6 text-center lg:min-h-[420px]">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-md border border-line bg-surface text-brand">
                      <MapPin className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <p className="max-w-xs text-sm leading-relaxed text-muted">{tr(ui.visit.mapLoading)}</p>
                  </div>
                )}
              </div>
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex min-h-[48px] items-center justify-between gap-3 rounded-md px-3 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-surface-2"
              >
                <span className="flex items-center gap-2">
                  <BrandIcon name="googleMaps" className="h-4 w-4" />
                  {tr(ui.visit.mapButton)}
                </span>
                <ExternalLink className="h-4 w-4 text-muted" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <dialog
        ref={qrDialogRef}
        aria-labelledby="review-qr-dialog-title"
        onCancel={(event) => {
          event.preventDefault()
          qrDialogRef.current?.close()
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            qrDialogRef.current?.close()
          }
        }}
        className="qr-dialog fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[min(90vw,28rem)] max-w-none rounded-lg border border-line bg-surface p-5 text-ink sm:p-6"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id="review-qr-dialog-title" className="text-lg font-bold">
            {tr(ui.visit.reviewLink)}
          </h2>
          <button
            type="button"
            aria-label={tr(ui.docs.close)}
            onClick={() => qrDialogRef.current?.close()}
            className="icon-button"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <img
          src={googleReviewQr}
          alt={tr(ui.visit.reviewQrAlt)}
          width={454}
          height={509}
          className="mx-auto mt-4 max-h-[min(70vh,32rem)] w-full max-w-[26rem] object-contain"
        />
      </dialog>
    </section>
  )
}
