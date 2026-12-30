export const TOP_BAR_DATA = {
  breadcrumb: 'bgmfoundation.org\u00A0|\u00A0Events\u00A0|\u00A0Roundtable and Awards 2027',
  contact: 'info@bgmfoundation.org\u00A0|\u00A0022-47508002',
};

export const MAIN_SITE_LINKS = [
  { label: 'Home', href: 'https://bgmfoundation.org/' },
  {
    label: 'About Us',
    href: 'https://bgmfoundation.org/',
    children: [
      {
        label: 'History & Establishment',
        href: 'https://bgmfoundation.org/history-establishment/',
      },
      {
        label: 'Trustees & Team',
        href: 'https://bgmfoundation.org/trustees/',
      },
      {
        label: 'Future Roadmap',
        href: 'https://bgmfoundation.org/future-roadmap/',
      },
    ],
  },
  { label: 'BGM Institute', href: 'https://bgmfoundation.org/bgm-institute/' },
  {
    label: 'Betegaon Farm',
    href: 'https://bgmfoundation.org/',
    children: [
      {
        label: 'History & Milestones',
        href: 'https://bgmfoundation.org/history-milestones/',
      },
      {
        label: 'State of Art Farm Infrastructure',
        href: 'https://bgmfoundation.org/state-of-art-farm-infrastructure/',
      },
      {
        label: 'Farm Processes',
        href: 'https://bgmfoundation.org/farm-processes/',
      },
    ],
  },
  {
    label: 'Projects',
    href: 'https://bgmfoundation.org/',
    children: [
      {
        label: 'Ongoing Project',
        href: 'https://bgmfoundation.org/ongoing-project/',
      },
      {
        label: 'Outreach Programs',
        href: 'https://bgmfoundation.org/local-outreach/',
      },
      {
        label: 'Social Initiatives',
        href: 'https://bgmfoundation.org/social-initiatives/',
      },
    ],
  },
  { label: 'Event', href: 'https://bgmfoundation.org/' },
  { label: 'Testimonials', href: 'https://bgmfoundation.org/testimonials/' },
  { label: 'Gallery', href: 'https://bgmfoundation.org/gallery/' },
  { label: 'Blog', href: 'https://bgmfoundation.org/blog/' },
  { label: 'Careers', href: 'https://bgmfoundation.org/careers/' },
  { label: 'Contact Us', href: 'https://bgmfoundation.org/contact-us/' },
];

export const HEADER_DATA = {
  logoSrc: `${import.meta.env.BASE_URL}images/logo_tile.png`,
  logoAlt: 'BGM Foundation logo',
  homeHref: '/',
  brandOverline: 'BGM',
  brandTitle: 'National Cattle & Dairy',
  brandSubtitle: 'Roundtable and Awards 2027',
  eventMeta: '5 Mar 2027 | Mumbai',
  inviteHref: '/sponsors-and-partners#invite',
  inviteLabel: 'Request an invitation',
  nominateHref: '/how-to-nominate',
  nominateLabel: 'Nominate now',
};

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Awards', href: '/awards' },
  { label: 'Jury and judging', href: '/jury-and-judging' },
  { label: 'How to nominate', href: '/how-to-nominate' },
  { label: 'Roundtable', href: '/roundtable' },
  { label: 'Sponsors and partners', href: '/sponsors-and-partners' },
  { label: 'FAQs and terms', href: '/faqs-and-terms' },
  { label: 'Contact', href: '/contact' },
];

export const HERO_DATA = {
  eyebrow: 'BGM Foundation presents | The first edition',
  badges: [
    { label: 'Nominations open', variant: 'primary' },
    { label: 'Roundtable by invitation', variant: 'outline' },
  ],
  titlePrefix: 'BGM National Cattle & Dairy ',
  titleAccent: 'Roundtable and Awards 2027',
  subtitle: 'Recognising Excellence in the Care and Conservation of Cattle',
  description:
    'Nominations are open for the BGM National Cattle and Dairy Awards 2027. On Friday, 5 March 2027, BGM Foundation brings researchers, veterinarians, farmers, gaushalas and start-ups together in Mumbai to share what works for cattle and to celebrate the people who made it happen.',
  details: [
    { label: 'Date', value: 'Fri, 5 Mar 2027', pending: false },
    { label: 'City', value: 'Mumbai', pending: false },
    { label: 'Venue', value: '[Venue to be announced]', pending: true },
  ],
  primaryCta: { label: 'Nominate now', href: '/how-to-nominate' },
  secondaryCta: { label: 'Explore the categories', href: '/awards' },
  imageSrc: `${import.meta.env.BASE_URL}images/cow_ring.jpg`,
  imageAlt:
    'Indigenous grey cow with curved horns, symbol of the BGM National Cattle and Dairy Awards 2027',
  badgeLine1: 'Five categories. Three special awards.',
  badgeLine2: 'Four panels.',
  circleRadii: [120, 156, 192, 228, 264, 300, 336, 372, 408, 444],
};

