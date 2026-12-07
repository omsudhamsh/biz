import type { LocalizedString } from './types'

/**
 * Public site settings that are safe to change without touching components.
 */
type SiteConfig = {
  siteUrl: string
  priceChartEnabled: boolean
  priceChartLastUpdated: string | null
}

export const siteConfig: SiteConfig = {
  /** Update this if the final domain is different (also update index.html, sitemap.xml and robots.txt). */
  siteUrl: 'https://deepameeseva.in',
  /** Hidden until the owner fills in confirmed government fees in prices.ts. */
  priceChartEnabled: false,
  /** Example: '2026-12-07'. Shown only when the chart is enabled. */
  priceChartLastUpdated: null,
}

export type Business = {
  name: string
  nameTe: string
  tagline: LocalizedString
  address: LocalizedString
  addressShort: LocalizedString
  phones: string[]
  phoneDisplay: string[]
  whatsapp: string[]
  mapsUrl: string
  coordinates: { lat: number; lng: number }
  hours: {
    isPlaceholder: boolean
    display: LocalizedString
  }
  logos: {
    modern: string
    english: string
    telugu: string
  }
  disclaimer: LocalizedString
  chargesNotice: LocalizedString
  grievanceNumbers: string[]
}

export const business: Business = {
  name: 'Deepa MeeSeva',
  nameTe: 'దీప మీ సేవ',
  tagline: {
    en: 'MeeSeva & Online Services',
    te: 'మీ సేవ & ఆన్‌లైన్ సేవలు',
  },
  address: {
    en: 'Ramareddy Village & Mandal, Kamareddy District, Telangana – 503144',
    te: 'రామారెడ్డి గ్రామం & మండలం, కామారెడ్డి జిల్లా, తెలంగాణ – 503144',
  },
  addressShort: {
    en: 'Ramareddy, Kamareddy, Telangana',
    te: 'రామారెడ్డి, కామారెడ్డి, తెలంగాణ',
  },
  phones: ['9912972558', '7013927558'],
  phoneDisplay: ['+91 99129 72558', '+91 70139 27558'],
  whatsapp: ['919912972558', '917013927558'],
  mapsUrl:
    'https://www.google.com/maps/place/Deepa+Meeseva/@18.4070816,78.3671646,17z/data=!3m1!4b1!4m6!3m5!1s0x3bcc4b19d7ecf967:0x228b078ef8ce3c75!8m2!3d18.4070816!4d78.3671646!16s%2Fg%2F11ssx55fzr!5m1!1e1?hl=en-GB',
  coordinates: { lat: 18.4070816, lng: 78.3671646 },
  hours: {
    // PLACEHOLDER — owner to fill in real opening hours.
    isPlaceholder: true,
    display: {
      en: 'Opening hours to be updated — please call before visiting.',
      te: 'తెరిచే సమయాలు త్వరలో నవీకరించబడతాయి — రాకముందు దయచేసి కాల్ చేయండి.',
    },
  },
  logos: {
    modern: 'logos/MeesevaLogo-Modern.webp',
    english: 'logos/MeesevaLogo-Eng.webp',
    telugu: 'logos/MeesevaLogo-Tel.webp',
  },
  disclaimer: {
    en: 'Deepa MeeSeva is an authorised assisted-service centre. Official certificates and approvals are issued solely by the Government of Telangana.',
    te: 'దీప మీసేవ ఒక అధికారిక సహాయక సేవా కేంద్రం. అధికారిక ధృవపత్రాలు మరియు ఆమోదాలు తెలంగాణ ప్రభుత్వం మాత్రమే జారీ చేస్తుంది.',
  },
  chargesNotice: {
    // VERIFY with official source before changing the grievance numbers.
    en: 'Charges are fixed by the Government. If anyone charges extra, complain at 1100 or 1800-425-1110.',
    te: 'ఛార్జీలను ప్రభుత్వమే నిర్ణయిస్తుంది. ఎవరైనా అదనపు ఛార్జీ వసూలు చేస్తే 1100 లేదా 1800-425-1110కు ఫిర్యాదు చేయండి.',
  },
  grievanceNumbers: ['1100', '1800-425-1110'],
}
