import type { LocalizedString } from './types'

/**
 * Every visible UI string lives here in English and Telugu.
 * Business names, service names and document names live in their own data files.
 */
export const ui = {
  skipToContent: {
    en: 'Skip to main content',
    te: 'ప్రధాన కంటెంట్‌కు వెళ్లండి',
  },
  brand: {
    authorised: {
      en: 'Authorised MeeSeva centre',
      te: 'అధికారిక మీసేవ కేంద్రం',
    },
  },
  nav: {
    home: { en: 'Home', te: 'హోమ్' },
    services: { en: 'Services', te: 'సేవలు' },
    land: { en: 'Land records', te: 'భూమి రికార్డులు' },
    other: { en: 'Other services', te: 'ఇతర సేవలు' },
    how: { en: 'How it works', te: 'ఎలా పనిచేస్తుంది' },
    visit: { en: 'Visit us', te: 'మా వద్దకు రండి' },
    menu: { en: 'Open menu', te: 'మెనూ తెరవండి' },
    closeMenu: { en: 'Close menu', te: 'మెనూ మూసివేయండి' },
  },
  language: {
    label: { en: 'Language', te: 'భాష' },
    english: { en: 'English', te: 'English' },
    telugu: { en: 'తెలుగు', te: 'తెలుగు' },
  },
  theme: {
    label: { en: 'Theme', te: 'థీమ్' },
    toLight: { en: 'Switch to light mode', te: 'లైట్ మోడ్‌కు మారండి' },
    toDark: { en: 'Switch to dark mode', te: 'డార్క్ మోడ్‌కు మారండి' },
  },
  hero: {
    badge: { en: 'Authorised MeeSeva centre', te: 'అధికారిక మీసేవ కేంద్రం' },
    tagline: { en: 'MeeSeva & Online Services', te: 'మీ సేవ & ఆన్‌లైన్ సేవలు' },
    intro: {
      en: 'Assistance with caste, income and residence certificates, welfare applications, and land records in Ramareddy.',
      te: 'రామారెడ్డిలో కుల, ఆదాయ, నివాస ధృవపత్రాలు, సంక్షేమ దరఖాస్తులు మరియు భూమి రికార్డుల కోసం సహాయం.',
    },
    callNow: { en: 'Call now', te: 'ఇప్పుడే కాల్ చేయండి' },
    whatsapp: { en: 'WhatsApp', te: 'వాట్సాప్' },
    directions: { en: 'Get directions', te: 'దారి చూపించండి' },
    trustGovt: { en: 'Government-set fees', te: 'ప్రభుత్వ నిర్ణీత ఫీజులు' },
    trustLocal: { en: 'Ramareddy, Kamareddy', te: 'రామారెడ్డి, కామారెడ్డి' },
    trustHelp: { en: 'Telugu & English help', te: 'తెలుగు & English సహాయం' },
    scroll: { en: 'Explore services', te: 'సేవలు చూడండి' },
    logoLabel: { en: 'Deepa MeeSeva', te: 'దీప మీ సేవ' },
    openBadge: { en: 'Serving our village since day one', te: 'మా గ్రామానికి మొదటి నుండి సేవ' },
  },
  services: {
    eyebrow: { en: 'Our services', te: 'మా సేవలు' },
    title: {
      en: 'MeeSeva certificate and application services',
      te: 'మీసేవ ధృవపత్రాలు మరియు దరఖాస్తు సేవలు',
    },
    intro: {
      en: 'Tap any card to see the documents to bring. If something is missing, call us and we will guide you.',
      te: 'ఏ పత్రాలు తీసుకురావాలో చూడటానికి కార్డ్‌పై నొక్కండి. ఏదైనా మిస్ అయితే కాల్ చేయండి, మేము మార్గదర్శనం చేస్తాము.',
    },
    docsButton: { en: 'View required documents', te: 'అవసరమైన పత్రాలు చూడండి' },
    feeLabel: { en: 'Service fee', te: 'సేవా రుసుము' },
    askAtCounter: { en: 'Ask at counter', te: 'కౌంటర్‌లో అడగండి' },
    helpTitle: { en: 'Don’t see your service?', te: 'మీకు కావాల్సిన సేవ కనిపించలేదా?' },
    helpBody: {
      en: 'Call us or send a WhatsApp message. We will check whether we can help.',
      te: 'కాల్ చేయండి లేదా వాట్సాప్‌లో సందేశం పంపండి. మేము సహాయం చేయగలమా అని చూస్తాము.',
    },
    helpCall: { en: 'Call us', te: 'కాల్ చేయండి' },
    helpWhatsapp: { en: 'WhatsApp us', te: 'వాట్సాప్ చేయండి' },
  },
  docs: {
    title: { en: 'Required documents', te: 'అవసరమైన పత్రాలు' },
    choose: { en: 'Choose category', te: 'వర్గాన్ని ఎంచుకోండి' },
    print: { en: 'Print / Save checklist', te: 'ప్రింట్ / చెక్‌లిస్ట్ సేవ్ చేయండి' },
    share: { en: 'Share on WhatsApp', te: 'వాట్సాప్‌లో పంచుకోండి' },
    close: { en: 'Close', te: 'మూసివేయండి' },
    noteLabel: { en: 'Please note', te: 'గమనించండి' },
    howLabel: { en: 'How it works', te: 'ఎలా జరుగుతుంది' },
    printHeading: { en: 'Document checklist', te: 'పత్రాల చెక్‌లిస్ట్' },
    printPreparedFor: { en: 'Deepa MeeSeva, Ramareddy', te: 'దీప మీసేవ, రామారెడ్డి' },
    loading: { en: 'Loading documents…', te: 'పత్రాలు లోడ్ అవుతున్నాయి…' },
    priceNote: { en: 'Government fee: Ask at counter', te: 'ప్రభుత్వ ఫీజు: కౌంటర్‌లో అడగండి' },
    documentsCount: { en: 'documents', te: 'పత్రాలు' },
    modalHint: {
      en: 'Bring originals and photocopies if possible. Call us if you are unsure about any document.',
      te: 'వీలైతే అసలు పత్రాలు మరియు ఫోటోకాపీలు తీసుకురండి. ఏదైనా పత్రం గురించి సందేహం ఉంటే కాల్ చేయండి.',
    },
    sharedMessageIntro: {
      en: 'Document checklist for',
      te: 'పత్రాల చెక్‌లిస్ట్',
    },
  },
  land: {
    eyebrow: { en: 'Land records', te: 'భూమి రికార్డులు' },
    title: {
      en: 'Bhu Bharathi Portal Services — Telangana Land Records Assistance',
      te: 'భూ భారతి పోర్టల్ సేవలు — తెలంగాణ భూమి రికార్డుల సహాయం',
    },
    intro: {
      en: 'We assist citizens, landowners and farmers with online applications, record searches and documentation support for Telangana’s Bhu Bharathi land records system (which replaced Dharani).',
      te: 'భూ భారతి (ధరణి స్థానంలో వచ్చిన) తెలంగాణ భూమి రికార్డుల వ్యవస్థలో పౌరులు, భూమి యజమానులు మరియు రైతులకు ఆన్‌లైన్ దరఖాస్తులు, రికార్డు శోధన మరియు పత్రాల సహాయం అందిస్తాము.',
    },
    groupOne: { en: 'Information & record search', te: 'సమాచారం & రికార్డు శోధన' },
    groupTwo: { en: 'Transactional & application support', te: 'లావాదేవీలు & దరఖాస్తు సహాయం' },
    checklistTitle: { en: 'What to bring', te: 'తీసుకురావాల్సిన పత్రాలు' },
    checklistIntro: {
      en: 'Requirements vary by application. Call us before visiting and we will confirm the exact list.',
      te: 'దరఖాస్తు రకాన్ని బట్టి అవసరాలు మారుతాయి. రాకముందు కాల్ చేయండి, ఖచ్చితమైన జాబితా చెబుతాము.',
    },
    print: { en: 'Print checklist', te: 'చెక్‌లిస్ట్ ప్రింట్ చేయండి' },
    note: {
      en: 'Our shop provides assisted online filing, printing and document guidance. Official approvals, certificates and record updates are issued solely by the Government of Telangana Revenue Department.',
      te: 'మా కేంద్రం సహాయక ఆన్‌లైన్ ఫైలింగ్, ప్రింటింగ్ మరియు పత్రాల మార్గదర్శకం అందిస్తుంది. అధికారిక ఆమోదాలు, ధృవపత్రాలు మరియు రికార్డు నవీకరణలను తెలంగాణ ప్రభుత్వ రెవెన్యూ శాఖ మాత్రమే జారీ చేస్తుంది.',
    },
    helper: {
      en: 'Bring your land details and we will help you find the right application.',
      te: 'మీ భూమి వివరాలు తీసుకురండి, సరైన దరఖాస్తు ఏదో మేము సహాయం చేస్తాము.',
    },
  },
  other: {
    eyebrow: { en: 'Other online services', te: 'ఇతర ఆన్‌లైన్ సేవలు' },
    title: { en: 'Additional online services', te: 'అదనపు ఆన్‌లైన్ సేవలు' },
    intro: {
      en: 'Availability can change. Call us before visiting to confirm the service you need.',
      te: 'సేవల అందుబాటు మారవచ్చు. మీకు కావాల్సిన సేవ కోసం రాకముందు కాల్ చేసి నిర్ధారించుకోండి.',
    },
    callNote: {
      en: 'Not sure what to bring? Call us and ask.',
      te: 'ఏం తీసుకురావాలో సందేహమా? కాల్ చేసి అడగండి.',
    },
  },
  how: {
    eyebrow: { en: 'How it works', te: 'ఎలా పనిచేస్తుంది' },
    title: { en: 'Service application process', te: 'సేవ దరఖాస్తు విధానం' },
    intro: {
      en: 'Bring your documents — we take care of the online part.',
      te: 'పత్రాలు తీసుకురండి — ఆన్‌లైన్ పని మేము చూసుకుంటాము.',
    },
    stepLabel: { en: 'Step', te: 'దశ' },
    steps: [
      {
        title: { en: 'Bring your documents', te: 'పత్రాలు తీసుకురండి' },
        body: {
          en: 'Visit the centre with the required documents and details. Call first if you want us to check the list.',
          te: 'అవసరమైన పత్రాలు మరియు వివరాలతో మా కేంద్రానికి రండి. జాబితా నిర్ధారించుకోవాలంటే ముందుగా కాల్ చేయండి.',
        },
      },
      {
        title: { en: 'We file online', te: 'మేము ఆన్‌లైన్‌లో దరఖాస్తు చేస్తాము' },
        body: {
          en: 'We enter your details, submit the government form and guide you through the fee payment.',
          te: 'మీ వివరాలు నమోదు చేసి, ప్రభుత్వ ఫారం సమర్పించి, ఫీజు చెల్లింపులో సహాయం చేస్తాము.',
        },
      },
      {
        title: { en: 'Collect your certificate', te: 'ధృవపత్రం తీసుకోండి' },
        body: {
          en: 'When it is approved, we download and print the certificate for you. Call us to check the status.',
          te: 'ఆమోదం వచ్చిన తర్వాత ధృవపత్రాన్ని డౌన్‌లోడ్ చేసి ప్రింట్ చేసి ఇస్తాము. స్థితి తెలుసుకోవడానికి కాల్ చేయండి.',
        },
      },
    ],
    cta: { en: 'Start with a call', te: 'కాల్‌తో ప్రారంభించండి' },
  },
  visit: {
    eyebrow: { en: 'Visit us', te: 'మా వద్దకు రండి' },
    title: { en: 'Center address and timings', te: 'కేంద్ర చిరునామా మరియు సమయాలు' },
    intro: {
      en: 'If you cannot find the shop, call us. On Google Maps, search for “Deepa Meeseva”.',
      te: 'దుకాణం కనిపించకపోతే కాల్ చేయండి. గూగుల్ మ్యాప్స్‌లో “Deepa Meeseva” అని వెతకండి.',
    },
    addressLabel: { en: 'Address', te: 'చిరునామా' },
    hoursLabel: { en: 'Center timings', te: 'కేంద్రం పని వేళలు' },
    phonesLabel: { en: 'Phone numbers', te: 'ఫోన్ నంబర్లు' },
    call: { en: 'Call', te: 'కాల్' },
    whatsapp: { en: 'WhatsApp', te: 'వాట్సాప్' },
    directions: { en: 'Get directions', te: 'దారి చూపించండి' },
    mapTitle: { en: 'Map to Deepa MeeSeva', te: 'దీప మీసేవ మ్యాప్' },
    mapLoading: { en: 'Map loads when you scroll here', te: 'మీరు ఇక్కడికి స్క్రోల్ చేసినప్పుడు మ్యాప్ లోడ్ అవుతుంది' },
    mapButton: { en: 'Open in Google Maps', te: 'గూగుల్ మ్యాప్స్‌లో తెరవండి' },
    hoursPrompt: { en: 'Call to confirm today’s timings.', te: 'ఈరోజు సమయాలు నిర్ధారించుకోవడానికి కాల్ చేయండి.' },
    reviewPrompt: { en: 'Review Deepa MeeSeva', te: 'Deepa MeeSeva గురించి సమీక్ష రాయండి' },
    reviewLink: { en: 'Leave a Google review', te: 'Googleలో సమీక్ష రాయండి' },
    reviewQrAlt: { en: 'Scan to leave a Google review', te: 'గూగుల్ సమీక్ష రాయడానికి స్కాన్ చేయండి' },
    reviewQrExpand: { en: 'Tap to enlarge the QR code', te: 'QR కోడ్‌ను పెద్దదిగా చూడటానికి నొక్కండి' },
  },
  footer: {
    quickLinks: { en: 'Quick links', te: 'త్వరిత లింకులు' },
    contact: { en: 'Contact', te: 'సంపరదించండి' },
    disclaimerLabel: { en: 'Disclaimer', te: 'గమనిక' },
    chargesLabel: { en: 'About charges', te: 'ఛార్జీల గురించి' },
    copyright: { en: 'All rights reserved.', te: 'అన్ని హక్కులు కలవు.' },
    backToTop: { en: 'Back to top', te: 'పైకి వెళ్లండి' },
  },
  sticky: {
    call: { en: 'Call', te: 'కాల్' },
    whatsapp: { en: 'WhatsApp', te: 'వాట్సాప్' },
    directions: { en: 'Directions', te: 'దారి' },
  },
  generic: {
    call: { en: 'Call', te: 'కాల్' },
    whatsapp: { en: 'WhatsApp', te: 'వాట్సాప్' },
    directions: { en: 'Get directions', te: 'దారి చూపించడం' },
    whatsappMessage: {
      en: 'Hello Deepa MeeSeva, I need help with a MeeSeva service.',
      te: 'నమస్కారం దీప మీసేవ, నాకు మీసేవ సేవ గురించి సహాయం కావాలి.',
    },
  },
  prices: {
    title: { en: 'Government fee chart', te: 'ప్రభుత్వ ఫీజు చార్ట్' },
    intro: {
      en: 'Fees set by the Government of Telangana. The counter will confirm the exact amount before filing.',
      te: 'తెలంగాణ ప్రభుత్వం నిర్ణయించిన ఫీజులు. దరఖాస్తు ముందు కౌంటర్ ఖచ్చితమైన మొత్తాన్ని నిర్ధారిస్తుంది.',
    },
    updated: { en: 'Updated', te: 'నవీకరించబడింది' },
    service: { en: 'Service', te: 'సేవ' },
    governmentFee: { en: 'Government fee', te: 'ప్రభుత్వ ఫీజు' },
    serviceCharge: { en: 'Service charge', te: 'సేవా ఛార్జీ' },
    notes: { en: 'Notes', te: 'గమనికలు' },
  },
  pricesPlaceholder: {
    en: 'Fee information will be published after confirmation. Please ask at the counter.',
    te: 'ఫీజు సమాచారం నిర్ధారణ తర్వాత ప్రచురించబడుతుంది. దయచేసి కౌంటర్‌లో అడగండి.',
  },
} as const

export type UiCopyTree = typeof ui
export type UiValue = LocalizedString