export const COUNTDOWN_DATA = {
  targetIso: '2027-01-16T23:59:00+05:30',
  label: 'Nominations close in',
  lastDateText: 'Last date: Saturday, 16 January 2027, 11:59 PM IST',
  ctaLabel: 'Start your nomination',
  ctaHref: '/how-to-nominate',
};

export const KEY_STATS = [
  { value: '5', label: 'Award categories' },
  { value: '3', label: 'Special awards' },
  { value: '\u20B95 lakh', label: 'For each category winner' },
  { value: '4', label: 'Expert panels' },
  { value: '1 day', label: 'In Mumbai' },
];

export const ABOUT_DATA = {
  eyebrow: 'About the event',
  heading: 'Learn. Deliberate. Recognise.',
  lead: "One day in Mumbai, two big moments. We honour the people and institutions improving life for India's cattle, and we bring research, industry, policy and the field around one table.",
  body: 'The awards look at the whole life of the animal, from the calf shed to the care of aged, sick and non-milking cattle. Winners receive their awards on the same day as the National Roundtable.',
  cards: [
    {
      eyebrow: 'The awards',
      description:
        'Five categories and three special awards, judged by an independent panel of experts.',
      linkLabel: 'See the categories',
      linkHref: '/awards',
      variant: 'dark',
    },
    {
      eyebrow: 'The roundtable',
      description: 'Four moderated panels and 25 to 30 invited guests, all in one room.',
      linkLabel: 'Meet the roundtable',
      linkHref: '/roundtable',
      variant: 'white',
    },
    {
      eyebrow: 'The report',
      description:
        "A published report after the event, with the panel findings and the winners' stories.",
      variant: 'white',
    },
    {
      eyebrow: 'The network',
      description:
        'New connections between dairies, researchers, providers and farmers, with room for pilots and joint work to grow.',
      variant: 'sand',
    },
  ],
};

export const AT_A_GLANCE_DATA = {
  eyebrow: 'At a glance',
  heading: 'Everything you need to know',
  intro: "Short on time? Here's the whole event on one card.",
  rows: [
    {
      term: 'What',
      description:
        'The BGM National Cattle and Dairy Roundtable and Awards 2027: national awards and an invitation-only roundtable on the care and conservation of cattle.',
    },
    {
      term: 'Organised by',
      description: 'BGM Foundation (Bombay Gowrakshak Mandali), Mumbai.',
    },
    {
      term: 'When',
      description: 'Friday, 5 March 2027.',
    },
    {
      term: 'Where',
      description: 'Mumbai. ',
      pendingSuffix: '[Venue to be announced]',
    },
    {
      term: 'Who can enter',
      description:
        'Researchers, students, veterinarians, farmers, gaushalas, cooperatives, start-ups, companies, NGOs and community workers across India.',
    },
    {
      term: 'Prize',
      description:
        '\u20B95 lakh, a trophy and a citation for each of the five category winners.',
    },
    {
      term: 'How to enter',
      description:
        'Register free on the nomination portal and fill an entry of about 15 minutes, or a 5-minute entry for grassroots and women changemakers.',
    },
    {
      term: 'Entry fee',
      description: 'Free. There is no nomination fee.',
    },
    {
      term: 'Last date',
      description: 'Saturday, 16 January 2027, 11:59 PM IST.',
    },
  ],
};

