import { Phone } from 'lucide-react'
import { business } from '../data/business'
import { ui } from '../data/i18n'
import { useLanguage } from '../hooks/useLanguage'
import { primaryPhone, telHref, waHref } from '../lib/links'
import { BrandIcon } from './BrandIcon'

export function StickyCallBar() {
  const { tr } = useLanguage()
  const whatsapp = waHref(primaryPhone, tr(ui.generic.whatsappMessage))

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface md:hidden print:hidden">
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2">
        <a
          href={telHref(primaryPhone)}
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-md bg-accent px-2 text-[11px] font-bold text-on-brand transition-colors duration-150 hover:bg-accent-hover"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          {tr(ui.sticky.call)}
        </a>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-md bg-[#0e7166] px-2 text-[11px] font-bold text-white transition-colors duration-150 hover:bg-[#0a5d55]"
        >
          <BrandIcon name="whatsapp" className="h-4 w-4 rounded-full bg-white p-0.5" />
          {tr(ui.sticky.whatsapp)}
        </a>
        <a
          href={business.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-md border border-line bg-surface-2 px-2 text-[11px] font-bold text-ink transition-colors duration-150 hover:bg-surface"
        >
          <BrandIcon name="googleMaps" className="h-4 w-4" />
          {tr(ui.sticky.directions)}
        </a>
      </div>
    </div>
  )
}
