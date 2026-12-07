import { business, siteConfig } from '../data/business'
import { ui } from '../data/i18n'
import { prices } from '../data/prices'
import { services } from '../data/services'
import { useLanguage } from '../hooks/useLanguage'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

function formatFee(value: number | null, fallback: string) {
  if (value === null) return fallback
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(value)
}

/**
 * Optional fee chart. It stays hidden until the owner flips
 * siteConfig.priceChartEnabled and marks confirmed entries in prices.ts.
 */
export function PriceChart() {
  const { lang, tr } = useLanguage()
  if (!siteConfig.priceChartEnabled) return null

  const confirmed = prices.filter((entry) => entry.confirmed)
  if (confirmed.length === 0) return null

  return (
    <section id="fees" aria-labelledby="fees-title" className="section bg-surface-2">
      <div className="shell">
        <SectionHeading
          id="fees-title"
          eyebrow={ui.services.feeLabel}
          title={ui.prices.title}
          intro={ui.prices.intro}
        />
        <Reveal>
          <div className="card mt-8 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">{tr(ui.prices.title)}</caption>
              <thead className="bg-surface-2 text-xs uppercase tracking-[0.12em] text-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-bold">
                    {tr(ui.prices.service)}
                  </th>
                  <th scope="col" className="px-4 py-3 font-bold">
                    {tr(ui.prices.governmentFee)}
                  </th>
                  <th scope="col" className="px-4 py-3 font-bold">
                    {tr(ui.prices.serviceCharge)}
                  </th>
                  <th scope="col" className="px-4 py-3 font-bold">
                    {tr(ui.prices.notes)}
                  </th>
                </tr>
              </thead>
              <tbody>
                {confirmed.map((entry) => {
                  const service = services.find((item) => item.id === entry.serviceId)
                  return (
                    <tr key={entry.serviceId} className="border-t border-line">
                      <th scope="row" className="px-4 py-3 font-semibold">
                        {service ? service.name[lang] : entry.serviceId}
                      </th>
                      <td className="px-4 py-3 text-muted">
                        {formatFee(entry.governmentFee, tr(ui.services.askAtCounter))}
                      </td>
                      <td className="px-4 py-3 text-muted">
                        {formatFee(entry.serviceCharge, tr(ui.services.askAtCounter))}
                      </td>
                      <td className="px-4 py-3 text-xs text-muted">{entry.notes[lang]}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Reveal>
        <p className="mt-4 text-xs text-muted">
          {tr(ui.prices.intro)}
          {siteConfig.priceChartLastUpdated ? (
            <>
              {' '}
              {tr(ui.prices.updated)}: {siteConfig.priceChartLastUpdated}.
            </>
          ) : null}{' '}
          {business.name}
        </p>
      </div>
    </section>
  )
}
