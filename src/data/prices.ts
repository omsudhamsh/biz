import type { PriceEntry } from './types'

/**
 * PRICE SOURCE (owner to fill):
 * https://emunicipal.telangana.gov.in/Files/CitizenServices/Gazette.pdf
 *
 * Reported 2026 values to confirm, kept only as a code comment so nothing is
 * displayed as a fact: Category A ₹62, Category B ₹80, printing/scanning beyond
 * 4 pages ₹2.50/page.
 *
 * Do not show the fee chart until siteConfig.priceChartEnabled is true and
 * every visible entry is confirmed.
 */
export const prices: PriceEntry[] = [
  {
    serviceId: 'caste',
    governmentFee: null,
    serviceCharge: null,
    notes: {
      en: 'To be filled from the Telangana Gazette.',
      te: 'తెలంగాణ గెజిట్ నుండి నింపాలి.',
    },
    confirmed: false,
  },
  {
    serviceId: 'income',
    governmentFee: null,
    serviceCharge: null,
    notes: {
      en: 'To be filled from the Telangana Gazette.',
      te: 'తెలంగాణ గెజిట్ నుండి నింపాలి.',
    },
    confirmed: false,
  },
  {
    serviceId: 'residence',
    governmentFee: null,
    serviceCharge: null,
    notes: {
      en: 'To be filled from the Telangana Gazette.',
      te: 'తెలంగాణ గెజిట్ నుండి నింపాలి.',
    },
    confirmed: false,
  },
  {
    serviceId: 'obc',
    governmentFee: null,
    serviceCharge: null,
    notes: {
      en: 'Confirm the applicable category before publishing.',
      te: 'ప్రచురించే ముందు వర్తించే వర్గాన్ని నిర్ధారించుకోండి.',
    },
    confirmed: false,
  },
  {
    serviceId: 'ebc',
    governmentFee: null,
    serviceCharge: null,
    notes: {
      en: 'Confirm the applicable category before publishing.',
      te: 'ప్రచురించే ముందు వర్తించే వర్గాన్ని నిర్ధారించుకోండి.',
    },
    confirmed: false,
  },
  {
    serviceId: 'pan',
    governmentFee: null,
    serviceCharge: null,
    notes: {
      en: 'PAN fees are set by the PAN service provider.',
      te: 'PAN ఫీజులను PAN సేవా ప్రదాత నిర్ణయిస్తారు.',
    },
    confirmed: false,
  },
  {
    serviceId: 'kalyana-lakshmi',
    governmentFee: null,
    serviceCharge: null,
    notes: {
      en: 'Scheme application is usually free; confirm before publishing.',
      te: 'పథకం దరఖాస్తు సాధారణంగా ఉచితం; ప్రచురించే ముందు నిర్ధారించుకోండి.',
    },
    confirmed: false,
  },
  {
    serviceId: 'epass-scholarship',
    governmentFee: null,
    serviceCharge: null,
    notes: {
      en: 'Biometric authentication charges to be confirmed.',
      te: 'బయోమెట్రిక్ నిర్ధారణ ఛార్జీలు నిర్ధారించాలి.',
    },
    confirmed: false,
  },
]
