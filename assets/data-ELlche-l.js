var e=`export const NOTE_LIMIT = 180;

export type Fuel = {
  readonly id: string;
  readonly label: string;
  readonly sub: string;
  readonly tone: string;
};

export type StyleChoice = {
  readonly id: string;
  readonly label: string;
  readonly sub: string;
  readonly tone: string;
};

export const FUELS: readonly Fuel[] = [
  { id: 'coffee', label: 'Coffee', sub: 'Hot, fast, decisive', tone: 'coral' },
  { id: 'tea', label: 'Tea', sub: 'Slow start, long finish', tone: 'mint' },
  { id: 'walk', label: 'A walk', sub: 'Ideas arrive outside', tone: 'sky' },
  { id: 'chaos', label: 'A little chaos', sub: 'Deadline as fuel', tone: 'lilac' },
];

export const STYLES: readonly StyleChoice[] = [
  { id: 'focus', label: 'Deep focus', sub: 'Headphones on, door shut', tone: 'cobalt' },
  { id: 'room', label: 'Loud room', sub: 'People, noise, momentum', tone: 'yellow' },
  { id: 'mix', label: 'A mixed bag', sub: 'Quiet mornings, busy afternoons', tone: 'pink' },
];

export const OUTCOMES: Readonly<
  Record<string, { readonly title: string; readonly blurb: string }>
> = {
  'coffee|focus': {
    title: 'The Quiet Engine',
    blurb: 'You turn a cup of coffee into four focused hours and call it a morning well spent.',
  },
  'coffee|room': {
    title: 'The Room Starter',
    blurb:
      'You bring the energy, someone brings the whiteboard, and suddenly the whole table is building.',
  },
  'coffee|mix': {
    title: 'The Shape Shifter',
    blurb: 'You read the day, choose the room and land somewhere between deep work and loud ideas.',
  },
  'tea|focus': {
    title: 'The Slow Architect',
    blurb: 'You let the kettle whistle, let the plan settle and then build the thing properly.',
  },
  'tea|room': {
    title: 'The Calm Host',
    blurb: 'You keep the room steady. People leave your table feeling heard and a little clearer.',
  },
  'tea|mix': {
    title: 'The Gentle Strategist',
    blurb: 'You alternate quiet and company like a good playlist, never letting either get stale.',
  },
  'walk|focus': {
    title: 'The Long Thinker',
    blurb:
      'Half your best work happens before you sit down. The walk is where the answer shows up.',
  },
  'walk|room': {
    title: 'The Connector',
    blurb: 'You think best while moving with people, trading half-finished ideas until one clicks.',
  },
  'walk|mix': {
    title: 'The Open Window',
    blurb: 'You keep one foot outside and one on the desk, so fresh air gets into everything.',
  },
  'chaos|focus': {
    title: 'The Deadline Artist',
    blurb: 'Give you a quiet room and a ticking clock, and you make something unreasonably good.',
  },
  'chaos|room': {
    title: 'The Spark Starter',
    blurb: 'You thrive where things are loud and moving. Order is what happens after you leave.',
  },
  'chaos|mix': {
    title: 'The Beautiful Mess',
    blurb:
      'You improvise, reorganise and still land on your feet. Plans are for people with less fun.',
  },
};

export const SURVEY_IDS = ['fuel', 'style', 'note'] as const;

export type ChoiceQuestionSpec = {
  readonly kind: 'choice';
  readonly id: 'fuel' | 'style';
  readonly variant: 'fuel' | 'style';
  readonly number: string;
  readonly legend: string;
  readonly missing: string;
  readonly options: readonly Fuel[] | readonly StyleChoice[];
};

export type NoteQuestionSpec = {
  readonly kind: 'note';
  readonly id: 'note';
  readonly number: string;
  readonly legend: string;
  readonly placeholder: string;
};

export type SurveyQuestionSpec = ChoiceQuestionSpec | NoteQuestionSpec;

export const QUESTION_BANK: readonly SurveyQuestionSpec[] = [
  {
    kind: 'choice',
    id: 'fuel',
    variant: 'fuel',
    number: '01',
    legend: 'How do you start the morning?',
    missing: 'Pick one — we promise not to judge.',
    options: FUELS,
  },
  {
    kind: 'choice',
    id: 'style',
    variant: 'style',
    number: '02',
    legend: 'Where do your best ideas land?',
    missing: 'Choose the room where ideas show up.',
    options: STYLES,
  },
  {
    kind: 'note',
    id: 'note',
    number: '03',
    legend: 'One thing you would make easier',
    placeholder: 'Mornings without a hundred notifications…',
  },
];
`;export{e as default};