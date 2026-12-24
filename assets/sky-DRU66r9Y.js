var e=`const DAY = 86_400_000;
const SYNODIC = 29.530588853;
const HALF = SYNODIC / 2;
const FIRST_NEW = Date.UTC(2000, 0, 6, 18, 14);
const WINDOW = 1.5;

export const LONGEST = 16;
export const LONG_STAY = 5;

export interface Stay {
  readonly start?: string | undefined;
  readonly end?: string | undefined;
}

const PHASES = [
  'New moon',
  'Waxing crescent',
  'First quarter',
  'Waxing gibbous',
  'Full moon',
  'Waning gibbous',
  'Last quarter',
  'Waning crescent',
] as const;

const timeOf = (iso: string): number => Date.parse(\`\${iso}T21:00:00Z\`);

const since = (iso: string): number => (timeOf(iso) - FIRST_NEW) / DAY;

const within = (value: number, size: number): number => ((value % size) + size) % size;

export const plusDays = (iso: string, days: number): string =>
  new Date(timeOf(iso) + days * DAY).toISOString().slice(0, 10);

export const isoToday = (): string => {
  const now = new Date();
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()))
    .toISOString()
    .slice(0, 10);
};

const offsetOf = (iso: string): number => {
  const past = within(since(iso), HALF);
  return past > HALF / 2 ? past - HALF : past;
};

export interface Night {
  readonly phase: number;
  readonly name: string;
  readonly lit: number;
  readonly tide: number;
  readonly dry: boolean;
  readonly taken: boolean;
}

export const nightOf = (iso: string): Night => {
  const phase = within(since(iso), SYNODIC) / SYNODIC;
  const offset = offsetOf(iso);
  const spell = Math.floor(since(iso) / HALF);
  return {
    phase,
    name: PHASES[Math.round(phase * 8) % 8] ?? PHASES[0],
    lit: (1 - Math.cos(phase * 2 * Math.PI)) / 2,
    tide: Math.min(1, Math.abs(offset) / (HALF / 2)),
    dry: Math.abs(offset) <= WINDOW,
    taken: within(spell, 3) === 1 && offset > 3 && offset < 6.4,
  };
};

export const lowWater = (iso: string): string => {
  const minutes = Math.round((5 * 60 + 40 + offsetOf(iso) * 49) / 5) * 5;
  const clock = within(minutes, 24 * 60);
  return \`\${String(Math.floor(clock / 60)).padStart(2, '0')}:\${String(clock % 60).padStart(2, '0')}\`;
};

export const nightsOf = (stay: Stay | undefined): number =>
  stay?.start === undefined || stay.end === undefined
    ? 0
    : Math.round((timeOf(stay.end) - timeOf(stay.start)) / DAY);

export const nextDry = (from: string): string => {
  let day = from;
  while (!nightOf(day).dry) day = plusDays(day, 1);
  return day;
};

const long = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
});

const short = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });

export const longDay = (iso: string): string => long.format(timeOf(iso));
export const shortDay = (iso: string): string => short.format(timeOf(iso));

export const troubleWith = (stay: Stay): string | undefined => {
  const { start, end } = stay;
  if (start === undefined || end === undefined)
    return 'Pick the night you arrive and the day you leave.';
  const nights = nightsOf(stay);
  if (nights < 1) return 'Stay for one night at least.';
  if (!nightOf(start).dry) return \`\${shortDay(start)} is under water. Arrive on a dry day.\`;
  if (!nightOf(end).dry) return \`\${shortDay(end)} is under water. Leave on a dry day.\`;
  if (nights > LONGEST) return \`The longest stay is \${LONGEST} nights.\`;
  for (let night = 0; night < nights; night += 1) {
    const day = plusDays(start, night);
    if (nightOf(day).taken) return \`Someone else has the cottage on \${shortDay(day)}.\`;
  }
  return undefined;
};
`;export{e as default};