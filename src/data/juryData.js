export const JURY_HERO_DATA = {
  breadcrumb: 'Home / Events / Roundtable and Awards 2027 / Jury and judging',
  eyebrow: 'Jury and judging',
  heading: 'How the awards are judged',
  lead: 'Every eligible entry is read and scored by each jury member on their own, using one 100-point sheet for every category.',
  imageSrc: `${import.meta.env.BASE_URL}images/P5_web.jpg`,
  imageAlt: 'Close-up of a calm brown cow with long ears against green foliage',
  circleRadii: [300, 260, 220, 180, 140],
  accentRadius: 220,
};

export const JUDGING_CRITERIA_DATA = {
  scoreCard: {
    eyebrow: 'Scored out of',
    totalScore: '100',
    note: 'An award is presented where an entry reaches the qualifying score. Jury members step aside from any entry they have a personal or professional link with.',
  },
  eyebrow: 'Judging criteria',
  heading: 'Four criteria, one sheet',
  criteria: [
    {
      name: 'Impact',
      points: 40,
      barWidth: '100%',
      barColor: '#0c4a21',
      description: 'What improved for cattle, and for how many animals.',
    },
    {
      name: 'Originality',
      points: 25,
      barWidth: '62%',
      barColor: '#007a00',
      description: 'How new the idea is, or how well a proven practice is applied.',
    },
    {
      name: 'Scale and reach',
      points: 20,
      barWidth: '50%',
      barColor: '#5e7f2e',
      description: 'Whether the work can reach more farms, gaushalas or regions.',
    },
    {
      name: 'Evidence',
      points: 15,
      barWidth: '37%',
      barColor: '#2f7f7c',
      description: 'Data, references or documents that support the claims.',
    },
  ],
};

export const SELECTION_PROCESS_DATA = {
  eyebrow: 'Selection process',
  heading: 'From your entry to the stage',
  steps: [
    {
      number: '01',
      title: 'Eligibility check',
      description: 'Our team checks each entry against the basic rules.',
    },
    {
      number: '02',
      title: 'Jury scoring',
      description: 'Each jury member scores every eligible entry on their own.',
    },
    {
      number: '03',
      title: 'Jury meeting',
      description:
        'The jury agrees the winner in each category and recommends candidates for the special awards.',
    },
    {
      number: '04',
      title: 'Approval and celebration',
      description:
        'BGM gives final approval, and the winners are celebrated at the Roundtable on 5 March 2027.',
    },
  ],
};

export const MEET_THE_JURY_DATA = {
  eyebrow: 'Meet the jury',
  heading: 'The experts who will judge your entry',
  intro:
    'Our jury brings together leading names from research, veterinary science, industry and policy. Every member scores entries on their own and steps aside from any entry they have a personal or professional link with.',
  supportPrefix: 'Questions about your entry? Please write to our team at ',
  supportEmail: 'info@bgmfoundation.org',
  supportSuffix: ", and we'll take it from there.",
  footnote:
    '[Jury names, photographs and designations to be added as each member confirms.]',
  members: [
    {
      isChair: true,
      badgeLabel: 'Jury chair',
      photoLabel: '[Photo]',
      name: '[Jury chair name]',
      designation: '[Designation, organisation]',
    },
    {
      isChair: false,
      photoLabel: '[Photo]',
      name: '[Jury member name]',
      designation: '[Designation, organisation]',
    },
    {
      isChair: false,
      photoLabel: '[Photo]',
      name: '[Jury member name]',
      designation: '[Designation, organisation]',
    },
    {
      isChair: false,
      photoLabel: '[Photo]',
      name: '[Jury member name]',
      designation: '[Designation, organisation]',
    },
    {
      isChair: false,
      photoLabel: '[Photo]',
      name: '[Jury member name]',
      designation: '[Designation, organisation]',
    },
    {
      isChair: false,
      photoLabel: '[Photo]',
      name: '[Jury member name]',
      designation: '[Designation, organisation]',
    },
  ],
};
