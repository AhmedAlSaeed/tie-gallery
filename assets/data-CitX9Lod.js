var e=`import { choices } from '@tiekit/form/checks';

export type Point = readonly [number, number];

export type RailRoute = {
  readonly id: string;
  readonly label: string;
  readonly short: string;
  readonly from: string;
  readonly to: string;
  readonly fromJp: string;
  readonly toJp: string;
  readonly minutes: string;
  readonly platform: string;
  readonly fare: number;
  readonly points: readonly Point[];
  readonly names: readonly string[];
};

export const ROUTES: readonly RailRoute[] = [
  {
    id: 'tokaido',
    label: 'Tōkaidō Main Line',
    short: 'Tōkaidō',
    from: 'Kyōto',
    to: 'Tōkyō',
    fromJp: '京都',
    toJp: '東京',
    minutes: '2h 18m',
    platform: '14',
    fare: 14170,
    points: [
      [48, 222],
      [142, 196],
      [252, 168],
      [358, 120],
      [462, 64],
    ],
    names: ['Kyōto', 'Nagoya', 'Shizuoka', 'Yokohama', 'Tōkyō'],
  },
  {
    id: 'nara',
    label: 'Nara Line',
    short: 'Nara',
    from: 'Kyōto',
    to: 'Nara',
    fromJp: '京都',
    toJp: '奈良',
    minutes: '44m',
    platform: '9',
    fare: 760,
    points: [
      [48, 222],
      [142, 214],
      [238, 200],
      [322, 172],
      [430, 128],
    ],
    names: ['Kyōto', 'Fushimi', 'Uji', 'Jōyō', 'Nara'],
  },
  {
    id: 'osaka',
    label: 'JR Kyōto Line',
    short: 'Ōsaka',
    from: 'Kyōto',
    to: 'Ōsaka',
    fromJp: '京都',
    toJp: '大阪',
    minutes: '28m',
    platform: '4',
    fare: 580,
    points: [
      [48, 222],
      [140, 212],
      [230, 202],
      [318, 192],
      [398, 170],
    ],
    names: ['Kyōto', 'Katsura', 'Takatsuki', 'Shin-Ōsaka', 'Ōsaka'],
  },
  {
    id: 'kanazawa',
    label: 'Hokuriku Main Line',
    short: 'Hokuriku',
    from: 'Kyōto',
    to: 'Kanazawa',
    fromJp: '京都',
    toJp: '金沢',
    minutes: '2h 07m',
    platform: '2',
    fare: 7650,
    points: [
      [48, 222],
      [138, 188],
      [218, 150],
      [298, 124],
      [408, 62],
    ],
    names: ['Kyōto', 'Ōmi-Imazu', 'Tsuruga', 'Fukui', 'Kanazawa'],
  },
];

export const DEPARTURES = [
  { value: '07:10', label: '07:10 · Hikari 501' },
  { value: '09:40', label: '09:40 · Nozomi 15' },
  { value: '13:20', label: '13:20 · Sakura 559' },
] as const;

export const CARRIAGES = [
  { id: 'ordinary', label: 'Ordinary car', jp: '普通車', code: 'O', factor: 1 },
  { id: 'green', label: 'Green car', jp: 'グリーン車', code: 'G', factor: 1.35 },
  { id: 'sleeper', label: 'Sleeper berth', jp: '寝台', code: 'S', factor: 1.8 },
] as const;

export const PASSENGERS = [
  { value: '1', label: '1 passenger' },
  { value: '2', label: '2 passengers' },
  { value: '3', label: '3 passengers' },
  { value: '4', label: '4 passengers' },
] as const;

export type Stop = {
  readonly title: string;
  readonly key: string;
  readonly description: string;
  readonly station: string;
  readonly jp: string;
  readonly at: number;
};

export type Carriage = (typeof CARRIAGES)[number];
export type Departure = (typeof DEPARTURES)[number];

export const routeChoices = choices(ROUTES, {
  value: (route) => route.id,
  label: (route) => \`\${route.short} · \${route.to}\`,
});

export const carriageChoices = choices(CARRIAGES, {
  value: (carriage) => carriage.id,
  label: (carriage) => \`\${carriage.label} · \${carriage.jp}\`,
});

export const departureChoices = choices(DEPARTURES, {
  value: (item) => item.value,
  label: (item) => item.label,
});

export const partyChoices = choices(PASSENGERS, {
  value: (item) => item.value,
  label: (item) => item.label,
});
`;export{e as default};