import { business } from '../data/business'
import type { DocGroup, Lang, Service } from '../data/types'

export function buildChecklistText(service: Service, group: DocGroup, lang: Lang) {
  const lines: string[] = [
    `${business.name} — ${service.name[lang]}`,
    group.label[lang],
    '',
    ...group.items.map((item, index) => `${index + 1}. ${item[lang]}`),
  ]

  if (service.note) {
    lines.push('', lang === 'te' ? 'గమనిక' : 'Note', service.note[lang])
  }

  lines.push(
    '',
    business.address[lang],
    lang === 'te' ? 'ఫోన్' : 'Phone',
    business.phoneDisplay.join(' / '),
  )

  return lines.join('\n')
}
