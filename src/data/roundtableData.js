export const ROUNDTABLE_HERO_DATA = {
  breadcrumb: 'Home / Events / Roundtable and Awards 2027 / Roundtable',
  eyebrow: 'By invitation | Mumbai',
  heading: 'The National Cattle and Dairy Roundtable 2027',
  lead: "A one-day conversation on the care of India's cattle, bringing research, industry, policy and the field to one table on Friday, 5 March 2027.",
  imageSrc: `${import.meta.env.BASE_URL}images/P9_web.jpg`,
  imageAlt: 'Two indigenous cows standing together with hills behind them',
  circleRadii: [300, 260, 220, 180, 140],
  accentRadius: 220,
};

export const ROUNDTABLE_OVERVIEW_DATA = {
  lead: 'Bombay Gowrakshak Mandali has a long-standing commitment to cattle protection, indigenous breeds and rural development. Cattle care in India is changing fast, and new work in breeding, animal health, nutrition, farm technology and digital tools is opening exciting possibilities.',
  body: 'The Roundtable brings scientists, government, industry, farmers, gaushalas and entrepreneurs into one conversation about how cattle are protected, housed, fed, bred, treated and looked after throughout their lives.',
  visionEyebrow: 'Vision',
  visionText:
    'To become a trusted national platform for collaboration on the care and conservation of cattle.',
  stats: [
    { value: '1', label: 'Day, one room' },
    { value: '25 to 30', label: 'Invited participants' },
    { value: '4', label: 'Moderated panels' },
    { value: '3', label: 'Voices per panel' },
  ],
};

export const ROUNDTABLE_THEMES_DATA = {
  eyebrow: 'Five themes',
  heading: 'Five themes, each also an award category',
  themes: [
    {
      title: 'Smart Cattle Farm Management',
      description:
        'AI, robotics and practical technology for reliable, less labour-intensive cattle care.',
      svgRects: [
        { x: 6, y: 6, width: 12, height: 12 },
        { x: 9.5, y: 9.5, width: 5, height: 5 },
      ],
      svgPaths: [
        'M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3',
      ],
    },
    {
      title: 'Nutrition and Fodder',
      description:
        'Fodder through the year and good feeding for calves, adult, aged and infirm cattle.',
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
      title: 'Indigenous Breeds',
      description:
        'Protecting Gir and other indigenous breeds through records, genetics and reproductive health.',
      svgPaths: [
        'M7 3c0 6 10 6 10 12s-10 4-10 6',
        'M17 3c0 6-10 6-10 12s10 4 10 6',
        'M8.5 6h7M8.5 18h7M10 12h4',
      ],
    },
    {
      title: 'Health and Welfare',
      description:
        'Prevention, vaccination, early diagnosis, biosecurity and humane care of sick and aged cattle.',
      svgPaths: [
        'M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6l7-3z',
        'M12 8.5v6M9 11.5h6',
      ],
    },
    {
      title: 'Sustainable Farm Operations',
      description:
        'Staffing, records, cost, milk handling, and water and energy efficiency on large farms.',
      svgPaths: [
        'M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z',
        'M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5',
      ],
    },
  ],
  panelFormatTitle: 'How each panel runs',
  panelFormatBody:
    'Each panel brings together three voices: one from academia, one from industry and one from policy or an international body. A moderator who knows the subject well opens with the key questions. Each speaker shares a short view, then the floor opens to everyone in the room. Each panel closes with its main points and the questions to carry forward.',
};

export const ROUNDTABLE_SPEAKERS_DATA = {
  eyebrow: 'Speakers',
  heading: 'Voices at the table',
  intro:
    'Leaders from research, industry and policy will open the conversation. Speakers will be announced here as they confirm.',
  footnote:
    '[Placeholder cards. Replace with speaker photo, name and designation once BGM approves each speaker.]',
  members: [
    {
      isKeynote: true,
      badgeLabel: 'Keynote',
      photoLabel: '[Photo]',
      name: '[Keynote speaker]',
      designation: '[Designation, organisation]',
    },
    ...Array.from({ length: 7 }, () => ({
      isKeynote: false,
      photoLabel: '[Photo]',
      name: '[Speaker name]',
      designation: '[Designation, organisation]',
    })),
  ],
};

export const ROUNDTABLE_PROGRAMME_DATA = {
  eyebrow: 'Programme',
  heading: 'Friday, 5 March 2027 | Mumbai',
  note: 'Timings are indicative and will be confirmed with the venue. Speakers will be announced here as they are confirmed.',
  rows: [
    { time: '09:00', activity: 'Registration and welcome tea', highlighted: false },
    {
      time: '09:30',
      activity: 'Inaugural ceremony and keynote address',
      highlighted: false,
    },
    { time: '10:30', activity: 'Awards distribution', highlighted: true },
    {
      time: '11:30 to 13:30',
      activity: 'Two panel discussions, 60 minutes each',
      highlighted: false,
    },
    { time: '13:30', activity: 'Networking lunch', highlighted: false },
    {
      time: '14:30 to 16:30',
      activity: 'Two panel discussions, 60 minutes each',
      highlighted: false,
    },
    {
      time: '16:30',
      activity: 'Closing remarks and high tea',
      highlighted: false,
    },
  ],
};

export const ROUNDTABLE_OBJECTIVES_IMPACT_DATA = {
  objectivesEyebrow: 'Objectives',
  objectivesHeading: 'What we hope the day achieves',
  objectives: [
    {
      number: '01',
      text: 'Create a credible annual forum on the key areas of cattle care and conservation.',
    },
    {
      number: '02',
      text: 'Bring scientists, government, industry, farmers, gaushalas and entrepreneurs into one conversation.',
    },
    {
      number: '03',
      text: 'Share current research, field experience and industry practice in one place.',
    },
    {
      number: '04',
      text: 'Identify the areas that would benefit from further attention, research or joint work.',
    },
    {
      number: '05',
      text: 'Recognise people and organisations whose work has improved the care and conservation of cattle.',
    },
    {
      number: '06',
      text: 'Open the way for new partnerships, pilots and fresh ideas across the cattle sector.',
    },
  ],
  impactEyebrow: 'Expected impact',
  impacts: [
    {
      title: 'The sector',
      description:
        'A credible forum for shared challenges and practical answers.',
    },
    {
      title: 'Research',
      description:
        'Clear priorities for research, new technology and joint projects.',
    },
    {
      title: 'Industry',
      description:
        'Contact between providers, dairies, researchers and users, leading to pilots.',
    },
    {
      title: 'Farmers and gaushalas',
      description:
        'Wider awareness of methods that have worked well in the field.',
    },
    {
      title: 'Knowledge',
      description:
        'A published report after each edition, with panel findings and award winner profiles.',
    },
  ],
  inviteLabel: 'Request an invitation',
  inviteHref: '/sponsors-and-partners#invite',
  partnerLabel: 'Partner with us',
  partnerHref: '/sponsors-and-partners',
};
