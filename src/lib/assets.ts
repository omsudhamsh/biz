/**
 * Prefix public assets with Vite's base URL so sub-path deploys keep working.
 * The SSR build ignores a relative `base` and reports `/`, so normalise that to
 * `./` to keep the prerendered HTML identical to the client render.
 */
export function asset(path: string) {
  const base = import.meta.env.BASE_URL === '/' ? './' : import.meta.env.BASE_URL
  return `${base}${path.replace(/^\/+/, '')}`
}
