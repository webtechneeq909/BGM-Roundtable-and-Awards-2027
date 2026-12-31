import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  CopyCheck,
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
  FileEdit,
  FileSpreadsheet,
  FileText,
  Filter,
  Link as LinkIcon,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Star,
  Trophy,
  UserCheck,
  Users,
  Video,
  X,
  XCircle,
} from 'lucide-react';
import {
  apiAdminFetchNominations,
  apiAdminUpdateScores,
  apiAdminUpdateStatus,
} from '../../utils/portalApi';
import { API_BASE } from '../../utils/appPaths';
import '../../styles/all-entries.css';

const CATEGORY_META = {
  SCF: {
    name: 'Smart Cattle Farm Management Award',
    className: 'bg-sky-100 text-sky-900 border-sky-200',
  },
  NUT: {
    name: 'Cattle Nutrition and Fodder Award',
    className: 'bg-emerald-100 text-emerald-900 border-emerald-200',
  },
  IBC: {
    name: 'Indigenous Breed Conservation Award',
    className: 'bg-amber-100 text-amber-900 border-amber-200',
  },
  CHW: {
    name: 'Cattle Health and Welfare Award',
    className: 'bg-rose-100 text-rose-900 border-rose-200',
  },
  SFO: {
    name: 'Sustainable Farm Operations Award',
    className: 'bg-teal-100 text-teal-900 border-teal-200',
  },
  GWC: {
    name: 'Grassroots and Women Changemakers',
    className: 'bg-purple-100 text-purple-900 border-purple-200',
  },
};

const STATUS_STYLES = {
  Winner: 'bg-amber-600 text-white border-amber-700',
  Shortlisted: 'bg-[#14452F] text-white border-[#14452F]',
  'Under Review': 'bg-amber-50 text-amber-900 border-amber-300',
  Submitted: 'bg-stone-100 text-stone-800 border-stone-300',
  Rejected: 'bg-red-50 text-red-800 border-red-300',
  Draft: 'bg-stone-50 text-stone-500 border-stone-200 border-dashed',
};

