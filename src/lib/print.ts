export type PrintTarget = 'docs' | 'land'

/**
 * Show only one printable section while the browser print dialog is open.
 * The matching print CSS lives in src/styles/print.css.
 */
export function printSection(target: PrintTarget) {
  const body = document.body
  body.dataset.printTarget = target

  let cleaned = false
  const cleanup = () => {
    if (cleaned) return
    cleaned = true
    delete body.dataset.printTarget
    window.removeEventListener('afterprint', cleanup)
  }

  window.addEventListener('afterprint', cleanup)
  window.print()
  // Fallback for browsers that do not fire afterprint.
  window.setTimeout(cleanup, 1500)
}
