import type { Service } from './types'

/**
 * Service content. `docsStatus: 'verify'` marks lists that still need the
 * owner's confirmation. That flag is intentionally NOT shown in the public UI.
 *
 * No prices are stored on services. `price` stays null and the UI asks the
 * visitor to check at the counter.
 */
export const services: Service[] = [
  {
    id: 'caste',
    name: { en: 'Caste (Community) Certificate', te: 'కుల (కమ్యూనిటీ) ధృవపత్రం' },
    summary: {
      en: 'Caste certificate applications for all communities, including SC/ST.',
      te: 'అన్ని వర్గాలకు, SC/STతో సహా కుల ధృవపత్రం దరఖాస్తులు.',
    },
    icon: 'caste',
    category: 'certificates',
    docsStatus: 'confirmed',
    price: null,
    groups: [
      {
        id: 'general',
        label: {
          en: 'All castes except SC/ST',
          te: 'SC/ST మినహా అన్ని కులాలు',
        },
        items: [
          { en: 'Aadhaar', te: 'ఆధార్ కార్డు' },
          {
            en: 'OLD caste certificate of a family member (any member)',
            te: 'కుటుంబ సభ్యుల (ఎవరైనా) పాత కుల ధృవపత్రం',
          },
          { en: 'SKS Form', te: 'SKS ఫారం' },
        ],
      },
      {
        id: 'scst',
        label: {
          en: 'SC/ST — if OLD caste certificate is not available',
          te: 'SC/ST — పాత కుల ధృవపత్రం లేకపోతే',
        },
        items: [
          { en: 'Aadhaar', te: 'ఆధార్ కార్డు' },
          { en: 'Kula Vangmulam', te: 'కుల వంగ్మూలం' },
          { en: 'SKS Form', te: 'SKS ఫారం' },
        ],
      },
    ],
  },
  {
    id: 'income',
    name: { en: 'Income Certificate', te: 'ఆదాయ ధృవపత్రం' },
    summary: {
      en: 'Income certificate for scholarships, welfare schemes and admissions.',
      te: 'స్కాలర్‌షిప్‌లు, సంక్షేమ పథకాలు మరియు ప్రవేశాల కోసం ఆదాయ ధృవపత్రం.',
    },
    icon: 'income',
    category: 'certificates',
    docsStatus: 'confirmed',
    price: null,
    groups: [
      {
        id: 'documents',
        label: { en: 'Required documents', te: 'అవసరమైన పత్రాలు' },
        items: [
          { en: 'Passport-size photo', te: 'పాస్‌పోర్ట్ సైజు ఫోటో' },
          { en: 'Aadhaar card', te: 'ఆధార్ కార్డు' },
          { en: 'SKS Form', te: 'SKS ఫారం' },
        ],
      },
    ],
  },
  {
    id: 'residence',
    name: { en: 'Residence Certificate', te: 'నివాస ధృవపత్రం' },
    summary: {
      en: 'Proof of residence for school, college, schemes and applications.',
      te: 'పాఠశాల, కళాశాల, పథకాలు మరియు దరఖాస్తుల కోసం నివాస ధృవపత్రం.',
    },
    icon: 'residence',
    category: 'certificates',
    docsStatus: 'confirmed',
    price: null,
    groups: [
      {
        id: 'documents',
        label: { en: 'Required documents', te: 'అవసరమైన పత్రాలు' },
        items: [
          { en: 'Passport-size photo', te: 'పాస్‌పోర్ట్ సైజు ఫోటో' },
          { en: 'Aadhaar card', te: 'ఆధార్ కార్డు' },
          { en: 'SKS Form', te: 'SKS ఫారం' },
        ],
      },
    ],
  },
  {
    id: 'obc',
    name: { en: 'OBC Certificate', te: 'OBC ధృవపత్రం' },
    summary: {
      en: 'OBC/BC certificate assistance; central non-creamy layer may need extra documents.',
      te: 'OBC/BC ధృవపత్రం సహాయం; కేంద్ర నాన్-క్రీమీ లేయర్‌కు అదనపు పత్రాలు అవసరం కావచ్చు.',
    },
    icon: 'obc',
    category: 'certificates',
    docsStatus: 'verify',
    price: null,
    groups: [
      {
        id: 'documents',
        label: { en: 'Draft document list', te: 'ప్రాథమిక పత్రాల జాబితా' },
        items: [
          { en: 'Aadhaar', te: 'ఆధార్ కార్డు' },
          {
            en: 'OLD caste certificate of a family member',
            te: 'కుటుంబ సభ్యుల పాత కుల ధృవపత్రం',
          },
          { en: 'SKS Form', te: 'SKS ఫారం' },
          { en: 'Passport-size photo', te: 'పాస్‌పోర్ట్ సైజు ఫోటో' },
        ],
      },
    ],
    note: {
      en: 'BC Non-Creamy Layer (central) may need extra documents such as an affidavit — confirm.',
      te: 'BC నాన్-క్రీమీ లేయర్ (కేంద్రం) కోసం అఫిడవిట్ వంటి అదనపు పత్రాలు అవసరం కావచ్చు — నిర్ధారించుకోండి.',
    },
  },
  {
    id: 'ebc',
    name: { en: 'EBC Certificate', te: 'EBC ధృవపత్రం' },
    summary: {
      en: 'EBC certificate for OC-category students and families.',
      te: 'OC వర్గం విద్యార్థులు మరియు కుటుంబాలకు EBC ధృవపత్రం.',
    },
    icon: 'ebc',
    category: 'certificates',
    docsStatus: 'verify',
    price: null,
    groups: [
      {
        id: 'documents',
        label: { en: 'Draft document list', te: 'ప్రాథమిక పత్రాల జాబితా' },
        items: [
          { en: 'Aadhaar', te: 'ఆధార్ కార్డు' },
          { en: 'Passport-size photo', te: 'పాస్‌పోర్ట్ సైజు ఫోటో' },
          { en: 'SKS Form', te: 'SKS ఫారం' },
          { en: 'Income certificate', te: 'ఆదాయ ధృవపత్రం' },
        ],
      },
    ],
    note: {
      en: 'EBC is for OC-category students/families.',
      te: 'EBC అనేది OC వర్గం విద్యార్థులు/కుటుంబాల కోసం.',
    },
  },
  {
    id: 'pan',
    name: { en: 'PAN Card', te: 'PAN కార్డు' },
    summary: {
      en: 'New PAN card application assistance with Aadhaar-based details.',
      te: 'ఆధార్ ఆధారిత వివరాలతో కొత్త PAN కార్డు దరఖాస్తు సహాయం.',
    },
    icon: 'pan',
    category: 'cards',
    docsStatus: 'verify',
    price: null,
    groups: [
      {
        id: 'documents',
        label: { en: 'Draft document list', te: 'ప్రాథమిక పత్రాల జాబితా' },
        items: [
          { en: 'Aadhaar card', te: 'ఆధార్ కార్డు' },
          { en: 'Passport-size photo', te: 'పాస్‌పోర్ట్ సైజు ఫోటో' },
          {
            en: 'Mobile number linked to Aadhaar',
            te: 'ఆధార్‌కు లింక్ ఉన్న మొబైల్ నంబర్',
          },
          { en: 'Signature', te: 'సంతకం' },
        ],
      },
    ],
  },
  {
    id: 'kalyana-lakshmi',
    name: { en: 'Kalyana Lakshmi / Shaadi Mubarak', te: 'కళ్యాణ లక్ష్మి / షాదీ ముబారక్' },
    summary: {
      en: 'Marriage assistance scheme applications for the bride and groom.',
      te: 'వధువు మరియు వరుడి కోసం వివాహ సహాయ పథకం దరఖాస్తులు.',
    },
    icon: 'kalyana',
    category: 'welfare',
    docsStatus: 'confirmed',
    price: null,
    groups: [
      {
        id: 'bride',
        label: { en: 'Bride', te: 'వధువు' },
        items: [
          { en: 'Aadhaar Card', te: 'ఆధార్ కార్డు' },
          { en: 'Ration Card', te: 'రేషన్ కార్డు' },
          { en: 'Passport-size photo', te: 'పాస్‌పోర్ట్ సైజు ఫోటో' },
          { en: 'Caste Certificate', te: 'కుల ధృవీకరణ పత్రం' },
          { en: 'Income Certificate', te: 'ఆదాయ ధృవీకరణ పత్రం' },
          { en: 'Residence Certificate', te: 'నివాస ధృవీకరణ పత్రం' },
          { en: "Mother's Aadhaar Card", te: 'తల్లి ఆధార్ కార్డు' },
          { en: "Mother's bank passbook", te: 'తల్లి బ్యాంక్ పాస్‌బుక్' },
          { en: 'SSC (10th) marks memo', te: '10వ తరగతి మార్కుల మెమో' },
          { en: 'Wedding invitation card', te: 'వివాహ ఆహ్వాన పత్రిక' },
          { en: 'Wedding photo', te: 'పెళ్లి ఫోటో' },
          { en: "Mother's Income Certificate", te: 'తల్లి ఆదాయ ధృవీకరణ పత్రం' },
          { en: 'Marriage Certificate', te: 'వివాహ ధృవీకరణ పత్రం' },
        ],
      },
      {
        id: 'groom',
        label: { en: 'Groom', te: 'వరుడు' },
        items: [
          { en: 'Aadhaar Card', te: 'ఆధార్ కార్డు' },
          { en: 'Caste Certificate', te: 'కుల ధృవీకరణ పత్రం' },
          { en: 'Income Certificate', te: 'ఆదాయ ధృవీకరణ పత్రం' },
          { en: 'Residence Certificate', te: 'నివాస ధృవీకరణ పత్రం' },
          { en: 'SSC (10th) marks memo', te: '10వ తరగతి మార్కుల మెమో' },
        ],
      },
    ],
  },
  {
    id: 'epass-scholarship',
    name: { en: 'Scholarship Biometrics (ePASS)', te: 'స్కాలర్‌షిప్ బయోమెట్రిక్స్ (ePASS)' },
    summary: {
      en: 'Aadhaar biometric or iris authentication at MeeSeva after an ePASS Application ID is generated.',
      te: 'ePASS అప్లికేషన్ ID తయారైన తర్వాత మీసేవలో ఆధార్ బయోమెట్రిక్ లేదా ఐరిస్ నిర్ధారణ.',
    },
    icon: 'scholarship',
    category: 'education',
    docsStatus: 'verify',
    price: null,
    intro: [
      {
        en: 'Generate your Application ID on the ePASS portal first. Then visit us for Aadhaar biometric or iris authentication. After that, complete the form on the ePASS website.',
        te: 'ముందుగా ePASS పోర్టల్‌లో మీ అప్లికేషన్ ID తయారు చేసుకోండి. తర్వాత ఆధార్ బయోమెట్రిక్ లేదా ఐరిస్ నిర్ధారణ కోసం మా వద్దకు రండి. ఆ తర్వాత ePASS వెబ్‌సైట్‌లో ఫారం పూర్తి చేయండి.',
      },
    ],
    groups: [
      {
        id: 'bring',
        label: { en: 'Bring these', te: 'ఇవి తీసుకురండి' },
        items: [
          { en: 'Application ID', te: 'అప్లికేషన్ ID' },
          { en: 'Aadhaar card', te: 'ఆధార్ కార్డు' },
          {
            en: 'Mobile number linked to Aadhaar',
            te: 'ఆధార్‌కు లింక్ ఉన్న మొబైల్ నంబర్',
          },
          {
            en: 'Aadhaar-seeded bank account details',
            te: 'ఆధార్‌తో లింక్ ఉన్న బ్యాంక్ ఖాతా వివరాలు',
          },
        ],
      },
      {
        id: 'common',
        label: {
          en: 'Common ePASS documents (info only — verify each year)',
          te: 'సాధారణ ePASS పత్రాలు (సమాచారం మాత్రమే — ప్రతి సంవత్సరం నిర్ధారించుకోండి)',
        },
        items: [
          {
            en: 'Caste & income certificate from MeeSeva',
            te: 'మీసేవ నుండి కుల & ఆదాయ ధృవపత్రం',
          },
          { en: 'SSC memo / hall ticket', te: '10వ తరగతి మెమో / హాల్ టికెట్' },
          {
            en: 'College bonafide / allotment order',
            te: 'కళాశాల బోనఫైడ్ / అలాట్‌మెంట్ ఆర్డర్',
          },
          { en: 'Ration card', te: 'రేషన్ కార్డు' },
          { en: 'Bank passbook', te: 'బ్యాంక్ పాస్‌బుక్' },
        ],
      },
    ],
    note: {
      en: 'Requirements change every academic year. Call us before visiting.',
      te: 'ప్రతి విద్యా సంవత్సరం అవసరాలు మారుతాయి. రాకముందు కాల్ చేయండి.',
    },
  },
]
