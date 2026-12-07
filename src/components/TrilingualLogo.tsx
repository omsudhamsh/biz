import { AnimatePresence, m } from 'framer-motion'
import { useEffect, useState } from 'react'
import { business } from '../data/business'
import { useLanguage } from '../hooks/useLanguage'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { BrandMark } from '../illustrations/BrandMark'
import { asset } from '../lib/assets'

const words = [
  {
    id: 'te',
    text: 'మీ సేవ',
    lang: 'te',
    dir: 'ltr' as const,
    className:
      'font-telugu text-[clamp(3.25rem,13vw,7.75rem)] font-bold leading-[1.35] text-brand-dark dark:text-brand',
  },
  {
    id: 'en',
    text: 'MeeSeva',
    lang: 'en',
    dir: 'ltr' as const,
    className:
      'font-sans text-[clamp(3rem,12.5vw,7.5rem)] font-extrabold tracking-[-0.045em] text-brand-dark dark:text-brand',
  },
  {
    id: 'ur',
    // NATIVE SPEAKER TO VERIFY SPELLING
    text: 'می سیوا',
    lang: 'ur',
    dir: 'rtl' as const,
    className:
      'font-urdu text-[clamp(2.5rem,10vw,6rem)] font-semibold leading-[1.8] text-brand-dark dark:text-brand',
  },
]

const SLOT_MS = 1500 // 3 × 1.5 s = 4.5 s full cycle
const CROSSFADE_S = 0.32

function MeesevaLogo() {
  return (
    <span className="inline-flex h-10 w-24 shrink-0 items-center justify-center rounded-lg bg-white px-1.5 sm:h-12 sm:w-28">
      <img
        src={asset(business.logos.english)}
        alt="MeeSeva"
        width={112}
        height={64}
        className="max-h-full max-w-full object-contain"
      />
    </span>
  )
}

export function TrilingualLogo() {
  const reduced = usePrefersReducedMotion()
  const { lang } = useLanguage()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (reduced) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % words.length)
    }, SLOT_MS)
    return () => window.clearInterval(timer)
  }, [reduced])

  if (reduced) {
    return (
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-3 sm:gap-4">
          <BrandMark className="h-14 w-14 sm:h-16 sm:w-16" />
          <span className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Deepa</span>
          <MeesevaLogo />
        </div>
        <h1
          aria-label={business.name}
          aria-live="off"
          className="mt-2 font-sans text-[clamp(3rem,12vw,7rem)] font-extrabold leading-none tracking-[-0.045em] text-brand-dark dark:text-brand"
        >
          MeeSeva
        </h1>
        <p className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm font-semibold text-muted">
          <span lang="te" className="font-telugu">
            మీ సేవ
          </span>
          <span aria-hidden="true" className="text-line">
            |
          </span>
          <span lang="ur" dir="rtl" className="font-urdu">
            می سیوا
          </span>
        </p>
      </div>
    )
  }

  const active = words[index]

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-3 sm:gap-4">
        <BrandMark className="h-14 w-14 shrink-0 sm:h-16 sm:w-16" />
        <span className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Deepa</span>
        <MeesevaLogo />
      </div>

      {/* Fixed-size stage: the three scripts never move the layout. */}
      <h1
        aria-label={business.name}
        aria-live="off"
        className="relative mt-1 flex h-[clamp(5.75rem,17vw,10rem)] w-[min(94vw,54rem)] items-center justify-center"
      >
        <AnimatePresence initial={false}>
          <m.span
            key={active.id}
            aria-hidden="true"
            lang={active.lang}
            dir={active.dir}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: CROSSFADE_S, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute inset-0 flex items-center justify-center whitespace-nowrap ${active.className}`}
            style={{ willChange: 'transform, opacity' }}
          >
            {active.text}
          </m.span>
        </AnimatePresence>
      </h1>

      <p className="mt-1 text-center text-[13px] font-semibold uppercase tracking-[0.24em] text-muted">
        {lang === 'te' ? business.tagline.te : business.tagline.en}
      </p>
    </div>
  )
}