const STATUS_ICON_META = {
  Winner: {
    Icon: Trophy,
    className: 'bg-amber-500 text-white border-amber-600',
  },
  Shortlisted: {
    Icon: Star,
    className: 'bg-[#14452F] text-white border-[#14452F]',
  },
  'Under Review': {
    Icon: Clock,
    className: 'bg-amber-50 text-amber-700 border-amber-300',
  },
  Submitted: {
    Icon: FileCheck2,
    className: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  Rejected: {
    Icon: XCircle,
    className: 'bg-red-50 text-red-600 border-red-200',
  },
  Draft: {
    Icon: FileEdit,
    className: 'bg-stone-50 text-stone-500 border-stone-300 border-dashed',
  },
};

const QUICK_STATUSES = [
  'Submitted',
  'Under Review',
  'Shortlisted',
  'Winner',
  'Rejected',
];

const RUBRIC_CRITERIA = [
  {
    key: 'impact',
    label: 'Impact',
    max: 40,
    description:
      'Measurable improvement in cattle welfare, health, nutrition, yield, or rural livelihoods.',
  },
  {
    key: 'originality',
    label: 'Originality',
    max: 25,
    description:
      'Fresh, practical, or locally adapted approach compared with standard practice.',
  },
  {
    key: 'scale',
    label: 'Scale & Reach',
    max: 20,
    description:
      'Number of cattle, farms, or institutions reached and potential to replicate across regions.',
  },
  {
    key: 'evidence',
    label: 'Evidence',
    max: 15,
    description:
      'Strength and verifiability of field records, third-party data, photos, and references.',
  },
];

const DECLARATION_FIELDS = [
  {
    key: 'eligibility',
    fieldKey: 'decl_eligibility',
    label: 'The work relates to cattle and has been carried out in India.',
  },
  {
    key: 'trueInfo',
    fieldKey: 'decl_true',
    label:
      'The information given is true and complete to the best of my knowledge.',
  },
  {
    key: 'verifyContact',
    fieldKey: 'decl_verify',
    label:
      'BGM Foundation and its jury may contact the nominee, the nominator and the references to verify the information.',
  },
  {
    key: 'publishConsent',
    fieldKey: 'decl_publish',
    label:
      'If selected, the name, photograph and a summary of the work may be published by BGM Foundation.',
  },
  {
    key: 'juryFinal',
    fieldKey: 'decl_jury_final',
    label: 'The decision of the jury and the BGM Trustees is final.',
  },
];

const INITIAL_NOMINATIONS = [
  {
    id: 'BGM27-NUT-0042',
    submittedAt: '18 Dec 2026, 04:15 PM IST',
    isDraft: false,
    track: 'Main',
    categoryCode: 'NUT',
    categoryName: CATEGORY_META.NUT.name,
    nominationType: 'self',
    account: {
      fullName: 'Dr. Ramesh Kulkarni',
      email: 'ramesh.kulkarni@sahyadridairy.org',
      mobile: '+91 98230 44120',
      organisation: 'Sahyadri Fodder Collective',
      verified: true,
    },
    nominator: null,
    nominee: {
      kind: 'An institution or organisation',
      profile: 'Dairy cooperative or FPO',
      name: 'Sahyadri Fodder Collective',
      organisation: 'Sahyadri Fodder Collective',
      designation: 'Managing Director',
      city: 'Satara',
      district: 'Satara',
      state: 'Maharashtra',
      email: 'ramesh.kulkarni@sahyadridairy.org',
      mobile: '+91 98230 44120',
      website: 'https://sahyadridairy.org',
    },
    work: {
      title: 'Year-Round Solar Silage Banks for Rainfed Cattle Herds',
      problem:
        'Smallholder dairy farms in western Satara faced a 40% green fodder shortfall between March and June, lowering milk solids and body condition scores.',
      done:
        'Established 18 village-level silage hubs powered by solar dehydrators and maize-azolla TMR blends, backed by monthly ration balancing charts.',
      duration: '2 to 5 years',
      geography: 'Satara & Sangli districts, Maharashtra',
    },
    results: {
      cattleCount: 4850,
      beneficiaryCount: 620,
      impact:
        'Average summer milk yield rose 19% across 620 farms while dry-fodder purchase costs dropped by ₹1,450 per animal per month.',
      originality:
        'Combines low-cost cooperative silage baling with WhatsApp-based ration schedules in Marathi.',
      scale:
        'Replicated across 3 neighbouring talukas with two district milk unions requesting SOP training.',
      evidence:
        'Audited cooperative procurement ledgers (2023–2026), lab forage analysis sheets, and veterinary BCS logs.',
      priorAwards: 'Maharashtra State Cooperative Excellence Citation 2025',
    },
    references: [
      {
        name: 'Dr. Smita Deshmukh',
        designationOrg: 'Senior Veterinary Officer, Satara ZP',
        email: 'smita.deshmukh@gov.in',
        mobile: '+91 94220 11890',
      },
      {
        name: 'Prakash Jadhav',
        designationOrg: 'KVK Programme Coordinator, Karad',
        email: 'prakash.jadhav@kvkkarad.org',
        mobile: '+91 97654 22109',
      },
    ],
    documents: {
      files: [
        {
          name: 'Silage_Impact_Report_2026.pdf',
          size: '2.4 MB',
          status: 'Scanned',
          label: '3-year yield and cost ledger',
        },
        {
          name: 'Forage_Lab_Tests.xlsx',
          size: '640 KB',
          status: 'Scanned',
          label: 'Nutrition assay tables',
        },
      ],
      folderLink: 'https://drive.google.com/drive/folders/sahyadri-fodder-2027',
      videoLink: 'https://youtu.be/sahyadri-silage-tour',
      shareMethod: ['Uploaded on this page', 'Through the folder link above'],
    },
    declarations: {
      eligibility: true,
      trueInfo: true,
      verifyContact: true,
      publishConsent: true,
      juryFinal: true,
      heardFrom: ['Cooperative, FPO or industry body', 'WhatsApp'],
    },
    scores: { impact: 38, originality: 22, scale: 18, evidence: 14 },
    status: 'Winner',
    flags: [],
  },
  {
    id: 'BGM27-IBC-0043',
    submittedAt: '21 Dec 2026, 11:08 AM IST',
    isDraft: false,
    track: 'Main',
    categoryCode: 'IBC',
    categoryName: CATEGORY_META.IBC.name,
    nominationType: 'other',
    account: {
      fullName: 'Dr. Kavita Mehta',
      email: 'kavita.mehta@anandagri.edu.in',
      mobile: '+91 98250 77112',
      organisation: 'Anand Livestock Genetics Lab',
      verified: true,
    },
    nominator: {
      name: 'Dr. Kavita Mehta',
      designation: 'Associate Professor',
      organisation: 'Anand Livestock Genetics Lab',
      email: 'kavita.mehta@anandagri.edu.in',
      mobile: '+91 98250 77112',
      relationship: 'Partner institution',
      aware: 'Yes',
    },
    nominee: {
      kind: 'An institution or organisation',
      profile: 'Gaushala or shelter',
      name: 'Gir Vardhan Gaushala Trust',
      organisation: 'Gir Vardhan Gaushala Trust',
      designation: 'Chief Trustee',
      city: 'Junagadh',
      district: 'Junagadh',
      state: 'Gujarat',
      email: 'trust@girvardhan.org',
      mobile: '+91 99099 30211',
      website: 'https://girvardhan.org',
    },
    work: {
      title: 'Pedigree Recording & Heat-Resilient Gir Bull Programme',
      problem:
        'Unverified informal breeding led to declining genetic purity and inconsistent lactation persistence across small herds around Saurashtra.',
      done:
        'Built a 420-animal pedigree registry with milk-recording ear tags, genomic sire verification, and open AI semen distribution for village farmers.',
      duration: 'More than 5 years',
      geography: 'Junagadh, Amreli & Gir Somnath, Gujarat',
    },
    results: {
      cattleCount: 3200,
      beneficiaryCount: 410,
      impact:
        'Calving intervals shortened by 48 days and verified 305-day lactation records improved by 14% in first-generation daughters.',
      originality:
        'Links traditional gaushala stewardship with audited genomic parentage testing.',
      scale:
        'Supplies certified breeding stock and frozen doses to 24 partner gaushalas.',
      evidence:
        'NDDB pedigree certificates, sire evaluation report, and 5-year milk recording sheets.',
      priorAwards: 'National Gopal Ratna Finalist 2024',
    },
    references: [
      {
        name: 'Maheshbhai Patel',
        designationOrg: 'Trustee, Saurashtra Breeder Forum',
        email: 'mahesh.patel@breederforum.org',
        mobile: '+91 98791 55401',
      },
      {
        name: 'Dr. Hitesh Parmar',
        designationOrg: 'Veterinary Geneticist, Kamdhenu Univ.',
        email: 'h.parmar@kamdhenuuni.edu.in',
        mobile: '+91 94262 88910',
      },
    ],
    documents: {
      files: [
        {
          name: 'Gir_Pedigree_Registry_Summary.pdf',
          size: '4.1 MB',
          status: 'Scanned',
          label: 'Certified sire and lactation registry',
        },
      ],
      folderLink: 'https://drive.google.com/drive/folders/gir-vardhan-ibc',
      videoLink: '',
      shareMethod: ['Uploaded on this page', 'Through the folder link above'],
    },
    declarations: {
      eligibility: true,
      trueInfo: true,
      verifyContact: true,
      publishConsent: true,
      juryFinal: true,
      heardFrom: ['University, institute or KVK', 'BGM Foundation website'],
    },
    scores: { impact: 34, originality: 21, scale: 16, evidence: 13 },
    status: 'Shortlisted',
    flags: [],
  },
  {
    id: 'BGM27-SCF-0044',
    submittedAt: '23 Dec 2026, 09:42 AM IST',
    isDraft: false,
    track: 'Main',
    categoryCode: 'SCF',
    categoryName: CATEGORY_META.SCF.name,
    nominationType: 'other',
    account: {
      fullName: 'Vikram Nair',
      email: 'vikram.nair@agrobridge.in',
      mobile: '+91 98450 61209',
      organisation: 'AgroBridge Extension Network',
      verified: true,
    },
    nominator: {
      name: 'Vikram Nair',
      designation: 'Programme Lead',
      organisation: 'AgroBridge Extension Network',
      email: 'vikram.nair@agrobridge.in',
      mobile: '+91 98450 61209',
      relationship: 'Beneficiary or client',
      aware: 'No, but they can be contacted',
    },
    nominee: {
      kind: 'A team',
      profile: 'Start-up or company',
      name: 'PashuSense IoT Team',
      organisation: 'PashuSense Labs Pvt. Ltd.',
      designation: 'Founding Team',
      city: 'Bengaluru',
      district: 'Bengaluru Rural',
      state: 'Karnataka',
      email: 'hello@pashusense.in',
      mobile: '+91 99001 44320',
      website: 'https://pashusense.in',
    },
    work: {
      title: 'Low-Cost Solar Collar Alerts for Early Mastitis & Heat Detection',
      problem:
        'Delayed detection of silent heat and subclinical mastitis caused high treatment costs and missed breeding cycles in medium-sized dairies.',
      done:
        'Deployed solar-charged neck collars with edge ML anomaly alerts in Kannada and Hindi, integrated with local vet dispatch workflows.',
      duration: '1 to 2 years',
      geography: 'Mandya, Hassan & Kolar, Karnataka',
    },
    results: {
      cattleCount: 1940,
      beneficiaryCount: 185,
      impact:
        'Early clinical intervention reduced mastitis milk loss by 28% and improved conception rate on first AI from 41% to 56%.',
      originality:
        'Works offline over LoRa gateways with hardware cost under ₹950 per cow.',
      scale:
        'Active pilots across 3 cooperative routes with 500 additional collars ordered.',
      evidence:
        'Telemetry dashboard exports, clinic visit logs, and farmer testimonial videos.',
      priorAwards: 'None',
    },
    references: [
      {
        name: 'Dr. Naveen Gowda',
        designationOrg: 'Dairy Veterinarian, Mandya Milk Union',
        email: 'naveen.gowda@mandyaunion.coop',
        mobile: '+91 98455 90123',
      },
      {
        name: 'Lakshmi Narayanan',
        designationOrg: 'FPO Director, Kolar',
        email: 'lakshmi@kolarfpo.in',
        mobile: '+91 94480 33118',
      },
    ],
    documents: {
      files: [
        {
          name: 'PashuSense_Pilot_Metrics.xlsx',
          size: '980 KB',
          status: 'Scanned',
          label: '12-month herd alert metrics',
        },
        {
          name: 'Collar_Field_Photos.jpg',
          size: '1.8 MB',
          status: 'Scanned',
          label: 'Installation on crossbred and Hallikar cows',
        },
      ],
      folderLink: '',
      videoLink: 'https://youtu.be/pashusense-demo-2026',
      shareMethod: ['Uploaded on this page', 'By email to info@bgmfoundation.org'],
    },
    declarations: {
      eligibility: true,
      trueInfo: true,
      verifyContact: true,
      publishConsent: true,
      juryFinal: true,
      heardFrom: ['LinkedIn', 'Email from BGM Foundation'],
    },
    scores: { impact: 29, originality: 22, scale: 14, evidence: 11 },
    status: 'Under Review',
    flags: ['Nominee Unaware (Contact Permitted)'],
  },
  {
    id: 'BGM27-CHW-0045',
    submittedAt: '24 Dec 2026, 02:50 PM IST',
    isDraft: false,
    track: 'Main',
    categoryCode: 'CHW',
    categoryName: CATEGORY_META.CHW.name,
    nominationType: 'self',
    account: {
      fullName: 'Dr. Ananya Bose',
      email: 'ananya.bose@cattlecareindia.org',
      mobile: '+91 98300 12345',
      organisation: 'Bengal Humane Cattle Trust',
      verified: true,
    },
    nominator: null,
    nominee: {
      kind: 'An institution or organisation',
      profile: 'NGO or trust',
      name: 'Bengal Humane Cattle Trust',
      organisation: 'Bengal Humane Cattle Trust',
      designation: 'Veterinary Director',
      city: 'Nadia',
      district: 'Nadia',
      state: 'West Bengal',
      email: 'ananya.bose@cattlecareindia.org',
      mobile: '+91 98300 12345',
      website: 'https://cattlecareindia.org',
    },
    work: {
      title: 'Mobile Geriatric & Wound-Care Vans for Non-Milking Cattle',
      problem:
        'Aged and injured non-milking cattle in peri-urban clusters had almost no access to pain management, hoof trimming, or shade shelter support.',
      done:
        'Operated two solar-equipped mobile clinics offering preventive vaccination, humane wound care, hydrotherapy, and caretaker training.',
      duration: '2 to 5 years',
      geography: 'Nadia & Hooghly, West Bengal',
    },
    results: {
      cattleCount: 2780,
      beneficiaryCount: 540,
      impact:
        'Recovery rate for chronic lameness and maggot wounds improved from 58% to 91% across treated herds.',
      originality:
        'Dedicated geriatric protocol combined with community shelter co-funding.',
      scale:
        'Expanding to a third mobile unit covering North 24 Parganas in 2027.',
      evidence:
        'Case registers, pre/post treatment photo documentation, and audited NGO annual report.',
      priorAwards: 'East India Animal Welfare Citation 2025',
    },
    references: [
      {
        name: 'Dr. Subrata Sen',
        designationOrg: 'Block Livestock Officer, Nadia',
        email: 'subrata.sen@wbard.gov.in',
        mobile: '+91 94340 55421',
      },
      {
        name: 'Meera Chatterjee',
        designationOrg: 'Founder, Hooghly Shelter Network',
        email: 'meera@hooghlyshelter.org',
        mobile: '+91 98311 76540',
      },
    ],
    documents: {
      files: [
        {
          name: 'Geriatric_Clinic_Case_Log.pdf',
          size: '3.2 MB',
          status: 'Scanned',
          label: 'Clinical outcomes 2024–2026',
        },
      ],
      folderLink: 'https://drive.google.com/drive/folders/bhct-chw-docs',
      videoLink: 'https://vimeo.com/bhct-mobile-van',
      shareMethod: ['Uploaded on this page'],
    },
    declarations: {
      eligibility: true,
      trueInfo: true,
      verifyContact: true,
      publishConsent: true,
      juryFinal: true,
      heardFrom: ['BGM Foundation website', 'Instagram'],
    },
    scores: { impact: 31, originality: 19, scale: 15, evidence: 12 },
    status: 'Submitted',
    flags: [],
  },
  {
    id: 'BGM27-CHW-0052',
    submittedAt: '27 Dec 2026, 06:10 PM IST',
    isDraft: false,
    track: 'Main',
    categoryCode: 'CHW',
    categoryName: CATEGORY_META.CHW.name,
    nominationType: 'other',
    account: {
      fullName: 'Suresh Menon',
      email: 'suresh.menon@ruralvet.org',
      mobile: '+91 98301 99881',
      organisation: 'Rural Vet Partners',
      verified: true,
    },
    nominator: {
      name: 'Suresh Menon',
      designation: 'Regional Coordinator',
      organisation: 'Rural Vet Partners',
      email: 'suresh.menon@ruralvet.org',
      mobile: '+91 98301 99881',
      relationship: 'Colleague or peer',
      aware: 'Yes',
    },
    nominee: {
      kind: 'An institution or organisation',
      profile: 'NGO or trust',
      name: 'Bengal Humane Cattle Trust',
      organisation: 'Bengal Humane Cattle Trust',
      designation: 'Veterinary Director',
      city: 'Nadia',
      district: 'Nadia',
      state: 'West Bengal',
      email: 'ANANYA.BOSE@cattlecareindia.org',
      mobile: '+91 98300 12345',
      website: 'https://cattlecareindia.org',
    },
    work: {
      title: 'Community Hoof-Care & Shelter Outreach in Nadia',
      problem:
        'High incidence of preventable hoof infections during monsoon months.',
      done:
        'Trained 45 paravets and launched doorstep hoof-trimming camps across 60 villages.',
      duration: '2 to 5 years',
      geography: 'Nadia district, West Bengal',
    },
    results: {
      cattleCount: 2780,
      beneficiaryCount: 540,
      impact: 'Lowered monsoon lameness cases significantly across partner villages.',
      originality: 'Paravet-led rapid response camp schedule.',
      scale: 'Covers 60 villages with quarterly refresher workshops.',
      evidence: 'Monthly camp attendance logs.',
      priorAwards: 'None',
    },
    references: [
      {
        name: 'Dr. Subrata Sen',
        designationOrg: 'Block Livestock Officer, Nadia',
        email: 'subrata.sen@wbard.gov.in',
        mobile: '+91 94340 55421',
      },
      {
        name: 'Arjun Das',
        designationOrg: 'Village Dairy Secretary',
        email: 'arjun.das@example.org',
        mobile: '+91 98304 22119',
      },
    ],
    documents: {
      files: [
        {
          name: 'Camp_Summary_2026.pdf',
          size: '1.1 MB',
          status: 'Scanned',
          label: 'Hoof care camp overview',
        },
      ],
      folderLink: '',
      videoLink: '',
      shareMethod: ['Uploaded on this page'],
    },
    declarations: {
      eligibility: true,
      trueInfo: true,
      verifyContact: true,
      publishConsent: true,
      juryFinal: true,
      heardFrom: ['Colleague or friend'],
    },
    scores: { impact: 24, originality: 15, scale: 12, evidence: 9 },
    status: 'Under Review',
    flags: [],
  },
  {
    id: 'BGM27-SFO-0049',
    submittedAt: '26 Dec 2026, 01:20 PM IST',
    isDraft: false,
    track: 'Main',
    categoryCode: 'SFO',
    categoryName: CATEGORY_META.SFO.name,
    nominationType: 'self',
    account: {
      fullName: 'Harpreet Singh Gill',
      email: 'harpreet@gilldairies.in',
      mobile: '+91 98140 77823',
      organisation: 'Gill Integrated Dairy Farm',
      verified: true,
    },
    nominator: null,
    nominee: {
      kind: 'An individual',
      profile: 'Farmer',
      name: 'Harpreet Singh Gill',
      organisation: 'Gill Integrated Dairy Farm',
      designation: 'Owner & Operator',
      city: 'Ludhiana',
      district: 'Ludhiana',
      state: 'Punjab',
      email: 'harpreet@gilldairies.in',
      mobile: '+91 98140 77823',
      website: '',
    },
    work: {
      title: 'Zero-Waste Biogas & Compost Loop for 180-Cow Dairy',
      problem:
        'Slurry runoff contaminated farm drains and grid diesel bills made summer cooling unsustainable.',
      done:
        'Installed a 60 m³ biogas digester powering chilling vats and fans, with vermicompost sold directly to vegetable growers.',
      duration: '1 to 2 years',
      geography: 'Ludhiana, Punjab',
    },
    results: {
      cattleCount: 180,
      beneficiaryCount: 35,
      impact: 'Cut diesel usage by 72% and eliminated open slurry discharge.',
      originality: 'Self-financed modular digester adapted for smallholder footprint.',
      scale: 'Single farm demonstration hosting 300+ visiting farmers.',
      evidence: 'Electricity bills and compost sales receipts.',
      priorAwards: 'None',
    },
    references: [
      {
        name: 'Gurmeet Singh',
        designationOrg: 'Progressive Farmer, Jagraon',
        email: 'gurmeet@example.in',
        mobile: '+91 98142 33001',
      },
      {
        name: 'Dr. Balwinder Kaur',
        designationOrg: 'Extension Specialist, PAU',
        email: 'b.kaur@pau.edu',
        mobile: '+91 98760 55412',
      },
    ],
    documents: {
      files: [
        {
          name: 'Energy_Bills_2025_2026.pdf',
          size: '890 KB',
          status: 'Scanned',
          label: 'Pre and post biogas electricity bills',
        },
      ],
      folderLink: '',
      videoLink: '',
      shareMethod: ['Uploaded on this page'],
    },
    declarations: {
      eligibility: true,
      trueInfo: true,
      verifyContact: true,
      publishConsent: true,
      juryFinal: true,
      heardFrom: ['BGM Masterclass Series'],
    },
    scores: { impact: 18, originality: 12, scale: 8, evidence: 7 },
    status: 'Rejected',
    flags: [],
  },
  {
    id: 'BGM27-GWC-0003',
    submittedAt: '28 Dec 2026, 05:33 PM IST',
    isDraft: false,
    track: 'Grassroots',
    categoryCode: 'GWC',
    categoryName: CATEGORY_META.GWC.name,
    nominationType: 'self',
    account: {
      fullName: 'Shantaben Rabari',
      email: 'shantaben.shg@banasdairy.org',
      mobile: '+91 99251 88402',
      organisation: 'Kankrej Mahila Pashu Sakhi SHG',
      verified: true,
    },
    nominator: null,
    nominee: {
      kind: 'An individual',
      profile: 'Self-help group or community worker',
      name: 'Shantaben Rabari',
      organisation: 'Kankrej Mahila Pashu Sakhi SHG',
      designation: 'Community Livestock Worker',
      city: 'Palanpur',
      district: 'Banaskantha',
      state: 'Gujarat',
      email: 'shantaben.shg@banasdairy.org',
      mobile: '+91 99251 88402',
      website: '',
    },
    work: {
      title: 'Women-Led Calf Nutrition & Indigenous Kankrej Care Circle',
      problem:
        'High neonatal calf mortality and lack of mineral supplementation knowledge among pastoralist households.',
      done:
        'Trained 140 women as Pashu Sakhis delivering deworming calendars, colostrum awareness, and herbal ectoparasite care in Gujarati.',
      duration: 'More than 5 years',
      geography: 'Banaskantha, Gujarat',
    },
    results: {
      cattleCount: 1650,
      beneficiaryCount: 290,
      impact: 'Reduced calf mortality from 17% to 5% across 14 hamlets.',
      originality: 'Audio-visual Gujarati flipbooks tailored for non-literate households.',
      scale: 'Model adopted by two neighbouring women’s dairy federations.',
      evidence: 'SHG register counts and milk union health camp records.',
      priorAwards: 'District Best Pashu Sakhi Award 2025',
    },
    references: [
      {
        name: 'Rekhaben Desai',
        designationOrg: 'SHG Federation Secretary, Palanpur',
        email: 'rekha.desai@banasdairy.org',
        mobile: '+91 98255 61230',
      },
      {
        name: 'Dr. Vipul Patel',
        designationOrg: 'Field Veterinarian, Banaskantha',
        email: 'vipul.patel@banasdairy.org',
        mobile: '+91 94270 11904',
      },
    ],
    documents: {
      files: [
        {
          name: 'Pashu_Sakhi_Field_Photos.png',
          size: '2.1 MB',
          status: 'Scanned',
          label: 'Women SHG training session',
        },
      ],
      folderLink: '',
      videoLink: 'https://youtu.be/shantaben-kankrej-story',
      shareMethod: ['Uploaded on this page'],
    },
    declarations: {
      eligibility: true,
      trueInfo: true,
      verifyContact: true,
      publishConsent: true,
      juryFinal: true,
      heardFrom: ['WhatsApp', 'Cooperative, FPO or industry body'],
    },
    scores: { impact: 35, originality: 20, scale: 17, evidence: 13 },
    status: 'Shortlisted',
    flags: [],
  },
  {
    id: 'DRAFT-IBC-0061',
    submittedAt: 'Saved draft • 29 Dec 2026, 03:12 PM IST',
    isDraft: true,
    track: 'Main',
    categoryCode: 'IBC',
    categoryName: CATEGORY_META.IBC.name,
    nominationType: 'self',
    account: {
      fullName: 'Devendra Rathore',
      email: 'devendra.rathore@tharcattle.in',
      mobile: '+91 94140 50912',
      organisation: 'Tharparkar Breeders Society',
      verified: true,
    },
    nominator: null,
    nominee: {
      kind: 'A team',
      profile: 'Gaushala or shelter',
      name: 'Tharparkar Breeders Society',
      organisation: 'Tharparkar Breeders Society',
      designation: 'Secretary',
      city: 'Jodhpur',
      district: 'Jodhpur',
      state: 'Rajasthan',
      email: 'devendra.rathore@tharcattle.in',
      mobile: '+91 94140 50912',
      website: '',
    },
    work: {
      title: 'Tharparkar Village Bull Exchange & Grazing Corridor Study',
      problem: 'Drought migration disrupted native bull rotation across Barmer and Jodhpur.',
      done: 'Preliminary mapping of 12 traditional grazing routes underway.',
      duration: 'Less than 1 year',
      geography: 'Jodhpur & Barmer, Rajasthan',
    },
    results: {
      cattleCount: 420,
      beneficiaryCount: 68,
      impact: 'Baseline herd data collected; final lactation metrics pending.',
      originality: '',
      scale: '',
      evidence: '',
      priorAwards: '',
    },
    references: [
      {
        name: 'Bhawani Singh',
        designationOrg: 'Herder Representative, Osian',
        email: 'bhawani@example.in',
        mobile: '+91 94144 10293',
      },
      {
        name: '',
        designationOrg: '',
        email: '',
        mobile: '',
      },
    ],
    documents: {
      files: [],
      folderLink: '',
      videoLink: '',
      shareMethod: [],
    },
    declarations: {
      eligibility: true,
      trueInfo: false,
      verifyContact: false,
      publishConsent: false,
      juryFinal: false,
      heardFrom: ['Facebook'],
    },
    scores: { impact: 0, originality: 0, scale: 0, evidence: 0 },
    status: 'Draft',
    flags: ['Incomplete Draft'],
  },
];

function getTotalScore(scores) {
  if (!scores) return 0;
  return (
    Number(scores.impact || 0) +
    Number(scores.originality || 0) +
    Number(scores.scale || 0) +
    Number(scores.evidence || 0)
  );
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function getDuplicateKey(entry) {
  return `${(entry.nominee?.email || '').toLowerCase().trim()}__${entry.categoryCode}`;
}

function formatFileSize(bytes) {
  if (typeof bytes === 'string') return bytes;
  const num = Number(bytes || 0);
  if (!num || num < 1024) return `${num} B`;
  if (num < 1024 * 1024) return `${Math.round(num / 1024)} KB`;
  return `${(num / (1024 * 1024)).toFixed(1)} MB`;
}

function mapDbStatusToUi(dbStatus) {
  if (dbStatus === 'Draft saved') return 'Draft';
  if (dbStatus === 'Under Screening') return 'Under Review';
  return dbStatus || 'Submitted';
}

function mapDbNominationToEntry(doc) {
  const f = doc?.formData && typeof doc.formData === 'object' ? doc.formData : {};
  const acc = doc?.accountUser || {};
  const isGrassroots =
    doc?.entry_track === 'grassroots' || f.entry_track === 'grassroots';
  const categoryCode = isGrassroots
    ? 'GWC'
    : (doc?.category || f.category || 'SCF').toUpperCase();
  const categoryName = CATEGORY_META[categoryCode]?.name || categoryCode;
  const uiStatus = mapDbStatusToUi(doc?.status || f.status);
  const isDraft = uiStatus === 'Draft';
  const nominationType = f.nomination_type === 'other' ? 'other' : 'self';
  const awareVal = f.nominee_aware || '';

  const flags = [];
  if (isDraft) {
    flags.push('Incomplete Draft');
  }
  if (nominationType === 'other' && awareVal && awareVal !== 'Yes') {
    flags.push('Nominee Unaware (Contact Permitted)');
  }

  const submittedAt =
    doc?.submittedAtIst ||
    f.submittedAtIst ||
    (doc?.updatedAt
      ? `Saved draft • ${new Date(doc.updatedAt).toLocaleString('en-IN', {
          timeZone: 'Asia/Kolkata',
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })} IST`
      : '—');

  const rawFiles = Array.isArray(f.doc_files) ? f.doc_files : [];
  const lastEditedStep = Math.min(
    Math.max(Number(doc?.lastEditedStep || f.lastEditedStep || 2), 1),
    6
  );
  const updatedAtMs = doc?.updatedAt ? Date.parse(doc.updatedAt) : NaN;
  const daysPending =
    isDraft && Number.isFinite(updatedAtMs)
      ? Math.max(0, Math.floor((Date.now() - updatedAtMs) / 864e5))
      : 0;
  const lastSavedAtFormatted = Number.isFinite(updatedAtMs)
    ? new Date(updatedAtMs).toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }) + ' IST'
    : '—';
  const docFiles = rawFiles.map((file) => ({
    id: file.id || file.name,
    name: file.name || 'document',
    storedName: file.storedName || '',
    url: file.storedName
      ? `${API_BASE}/uploads/${file.storedName}`
      : file.url || '',
    size: formatFileSize(file.size),
    status: file.status || 'Uploaded',
    label: file.label || '',
  }));

  const shareMethods = Array.isArray(f.doc_share_method)
    ? f.doc_share_method.map((m) =>
        m === 'upload'
          ? 'Uploaded on this page'
          : m === 'folder'
            ? 'Through the folder link above'
            : m === 'email'
              ? 'By email to info@bgmfoundation.org'
              : m
      )
    : [];

  const heardFrom = Array.isArray(f.heard_from)
    ? f.heard_from
    : f.heard_from
      ? [f.heard_from]
      : [];

  return {
    id: doc?.entryId || doc?.draftEntryId || 'BGM27-ENTRY',
    draftEntryId: doc?.draftEntryId || doc?.entryId || '',
    submittedAt,
    isDraft,
    lastEditedStep,
    daysPending,
    lastSavedAtFormatted,
    track: isGrassroots ? 'Grassroots' : 'Main',
    categoryCode,
    categoryName,
    nominationType,
    account: {
      fullName: acc.acc_full_name || '—',
      email: acc.acc_email || doc?.userEmail || '—',
      mobile: acc.acc_mobile || '—',
      organisation: acc.acc_organisation || '',
      verified: Boolean(acc.verified),
    },
    nominator:
      nominationType === 'other'
        ? {
            name: f.nominator_name || '—',
            designation: f.nominator_designation || '—',
            organisation: f.nominator_organisation || '—',
            email: f.nominator_email || '—',
            mobile: f.nominator_mobile || '—',
            relationship:
              f.nominator_relationship === 'Other (please specify)'
                ? f.nominator_relationship_other || 'Other'
                : f.nominator_relationship || '—',
            aware: awareVal || 'No',
          }
        : null,
    nominee: {
      kind: f.nominee_kind || '—',
      profile: f.nominee_profile || '—',
      name: f.nominee_name || acc.acc_full_name || 'Unnamed Entry',
      organisation: f.nominee_organisation || acc.acc_organisation || '—',
      designation: f.nominee_designation || '',
      city: f.nominee_city || '—',
      district: f.nominee_district || '—',
      state: f.nominee_state || '—',
      email: f.nominee_email || doc?.userEmail || '—',
      mobile: f.nominee_mobile || '—',
      website: f.nominee_website || '',
    },
    work: {
      title: f.work_title || '',
      problem: f.work_problem || '',
      done: f.work_done || '',
      duration: f.work_duration || '',
      geography: f.work_geography || '',
    },
    results: {
      cattleCount: Number(f.result_cattle_count || 0),
      beneficiaryCount: Number(f.result_beneficiary_count || 0),
      impact: f.result_impact || '',
      originality: f.result_originality || '',
      scale: f.result_scale || '',
      evidence: f.result_evidence || '',
      priorAwards: f.result_prior_awards || '',
    },
    references: [
      {
        name: f.ref1_name || '',
        designationOrg: f.ref1_designation_org || '',
        email: f.ref1_email || '',
        mobile: f.ref1_mobile || '',
      },
      {
        name: f.ref2_name || '',
        designationOrg: f.ref2_designation_org || '',
        email: f.ref2_email || '',
        mobile: f.ref2_mobile || '',
      },
    ],
    documents: {
      files: docFiles,
      folderLink: f.doc_folder_link || '',
      videoLink: f.doc_video_link || '',
      shareMethod: shareMethods,
    },
    declarations: {
      eligibility: Boolean(f.decl_eligibility),
      trueInfo: Boolean(f.decl_true),
      verifyContact: Boolean(f.decl_verify),
      publishConsent: Boolean(f.decl_publish),
      juryFinal: Boolean(f.decl_jury_final),
      heardFrom,
    },
    scores: {
      impact: Number(doc?.scores?.impact || 0),
      originality: Number(doc?.scores?.originality || 0),
      scale: Number(doc?.scores?.scale || 0),
      evidence: Number(doc?.scores?.evidence || 0),
    },
    status: uiStatus,
    flags,
  };
}

