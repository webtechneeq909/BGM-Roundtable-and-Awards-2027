export const WIZARD_STEPS = [
  {
    number: 1,
    shortLabel: 'REGISTER',
    eyebrow: 'STEP 1 OF 6',
    title: 'REGISTER FOR FREE',
    subtitle:
      'Create your account to start a nomination. You can save a draft and return any time before Monday, 15 February 2027, 11:59 PM IST.',
  },
  {
    number: 2,
    shortLabel: 'CATEGORY',
    eyebrow: 'STEP 2 OF 6',
    title: 'CHOOSE YOUR CATEGORY',
    subtitle:
      'Pick the entry type and the closest of the five categories. Each entry goes in one category only.',
  },
  {
    number: 3,
    shortLabel: 'YOUR ENTRY',
    eyebrow: 'STEP 3 OF 6',
    title: 'FILL YOUR ENTRY',
    subtitle:
      'About 15 minutes. Specific facts and numbers carry more weight with the jury than general statements. Your answers save automatically.',
  },
  {
    number: 4,
    shortLabel: 'DOCUMENTS',
    eyebrow: 'STEP 4 OF 6',
    title: 'UPLOAD YOUR DOCUMENTS',
    subtitle:
      'Add photographs, data tables, reports, publications and certificates straight into your entry. A folder link and email remain available as fallbacks.',
  },
  {
    number: 5,
    shortLabel: 'REVIEW',
    eyebrow: 'STEP 5 OF 6',
    title: 'REVIEW AND DECLARE',
    subtitle:
      'Check your entry before you submit. After submission the entry is locked and cannot be edited.',
  },
  {
    number: 6,
    shortLabel: 'ENTRY ID',
    eyebrow: 'STEP 6 OF 6',
    title: 'SUBMITTED',
    subtitle: '',
  },
];

export const PORTAL_BANNER_META = {
  breadcrumb:
    'Home / Events / Roundtable and Awards 2027 / How to nominate / Portal',
  brandEyebrow: 'BGM',
  title: 'BGM National Cattle & Dairy Awards 2027',
  scheduleBanner: 'NOMINATIONS OPEN 15 DEC 2026 | CLOSE 15 FEB 2027, 11:59 PM IST',
  circleRadii: [300, 260, 220, 180, 140],
  accentRadius: 220,
};

export const AWARD_CATEGORIES = [
  {
    code: 'SCF',
    title: 'Smart Cattle Farm Management Award',
    description:
      'Practical use of AI, robotics, automation and digital tools in cattle care and farm operations',
  },
  {
    code: 'NUT',
    title: 'Cattle Nutrition and Fodder Award',
    description:
      'Year-round fodder security and balanced feeding for every animal',
  },
  {
    code: 'IBC',
    title: 'Indigenous Breed Conservation Award',
    description:
      'Conservation and scientific improvement of Gir and other indigenous breeds',
  },
  {
    code: 'CHW',
    title: 'Cattle Health and Welfare Award',
    description:
      'Preventive healthcare and humane, specialised care for cattle',
  },
  {
    code: 'SFO',
    title: 'Sustainable Farm Operations Award',
    description:
      'Efficient, well-run and sustainable cattle farms and dairies',
  },
];

export const SHORT_ENTRY_CATEGORY = {
  code: 'GWC',
  title: 'Grassroots and Women Changemakers',
  description:
    'Celebrating women whose grassroots work has improved cattle care, conservation or rural livelihoods.',
};

export const ENTRY_TRACK_OPTIONS = [
  {
    value: 'main',
    label: 'Main nomination | five award categories | about 15 minutes',
  },
  {
    value: 'grassroots',
    label:
      'Grassroots and Women Changemakers | short entry | about 5 minutes | English, Hindi or Gujarati',
  },
];

