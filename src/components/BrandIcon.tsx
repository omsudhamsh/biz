import { asset } from '../lib/assets'

type BrandIconName = 'googleMaps' | 'whatsapp'

const iconAssets: Record<BrandIconName, string> = {
  googleMaps: 'brand/google-maps.svg',
  whatsapp: 'brand/whatsapp.svg',
}

export function BrandIcon({ name, className }: { name: BrandIconName; className: string }) {
  return (
    <img
      src={asset(iconAssets[name])}
      alt=""
      aria-hidden="true"
      width={24}
      height={24}
      className={`shrink-0 object-contain ${className}`}
    />
  )
}