export const AWARD_CATEGORIES = [
  {
    id: 'smart',
    number: '01',
    title: 'Smart Cattle Farm Management Award',
    description:
      'Practical use of AI, robotics, automation and digital tools in cattle care and farm operations.',
    href: '/awards#smart',
    svgRects: [
      { x: 6, y: 6, width: 12, height: 12 },
      { x: 9.5, y: 9.5, width: 5, height: 5 },
    ],
    svgPaths: ['M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3'],
  },
  {
    id: 'fodder',
    number: '02',
    title: 'Cattle Nutrition and Fodder Award',
    description: 'Year-round fodder security and balanced feeding for every animal.',
    href: '/awards#fodder',
    svgPaths: [
      'M12 21V8',
      'M12 12c-3 0-5-2-5-5 3 0 5 2 5 5z',
      'M12 12c3 0 5-2 5-5-3 0-5 2-5 5z',
      'M12 17c-3 0-5-2-5-5 3 0 5 2 5 5z',
      'M12 17c3 0 5-2 5-5-3 0-5 2-5 5z',
      'M12 8c0-2 0-3 0-5',
    ],
  },
  {
    id: 'breed',
    number: '03',
    title: 'Indigenous Breed Conservation Award',
    description: 'Conservation and scientific improvement of Gir and other indigenous breeds.',
    href: '/awards#breed',
    svgPaths: [
      'M7 3c0 6 10 6 10 12s-10 4-10 6',
      'M17 3c0 6-10 6-10 12s10 4 10 6',
      'M8.5 6h7M8.5 18h7M10 12h4',
    ],
  },
  {
    id: 'health',
    number: '04',
    title: 'Cattle Health and Welfare Award',
    description: 'Preventive healthcare and humane, specialised care for cattle.',
    href: '/awards#health',
    svgPaths: ['M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6l7-3z', 'M12 8.5v6M9 11.5h6'],
  },
  {
    id: 'sustain',
    number: '05',
    title: 'Sustainable Farm Operations Award',
    description: 'Efficient, well-run and sustainable cattle farms and dairies.',
    href: '/awards#sustain',
    svgPaths: [
      'M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z',
      'M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5',
    ],
  },
];

export const SPECIAL_AWARDS = [
  {
    eyebrow: 'Special award',
    title: 'Grassroots and Women Changemakers',
    description:
      'Celebrating women whose grassroots work has improved cattle care, conservation or rural livelihoods. A short, separate form.',
  },
  {
    eyebrow: 'Special award',
    title: 'Special Legacy Award',
    description:
      'For an institution with a long, large-scale contribution. Chosen by the BGM Trustees.',
  },
  {
    eyebrow: 'Special award',
    title: 'Discretionary Award',
    description:
      'For outstanding work beyond the five themes. Recommended by the jury, approved by the Trustees.',
  },
];

export const JURY_PLACEHOLDERS = Array.from({ length: 6 }, () => ({
  photoLabel: '[Photo]',
  name: '[Jury member]',
  designation: '[Designation]',
}));

export const SPEAKER_PLACEHOLDERS = Array.from({ length: 6 }, () => ({
  photoLabel: '[Photo]',
  name: '[Speaker]',
  designation: '[Designation]',
}));

export const WHY_NOMINATE_DATA = {
  eyebrow: 'Why nominate',
  heading: 'Good work for cattle deserves to be seen',
  lead: 'Across India, farmers, gaushalas, vets and researchers are quietly changing life for cattle. These awards put their work in the spotlight.',
  imageSrc: `${import.meta.env.BASE_URL}images/W1_web.jpg`,
  imageAlt: 'Village women caring for their cow outside a rural home in India',
  pillars: [
    {
      title: 'A national stage',
      description: 'Winners are honoured in person at the National Roundtable in Mumbai.',
    },
    {
      title: '\u20B95 lakh, a trophy and a citation',
      description: 'For each of the five category winners.',
    },
    {
      title: 'Your story, published',
      description: 'Winner profiles appear on this site and in the post-event report.',
    },
    {
      title: 'The right people in the room',
      description:
        'Meet researchers, industry leaders and policymakers working on the same questions as you.',
    },
  ],
};

export const HOW_IT_WORKS_DATA = {
  eyebrow: 'How the awards work',
  heading: 'Fair, careful and open to all',
  description:
    'Every entry travels the same path, from a simple eligibility check to a jury that meets in Mumbai.',
  guidebookHref: '#guidebook',
  guidebookLabel: 'Download guidebook',
  guidebookAriaLabel: 'Download the nomination guidebook (PDF, link to follow)',
  criteriaHref: '/jury-and-judging',
  criteriaLabel: 'Judging criteria',
  steps: [
    {
      number: '01',
      title: 'Eligibility check',
      description:
        'The BGM awards team checks every entry for completeness and fit with its category.',
    },
    {
      number: '02',
      title: 'Independent scoring',
      description:
        'Jury members score each entry on their own, out of 100, on the same four criteria for every category.',
    },
    {
      number: '03',
      title: 'Full jury meets',
      description:
        'Shortlisted entries go to the full jury. A juror steps aside wherever they know the nominee.',
    },
    {
      number: '04',
      title: 'Kept confidential',
      description:
        'Entries stay with the awards team and jury. An award goes where an entry reaches the qualifying score.',
    },
  ],
};

