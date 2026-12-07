import type { ReactNode } from 'react'
import type { IllustrationName } from '../data/types'

const teal = '#0F294A'
const tealDark = '#0B1F38'
const mint = '#E2E8F0'
const cream = '#FFFFFF'
const saffron = '#0F294A'
const saffronSoft = '#E8EEF6'
const white = '#ffffff'

const art: Record<IllustrationName, ReactNode> = {
  caste: (
    <>
      <rect x="28" y="13" width="53" height="64" rx="7" fill={cream} stroke={tealDark} strokeWidth="2.5" />
      <path d="M65 13v13a3 3 0 0 0 3 3h13" fill={mint} stroke={tealDark} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M39 36h27M39 45h23M39 54h15" stroke={teal} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="84" cy="60" r="15" fill={saffronSoft} stroke={saffron} strokeWidth="2.5" />
      <path d="m77 60 4.7 4.7L91 54" fill="none" stroke={saffron} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m78 74-3 9 9-4 9 4-3-9" fill={saffron} opacity="0.85" />
    </>
  ),
  income: (
    <>
      <rect x="22" y="16" width="52" height="60" rx="7" fill={cream} stroke={tealDark} strokeWidth="2.5" />
      <path d="M32 30h24M32 39h19M32 48h23" stroke={teal} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="84" cy="46" r="17" fill={saffron} />
      <text x="84" y="53" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="700" fill={white}>
        ₹
      </text>
      <path d="M71 70h27" stroke={teal} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  residence: (
    <>
      <path d="M29 51 60 25l31 26" fill="none" stroke={tealDark} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M37 48v28h46V48" fill={cream} stroke={tealDark} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="52" y="56" width="16" height="20" rx="2" fill={teal} />
      <rect x="43" y="56" width="6" height="7" rx="1" fill={mint} stroke={teal} strokeWidth="1.5" />
      <rect x="71" y="56" width="6" height="7" rx="1" fill={mint} stroke={teal} strokeWidth="1.5" />
      <circle cx="88" cy="30" r="12" fill={saffron} />
      <path d="m83 30 3.2 3.2L94 26" fill="none" stroke={white} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  obc: (
    <>
      <rect x="23" y="14" width="46" height="59" rx="7" fill={cream} stroke={tealDark} strokeWidth="2.5" />
      <path d="M33 29h20M33 37h26M33 45h17" stroke={teal} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="77" cy="44" r="11" fill={mint} stroke={tealDark} strokeWidth="2.5" />
      <path d="M61 75c1-11 7-17 16-17s15 6 16 17" fill={teal} />
      <circle cx="96" cy="33" r="8" fill={saffronSoft} stroke={saffron} strokeWidth="2.3" />
      <path d="m92 33 2.7 2.7L100 30" fill="none" stroke={saffron} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  ebc: (
    <>
      <rect x="24" y="14" width="52" height="62" rx="7" fill={cream} stroke={tealDark} strokeWidth="2.5" />
      <path d="M34 29h24M34 38h27M34 47h14" stroke={teal} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M78 62c-10-4-12-15-7-22 9 2 14 8 14 16 0-9 5-16 14-19 4 10-3 21-15 25Z" fill={mint} stroke={teal} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M85 48v21" stroke={teal} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="95" cy="29" r="10" fill={saffron} />
      <path d="m91 29 2.7 2.7L100 26" fill="none" stroke={white} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  pan: (
    <>
      <rect x="18" y="26" width="84" height="53" rx="9" fill={cream} stroke={tealDark} strokeWidth="2.5" />
      <rect x="26" y="36" width="17" height="13" rx="3" fill={saffronSoft} stroke={saffron} strokeWidth="2" />
      <path d="M30 40h9M30 45h6" stroke={saffron} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="37" cy="64" r="7" fill={mint} stroke={teal} strokeWidth="2" />
      <path d="M28 77c1-5 4-8 9-8s8 3 9 8" fill={teal} />
      <path d="M54 38h35M54 46h28M54 57h22M54 65h31" stroke={teal} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M77 20h25v12H77z" fill={teal} />
      <path d="M82 26h15" stroke={white} strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  kalyana: (
    <>
      <circle cx="48" cy="50" r="21" fill="none" stroke={teal} strokeWidth="5" />
      <circle cx="72" cy="50" r="21" fill="none" stroke={saffron} strokeWidth="5" />
      <path d="M60 34c2-4 7-5 10-2 3-3 8-2 10 2 2 5-4 10-10 14-6-4-12-9-10-14Z" fill={saffronSoft} stroke={saffron} strokeWidth="2" />
      <path d="M32 80h56" stroke={tealDark} strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
      <circle cx="29" cy="26" r="4" fill={saffron} />
      <circle cx="93" cy="28" r="3" fill={teal} />
    </>
  ),
  scholarship: (
    <>
      <path d="M24 33 60 17l36 16-36 16-36-16Z" fill={teal} />
      <path d="M40 41v14c0 5 8 9 20 9s20-4 20-9V41" fill={cream} stroke={tealDark} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M96 33v22" stroke={saffron} strokeWidth="3" strokeLinecap="round" />
      <circle cx="96" cy="59" r="4" fill={saffron} />
      <path d="M47 72c0 4 5 7 13 7s13-3 13-7" fill="none" stroke={saffron} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M42 80c1 3 8 6 18 6s17-3 18-6" fill="none" stroke={teal} strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
    </>
  ),
  other: (
    <>
      <rect x="42" y="12" width="42" height="68" rx="9" fill={cream} stroke={tealDark} strokeWidth="2.5" />
      <rect x="48" y="22" width="30" height="44" rx="4" fill={mint} />
      <path d="M58 70h10" stroke={teal} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M52 28h22M52 36h16M52 44h20" stroke={teal} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M21 33c-8 4-11 14-7 22 3 6 9 9 15 9l-4 7 12-6" fill={saffron} />
      <path d="M18 48h13" stroke={white} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M93 50c7-3 12-10 11-18" fill="none" stroke={teal} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="91" cy="55" r="3" fill={teal} />
    </>
  ),
}

type ServiceIllustrationProps = {
  name: IllustrationName
  className?: string
}

/**
 * Small flat illustrations. Decorative, so they are hidden from screen readers;
 * the service name beside them carries the meaning.
 */
export function ServiceIllustration({ name, className = 'h-24 w-full' }: ServiceIllustrationProps) {
  return (
    <div className={`relative overflow-hidden rounded-lg border border-line bg-surface-2 ${className}`}>
      <div className="absolute -right-4 -top-5 h-16 w-16 rounded-full bg-surface/40" />
      <div className="absolute -bottom-6 -left-5 h-20 w-20 rounded-full bg-surface/30" />
      <svg viewBox="0 0 120 90" className="relative h-full w-full" aria-hidden="true" focusable="false">
        {art[name]}
      </svg>
    </div>
  )
}
