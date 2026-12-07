import { business } from '../data/business'

function digits(value: string) {
  return value.replace(/\D/g, '')
}

/** `9912972558` -> `tel:+919912972558` */
export function telHref(phone: string) {
  const clean = digits(phone)
  return `tel:+91${clean.slice(-10)}`
}

/** Accepts a 10-digit number or a 91-prefixed number. */
export function whatsappNumber(phone: string) {
  const clean = digits(phone)
  return clean.length > 10 ? clean : `91${clean}`
}

export function waHref(phone: string, message?: string) {
  const base = `https://wa.me/${whatsappNumber(phone)}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export function shareOnWhatsApp(text: string) {
  return `https://wa.me/?text=${encodeURIComponent(text)}`
}

export const primaryPhone = business.phones[0]
export const secondaryPhone = business.phones[1]