export const KEY_DATES = [
  { date: '16 Nov 2026', label: 'Nominations open', status: 'confirmed' },
  { date: '16 Jan 2027', label: 'Last date for nominations', status: 'confirmed' },
  { date: '[18 to 31 Jan 2027]', label: 'Jury scoring', status: 'pending' },
  { date: '[1 Feb 2027]', label: 'Shortlist announced', status: 'pending' },
  { date: '[8 Feb 2027]', label: 'Winners hear the good news', status: 'pending' },
  {
    date: '5 Mar 2027',
    label: 'National Roundtable and Awards, Mumbai',
    status: 'milestone',
  },
];

export const ROUNDTABLE_DATA = {
  eyebrow: 'The National Roundtable | By invitation',
  heading: 'Research. Industry. Policy. The field.',
  description:
    'A one-day gathering for 25 to 30 invited guests. The day opens with an inaugural ceremony and keynote, moves on to the awards, and then settles into four moderated panel discussions.',
  topics: [
    'Smart Cattle Farm Management',
    'Nutrition and Fodder',
    'Indigenous Breeds',
    'Health and Welfare',
    'Sustainable Farm Operations',
  ],
  inviteHref: '/sponsors-and-partners#invite',
  inviteLabel: 'Request an invitation',
  programmeHref: '/roundtable#programme',
  programmeLabel: 'See the programme',
  imageSrc: `${import.meta.env.BASE_URL}images/X4_web.jpg`,
  imageAlt: 'Red indigenous cows at an Indian gaushala, looking over a feeding wall',
};

export const PARTNERS_DATA = {
  eyebrow: 'Sponsors and partners',
  heading: 'Proudly supported by',
  description:
    "Organisations that share our care for India's cattle. Six sponsorship options are open, from Title Partner to Outreach Partner.",
  ctaLabel: 'Become a sponsor',
  ctaHref: '/sponsors-and-partners#sponsorship',
  slots: [
    '[Title Partner logo]',
    '[Associate Partner logo]',
    '[Award Category Partner logo]',
    '[Knowledge Partner logo]',
    '[Media Partner logo]',
  ],
  note: '[Logos appear as each sponsor or partner confirms in writing.]',
};

export const FAQ_PREVIEW = [
  {
    question: 'Who can be nominated?',
    answer:
      'Individuals, teams and institutions anywhere in India whose work improves life for cattle.',
  },
  {
    question: 'Can I nominate someone else?',
    answer:
      "Yes, and we'd love you to. Partner institutions, colleagues and organisations can all nominate.",
  },
  {
    question: 'How long does the form take?',
    answer:
      'About 15 minutes. Keep your results, two references and a few documents handy.',
  },
  {
    question: 'Can I attend the Roundtable?',
    answer:
      'The Roundtable is by invitation. Send us a request and the BGM team will be in touch.',
  },
];

export const BOTTOM_CTA_DATA = {
  heading: 'Nominate before 16 January 2027',
  description:
    'It takes about 15 minutes. Know someone whose work deserves the spotlight? You can nominate them too.',
  primaryLabel: 'Nominate now',
  primaryHref: '/how-to-nominate',
  secondaryLabel: 'Register on the portal',
  secondaryHref: '/register',
};

export const FOOTER_DATA = {
  logoSrc: `${import.meta.env.BASE_URL}images/logo_tile.png`,
  logoAlt: 'BGM Foundation logo',
  aboutText:
    'The BGM National Cattle & Dairy Roundtable and Awards 2027 is the first annual flagship event of BGM Foundation (Bombay Gowrakshak Mandali), Mumbai.',
  keyDates: [
    '16 Nov 2026 | Nominations open',
    '16 Jan 2027 | Nominations close',
    '5 Mar 2027 | Roundtable and Awards, Mumbai',
  ],
  exploreLinks: [
    { label: 'Award categories', href: '/awards' },
    { label: 'Jury and judging', href: '/jury-and-judging' },
    { label: 'The National Roundtable', href: '/roundtable' },
    { label: 'FAQs and terms', href: '/faqs-and-terms' },
  ],
  email: 'info@bgmfoundation.org',
  phone: '022-47508002',
  hashtags: '#BGMRoundtable2027 \u00A0 #BGMAwards2027',
  copyright: '\u00A9 2026 BGM Foundation. All rights reserved.',
  craftedByPrefix: 'Crafted By ',
  craftedByLinks: [
    { label: 'Nutcraker', href: 'https://nutcracker.co.in/' },
    { label: 'Web Techneeq', href: 'https://webtechneeq.com/' },
  ],
  backLinkLabel: 'Back to bgmfoundation.org',
  backLinkHref: 'https://bgmfoundation.org',
};
