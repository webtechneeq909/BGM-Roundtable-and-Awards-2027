export const NOMINATE_HERO_DATA = {
  breadcrumb: 'Home / Events / Roundtable and Awards 2027 / How to nominate',
  eyebrow: 'Entry guidelines',
  heading: 'How to nominate for the 2027 awards',
  lead: 'Nominating takes about 15 minutes, and you can nominate yourself or someone whose work you admire. Nominations close on Saturday, 16 January 2027, at 11:59 PM IST.',
  imageSrc: `${import.meta.env.BASE_URL}images/W8_web.jpg`,
  imageAlt: 'A woman feeding green fodder to her cow at home',
  circleRadii: [300, 260, 220, 180, 140],
  accentRadius: 220,
};

export const PORTAL_OPTIONS_DATA = {
  primaryCard: {
    eyebrow: 'Nomination portal | Free to enter',
    heading: 'Register and nominate',
    description:
      'Create your free account, choose a category and fill your entry in easy steps. Save a draft and come back any time before 16 January 2027.',
    registerLabel: 'Register now',
    registerHref: '/register',
    guidebookLabel: 'Download guidebook',
    guidebookHref: '#guidebook',
    loginLabel: 'Log in',
    loginHref: '/login',
  },
  shortEntryCard: {
    id: 'grassroots',
    eyebrow: 'Short entry | About 5 minutes',
    heading: 'Grassroots and Women Changemakers',
    description:
      'A quick, friendly entry on the same portal for women entrepreneurs and changemakers at the grassroots. Answers are welcome in English, Hindi or Gujarati.',
    ctaLabel: 'Start a short entry',
    ctaHref: '/nomination-portal',
  },
};

export const PORTAL_STEPS_DATA = {
  eyebrow: 'Five steps',
  heading: 'Five simple steps on the portal',
  steps: [
    {
      number: '1',
      title: 'Register for free',
      description:
        'Create your account with your name, email and mobile number.',
    },
    {
      number: '2',
      title: 'Choose your category',
      description:
        'Pick the closest of the five categories. One entry per category.',
    },
    {
      number: '3',
      title: 'Fill your entry',
      description:
        'About 15 minutes, for yourself or someone you admire. Save a draft any time.',
    },
    {
      number: '4',
      title: 'Upload your documents',
      description:
        'Add photos, reports and certificates straight into your entry.',
    },
    {
      number: '5',
      title: 'Submit and get your entry ID',
      description:
        "You'll receive a confirmation email with your entry ID. Results follow after jury scoring.",
    },
  ],
};

export const FORM_CHECKLIST_DATA = {
  eyebrow: 'Checklist',
  heading: 'What the form asks for',
  items: [
    'Type of nomination: self or by a nominator',
    'Nominee details: name, type, location and contacts',
    'The category, one per entry',
    'The work: title, problem addressed, what was done, time in field use, geography',
    'Results: number of cattle and beneficiaries, then impact, originality, scale and evidence',
    'Two references (not relatives; the nominator may be one)',
    'Supporting documents, as a shared link or by email',
    'A declaration with four consents',
  ],
};

export const ENTRY_TIPS_DATA = {
  eyebrow: 'Entry tips',
  heading: 'Tips for a strong entry',
  tips: [
    {
      title: 'One category per entry',
      description:
        'If your work spans several themes, enter it under the one closest to its main result.',
    },
    {
      title: 'Show your numbers',
      description:
        'Impact carries 40 of the 100 points, so tell us how many animals and people your work has reached.',
    },
    {
      title: 'Free to enter',
      description:
        "There's no nomination fee. Every entry is welcome, whatever the size of the organisation.",
    },
    {
      title: "We're here to help",
      emailPrefix: 'Write to ',
      email: 'info@bgmfoundation.org',
      emailSuffix: ' with the subject "Nomination query".',
    },
  ],
};
