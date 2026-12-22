var e=`import { choices } from '@tiekit/form/checks';
export type Point = readonly [number, number];

export type RouteOption = {
  readonly id: string;
  readonly name: string;
  readonly region: string;
  readonly points: readonly Point[];
};

export type Difficulty = {
  readonly id: string;
  readonly name: string;
  readonly note: string;
  readonly factor: number;
};

export type Season = {
  readonly id: string;
  readonly name: string;
  readonly note: string;
};

export type Permit = {
  readonly code: string;
  readonly hiker: string;
  readonly route: RouteOption;
  readonly distance: number;
  readonly elevation: number;
  readonly party: number;
  readonly difficulty: Difficulty;
  readonly season: Season;
  readonly time: string;
  readonly water: string;
  readonly calories: number;
  readonly grade: string;
  readonly gear: readonly string[];
};

export const routes: readonly RouteOption[] = [
  {
    id: 'cedar',
    name: 'Cedar Ridge Loop',
    region: 'Highland shelf',
    points: [
      [74, 382],
      [124, 334],
      [176, 352],
      [222, 292],
      [278, 306],
      [326, 236],
      [382, 252],
      [420, 182],
      [446, 118],
    ],
  },
  {
    id: 'granite',
    name: 'Granite Spine Traverse',
    region: 'Alpine crest',
    points: [
      [62, 388],
      [118, 356],
      [152, 282],
      [210, 292],
      [252, 214],
      [316, 224],
      [356, 142],
      [402, 156],
      [448, 88],
    ],
  },
  {
    id: 'mosslight',
    name: 'Mosslight Falls',
    region: 'Fern valley',
    points: [
      [82, 374],
      [132, 366],
      [170, 320],
      [224, 326],
      [264, 266],
      [322, 276],
      [360, 220],
      [420, 224],
      [456, 166],
    ],
  },
];

export const difficulties: readonly Difficulty[] = [
  { id: 'easy', name: 'Easy', note: 'Valley pace', factor: 0.88 },
  { id: 'moderate', name: 'Moderate', note: 'Ridge rhythm', factor: 1 },
  { id: 'alpine', name: 'Alpine', note: 'Exposed steps', factor: 1.24 },
];

export const seasons: readonly Season[] = [
  { id: 'spring', name: 'Spring', note: 'Wildflowers' },
  { id: 'summer', name: 'Summer', note: 'Long light' },
  { id: 'autumn', name: 'Autumn', note: 'Dry trails' },
  { id: 'winter', name: 'Winter', note: 'Short days' },
];

export const pines: readonly (readonly [number, number, number])[] = [
  [58, 186, 0.92],
  [86, 214, 0.8],
  [46, 254, 1],
  [94, 286, 0.84],
  [68, 326, 0.95],
  [148, 94, 0.78],
  [178, 58, 0.88],
  [214, 82, 0.72],
  [286, 104, 0.9],
  [336, 72, 0.78],
  [412, 88, 0.94],
  [474, 66, 0.8],
  [486, 152, 0.86],
  [478, 232, 0.94],
  [446, 398, 0.82],
  [360, 390, 0.76],
  [286, 368, 0.88],
  [200, 344, 0.74],
  [426, 252, 0.82],
  [140, 252, 0.72],
  [168, 300, 0.9],
];

export const routeOptions = choices(routes, {
  value: (item) => item.id,
  label: (item) => item.name,
}).options;

export const difficultyOptions = choices(difficulties, {
  value: (item) => item.id,
  label: (item) => item.name,
}).options;

export const seasonOptions = choices(seasons, {
  value: (item) => item.id,
  label: (item) => \`\${item.name} · \${item.note}\`,
}).options;
`;export{e as default};