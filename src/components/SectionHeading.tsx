import type { LocalizedString } from '../data/types'
import { useLanguage } from '../hooks/useLanguage'
import { Reveal } from './Reveal'

type SectionHeadingProps = {
  id?: string
  eyebrow: LocalizedString
  title: LocalizedString
  intro?: LocalizedString
  align?: 'left' | 'center'
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = 'left',
}: SectionHeadingProps) {
  const { tr } = useLanguage()
  const alignment = align === 'center' ? 'text-center' : ''
  const introAlignment = align === 'center' ? 'mx-auto' : ''

  return (
    <Reveal>
      <div className={`max-w-3xl ${alignment}`}>
        <p className="eyebrow">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
          {tr(eyebrow)}
        </p>
        <h2 id={id} className="section-title">
          {tr(title)}
        </h2>
        {intro ? <p className={`section-intro ${introAlignment}`}>{tr(intro)}</p> : null}
      </div>
    </Reveal>
  )
}
