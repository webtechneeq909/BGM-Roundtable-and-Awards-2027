export const SPONSORS_HERO_DATA = {
  breadcrumb:
    'Home / Events / Roundtable and Awards 2027 / Sponsors and partners',
  eyebrow: 'Partner with us',
  heading: 'Sponsor, partner or request an invitation',
  lead: "Put your organisation at the heart of India's national conversation on cattle care. Choose a sponsorship that fits, or request a seat at the Roundtable.",
  imageSrc: `${import.meta.env.BASE_URL}images/P8_web.jpg`,
  imageAlt: 'Indigenous cows resting together on a green hillside',
  circleRadii: [300, 260, 220, 180, 140],
  accentRadius: 220,
};

export const WHO_CAN_PARTNER_DATA = {
  eyebrow: 'Who can partner',
  tags: [
    'Universities and veterinary colleges',
    'Research institutes',
    'Dairy cooperatives',
    'Industry bodies',
    'Gaushala networks',
    'NGOs',
    'Incubation centres',
  ],
  cards: [
    {
      eyebrow: 'Participants',
      description: 'Recommend scholars, practitioners and leaders to attend.',
      variant: 'light',
    },
    {
      eyebrow: 'Speakers',
      description: 'Propose national and international panel voices.',
      variant: 'light',
    },
    {
      eyebrow: 'What partners receive',
      description:
        'Recognition on event communications and at the venue, a seat at the roundtable with the networking lunch, and a copy of the post-event report.',
      variant: 'dark',
    },
  ],
};

export const SPONSORSHIP_TIERS_DATA = {
  eyebrow: 'Sponsorship opportunities',
  heading: 'Six ways to support the event',
  intro:
    'Each sponsorship comes with clear visibility, a role on the day and seats at the Roundtable. Sponsors play no part in judging, so the awards stay fair for every nominee.',
  ctaLabel: 'Ask for the sponsorship deck',
  ctaHref: '#partner',
  contributionNote: '[Contribution: to be confirmed by BGM]',
  tiers: [
    {
      title: 'Title Partner',
      slots: '1 partner',
      borderColor: '#e9a800',
      description:
        'Name with the event title on all communication; speaking slot at the inaugural session; logo on stage backdrop and trophies; 4 Roundtable seats; feature in the post-event report.',
    },
    {
      title: 'Associate Partner',
      slots: '2 partners',
      borderColor: '#5e7f2e',
      description:
        'Logo on the website, mailers and venue; speaking slot on one panel; 2 Roundtable seats; mention in the post-event report.',
    },
    {
      title: 'Award Category Partner',
      slots: '5 partners, one per category',
      borderColor: '#5e7f2e',
      description:
        '"Presented by" credit on one award category page and creatives; presents that award on stage; 2 Roundtable seats.',
    },
    {
      title: 'Session Partner',
      slots: '4 partners, one per panel',
      borderColor: '#5e7f2e',
      description:
        'Branding of one panel discussion; one speaker on that panel; 1 Roundtable seat.',
    },
    {
      title: 'Knowledge Partner',
      slots: '1 partner',
      borderColor: '#5e7f2e',
      description:
        'Co-authors the post-event report; logo on the report and website; 2 Roundtable seats.',
    },
    {
      title: 'Outreach and Media Partners',
      slots: 'Open',
      borderColor: '#5e7f2e',
      description:
        'Logo on the website and social creatives; shares the call for nominations with its network.',
    },
  ],
};

export const INVITE_AND_PARTNER_FORMS_DATA = {
  representationOptions: [
    'Academia or research',
    'Industry or start-up',
    'Government or policy',
    'Cooperative or gaushala',
    'NGO or community organisation',
    'Farmer',
    'Other',
  ],
  orgTypeOptions: [
    'Universities and veterinary colleges',
    'Research institutes',
    'Dairy cooperatives',
    'Industry bodies',
    'Gaushala networks',
    'NGOs',
    'Incubation centres',
    'Other',
  ],
  interestOptions: [
    'Title Partner',
    'Associate Partner',
    'Award Category Partner',
    'Session Partner',
    'Knowledge Partner',
    'Outreach or Media Partner',
    'Recommending participants or speakers',
  ],
};
