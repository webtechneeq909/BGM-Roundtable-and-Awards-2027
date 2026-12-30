export const AWARDS_HERO_DATA = {
  breadcrumb: 'Home / Events / Roundtable and Awards 2027 / Awards',
  eyebrow: 'BGM National Cattle and Dairy Awards 2027',
  heading: 'Five award categories, three special awards',
  lead: "Meet the awards that celebrate people and institutions doing good work for India's cattle, from smart farms and fodder security to Gir conservation and humane care.",
  imageSrc: `${import.meta.env.BASE_URL}images/X3_web.jpg`,
  imageAlt: 'Gir cattle grazing on a green pasture',
  circleRadii: [300, 260, 220, 180, 140],
  accentRadius: 220,
};

export const AWARDS_OVERVIEW_DATA = {
  lead: 'The awards look at the whole life of the animal, including aged, sick and non-milking cattle. Winners are honoured at the National Roundtable on Friday, 5 March 2027, in Mumbai.',
  bodyPrefix:
    'Every nomination is read by an independent jury and scored on impact, originality, reach and evidence. ',
  judgingLabel: 'See how judging works',
  judgingHref: '/jury-and-judging',
  calloutEyebrow: 'For each category winner',
  calloutAmount: '\u20B95 lakh',
  calloutSub: 'Plus a trophy and a citation',
};

export const AWARDS_CATEGORIES_SECTION_DATA = {
  eyebrow: 'Five award categories',
  heading: 'Find the category that fits your work',
  intro:
    'Choose one category for each entry. If your work touches several themes, pick the one closest to its main result.',
  ctaLabel: 'Nominate in this category',
  ctaHref: '/how-to-nominate',
  categories: [
    {
      id: 'smart',
      number: '01',
      title: 'Smart Cattle Farm Management Award',
      description:
        'Practical use of AI, robotics, automation and digital tools in cattle care and farm operations.',
      roundtableFocus:
        'AI, robotics and practical technology for reliable, less labour-intensive cattle care.',
      prizeText: '\u20B95 lakh, a trophy and a citation for the winner.',
      image: `${import.meta.env.BASE_URL}images/P1_web.jpg`,
      imageAlt: 'Cattle of several indigenous breeds in a well-kept farm pen',
      svgRects: [
        { x: 6, y: 6, width: 12, height: 12 },
        { x: 9.5, y: 9.5, width: 5, height: 5 },
      ],
      svgPaths: [
        'M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3',
      ],
    },
    {
      id: 'fodder',
      number: '02',
      title: 'Cattle Nutrition and Fodder Award',
      description:
        'Year-round fodder security and balanced feeding for every animal.',
      roundtableFocus:
        'Fodder through the year and good feeding for calves, adult, aged and infirm cattle.',
      prizeText: '\u20B95 lakh, a trophy and a citation for the winner.',
      image: `${import.meta.env.BASE_URL}images/U3_web.jpg`,
      imageAlt: 'Indian cow grazing on green fodder beside a white egret',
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
      description:
        'Conservation and scientific improvement of Gir and other indigenous breeds.',
      roundtableFocus:
        'Protecting Gir and other indigenous breeds through records, genetics and reproductive health.',
      prizeText: '\u20B95 lakh, a trophy and a citation for the winner.',
      image: `${import.meta.env.BASE_URL}images/X1_web.jpg`,
      imageAlt: 'A herd of Gir cattle grazing on a green pasture',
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
      description:
        'Preventive healthcare and humane, specialised care for cattle.',
      roundtableFocus:
        'Prevention, vaccination, early diagnosis, biosecurity and humane care of sick and aged cattle.',
      prizeText: '\u20B95 lakh, a trophy and a citation for the winner.',
      image: `${import.meta.env.BASE_URL}images/P3_web.jpg`,
      imageAlt: 'A mother cow feeding her calf in an Indian village',
      svgPaths: [
        'M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6l7-3z',
        'M12 8.5v6M9 11.5h6',
      ],
    },
    {
      id: 'sustain',
      number: '05',
      title: 'Sustainable Farm Operations Award',
      description: 'Efficient, well-run and sustainable cattle farms and dairies.',
      roundtableFocus:
        'Staffing, records, cost, milk handling, and water and energy efficiency on large farms.',
      prizeText: '\u20B95 lakh, a trophy and a citation for the winner.',
      image: `${import.meta.env.BASE_URL}images/X4_web.jpg`,
      imageAlt: 'Red indigenous cows at a gaushala feeding wall',
      svgPaths: [
        'M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z',
        'M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5',
      ],
    },
  ],
};

export const SPECIAL_AWARDS_DATA = {
  eyebrow: 'Special awards',
  heading: 'Three special awards',
  featured: {
    id: 'grassroots',
    imageSrc: `${import.meta.env.BASE_URL}images/W8_web.jpg`,
    imageAlt:
      'A woman in a red sari feeding fresh green fodder to her cow outside her village home',
    eyebrow: 'Special award | Separate short form',
    title: 'Grassroots and Women Changemakers Award',
    description:
      "Celebrating women entrepreneurs and changemakers whose grassroots work has improved cattle care, conservation or rural livelihoods. The short entry takes about 5 minutes, and you're welcome to answer in English, Hindi or Gujarati.",
    ctaLabel: 'Start a short entry',
    ctaHref: '/nomination-portal',
  },
  secondary: [
    {
      title: 'Special Legacy Award',
      borderColor: '#2f7f7c',
      description:
        "Honours an institution with a long, large-scale contribution to cattle conservation and care. The BGM Trustees make this selection, so there's no form to fill.",
    },
    {
      title: 'Discretionary Award',
      borderColor: '#0a4f6e',
      description:
        'Recognises outstanding work beyond the five themes. The jury recommends it and the BGM Trustees approve it.',
    },
  ],
  footnote:
    'The Grassroots and Women Changemakers Award and the Discretionary Award are presented in years when a nominee of outstanding merit comes forward.',
};

export const WHO_CAN_APPLY_DATA = {
  eyebrow: 'Who can apply',
  heading: 'Open to everyone working for cattle across India',
  tags: [
    'Researchers and students',
    'Veterinarians',
    'Farmers and gaushalas',
    'Cooperatives',
    'Start-ups and companies',
    'NGOs',
    'Self-help groups and community workers',
  ],
  closing:
    'Individuals, teams and institutions are all welcome. Apply for yourself, or let a partner institution, a colleague or an organisation nominate you.',
};