export const NOMINATION_TYPE_OPTIONS = [
  {
    value: 'self',
    label: 'I am nominating my own work, or the work of my team or institution',
  },
  {
    value: 'other',
    label: 'I am nominating another person, team or institution',
  },
];

export const RELATIONSHIP_OPTIONS = [
  'Partner institution',
  'Colleague or peer',
  'Employer or supervisor',
  'Beneficiary or client',
  'Government or extension official',
  'Other (please specify)',
];

export const NOMINEE_AWARE_OPTIONS = [
  'Yes',
  'No, but they can be contacted',
];

export const NOMINEE_KIND_OPTIONS = [
  'An individual',
  'A team',
  'An institution or organisation',
];

export const NOMINEE_PROFILE_OPTIONS = [
  'Farmer',
  'Gaushala or shelter',
  'Researcher or academic',
  'Student',
  'Veterinarian',
  'Dairy cooperative or FPO',
  'Start-up or company',
  'NGO or trust',
  'Self-help group or community worker',
  'Other',
];

export const INDIAN_STATES_AND_UTS = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
];

export const WORK_DURATION_OPTIONS = [
  'Less than 1 year',
  '1 to 2 years',
  '2 to 5 years',
  'More than 5 years',
];

export const HEARD_FROM_OPTIONS = [
  'BGM Foundation website',
  'Email from BGM Foundation',
  'LinkedIn',
  'Facebook',
  'Instagram',
  'WhatsApp',
  'BGM Masterclass Series',
  'University, institute or KVK',
  'Cooperative, FPO or industry body',
  'Colleague or friend',
  'Other (please specify)',
];

export const DECLARATIONS = [
  {
    key: 'decl_eligibility',
    label: 'The work relates to cattle and has been carried out in India.',
  },
  {
    key: 'decl_true',
    label:
      'The information given is true and complete to the best of my knowledge.',
  },
  {
    key: 'decl_verify',
    label:
      'BGM Foundation and its jury may contact the nominee, the nominator and the references to verify the information.',
  },
  {
    key: 'decl_publish',
    label:
      'If selected, the name, photograph and a summary of the work may be published by BGM Foundation.',
  },
  {
    key: 'decl_jury_final',
    label: 'The decision of the jury and the BGM Trustees is final.',
  },
];

export const DOC_SHARE_OPTIONS = [
  { value: 'upload', label: 'Uploaded on this page' },
  { value: 'folder', label: 'Through the folder link above' },
  { value: 'email', label: 'By email to info@bgmfoundation.org' },
];

export const ACCEPTED_UPLOAD_MIME_TYPES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

export const ACCEPTED_UPLOAD_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png', '.xlsx', '.docx'];
export const MAX_UPLOAD_FILES = 10;
export const MAX_UPLOAD_SIZE_BYTES = 10 * 1024 * 1024;

export const SUBMISSION_DEADLINE_ISO = '2027-02-15T23:59:59+05:30';

export const GRASSROOTS_LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'हिन्दी (Hindi)' },
  { value: 'gu', label: 'ગુજરાતી (Gujarati)' },
];

export function generateUniqueDraftId() {
  if (typeof window !== 'undefined' && window.crypto?.randomUUID) {
    return `BGM27-DRAFT-${window.crypto.randomUUID().slice(0, 8).toUpperCase()}`;
  }
  const rand = Math.random().toString(36).slice(2, 10).toUpperCase();
  const ts = Date.now().toString(36).slice(-4).toUpperCase();
  return `BGM27-DRAFT-${ts}${rand}`.slice(0, 22);
}

