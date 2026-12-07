import type { OtherService } from './types'

/**
 * OWNER TO CONFIRM: set `enabled: false` for any service you do not offer.
 * Disabled items disappear from the public page automatically.
 */
export const otherServices: OtherService[] = [
  {
    id: 'aadhaar',
    name: { en: 'Aadhaar-related assistance', te: 'ఆధార్ సంబంధిత సహాయం' },
    description: {
      en: 'Aadhaar-related guidance and permitted online assistance.',
      te: 'ఆధార్ సంబంధిత మార్గదర్శకం మరియు అనుమతించిన ఆన్‌లైన్ సహాయం.',
    },
    icon: 'fingerprint',
    enabled: true, // OWNER TO CONFIRM
  },
  {
    id: 'birth-death',
    name: { en: 'Birth / Death certificates', te: 'జనన / మరణ ధృవపత్రాలు' },
    description: {
      en: 'Applications, corrections and certificate printing support.',
      te: 'దరఖాస్తులు, సవరణలు మరియు ధృవపత్రం ప్రింటింగ్ సహాయం.',
    },
    icon: 'baby',
    enabled: true, // OWNER TO CONFIRM
  },
  {
    id: 'rta',
    name: { en: 'Driving licence / RTA services', te: 'డ్రైవింగ్ లైసెన్స్ / RTA సేవలు' },
    description: {
      en: 'Learner licence, renewal and RTA form assistance.',
      te: 'లెర్నర్ లైసెన్స్, పునరుద్ధరణ మరియు RTA ఫారం సహాయం.',
    },
    icon: 'car',
    enabled: true, // OWNER TO CONFIRM
  },
  {
    id: 'bills',
    name: { en: 'Electricity & utility bill payments', te: 'విద్యుత్ & యుటిలిటీ బిల్లు చెల్లింపులు' },
    description: {
      en: 'Pay electricity and other utility bills online.',
      te: 'విద్యుత్ మరియు ఇతర యుటిలిటీ బిల్లులను ఆన్‌లైన్‌లో చెల్లించండి.',
    },
    icon: 'zap',
    enabled: true, // OWNER TO CONFIRM
  },
  {
    id: 'form-filling',
    name: { en: 'Online form filling', te: 'ఆన్‌లైన్ ఫారం నింపడం' },
    description: {
      en: 'Assistance with government and education online forms.',
      te: 'ప్రభుత్వ మరియు విద్యా ఆన్‌లైన్ ఫారాలకు సహాయం.',
    },
    icon: 'file-edit',
    enabled: true, // OWNER TO CONFIRM
  },
  {
    id: 'printing',
    name: { en: 'Printing / Xerox / Scanning', te: 'ప్రింటింగ్ / జిరాక్స్ / స్కానింగ్' },
    description: {
      en: 'Print, copy and scan documents at the counter.',
      te: 'కౌంటర్‌లో పత్రాలను ప్రింట్, కాపీ మరియు స్కాన్ చేయండి.',
    },
    icon: 'printer',
    enabled: true, // OWNER TO CONFIRM
  },
  {
    id: 'photos',
    name: { en: 'Passport photos', te: 'పాస్‌పోర్ట్ ఫోటోలు' },
    description: {
      en: 'Passport-size photos for forms and certificates.',
      te: 'ఫారాలు మరియు ధృవపత్రాల కోసం పాస్‌పోర్ట్ సైజు ఫోటోలు.',
    },
    icon: 'camera',
    enabled: true, // OWNER TO CONFIRM
  },
]
