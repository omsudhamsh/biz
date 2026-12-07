type BrandMarkProps = {
  className?: string
  title?: string
}

/**
 * Original Deepa MeeSeva mark — a document with a tick.
 * This is intentionally not a copy or trace of the official MeeSeva artwork.
 */
export function BrandMark({ className = 'h-10 w-10', title }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <rect width="48" height="48" rx="13" fill="#0F294A" />
      <path
        d="M14 10.5h14.5L35 17v20a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V13.5a3 3 0 0 1 3-3Z"
        fill="#ffffff"
      />
      <path d="M28.5 10.5V16a1.5 1.5 0 0 0 1.5 1.5h5" fill="#E2E8F0" />
      <path
        d="M17 23h13M17 28.5h9"
        stroke="#0F294A"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="m23 36 3.2 3.2L34 30.5"
        fill="none"
        stroke="#0F294A"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