export function AllEntries({
  initialEntries,
  currentAdmin,
  onLogout,
  onAuditLog,
}) {
  const isJury = currentAdmin?.role === 'jury';
  const [entries, setEntries] = useState(
    () => (Array.isArray(initialEntries) ? initialEntries : [])
  );
  const [isLoading, setIsLoading] = useState(!Array.isArray(initialEntries));
  const [loadError, setLoadError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [trackFilter, setTrackFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedId, setSelectedId] = useState(null);
  const [drawerTab, setDrawerTab] = useState('details');
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  const fetchLiveEntries = useCallback(async () => {
    if (Array.isArray(initialEntries)) return;
    setIsLoading(true);
    setLoadError('');
    try {
      const { nominations } = await apiAdminFetchNominations();
      setEntries((nominations || []).map(mapDbNominationToEntry));
    } catch (err) {
      setLoadError(
        err.message ||
          'Failed to load entries from MongoDB. Please make sure "npm run server" is running.'
      );
    } finally {
      setIsLoading(false);
    }
  }, [initialEntries]);

  useEffect(() => {
    if (Array.isArray(initialEntries)) return undefined;
    let active = true;
    apiAdminFetchNominations()
      .then(({ nominations }) => {
        if (!active) return;
        setEntries((nominations || []).map(mapDbNominationToEntry));
        setLoadError('');
      })
      .catch((err) => {
        if (!active) return;
        setLoadError(
          err.message ||
            'Failed to load entries from MongoDB. Please make sure "npm run server" is running.'
        );
      })
      .finally(() => {
        if (!active) return;
        setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [initialEntries]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!selectedId) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedId]);

  const duplicateCounts = useMemo(() => {
    const counts = {};
    for (const entry of entries) {
      const key = getDuplicateKey(entry);
      counts[key] = (counts[key] || 0) + 1;
    }
    return counts;
  }, [entries]);

  const isDuplicateEntry = (entry) =>
    (duplicateCounts[getDuplicateKey(entry)] || 0) > 1;

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((entry) => {
      if (categoryFilter !== 'ALL' && entry.categoryCode !== categoryFilter) {
        return false;
      }
      if (trackFilter === 'Drafts') {
        if (!entry.isDraft && entry.status !== 'Draft') return false;
      } else if (trackFilter !== 'ALL' && entry.track !== trackFilter) {
        return false;
      }
      if (statusFilter !== 'ALL' && entry.status !== statusFilter) {
        return false;
      }
      if (!q) return true;

      const haystack = [
        entry.id,
        entry.nominee?.name,
        entry.nominee?.organisation,
        entry.nominee?.email,
        entry.nominee?.state,
        entry.nominee?.district,
        entry.work?.title,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [entries, searchQuery, categoryFilter, trackFilter, statusFilter]);

  const selectedEntry = useMemo(
    () => entries.find((item) => item.id === selectedId) || null,
    [entries, selectedId]
  );

  const kpiStats = useMemo(() => {
    const submitted = entries.filter((e) => !e.isDraft && e.status !== 'Draft');
    const drafts = entries.filter((e) => e.isDraft || e.status === 'Draft');
    const mainCount = submitted.filter((e) => e.track === 'Main').length;
    const grassrootsCount = submitted.filter(
      (e) => e.track === 'Grassroots'
    ).length;
    const winnerCount = entries.filter((e) => e.status === 'Winner').length;
    const shortlistedCount = entries.filter(
      (e) => e.status === 'Shortlisted' || e.status === 'Winner'
    ).length;
    const totalSubmitted = mainCount + grassrootsCount;
    const mainPercent =
      totalSubmitted > 0 ? Math.round((mainCount / totalSubmitted) * 100) : 0;
    const grassrootsPercent =
      totalSubmitted > 0 ? Math.round((grassrootsCount / totalSubmitted) * 100) : 0;

    return {
      submittedCount: submitted.length,
      draftCount: drafts.length,
      mainCount,
      grassrootsCount,
      mainPercent,
      grassrootsPercent,
      winnerCount,
      shortlistedCount,
    };
  }, [entries]);

  const handleOpenDrawer = (entry) => {
    setSelectedId(entry.id);
    setDrawerTab('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStatusChange = async (entryId, nextStatus) => {
    const target = entries.find((item) => item.id === entryId);
    const previousStatus = target?.status;

    setEntries((prev) =>
      prev.map((item) =>
        item.id === entryId ? { ...item, status: nextStatus } : item
      )
    );

    if (!Array.isArray(initialEntries) && target?.draftEntryId) {
      try {
        await apiAdminUpdateStatus(target.draftEntryId, nextStatus);
        showToast(
          `Status saved as ${nextStatus} for ${entryId}.\nReturn to All Entries to review.`
        );
        onAuditLog?.('STATUS_CHANGE', entryId, `Changed status to ${nextStatus}`);
      } catch (err) {
        setEntries((prev) =>
          prev.map((item) =>
            item.id === entryId ? { ...item, status: previousStatus } : item
          )
        );
        showToast(err.message || 'Failed to update status in MongoDB.');
      }
      return;
    }

    showToast(`Status updated to ${nextStatus} for ${entryId}`);
    onAuditLog?.('STATUS_CHANGE', entryId, `Changed status to ${nextStatus}`);
  };

  const handleSaveScore = async (entry, alsoShortlist = false) => {
    const total = getTotalScore(entry.scores);
    if (!Array.isArray(initialEntries) && entry.draftEntryId) {
      try {
        await apiAdminUpdateScores(entry.draftEntryId, entry.scores);
        if (alsoShortlist) {
          await apiAdminUpdateStatus(entry.draftEntryId, 'Shortlisted');
          setEntries((prev) =>
            prev.map((item) =>
              item.id === entry.id ? { ...item, status: 'Shortlisted' } : item
            )
          );
          showToast(
            `Saved (${total}/100) & shortlisted ${entry.id}.\nReturn to All Entries to review.`
          );
          onAuditLog?.(
            'SCORE_AND_SHORTLIST',
            entry.id,
            `Saved ${total}/100 and shortlisted`
          );
        } else {
          showToast(
            `Score saved (${total}/100) for ${entry.id}.\nReturn to All Entries to review.`
          );
          onAuditLog?.(
            'SCORE_SAVE',
            entry.id,
            `Saved jury score ${total}/100`
          );
        }
      } catch (err) {
        showToast(err.message || 'Failed to save jury score in MongoDB.');
      }
      return;
    }

    if (alsoShortlist) {
      handleStatusChange(entry.id, 'Shortlisted');
    } else {
      showToast(`Score saved (${total}/100) for ${entry.id}`);
    }
  };

  const handleScoreChange = (entryId, criterionKey, max, rawValue) => {
    const parsed = Number(rawValue);
    const clamped = Number.isFinite(parsed)
      ? Math.max(0, Math.min(max, Math.round(parsed)))
      : 0;

    setEntries((prev) =>
      prev.map((item) =>
        item.id === entryId
          ? {
              ...item,
              scores: {
                ...item.scores,
                [criterionKey]: clamped,
              },
            }
          : item
      )
    );
  };

  const handleDownloadEntryPdf = (entry) => {
    const total = getTotalScore(entry.scores);
    const esc = (v) =>
      String(v ?? '—')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    const filesList =
      entry.documents?.files?.length > 0
        ? entry.documents.files
            .map((f) => `${esc(f.name)} (${esc(f.size)})`)
            .join(', ')
        : '—';

    const refHtml = entry.references
      .map(
        (r, i) =>
          `<p><strong>${i + 1}. ${esc(r.name)}</strong> — ${esc(r.designationOrg)} (${esc(r.email)}${r.mobile ? ` | ${esc(r.mobile)}` : ''})</p>`
      )
      .join('');

    const sectionAHtml =
      entry.nominationType === 'other' && entry.nominator
        ? `<h2>Section A. About the Nominator</h2>
           <p><strong>Name:</strong> ${esc(entry.nominator.name)} | <strong>Designation:</strong> ${esc(entry.nominator.designation)}</p>
           <p><strong>Organisation:</strong> ${esc(entry.nominator.organisation)} | <strong>Relationship:</strong> ${esc(entry.nominator.relationship)}</p>
           <p><strong>Contact:</strong> ${esc(entry.nominator.email)} | ${esc(entry.nominator.mobile)} | <strong>Nominee Aware:</strong> ${esc(entry.nominator.aware)}</p>`
        : `<h2>Section A. About the Nominator</h2>
           <p><em>Not applicable — Self nomination selected in Step 2.</em></p>`;

    const printWindow = window.open('', '_blank', 'width=900,height=700');
    if (!printWindow) {
      showToast('Please allow pop-ups to download/print the Entry PDF.');
      return;
    }

    printWindow.document.write(`<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${esc(entry.id)} — BGM Awards 2027 Entry Copy</title>
  <style>
    body { font-family: Georgia, serif; color: #1c2a20; margin: 32px 40px; line-height: 1.5; font-size: 13px; }
    .eyebrow { color: #5e7f2e; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 6px; }
    h1 { font-size: 24px; margin: 0 0 6px; color: #14452f; text-transform: uppercase; }
    h2 { font-size: 14px; margin: 18px 0 6px; padding-bottom: 4px; border-bottom: 1px solid #d9d6ca; color: #14452f; }
    .meta { color: #4f5557; font-size: 12px; padding-bottom: 12px; border-bottom: 2px solid #e9a800; margin-bottom: 14px; }
    p { margin: 4px 0; }
    .score-box { background: #f6f4ee; border: 1px solid #d9d6ca; padding: 10px 14px; margin-top: 10px; font-weight: bold; }
    @media print { body { margin: 18mm; } }
  </style>
</head>
<body>
  <div class="eyebrow">bgmfoundation.org | Roundtable and Awards 2027</div>
  <h1>BGM National Cattle &amp; Dairy Awards 2027 — Official Entry Copy</h1>
  <div class="meta">
    <strong>Entry ID:</strong> ${esc(entry.id)} &nbsp;|&nbsp;
    <strong>Status:</strong> ${esc(entry.status)} &nbsp;|&nbsp;
    <strong>Submitted:</strong> ${esc(entry.submittedAt)} &nbsp;|&nbsp;
    <strong>Category:</strong> ${esc(entry.categoryName)} (${esc(entry.categoryCode)})
  </div>

  <p><strong>Account Holder:</strong> ${esc(entry.account.fullName)} (${esc(entry.account.email)} | ${esc(entry.account.mobile)})</p>
  <p><strong>Entry Type:</strong> ${esc(entry.track)} &nbsp;|&nbsp; <strong>Who is Nominating:</strong> ${entry.nominationType === 'self' ? 'Self' : 'Third-Party'}</p>

  ${sectionAHtml}

  <h2>Section B. About the Nominee</h2>
  <p><strong>Name:</strong> ${esc(entry.nominee.name)} (${esc(entry.nominee.kind)}, ${esc(entry.nominee.profile)})</p>
  <p><strong>Organisation:</strong> ${esc(entry.nominee.organisation)}</p>
  <p><strong>Location:</strong> ${esc(entry.nominee.city)}, ${esc(entry.nominee.district)}, ${esc(entry.nominee.state)}</p>
  <p><strong>Contact:</strong> ${esc(entry.nominee.email)} | ${esc(entry.nominee.mobile)}${entry.nominee.website ? ` | ${esc(entry.nominee.website)}` : ''}</p>

  <h2>Section C. The Work</h2>
  <p><strong>Title:</strong> ${esc(entry.work.title)}</p>
  <p><strong>Duration:</strong> ${esc(entry.work.duration)} | <strong>Geography:</strong> ${esc(entry.work.geography)}</p>
  <p><strong>Problem Addressed:</strong> ${esc(entry.work.problem)}</p>
  <p><strong>What Was Done:</strong> ${esc(entry.work.done)}</p>

  <h2>Section D. Results and Evidence</h2>
  <p><strong>Cattle Benefited:</strong> ${Number(entry.results.cattleCount || 0).toLocaleString('en-IN')} | <strong>Beneficiaries:</strong> ${Number(entry.results.beneficiaryCount || 0).toLocaleString('en-IN')}</p>
  <p><strong>Impact:</strong> ${esc(entry.results.impact)}</p>
  <p><strong>Originality:</strong> ${esc(entry.results.originality)}</p>
  <p><strong>Scale &amp; Reach:</strong> ${esc(entry.results.scale)}</p>
  <p><strong>Evidence:</strong> ${esc(entry.results.evidence)}</p>
  <p><strong>Previous Awards:</strong> ${esc(entry.results.priorAwards)}</p>

  <h2>Section E. References</h2>
  ${refHtml}

  <h2>Step 4. Documents &amp; Links</h2>
  <p><strong>Files:</strong> ${filesList}</p>
  <p><strong>Folder Link:</strong> ${esc(entry.documents?.folderLink || '—')} | <strong>Video Link:</strong> ${esc(entry.documents?.videoLink || '—')}</p>

  <h2>Jury Members Score</h2>
  <div class="score-box">
    Impact: ${entry.scores?.impact || 0}/40 &nbsp;|&nbsp;
    Originality: ${entry.scores?.originality || 0}/25 &nbsp;|&nbsp;
    Scale &amp; Reach: ${entry.scores?.scale || 0}/20 &nbsp;|&nbsp;
    Evidence: ${entry.scores?.evidence || 0}/15 &nbsp;|&nbsp;
    Total: ${total}/100
  </div>
</body>
</html>`);
    printWindow.document.close();
    printWindow.focus();
    window.setTimeout(() => printWindow.print(), 250);

    showToast(`Opened printable PDF for ${entry.id}`);
    onAuditLog?.('PDF_DOWNLOAD', entry.id, 'Downloaded entry PDF dossier');
  };

  const handleResendEmail = (entry) => {
    const recipient =
      entry.nominationType === 'other' && entry.nominator?.aware === 'Yes'
        ? `${entry.account.email} & ${entry.nominee.email}`
        : entry.account.email;
    showToast(`Confirmation email & PDF resent to ${recipient}`);
    onAuditLog?.('EMAIL_RESEND', entry.id, `Resent to ${recipient}`);
  };

  const handleExportCsv = () => {
    const headers = [
      'Entry ID',
      'Submitted At (IST)',
      'Track',
      'Category Code',
      'Nomination Type',
      'Nominee Aware',
      'Nominee Name',
      'Nominee Email',
      'Organisation',
      'District',
      'State',
      'Cattle Benefited',
      'Beneficiaries',
      'Total Jury Score',
      'Status',
    ];

    const rows = filteredEntries.map((entry) => [
      entry.id,
      entry.submittedAt,
      entry.track,
      entry.categoryCode,
      entry.nominationType,
      entry.nominationType === 'other' ? entry.nominator?.aware || 'No' : 'Yes',
      entry.nominee?.name || '',
      entry.nominee?.email || '',
      entry.nominee?.organisation || '',
      entry.nominee?.district || '',
      entry.nominee?.state || '',
      entry.results?.cattleCount ?? 0,
      entry.results?.beneficiaryCount ?? 0,
      entry.isDraft ? '' : getTotalScore(entry.scores),
      entry.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCsvCell).join(','))
      .join('\n');

    const today = new Date().toISOString().slice(0, 10);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `BGM_Awards_2027_Master_Entries_${today}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`Exported ${filteredEntries.length} entries to CSV`);
    onAuditLog?.(
      'EXPORT_CSV',
      'AllEntries',
      `Exported ${filteredEntries.length} filtered entries`
    );
  };

  const categoryOptions = ['SCF', 'NUT', 'IBC', 'CHW', 'SFO'];
  const hasActiveFilters =
    trackFilter !== 'ALL' ||
    categoryFilter !== 'ALL' ||
    statusFilter !== 'ALL' ||
    searchQuery.trim() !== '';

  const handleResetFilters = () => {
    setTrackFilter('ALL');
    setCategoryFilter('ALL');
    setStatusFilter('ALL');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-[#1C1B18] font-sans antialiased">
      {!selectedEntry ? (
      <div className="w-full px-4 pt-4 pb-16 sm:px-[40px]">
        {/* Page Heading & Top Action Toolbar */}
        <div className="mb-3.5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-serif text-2xl font-bold tracking-tight text-[#1C1B18]">
                All Entries
              </h1>
              {currentAdmin && (
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                    isJury
                      ? 'border-purple-200 bg-purple-50 text-purple-800'
                      : 'border-emerald-200 bg-emerald-50 text-[#14452F]'
                  }`}
                >
                  <ShieldCheck className="h-3 w-3" />
                  {isJury ? 'Jury Panel' : 'Main Admin'} • {currentAdmin.acc_email}
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-stone-500">
              BGM Awards 2027 Admin Console • Showing{' '}
              <span className="font-semibold text-[#1C1B18]">
                {filteredEntries.length}
              </span>{' '}
              of {entries.length} nominations
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
            <div className="relative w-full min-w-[220px] sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Entry ID, Nominee, Email, State..."
                className="h-10 w-full rounded-lg border border-[#E5E2D9] bg-white pl-9 pr-9 text-sm text-[#1C1B18] placeholder:text-stone-400 focus:border-[#14452F] focus:outline-none focus:ring-2 focus:ring-[#14452F]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={fetchLiveEntries}
              disabled={isLoading}
              title="Refresh entries from MongoDB"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#E5E2D9] bg-white px-3.5 text-sm font-semibold text-[#14452F] shadow-sm transition-colors hover:bg-[#F4F2EC] disabled:cursor-wait disabled:opacity-60"
            >
              <RefreshCw
                className={`h-4 w-4 shrink-0 ${isLoading ? 'animate-spin' : ''}`}
              />
              Refresh
            </button>

            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#14452F] px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1B5E20] focus:outline-none focus:ring-2 focus:ring-[#14452F]/30"
            >
              <Download className="h-4 w-4 shrink-0 text-amber-400" />
              Export CSV
            </button>

            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E2D9] bg-white px-3.5 text-sm font-semibold text-stone-700 shadow-sm transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
              >
                <LogOut className="h-4 w-4 shrink-0" />
                Log Out
              </button>
            )}
          </div>
        </div>

        {/* Compact Live KPI Summary Cards (4 for Jury — Drafts hidden; 5 for Main Admin) */}
        <div
          className={`mb-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 ${
            isJury ? 'xl:grid-cols-4' : 'xl:grid-cols-5'
          }`}
        >
          {/* Card 1: Total Submitted Entries */}
          <div className="rounded-xl border border-[#E5E2D9] bg-white px-3.5 py-3 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="text-[11px] font-medium text-stone-600">
                Total Submitted Entries
              </div>
              <FileText className="h-3.5 w-3.5 shrink-0 text-[#14452F]" />
            </div>
            <div className="mt-1.5 flex items-center gap-2">
              <span className="font-serif text-2xl font-bold leading-none text-[#1C1B18]">
                {kpiStats.submittedCount}
              </span>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                Live
              </span>
            </div>
            <p className="mt-1 text-[11px] text-stone-500">
              Locked &amp; issued Entry IDs
            </p>
          </div>

          {/* Card 2: Active Drafts (Main Admin only — clickable filter) */}
          {!isJury && (
            <button
              type="button"
              onClick={() => {
                setTrackFilter('Drafts');
                setCategoryFilter('ALL');
                setStatusFilter('ALL');
              }}
              className={`rounded-xl border bg-white px-3.5 py-3 text-left shadow-xs transition-colors hover:border-amber-400 hover:bg-amber-50/30 ${
                trackFilter === 'Drafts'
                  ? 'border-amber-500 ring-2 ring-amber-400/30'
                  : 'border-[#E5E2D9]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="text-[11px] font-medium text-stone-600">
                  Active Drafts
                </div>
                <Clock className="h-3.5 w-3.5 shrink-0 text-amber-600" />
              </div>
              <div className="mt-1.5 flex items-baseline gap-1.5">
                <span className="font-serif text-2xl font-bold leading-none text-[#1C1B18]">
                  {kpiStats.draftCount}
                </span>
                <span className="text-[11px] font-medium text-stone-500">
                  in progress
                </span>
              </div>
              <p className="mt-1 text-[11px] text-stone-500">
                Click to view &amp; follow up
              </p>
            </button>
          )}

          {/* Card 3: Main Nomination */}
          <div className="rounded-xl border border-[#E5E2D9] bg-white px-3.5 py-3 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="text-[11px] font-medium text-stone-600">
                Main Nomination
              </div>
              <Users className="h-3.5 w-3.5 shrink-0 text-[#14452F]" />
            </div>
            <div className="mt-1.5 flex items-baseline gap-1.5">
              <span className="font-serif text-2xl font-bold leading-none text-[#14452F]">
                {kpiStats.mainCount}
              </span>
              <span className="text-[11px] font-medium text-stone-500">
                ({kpiStats.mainPercent}%)
              </span>
            </div>
            <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-stone-100">
              <div
                className="h-full bg-[#14452F]"
                style={{ width: `${kpiStats.mainPercent}%` }}
              />
            </div>
            <p className="mt-1 text-[11px] text-stone-500">
              5 core award categories
            </p>
          </div>

          {/* Card 4: Grassroots (GWC) */}
          <div className="rounded-xl border border-[#E5E2D9] bg-white px-3.5 py-3 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="text-[11px] font-medium text-stone-600">
                Grassroots (GWC)
              </div>
              <Users className="h-3.5 w-3.5 shrink-0 text-purple-700" />
            </div>
            <div className="mt-1.5 flex items-baseline gap-1.5">
              <span className="font-serif text-2xl font-bold leading-none text-purple-700">
                {kpiStats.grassrootsCount}
              </span>
              <span className="text-[11px] font-medium text-stone-500">
                ({kpiStats.grassrootsPercent}%)
              </span>
            </div>
            <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-purple-100">
              <div
                className="h-full bg-purple-600"
                style={{ width: `${kpiStats.grassrootsPercent}%` }}
              />
            </div>
            <p className="mt-1 truncate text-[11px] text-stone-500">
              Grassroots &amp; Women Changemakers
            </p>
          </div>

          {/* Card 5: Shortlisted / Winners */}
          <div className="rounded-xl border border-[#E5E2D9] bg-white px-3.5 py-3 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="text-[11px] font-medium text-stone-600">
                Shortlisted / Winners
              </div>
              <Trophy className="h-3.5 w-3.5 shrink-0 text-amber-600" />
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <span className="font-serif text-2xl font-bold leading-none text-[#1C1B18]">
                {kpiStats.shortlistedCount}
              </span>
              <span className="rounded border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                {kpiStats.winnerCount}{' '}
                {kpiStats.winnerCount === 1 ? 'Winner' : 'Winners'}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-stone-500">
              Mumbai Roundtable • 5 Mar 2027
            </p>
          </div>
        </div>

        {/* Main White Card */}
        <div className="overflow-hidden rounded-xl border border-[#E5E2D9] bg-white shadow-sm">
          {/* Filter Bar */}
          <div className="border-b border-[#E5E2D9] bg-[#FCFBF9] px-4 py-2.5 sm:px-5">
            <div className="flex flex-col gap-2.5 lg:flex-row lg:items-end lg:justify-between">
              <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-3">
                {/* 1. Track (Main Nomination / Grassroots) */}
                <label className="flex flex-col gap-1">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                    <Filter className="h-3 w-3 text-[#14452F]" />
                    Track
                  </span>
                  <select
                    value={trackFilter}
                    onChange={(e) => {
                      const nextTrack = e.target.value;
                      setTrackFilter(nextTrack);
                      if (nextTrack === 'Grassroots' || nextTrack === 'Drafts') {
                        setCategoryFilter('ALL');
                      }
                    }}
                    aria-label="Filter by track"
                    className="h-10 w-full rounded-lg border border-[#E5E2D9] bg-white px-3 text-sm font-medium text-stone-800 shadow-xs transition-colors hover:border-[#14452F]/40 focus:border-[#14452F] focus:outline-none focus:ring-2 focus:ring-[#14452F]/15"
                  >
                    <option value="ALL">All Tracks</option>
                    <option value="Main">Main Nomination (5 Categories)</option>
                    <option value="Grassroots">Grassroots &amp; Women (GWC)</option>
                    {!isJury && (
                      <option value="Drafts">
                        Active Drafts ({kpiStats.draftCount})
                      </option>
                    )}
                  </select>
                </label>

                {/* 2. Category (5 Main Award Categories only) */}
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                    Category
                  </span>
                  <select
                    value={categoryFilter}
                    disabled={trackFilter === 'Grassroots'}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    aria-label="Filter by award category"
                    className="h-10 w-full rounded-lg border border-[#E5E2D9] bg-white px-3 text-sm font-medium text-stone-800 shadow-xs transition-colors hover:border-[#14452F]/40 focus:border-[#14452F] focus:outline-none focus:ring-2 focus:ring-[#14452F]/15 disabled:cursor-not-allowed disabled:bg-stone-100 disabled:text-stone-400"
                  >
                    <option value="ALL">All Categories</option>
                    {categoryOptions.map((code) => (
                      <option key={code} value={code}>
                        {CATEGORY_META[code].name} ({code})
                      </option>
                    ))}
                  </select>
                </label>

                {/* 3. Status */}
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                    Status
                  </span>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    aria-label="Filter by status"
                    className="h-10 w-full rounded-lg border border-[#E5E2D9] bg-white px-3 text-sm font-medium text-stone-800 shadow-xs transition-colors hover:border-[#14452F]/40 focus:border-[#14452F] focus:outline-none focus:ring-2 focus:ring-[#14452F]/15"
                  >
                    <option value="ALL">All Statuses</option>
                    <option value="Winner">Winner</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Submitted">Submitted</option>
                    <option value="Rejected">Rejected</option>
                    {!isJury && <option value="Draft">Draft (Unsubmitted)</option>}
                  </select>
                </label>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#E5E2D9] bg-white px-3.5 text-xs font-semibold text-stone-700 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                >
                  <X className="h-3.5 w-3.5" />
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          {/* Status Icon Legend (between filters and table) */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#E5E2D9] bg-[#FBF9F4] px-5 py-2.5 text-[11px] text-stone-600">
            <span className="font-semibold uppercase tracking-wider text-stone-500">
              Status Key:
            </span>
            {Object.entries(STATUS_ICON_META)
              .filter(([label]) => !(isJury && label === 'Draft'))
              .map(([label, meta]) => {
              const Icon = meta.Icon;
              return (
                <span key={label} className="inline-flex items-center gap-1.5">
                  <span
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-full border ${meta.className}`}
                  >
                    <Icon className="h-3 w-3" />
                  </span>
                  {label}
                </span>
              );
            })}
          </div>

          {/* Data Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E5E2D9] bg-[#F6F4EE] text-[11px] font-semibold uppercase tracking-wider text-stone-600">
                  <th className="px-5 py-3.5">Entry ID</th>
                  <th className="px-5 py-3.5">Nominee</th>
                  <th className="px-5 py-3.5">Location</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Type</th>
                  <th className="px-5 py-3.5 text-center">Score</th>
                  <th className="px-5 py-3.5 text-center">Status</th>
                  <th className="px-5 py-3.5 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE4] text-sm">
                {isLoading ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-6 py-14 text-center text-sm text-stone-500"
                    >
                      Loading live entries from MongoDB...
                    </td>
                  </tr>
                ) : loadError ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-14 text-center">
                      <p className="text-sm font-medium text-red-700">
                        {loadError}
                      </p>
                      <button
                        type="button"
                        onClick={fetchLiveEntries}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#14452F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1B5E20]"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        Retry
                      </button>
                    </td>
                  </tr>
                ) : filteredEntries.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-6 py-14 text-center text-sm text-stone-500"
                    >
                      {entries.length === 0
                        ? 'No nominations found in MongoDB yet.'
                        : 'No entries match your current search or filter criteria.'}
                    </td>
                  </tr>
                ) : (
                  filteredEntries.map((entry) => {
                    const isDup = isDuplicateEntry(entry);
                    const totalScore = getTotalScore(entry.scores);
                    const catMeta = CATEGORY_META[entry.categoryCode] || {
                      name: entry.categoryName,
                      className: 'bg-stone-100 text-stone-800 border-stone-200',
                    };
                    const statusIconMeta =
                      STATUS_ICON_META[entry.status] ||
                      STATUS_ICON_META.Submitted;
                    const StatusIcon = statusIconMeta.Icon;
                    const awareValue = entry.nominator?.aware || '';
                    const isAwareYes = awareValue === 'Yes';

                    return (
                      <tr
                        key={entry.id}
                        onClick={() => handleOpenDrawer(entry)}
                        className={`group cursor-pointer transition-colors hover:bg-[#F7F5EE] ${
                          isDup ? 'bg-red-50/35' : 'bg-white'
                        }`}
                      >
                        <td className="px-5 py-4 align-middle whitespace-nowrap">
                          <div className="font-mono text-xs font-bold text-[#14452F]">
                            {entry.id}
                          </div>
                          <div className="mt-0.5 text-[11px] text-stone-500">
                            {entry.submittedAt}
                          </div>
                          {(entry.isDraft ||
                            isDup ||
                            (entry.flags && entry.flags.length > 0)) && (
                            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                              {entry.isDraft && (
                                <>
                                  <span className="inline-flex items-center gap-1 rounded border border-stone-300 bg-stone-100 px-1.5 py-0.5 text-[10px] font-semibold text-stone-700">
                                    Step {entry.lastEditedStep || 2}/6
                                  </span>
                                  <span
                                    className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-semibold ${
                                      entry.daysPending >= 5
                                        ? 'border-red-200 bg-red-50 text-red-700'
                                        : entry.daysPending >= 2
                                          ? 'border-amber-300 bg-amber-50 text-amber-800'
                                          : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                                    }`}
                                  >
                                    <Clock className="h-2.5 w-2.5" />
                                    {entry.daysPending === 0
                                      ? 'Today'
                                      : `${entry.daysPending}d pending`}
                                  </span>
                                </>
                              )}
                              {isDup && (
                                <span className="group/tip relative inline-flex">
                                  <span className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-100 px-1.5 py-0.5 text-[10px] font-semibold text-red-800">
                                    <CopyCheck className="h-3 w-3" />
                                    Duplicate
                                  </span>
                                  <span className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#1C1B18] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover/tip:opacity-100">
                                    Duplicate Email + {entry.categoryCode}
                                    <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-[#1C1B18]" />
                                  </span>
                                </span>
                              )}
                              {entry.flags?.map((flag) => (
                                <span
                                  key={flag}
                                  className="group/tip relative inline-flex"
                                >
                                  <span className="inline-flex items-center gap-1 rounded border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-900">
                                    <AlertTriangle className="h-3 w-3 text-amber-600" />
                                    Flag
                                  </span>
                                  <span className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#1C1B18] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover/tip:opacity-100">
                                    {flag}
                                    <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-[#1C1B18]" />
                                  </span>
                                </span>
                              ))}
                            </div>
                          )}
                        </td>

                        <td className="max-w-[280px] px-5 py-4 align-middle">
                          <div className="font-semibold text-[#1C1B18]">
                            {entry.nominee.name}
                          </div>
                          <div className="mt-0.5 truncate text-xs text-stone-600">
                            {entry.nominee.organisation}
                          </div>
                        </td>

                        <td className="px-5 py-4 align-middle whitespace-nowrap">
                          <div className="text-xs font-medium text-[#1C1B18]">
                            {entry.nominee.district}
                          </div>
                          <div className="text-[11px] text-stone-500">
                            {entry.nominee.state}
                          </div>
                        </td>

                        <td className="px-5 py-4 align-middle whitespace-nowrap">
                          <span
                            title={entry.categoryName}
                            className={`inline-flex items-center rounded border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${catMeta.className}`}
                          >
                            {entry.categoryCode}
                          </span>
                          <div className="mt-1 text-[11px] text-stone-500">
                            {entry.track === 'Grassroots'
                              ? 'Grassroots'
                              : 'Main Track'}
                          </div>
                        </td>

                        <td className="px-5 py-4 align-middle whitespace-nowrap">
                          {entry.nominationType === 'self' ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                              <UserCheck className="h-3 w-3" />
                              Self
                            </span>
                          ) : (
                            <div>
                              <span className="inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
                                Third-Party
                              </span>
                              <div
                                className={`mt-1 text-[10px] font-medium ${
                                  isAwareYes
                                    ? 'text-emerald-700'
                                    : 'text-amber-700'
                                }`}
                              >
                                Aware: {isAwareYes ? 'Yes' : 'No'}
                              </div>
                            </div>
                          )}
                        </td>

                        <td className="px-5 py-4 text-center align-middle whitespace-nowrap">
                          {entry.isDraft ? (
                            <span className="text-xs font-medium text-stone-400">
                              —
                            </span>
                          ) : (
                            <span className="inline-flex items-center rounded-full border border-[#E5E2D9] bg-[#F4F2EC] px-2.5 py-0.5 font-mono text-xs font-bold text-[#14452F]">
                              {totalScore}/100
                            </span>
                          )}
                        </td>

                        <td className="px-5 py-4 text-center align-middle">
                          <span className="group/tip relative inline-flex">
                            <span
                              aria-label={`Status: ${entry.status}`}
                              className={`inline-flex h-8 w-8 items-center justify-center rounded-full border shadow-xs transition-transform duration-150 group-hover/tip:scale-105 ${statusIconMeta.className}`}
                            >
                              <StatusIcon className="h-4 w-4" />
                            </span>
                            <span className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#1C1B18] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover/tip:opacity-100">
                              {entry.status}
                              <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-[#1C1B18]" />
                            </span>
                          </span>
                        </td>

                        <td className="px-5 py-4 text-center align-middle">
                          <span className="group/tip relative inline-flex">
                            <button
                              type="button"
                              aria-label={`View entry ${entry.id}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleOpenDrawer(entry);
                              }}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E2D9] bg-white text-stone-700 transition-colors hover:border-[#14452F] hover:bg-[#14452F] hover:text-white group-hover:border-[#14452F]/50"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <span className="pointer-events-none absolute bottom-full right-0 z-30 mb-1.5 whitespace-nowrap rounded-md bg-[#1C1B18] px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover/tip:opacity-100">
                              View Entry
                              <span className="absolute right-3 top-full border-4 border-transparent border-t-[#1C1B18]" />
                            </span>
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      ) : (
        /* Full-Page Entry Detail View */
        <div
          className="w-full px-4 p-6 pb-20 sm:px-[40px]"
          aria-label={`Entry details for ${selectedEntry.id}`}
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E5E2D9] bg-white px-3.5 py-2 text-sm font-semibold text-[#14452F] shadow-sm transition-colors hover:bg-[#F4F2EC]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to All Entries
            </button>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#E5E2D9] bg-white shadow-sm">
            {/* Page Header */}
            <header className="bg-[#14452F] px-5 py-6 text-white sm:px-7">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded border border-amber-400/40 bg-amber-400/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber-200">
                      {selectedEntry.id}
                    </span>
                    <span className="text-xs font-medium text-emerald-100/90">
                      {selectedEntry.track} Track • {selectedEntry.categoryCode} (
                      {selectedEntry.categoryName})
                    </span>
                    {isDuplicateEntry(selectedEntry) && (
                      <span className="inline-flex items-center gap-1 rounded border border-red-300/60 bg-red-600/90 px-2 py-0.5 text-[11px] font-semibold text-white">
                        <CopyCheck className="h-3 w-3" />
                        Duplicate Email + Category Flag
                      </span>
                    )}
                  </div>

                  <h1 className="mt-2.5 font-serif text-2xl font-bold leading-tight text-white sm:text-3xl">
                    {selectedEntry.nominee.name}
                  </h1>
                  <p className="mt-1.5 text-sm text-emerald-100/80">
                    {selectedEntry.submittedAt} • {selectedEntry.nominee.district},{' '}
                    {selectedEntry.nominee.state}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Close entry view"
                  className="rounded-lg border border-white/20 p-2 text-white/90 transition-colors hover:bg-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </header>

            {/* Quick Action Bar */}
            <div className="flex flex-col gap-3 border-b border-[#E5E2D9] bg-white px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div className="flex flex-wrap items-center gap-1.5">
                {QUICK_STATUSES.map((statusOption) => {
                  const active = selectedEntry.status === statusOption;
                  return (
                    <button
                      key={statusOption}
                      type="button"
                      onClick={() =>
                        handleStatusChange(selectedEntry.id, statusOption)
                      }
                      className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                        active
                          ? STATUS_STYLES[statusOption]
                          : 'border-[#E5E2D9] bg-[#FCFBF9] text-stone-700 hover:bg-[#F4F2EC]'
                      }`}
                    >
                      {statusOption}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handleResendEmail(selectedEntry)}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#14452F]/25 bg-[#F4F2EC] px-3.5 py-2 text-xs font-semibold text-[#14452F] transition-colors hover:bg-[#14452F] hover:text-white"
              >
                <Send className="h-3.5 w-3.5" />
                Re-send Confirmation Email
              </button>
            </div>

            {/* Tabs */}
            <nav className="flex flex-wrap border-b border-[#E5E2D9] bg-[#FCFBF9] px-5 sm:px-7">
              {[
                { id: 'details', label: 'Steps 1–3: Account, Nominee & Work' },
                { id: 'documents', label: 'Step 4: Documents & Links' },
                { id: 'declarations', label: 'Step 5: Declarations & Source' },
                {
                  id: 'rubric',
                  label: selectedEntry.isDraft
                    ? 'Jury Members (Locked)'
                    : `Jury Members (${getTotalScore(selectedEntry.scores)}/100)`,
                  locked: selectedEntry.isDraft,
                },
              ].map((tab) => {
                const isActive = drawerTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      if (tab.locked) {
                        showToast(
                          'Jury Members scoring is locked for Draft entries.\nOnce the applicant submits complete details, scoring will unlock.'
                        );
                        return;
                      }
                      setDrawerTab(tab.id);
                    }}
                    className={`inline-flex shrink-0 items-center gap-1.5 border-b-2 px-4 py-3.5 text-sm font-semibold transition-colors ${
                      tab.locked
                        ? 'cursor-not-allowed border-transparent text-stone-400 hover:text-stone-500'
                        : isActive
                          ? 'border-[#14452F] text-[#14452F]'
                          : 'border-transparent text-stone-500 hover:text-stone-800'
                    }`}
                  >
                    {tab.locked && <Lock className="h-3.5 w-3.5" />}
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* Full-Page Tab Content */}
            <div className="bg-[#F9F8F4] px-5 py-6 sm:px-7">
              {drawerTab === 'details' && (
                <div className="space-y-4">
                  {/* Draft Follow-Up Banner (Main Admin — WhatsApp + Call) */}
                  {selectedEntry.isDraft &&
                    (() => {
                      const rawPhone =
                        selectedEntry.account.mobile &&
                        selectedEntry.account.mobile !== '—'
                          ? selectedEntry.account.mobile
                          : selectedEntry.nominee.mobile &&
                              selectedEntry.nominee.mobile !== '—'
                            ? selectedEntry.nominee.mobile
                            : '';
                      const cleanDigits = rawPhone.replace(/\D/g, '');
                      const waNumber =
                        cleanDigits.length === 10
                          ? `91${cleanDigits}`
                          : cleanDigits;
                      const waMessage = `Hello ${selectedEntry.account.fullName !== '—' ? selectedEntry.account.fullName : selectedEntry.nominee.name}, your BGM National Cattle & Dairy Awards 2027 nomination (${selectedEntry.id}) is currently saved as a draft at Step ${selectedEntry.lastEditedStep || 2} of 6. Please let us know if you need any help completing and submitting it.`;
                      const waUrl = waNumber
                        ? `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`
                        : '';

                      return (
                        <section className="rounded-xl border border-amber-300 bg-amber-50 p-4">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-900">
                                <Clock className="h-4 w-4 text-amber-600" />
                                Draft Follow-Up Status
                              </div>
                              <p className="mt-1 text-sm text-amber-950">
                                Stopped at{' '}
                                <strong>
                                  Step {selectedEntry.lastEditedStep || 2} of 6
                                </strong>{' '}
                                • Last saved:{' '}
                                <strong>
                                  {selectedEntry.lastSavedAtFormatted ||
                                    selectedEntry.submittedAt}
                                </strong>{' '}
                                •{' '}
                                <span
                                  className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${
                                    selectedEntry.daysPending >= 5
                                      ? 'bg-red-100 text-red-800'
                                      : 'bg-white text-amber-900'
                                  }`}
                                >
                                  {selectedEntry.daysPending === 0
                                    ? 'Saved today'
                                    : `${selectedEntry.daysPending} day${selectedEntry.daysPending === 1 ? '' : 's'} pending`}
                                </span>
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              {rawPhone && (
                                <a
                                  href={`tel:${rawPhone.replace(/\s+/g, '')}`}
                                  style={{ color: '#1c2a20' }}
                                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3.5 text-xs font-semibold no-underline transition-colors hover:bg-amber-100"
                                >
                                  <Phone className="h-3.5 w-3.5" />
                                  Call
                                </a>
                              )}
                              {waUrl && (
                                <a
                                  href={waUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  style={{ color: '#ffffff' }}
                                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#16A34A] px-3.5 text-xs font-semibold no-underline shadow-xs transition-colors hover:bg-[#15803D]"
                                >
                                  <MessageCircle className="h-3.5 w-3.5" />
                                  WhatsApp Follow-Up
                                </a>
                              )}
                            </div>
                          </div>
                        </section>
                      );
                    })()}

                  {/* Step 1: Account */}
                  <section className="rounded-xl border border-[#E5E2D9] bg-white p-5">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#1C1B18]">
                        Step 1: Register Account Details
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Email OTP Verified
                      </span>
                    </div>
                    <dl className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
                      <FieldItem
                        label="Full Name"
                        value={selectedEntry.account.fullName}
                      />
                      <FieldItem
                        label="Email Address"
                        value={selectedEntry.account.email}
                      />
                      <FieldItem
                        label="Mobile Number"
                        value={selectedEntry.account.mobile}
                      />
                      <FieldItem
                        label="Organisation or Institution"
                        value={selectedEntry.account.organisation || '—'}
                      />
                    </dl>
                  </section>

                  {/* Step 2: Entry Type, Category & Who is Nominating */}
                  <section className="rounded-xl border border-[#E5E2D9] bg-white p-5">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#1C1B18]">
                        Step 2: Entry Type, Award Category &amp; Who is Nominating
                      </h3>
                      {selectedEntry.nominationType === 'self' ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                          <UserCheck className="h-3.5 w-3.5" />
                          Self Nomination
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
                          Third-Party Nomination
                        </span>
                      )}
                    </div>
                    <dl className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-3">
                      <FieldItem
                        label="Entry Type"
                        value={
                          selectedEntry.track === 'Grassroots'
                            ? 'Grassroots and Women Changemakers (short entry)'
                            : 'Main nomination (five award categories)'
                        }
                      />
                      <FieldItem
                        label="Category of Nomination"
                        value={`${selectedEntry.categoryName} (${selectedEntry.categoryCode})`}
                      />
                      <FieldItem
                        label="Who is Nominating?"
                        value={
                          selectedEntry.nominationType === 'self'
                            ? 'I am nominating my own work, or the work of my team or institution'
                            : 'I am nominating another person, team or institution'
                        }
                      />
                    </dl>
                  </section>

                  {/* Step 3A: About the Nominator (always visible with clear reason for Self) */}
                  {selectedEntry.nominationType === 'other' &&
                  selectedEntry.nominator ? (
                    <section className="rounded-xl border border-amber-200 bg-amber-50/60 p-5">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-amber-950">
                          Section A: About the Nominator
                        </h3>
                        <span className="inline-flex items-center rounded-full border border-amber-300 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
                          Is the nominee aware?: {selectedEntry.nominator.aware}
                        </span>
                      </div>
                      <dl className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
                        <FieldItem
                          label="Your Full Name"
                          value={selectedEntry.nominator.name}
                        />
                        <FieldItem
                          label="Your Designation"
                          value={selectedEntry.nominator.designation}
                        />
                        <FieldItem
                          label="Your Organisation or Institution"
                          value={selectedEntry.nominator.organisation}
                        />
                        <FieldItem
                          label="Relationship to the Nominee"
                          value={selectedEntry.nominator.relationship}
                        />
                        <FieldItem
                          label="Your Email Address"
                          value={selectedEntry.nominator.email}
                        />
                        <FieldItem
                          label="Your Mobile Number"
                          value={selectedEntry.nominator.mobile}
                        />
                        <FieldItem
                          label="Is the nominee aware of this nomination?"
                          value={selectedEntry.nominator.aware}
                        />
                      </dl>
                    </section>
                  ) : (
                    <section className="rounded-xl border border-dashed border-[#D9D6CA] bg-[#FCFBF9] p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-stone-700">
                          Section A: About the Nominator
                        </h3>
                        <span className="inline-flex items-center rounded-full border border-stone-200 bg-stone-100 px-2.5 py-0.5 text-[11px] font-semibold text-stone-600">
                          Not Applicable — Self Nomination
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-stone-600">
                        In Step 2, the applicant selected{' '}
                        <strong>
                          &ldquo;I am nominating my own work, or the work of my
                          team or institution&rdquo;
                        </strong>
                        . Therefore, Section A (About the Nominator) is not
                        required and was automatically skipped in the form.
                        Their account details are shown in{' '}
                        <strong>Step 1</strong> and nominee details in{' '}
                        <strong>Section B</strong> below.
                      </p>
                    </section>
                  )}

                  {/* Step 3B: Nominee */}
                  <section className="rounded-xl border border-[#E5E2D9] bg-white p-5">
                    <h3 className="mb-3 text-sm font-bold text-[#1C1B18]">
                      Section B: About the Nominee
                    </h3>
                    <dl className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
                      <FieldItem
                        label="Name of the Nominee"
                        value={selectedEntry.nominee.name}
                      />
                      <FieldItem
                        label="Who are you nominating?"
                        value={selectedEntry.nominee.kind}
                      />
                      <FieldItem
                        label="Which best describes the nominee?"
                        value={selectedEntry.nominee.profile}
                      />
                      <FieldItem
                        label="Organisation or Institution"
                        value={selectedEntry.nominee.organisation}
                      />
                      <FieldItem
                        label="Designation or Role"
                        value={selectedEntry.nominee.designation || '—'}
                      />
                      <FieldItem
                        label="City, Town or Village"
                        value={selectedEntry.nominee.city || '—'}
                      />
                      <FieldItem
                        label="District"
                        value={selectedEntry.nominee.district || '—'}
                      />
                      <FieldItem
                        label="State or Union Territory"
                        value={selectedEntry.nominee.state || '—'}
                      />
                      <FieldItem
                        label="Email Address of the Nominee"
                        value={selectedEntry.nominee.email || '—'}
                      />
                      <FieldItem
                        label="Mobile Number of the Nominee"
                        value={selectedEntry.nominee.mobile || '—'}
                      />
                      <div className="sm:col-span-2">
                        <dt className="text-[11px] font-semibold uppercase tracking-wide text-stone-500">
                          Website or Social Media Page
                        </dt>
                        <dd className="mt-0.5">
                          {selectedEntry.nominee.website ? (
                            <a
                              href={selectedEntry.nominee.website}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-[#14452F] hover:underline"
                            >
                              {selectedEntry.nominee.website}
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          ) : (
                            <span className="text-stone-400">—</span>
                          )}
                        </dd>
                      </div>
                    </dl>
                  </section>

                  {/* Step 3C & 3D: Work & Results */}
                  <section className="rounded-xl border border-[#E5E2D9] bg-white p-5">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#1C1B18]">
                        Sections C &amp; D: The Work &amp; Results and Evidence
                      </h3>
                      <span className="rounded-full border border-[#E5E2D9] bg-[#F4F2EC] px-2.5 py-0.5 text-[11px] font-semibold text-stone-700">
                        Duration: {selectedEntry.work.duration || '—'}
                      </span>
                    </div>

                    <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-emerald-800">
                          Approximate Number of Cattle That Benefited
                        </div>
                        <div className="mt-1 font-serif text-2xl font-bold text-[#14452F]">
                          {Number(
                            selectedEntry.results.cattleCount || 0
                          ).toLocaleString('en-IN')}
                        </div>
                      </div>
                      <div className="rounded-lg border border-[#E5E2D9] bg-[#F6F4EE] p-3.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-stone-600">
                          Farmers, Gaushalas or Institutions That Benefited
                        </div>
                        <div className="mt-1 font-serif text-2xl font-bold text-[#1C1B18]">
                          {Number(
                            selectedEntry.results.beneficiaryCount || 0
                          ).toLocaleString('en-IN')}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3.5 text-xs leading-relaxed">
                      <TextBlock
                        label="Title of the Work"
                        value={selectedEntry.work.title}
                      />
                      <TextBlock
                        label="How long has the work been in use in the field?"
                        value={selectedEntry.work.duration}
                      />
                      <TextBlock
                        label="Where has the work been carried out?"
                        value={selectedEntry.work.geography}
                      />
                      <TextBlock
                        label="What problem does the work address?"
                        value={selectedEntry.work.problem}
                      />
                      <TextBlock
                        label="What was done?"
                        value={selectedEntry.work.done}
                      />
                      <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3.5">
                        <div className="font-semibold text-emerald-900">
                          Impact: What improved for cattle? (40 pts)
                        </div>
                        <p className="mt-1 text-stone-800">
                          {selectedEntry.results.impact || '—'}
                        </p>
                      </div>
                      <TextBlock
                        label="Originality: What is new or distinctive? (25 pts)"
                        value={selectedEntry.results.originality}
                      />
                      <TextBlock
                        label="Scale and Reach: Can the work reach more farms or regions? (20 pts)"
                        value={selectedEntry.results.scale}
                      />
                      <TextBlock
                        label="Evidence: What supports these claims? (15 pts)"
                        value={selectedEntry.results.evidence}
                      />
                      <TextBlock
                        label="Previous Awards or Recognition for This Work"
                        value={selectedEntry.results.priorAwards}
                      />
                    </div>
                  </section>

                  {/* Step 3E: References */}
                  <section className="rounded-xl border border-[#E5E2D9] bg-white p-5">
                    <h3 className="mb-3 text-sm font-bold text-[#1C1B18]">
                      Section E: First-Hand References
                    </h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {selectedEntry.references.map((ref, idx) => (
                        <div
                          key={`${ref.name}-${idx}`}
                          className="rounded-lg border border-[#E5E2D9] bg-[#FCFBF9] p-3.5 text-xs"
                        >
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                            Reference {idx + 1}
                          </div>
                          <dl className="mt-2 space-y-2">
                            <FieldItem
                              label={`Reference ${idx + 1}: Name`}
                              value={ref.name || '—'}
                            />
                            <FieldItem
                              label={`Reference ${idx + 1}: Designation and Organisation`}
                              value={ref.designationOrg || '—'}
                            />
                            <div className="flex items-center gap-1.5 text-stone-700">
                              <Mail className="h-3.5 w-3.5 shrink-0 text-stone-400" />
                              <span>{ref.email || '—'}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-stone-700">
                              <Phone className="h-3.5 w-3.5 shrink-0 text-stone-400" />
                              <span>{ref.mobile || '—'}</span>
                            </div>
                          </dl>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {drawerTab === 'documents' && (
                <div className="space-y-4">
                  <section className="rounded-xl border border-[#E5E2D9] bg-white p-5">
                    <h3 className="mb-2 text-sm font-bold text-[#1C1B18]">
                      How are you sharing supporting documents?
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedEntry.documents.shareMethod.length === 0 ? (
                        <span className="text-xs text-stone-400">
                          No sharing method selected yet.
                        </span>
                      ) : (
                        selectedEntry.documents.shareMethod.map((method) => (
                          <span
                            key={method}
                            className="rounded-full border border-[#E5E2D9] bg-[#F4F2EC] px-3 py-1 text-xs font-medium text-stone-800"
                          >
                            {method}
                          </span>
                        ))
                      )}
                    </div>

                    {selectedEntry.documents.shareMethod.includes(
                      'By email to info@bgmfoundation.org'
                    ) && (
                      <div className="mt-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
                        <span className="font-semibold">
                          Expected Email Subject:
                        </span>{' '}
                        <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] font-semibold">
                          Awards 2027 Nomination | {selectedEntry.id}
                        </code>
                      </div>
                    )}
                  </section>

                  <section className="rounded-xl border border-[#E5E2D9] bg-white p-5">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#1C1B18]">
                        Supporting Documents (
                        {selectedEntry.documents.files.length}/10)
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        MIME Verified
                      </span>
                    </div>

                    {selectedEntry.documents.files.length === 0 ? (
                      <p className="rounded-lg border border-dashed border-[#E5E2D9] bg-[#FCFBF9] p-4 text-center text-xs text-stone-500">
                        No supporting documents uploaded.
                      </p>
                    ) : (
                      <div className="divide-y divide-[#EFECE4]">
                        {selectedEntry.documents.files.map((file) => (
                          <div
                            key={file.name}
                            className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                          >
                            <div className="flex min-w-0 items-start gap-2.5">
                              <FileSpreadsheet className="mt-0.5 h-4 w-4 shrink-0 text-[#14452F]" />
                              <div className="min-w-0">
                                <div className="truncate text-xs font-semibold text-[#1C1B18]">
                                  {file.name}{' '}
                                  <span className="font-normal text-stone-500">
                                    ({file.size})
                                  </span>
                                </div>
                                {file.label && (
                                  <div className="text-xs italic text-stone-500">
                                    {file.label}
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                                {file.status}
                              </span>
                              {file.url ? (
                                <a
                                  href={file.url}
                                  download={file.name}
                                  className="inline-flex items-center gap-1 rounded border border-[#E5E2D9] bg-white px-2.5 py-1 text-xs font-semibold text-[#14452F] hover:bg-[#F4F2EC]"
                                >
                                  <Download className="h-3.5 w-3.5" />
                                  Download
                                </a>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() =>
                                    showToast(`No server file linked for ${file.name}`)
                                  }
                                  className="rounded border border-[#E5E2D9] bg-white px-2.5 py-1 text-xs font-semibold text-stone-500 hover:bg-[#F4F2EC]"
                                >
                                  Metadata Only
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <section className="rounded-xl border border-[#E5E2D9] bg-white p-5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#1C1B18]">
                        <LinkIcon className="h-4 w-4 text-[#14452F]" />
                        Link to a Folder of Supporting Documents
                      </div>
                      <div className="mt-2 text-xs">
                        {selectedEntry.documents.folderLink ? (
                          <a
                            href={selectedEntry.documents.folderLink}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 break-all font-medium text-[#14452F] hover:underline"
                          >
                            {selectedEntry.documents.folderLink}
                            <ExternalLink className="h-3 w-3 shrink-0" />
                          </a>
                        ) : (
                          <span className="text-stone-400">Not provided</span>
                        )}
                      </div>
                    </section>

                    <section className="rounded-xl border border-[#E5E2D9] bg-white p-5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#1C1B18]">
                        <Video className="h-4 w-4 text-[#14452F]" />
                        Link to a Short Video
                      </div>
                      <div className="mt-2 text-xs">
                        {selectedEntry.documents.videoLink ? (
                          <a
                            href={selectedEntry.documents.videoLink}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 break-all font-medium text-[#14452F] hover:underline"
                          >
                            {selectedEntry.documents.videoLink}
                            <ExternalLink className="h-3 w-3 shrink-0" />
                          </a>
                        ) : (
                          <span className="text-stone-400">Not provided</span>
                        )}
                      </div>
                    </section>
                  </div>
                </div>
              )}

              {drawerTab === 'declarations' && (
                <div className="space-y-4">
                  <section className="rounded-xl border border-[#E5E2D9] bg-white p-5">
                    <h3 className="mb-3 text-sm font-bold text-[#1C1B18]">
                      Declarations (5)
                    </h3>
                    <div className="space-y-2.5">
                      {DECLARATION_FIELDS.map((item) => {
                        const accepted = Boolean(
                          selectedEntry.declarations?.[item.key]
                        );
                        return (
                          <div
                            key={item.key}
                            className={`flex items-start justify-between gap-3 rounded-lg border p-3.5 text-xs ${
                              accepted
                                ? 'border-emerald-200 bg-emerald-50/40 text-stone-800'
                                : 'border-red-200 bg-red-50/50 text-red-900'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div
                                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                  accepted
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-red-600 text-white'
                                }`}
                              >
                                {accepted ? (
                                  <Check className="h-3 w-3" />
                                ) : (
                                  <AlertTriangle className="h-3 w-3" />
                                )}
                              </div>
                              <p className="leading-snug">{item.label}</p>
                            </div>
                            <span
                              className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
                                accepted
                                  ? 'border-emerald-200 bg-white text-emerald-800'
                                  : 'border-red-200 bg-white text-red-700'
                              }`}
                            >
                              {accepted ? 'Accepted' : 'Not Accepted'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  <section className="rounded-xl border border-[#E5E2D9] bg-white p-5">
                    <h3 className="mb-2 text-sm font-bold text-[#1C1B18]">
                      Where did you hear about these awards?
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedEntry.declarations.heardFrom.length === 0 ? (
                        <span className="text-xs text-stone-400">
                          Not specified.
                        </span>
                      ) : (
                        selectedEntry.declarations.heardFrom.map((source) => (
                          <span
                            key={source}
                            className="rounded-full border border-[#E5E2D9] bg-[#F4F2EC] px-3 py-1 text-xs font-medium text-stone-800"
                          >
                            {source}
                          </span>
                        ))
                      )}
                    </div>
                  </section>
                </div>
              )}

              {drawerTab === 'rubric' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E2D9] bg-white px-4 py-3.5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                          Jury Members Score Total
                        </span>
                        {!isJury && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-stone-100 px-2.5 py-0.5 text-[11px] font-semibold text-stone-600">
                            <Lock className="h-3 w-3" />
                            Read-only (Jury Panel only)
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-stone-500">
                        {isJury
                          ? 'Scores sync live with the All Entries table.'
                          : 'View-only access for Main Admin. Only Jury Members can add or update scores.'}
                      </p>
                    </div>
                    <div className="font-serif text-3xl font-bold text-[#14452F]">
                      {getTotalScore(selectedEntry.scores)}{' '}
                      <span className="text-base font-normal text-stone-500">
                        / 100 pts
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {RUBRIC_CRITERIA.map((criterion) => {
                      const val = Number(
                        selectedEntry.scores?.[criterion.key] || 0
                      );
                      return (
                        <div
                          key={criterion.key}
                          className="rounded-xl border border-[#E5E2D9] bg-white p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <h4 className="text-sm font-bold text-[#1C1B18]">
                                {criterion.label}{' '}
                                <span className="text-xs font-medium text-stone-500">
                                  (max {criterion.max})
                                </span>
                              </h4>
                              <p className="mt-0.5 text-xs text-stone-500">
                                {criterion.description}
                              </p>
                            </div>

                            <input
                              type="number"
                              min={0}
                              max={criterion.max}
                              value={val}
                              disabled={!isJury}
                              onChange={(e) =>
                                handleScoreChange(
                                  selectedEntry.id,
                                  criterion.key,
                                  criterion.max,
                                  e.target.value
                                )
                              }
                              aria-label={`${criterion.label} score`}
                              className="w-20 rounded-lg border border-[#E5E2D9] bg-[#FCFBF9] px-2.5 py-1.5 text-center font-mono text-sm font-bold text-[#14452F] focus:border-[#14452F] focus:outline-none focus:ring-2 focus:ring-[#14452F]/20 disabled:cursor-not-allowed disabled:bg-stone-100 disabled:text-stone-500"
                            />
                          </div>

                          <input
                            type="range"
                            min={0}
                            max={criterion.max}
                            value={val}
                            disabled={!isJury}
                            onChange={(e) =>
                              handleScoreChange(
                                selectedEntry.id,
                                criterion.key,
                                criterion.max,
                                e.target.value
                              )
                            }
                            aria-label={`${criterion.label} slider`}
                            className="mt-3 w-full cursor-pointer accent-[#14452F] disabled:cursor-not-allowed disabled:opacity-60"
                          />
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-[#E5E2D9] bg-white p-4">
                    <button
                      type="button"
                      onClick={() => {
                        if (!isJury) {
                          showToast(
                            'Download Entry PDF is restricted to Jury Members.\nMain Admin has view-only access in this tab.'
                          );
                          return;
                        }
                        handleDownloadEntryPdf(selectedEntry);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold ${
                        isJury
                          ? 'border-[#E5E2D9] bg-[#FCFBF9] text-stone-800 hover:bg-[#F4F2EC]'
                          : 'cursor-not-allowed border-stone-200 bg-stone-100 text-stone-400'
                      }`}
                    >
                      {isJury ? (
                        <Download className="h-3.5 w-3.5" />
                      ) : (
                        <Lock className="h-3.5 w-3.5" />
                      )}
                      Download Entry PDF
                    </button>

                    {isJury ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleSaveScore(selectedEntry, false)}
                          className="rounded-lg border border-[#14452F] bg-white px-4 py-2 text-xs font-semibold text-[#14452F] hover:bg-[#F4F2EC]"
                        >
                          Save Score
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSaveScore(selectedEntry, true)}
                          className="rounded-lg bg-[#14452F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1B5E20]"
                        >
                          Save & Shortlist
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs font-medium text-stone-500">
                        Scoring &amp; submission are managed by Jury Members.
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification (top-right) */}
      {toast && (
        <div
          role="status"
          className="fixed top-5 right-5 z-[60] flex max-w-md items-center gap-2.5 rounded-lg border border-[#236B4B] bg-[#14452F] px-4 py-3 text-sm font-medium text-white shadow-xl"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
          <span className="whitespace-pre-line leading-snug">{toast}</span>
        </div>
      )}
    </div>
  );
}

function FieldItem({ label, value }) {
  return (
    <div>
      <dt className="text-[11px] font-semibold uppercase tracking-wide text-stone-500">
        {label}
      </dt>
      <dd className="mt-0.5 text-sm font-medium text-[#1C1B18]">{value}</dd>
    </div>
  );
}

function TextBlock({ label, value }) {
  return (
    <div>
      <div className="text-[11px] font-semibold uppercase tracking-wide text-stone-500">
        {label}
      </div>
      <p className="mt-0.5 text-sm text-[#1C1B18]">{value || '—'}</p>
    </div>
  );
}

export default AllEntries;
