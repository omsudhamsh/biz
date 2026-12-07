import type { LandGroup, LocalizedString } from './types'

/**
 * NOTE ON SPELLING: the official portal name is checked as "Bhu Bharathi" in
 * this project. Verify the Government of Telangana's current spelling and keep
 * one spelling everywhere (title, meta tags, README).
 */
export const landGroups: LandGroup[] = [
  {
    id: 'information',
    title: { en: 'Information & record search', te: 'సమాచారం & రికార్డు శోధన' },
    services: [
      {
        id: 'land-details',
        name: { en: 'Land Details Search', te: 'భూమి వివరాల శోధన' },
        description: {
          en: 'Ownership/pattadar details, survey/sub-division numbers, khata/passbook details, land extent and land classification.',
          te: 'యాజమాన్యం/పట్టాదార్ వివరాలు, సర్వే/సబ్-డివిజన్ నంబర్లు, ఖాతా/పాస్‌బుక్ వివరాలు, భూమి విస్తీర్ణం మరియు భూమి వర్గీకరణ.',
        },
        icon: 'search',
      },
      {
        id: 'ror-pahani',
        name: { en: 'ROR-1B & Pahani Records', te: 'ROR-1B & పహాణి రికార్డులు' },
        description: {
          en: 'Record of Rights and cultivation/enjoyment records.',
          te: 'హక్కుల రికార్డు మరియు సాగు/అనుభవ రికార్డులు.',
        },
        icon: 'file-text',
      },
      {
        id: 'encumbrance',
        name: {
          en: 'Encumbrance & Prohibited Land Checks',
          te: 'ఎన్‌కంబరెన్స్ & నిషేధిత భూమి తనిఖీలు',
        },
        description: {
          en: 'Transaction history/encumbrances and prohibited-land status.',
          te: 'లావాదేవీ చరిత్ర/ఎన్‌కంబరెన్స్‌లు మరియు నిషేధిత భూమి స్థితి.',
        },
        icon: 'shield-check',
      },
      {
        id: 'status-tracking',
        name: { en: 'Application Status Tracking', te: 'దరఖాస్తు స్థితి ట్రాకింగ్' },
        description: {
          en: 'Submitted requests, slot bookings and pending approvals.',
          te: 'సమర్పించిన అభ్యర్థనలు, స్లాట్ బుకింగ్‌లు మరియు పెండింగ్ ఆమోదాలు.',
        },
        icon: 'clock',
      },
    ],
  },
  {
    id: 'transactional',
    title: {
      en: 'Transactional & application support',
      te: 'లావాదేవీలు & దరఖాస్తు సహాయం',
    },
    services: [
      {
        id: 'registration-slot',
        name: {
          en: 'Agricultural Land Registration & Slot Booking',
          te: 'వ్యవసాయ భూమి నమోదు & స్లాట్ బుకింగ్',
        },
        description: {
          en: 'Document preparation, fee-payment steps and appointment slot booking.',
          te: 'పత్రాల తయారీ, ఫీజు చెల్లింపు దశలు మరియు అపాయింట్‌మెంట్ స్లాట్ బుకింగ్.',
        },
        icon: 'calendar-check',
      },
      {
        id: 'mutation-succession',
        name: { en: 'Mutation & Succession Services', te: 'మ్యుటేషన్ & వారసత్వ సేవలు' },
        description: {
          en: 'Ownership transfer after sale; succession mutation for legal heirs.',
          te: 'అమ్మకం తర్వాత యాజమాన్య బదిలీ; చట్టపరమైన వారసులకు వారసత్వ మ్యుటేషన్.',
        },
        icon: 'git-branch',
      },
      {
        id: 'ror-corrections',
        name: { en: 'RoR & Passbook Corrections', te: 'RoR & పాస్‌బుక్ సవరణలు' },
        description: {
          en: 'Name spelling, land extent and land nature/classification corrections.',
          te: 'పేరు స్పెల్లింగ్, భూమి విస్తీర్ణం మరియు భూమి స్వభావం/వర్గీకరణ సవరణలు.',
        },
        icon: 'pencil-line',
      },
      {
        id: 'nala-conversion',
        name: { en: 'NALA Land Conversion', te: 'NALA భూమి మార్పిడి' },
        description: {
          en: 'Applications to convert agricultural land to non-agricultural use.',
          te: 'వ్యవసాయ భూమిని వ్యవసాయేతర ఉపయోగానికి మార్చడానికి దరఖాస్తులు.',
        },
        icon: 'building-2',
      },
      {
        id: 'grievances-survey',
        name: {
          en: 'Grievances, Appeals & Land Survey Requests',
          te: 'ఫిర్యాదులు, అప్పీల్‌లు & భూమి సర్వే అభ్యర్థనలు',
        },
        description: {
          en: 'Revenue grievances/appeals and survey applications.',
          te: 'రెవెన్యూ ఫిర్యాదులు/అప్పీల్‌లు మరియు సర్వే దరఖాస్తులు.',
        },
        icon: 'message-square-warning',
      },
    ],
  },
]

export const landChecklist: LocalizedString[] = [
  {
    en: 'Aadhaar card (mobile number linked for OTP/eKYC)',
    te: 'ఆధార్ కార్డు (OTP/eKYC కోసం మొబైల్ నంబర్ లింక్ ఉండాలి)',
  },
  {
    en: 'District, Mandal, Village, and Survey / Sub-division / Pattadar Passbook number',
    te: 'జిల్లా, మండలం, గ్రామం మరియు సర్వే / సబ్-డివిజన్ / పట్టాదార్ పాస్‌బుక్ నంబర్',
  },
  {
    en: 'Supporting deeds, old passbooks, or court/revenue documents (for mutations, corrections, conversions)',
    te: 'మ్యుటేషన్, సవరణలు, మార్పిడుల కోసం సహాయక డీడ్లు, పాత పాస్‌బుక్‌లు లేదా కోర్టు/రెవెన్యూ పత్రాలు',
  },
]