export function createInitialFormData(draftSerial) {
  return {
    draftEntryId: draftSerial
      ? `BGM27-DRAFT-${draftSerial}`
      : generateUniqueDraftId(),
    entry_track: 'main',
    nomination_type: 'self',
    category: '',
    preferred_language: 'en',

    // Section A: Nominator (only when nomination_type === 'other')
    nominator_name: '',
    nominator_designation: '',
    nominator_organisation: '',
    nominator_email: '',
    nominator_mobile: '',
    nominator_relationship: '',
    nominator_relationship_other: '',
    nominee_aware: '',

    // Section B: Nominee
    nominee_kind: '',
    nominee_profile: '',
    nominee_name: '',
    nominee_organisation: '',
    nominee_designation: '',
    nominee_city: '',
    nominee_district: '',
    nominee_state: '',
    nominee_email: '',
    nominee_mobile: '',
    nominee_website: '',

    // Section C: The Work
    work_title: '',
    work_problem: '',
    work_done: '',
    work_duration: '',
    work_geography: '',

    // Section D: Results and Evidence
    result_cattle_count: '',
    result_beneficiary_count: '',
    result_impact: '',
    result_originality: '',
    result_scale: '',
    result_evidence: '',
    result_prior_awards: '',

    // Section E: References
    ref1_name: '',
    ref1_designation_org: '',
    ref1_email: '',
    ref1_mobile: '',
    ref2_name: '',
    ref2_designation_org: '',
    ref2_email: '',
    ref2_mobile: '',

    // Step 4: Documents
    doc_files: [],
    doc_folder_link: '',
    doc_video_link: '',
    doc_share_method: [],

    // Step 5: Declarations & Heard From
    decl_eligibility: false,
    decl_true: false,
    decl_verify: false,
    decl_publish: false,
    decl_jury_final: false,
    heard_from: [],
    heard_from_other: '',

    // Step 6: Submission metadata
    entryId: '',
    submittedAtIst: '',
    status: 'Draft',
  };
}

export function getCategoryDetails(entryTrack, categoryCode) {
  if (entryTrack === 'grassroots') {
    return SHORT_ENTRY_CATEGORY;
  }
  return (
    AWARD_CATEGORIES.find((cat) => cat.code === categoryCode) || {
      code: '',
      title: 'Category not selected',
      description: '',
    }
  );
}

export function formatEmail(value) {
  return (value || '').trim().toLowerCase();
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((value || '').trim());
}

export function isValidMobile(value) {
  const digits = (value || '').replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function validateStep2(formData) {
  const errors = {};
  if (!formData.entry_track) {
    errors.entry_track = 'Please choose an entry type.';
  }
  if (!formData.nomination_type) {
    errors.nomination_type = 'Please select who is making this nomination.';
  }
  if (formData.entry_track === 'main' && !formData.category) {
    errors.category = 'Please select one award category.';
  }
  return errors;
}

export function validateStep3(formData, savedEntries = [], currentDraftId = '') {
  const errors = {};
  const isOther = formData.nomination_type === 'other';
  const isGrassroots = formData.entry_track === 'grassroots';

  if (isOther) {
    if (!formData.nominator_name.trim()) {
      errors.nominator_name = 'Please enter your full name.';
    }
    if (!formData.nominator_designation.trim()) {
      errors.nominator_designation = 'Please enter your designation.';
    }
    if (!formData.nominator_organisation.trim()) {
      errors.nominator_organisation = 'Please enter your organisation or institution.';
    }
    if (!isValidEmail(formData.nominator_email)) {
      errors.nominator_email = 'Please enter a valid email address.';
    }
    if (formData.nominator_mobile.trim() && !isValidMobile(formData.nominator_mobile)) {
      errors.nominator_mobile = 'Please enter a valid 10-digit mobile number (with country code if outside India).';
    }
    if (!formData.nominator_relationship) {
      errors.nominator_relationship = 'Please select your relationship with the nominee.';
    } else if (
      formData.nominator_relationship === 'Other (please specify)' &&
      !formData.nominator_relationship_other.trim()
    ) {
      errors.nominator_relationship_other = 'Please specify your relationship (up to 100 characters).';
    }
    if (!formData.nominee_aware) {
      errors.nominee_aware = 'Please let us know whether the nominee is aware.';
    }
  }

  // Section B: Nominee
  if (!formData.nominee_kind) {
    errors.nominee_kind = 'Please select whether the nominee is an individual, team, or institution.';
  }
  if (!formData.nominee_profile) {
    errors.nominee_profile = 'Please select the option that best describes the nominee.';
  }
  if (!formData.nominee_name.trim()) {
    errors.nominee_name = 'Please enter the name of the nominee.';
  }
  if (!isGrassroots && !formData.nominee_organisation.trim()) {
    errors.nominee_organisation = 'Please enter an organisation or write "Independent".';
  }
  if (!formData.nominee_city.trim()) {
    errors.nominee_city = 'Please enter the city, town or village.';
  }
  if (!formData.nominee_district.trim()) {
    errors.nominee_district = 'Please enter the district.';
  }
  if (!formData.nominee_state) {
    errors.nominee_state = 'Please select the state or union territory.';
  }
  if (!isValidEmail(formData.nominee_email)) {
    errors.nominee_email = 'Please enter a valid nominee email address.';
  }
  if (formData.nominee_mobile.trim() && !isValidMobile(formData.nominee_mobile)) {
    errors.nominee_mobile = 'Please enter a valid 10-digit mobile number (with country code if outside India).';
  }
  if (
    formData.nominee_website.trim() &&
    !/^https?:\/\/\S+$/i.test(formData.nominee_website.trim())
  ) {
    errors.nominee_website = 'Please enter a valid URL starting with https:// or http://.';
  }

  // Duplicate nominee + category check against already submitted entries
  const activeCategoryCode =
    formData.entry_track === 'grassroots' ? 'GWC' : formData.category;
  if (isValidEmail(formData.nominee_email) && activeCategoryCode) {
    const duplicate = savedEntries.find(
      (item) =>
        item.status === 'Submitted' &&
        item.draftEntryId !== currentDraftId &&
        formatEmail(item.nominee_email) === formatEmail(formData.nominee_email) &&
        (item.entry_track === 'grassroots' ? 'GWC' : item.category) === activeCategoryCode
    );
    if (duplicate) {
      errors.nominee_email =
        'This nominee has already been submitted in the selected category. One entry per nominee per category is permitted.';
    }
  }

  // Section C: The Work
  if (!formData.work_title.trim()) {
    errors.work_title = 'Please enter a title for the work.';
  }
  if (!formData.work_problem.trim()) {
    errors.work_problem = 'Please describe the problem the work addresses.';
  }
  if (!formData.work_done.trim()) {
    errors.work_done = 'Please describe what was done.';
  }
  if (!formData.work_duration) {
    errors.work_duration = 'Please select how long the work has been in use.';
  }
  if (!formData.work_geography.trim()) {
    errors.work_geography = 'Please specify where the work has been carried out.';
  }

  // Section D: Results and Evidence
  if (formData.result_cattle_count === '' || !/^\d+$/.test(String(formData.result_cattle_count))) {
    errors.result_cattle_count = 'Please enter a whole number for cattle benefited.';
  }
  if (
    formData.result_beneficiary_count === '' ||
    !/^\d+$/.test(String(formData.result_beneficiary_count))
  ) {
    errors.result_beneficiary_count = 'Please enter a whole number (or 0 if not applicable).';
  }
  if (!formData.result_impact.trim()) {
    errors.result_impact = 'Please describe what improved for cattle.';
  }
  if (!isGrassroots) {
    if (!formData.result_originality.trim()) {
      errors.result_originality = 'Please describe what is new or distinctive about the work.';
    }
    if (!formData.result_scale.trim()) {
      errors.result_scale = 'Please explain how the work can scale or reach more farms.';
    }
    if (!formData.result_evidence.trim()) {
      errors.result_evidence = 'Please list the evidence supporting these claims.';
    }
  }

  // Section E: References
  if (!formData.ref1_name.trim()) {
    errors.ref1_name = 'Please enter Reference 1 name.';
  }
  if (!formData.ref1_designation_org.trim()) {
    errors.ref1_designation_org = 'Please enter Reference 1 designation and organisation.';
  }
  if (!isValidEmail(formData.ref1_email)) {
    errors.ref1_email = 'Please enter a valid email address for Reference 1.';
  }
  if (formData.ref1_mobile.trim() && !isValidMobile(formData.ref1_mobile)) {
    errors.ref1_mobile = 'Please enter a valid 10-digit mobile number for Reference 1.';
  }

  if (!isGrassroots) {
    if (!formData.ref2_name.trim()) {
      errors.ref2_name = 'Please enter Reference 2 name.';
    }
    if (!formData.ref2_designation_org.trim()) {
      errors.ref2_designation_org = 'Please enter Reference 2 designation and organisation.';
    }
    if (!isValidEmail(formData.ref2_email)) {
      errors.ref2_email = 'Please enter a valid email address for Reference 2.';
    }
    if (!isValidMobile(formData.ref2_mobile)) {
      errors.ref2_mobile = 'Please enter a valid 10-digit mobile number for Reference 2.';
    }
  } else if (formData.ref2_email.trim() && !isValidEmail(formData.ref2_email)) {
    errors.ref2_email = 'Please enter a valid email address for Reference 2.';
  }

  // Distinct emails check across nominee_email, ref1_email, ref2_email
  const nomineeEmailNorm = formatEmail(formData.nominee_email);
  const ref1EmailNorm = formatEmail(formData.ref1_email);
  const ref2EmailNorm = formatEmail(formData.ref2_email);

  if (ref1EmailNorm && nomineeEmailNorm && ref1EmailNorm === nomineeEmailNorm) {
    errors.ref1_email = 'Reference 1 email must differ from the nominee email.';
  }
  if (ref2EmailNorm && nomineeEmailNorm && ref2EmailNorm === nomineeEmailNorm) {
    errors.ref2_email = 'Reference 2 email must differ from the nominee email.';
  }
  if (ref1EmailNorm && ref2EmailNorm && ref1EmailNorm === ref2EmailNorm) {
    errors.ref2_email = 'Reference 1 and Reference 2 must have different email addresses.';
  }

  return errors;
}

export function validateStep4(formData) {
  const errors = {};
  const folderLink = (formData.doc_folder_link || '').trim();
  const videoLink = (formData.doc_video_link || '').trim();

  if (folderLink && !/^https:\/\/\S+$/i.test(folderLink)) {
    errors.doc_folder_link = 'Folder link must start with https://';
  }
  if (videoLink && !/^https:\/\/\S+$/i.test(videoLink)) {
    errors.doc_video_link = 'Video link must start with https://';
  }

  const methods = formData.doc_share_method || [];
  if (methods.length === 0) {
    errors.doc_share_method =
      'Please select at least one way you are sharing supporting documents.';
  } else {
    if (methods.includes('upload') && (formData.doc_files || []).length === 0) {
      errors.doc_files =
        'You selected "Uploaded on this page" — please upload at least one file or uncheck this option.';
    }
    if (methods.includes('folder') && !/^https:\/\/\S+$/i.test(folderLink)) {
      errors.doc_folder_link =
        'You selected "Through the folder link above" — please enter a valid https:// folder link.';
    }
  }

  return errors;
}

export function validateAllBeforeSubmit(formData, savedEntries = []) {
  const step2Errors = validateStep2(formData);
  const step3Errors = validateStep3(formData, savedEntries, formData.draftEntryId);
  const step4Errors = validateStep4(formData);
  return {
    step2Errors,
    step3Errors,
    step4Errors,
    hasAnyErrors:
      Object.keys(step2Errors).length > 0 ||
      Object.keys(step3Errors).length > 0 ||
      Object.keys(step4Errors).length > 0,
  };
}
