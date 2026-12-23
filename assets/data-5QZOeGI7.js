var e=`import { choices } from '@tiekit/form/checks';

export type Harmony = {
  readonly id: string;
  readonly name: string;
  readonly note: string;
  readonly offsets: readonly [number, number, number, number, number];
};

export type Mood = {
  readonly id: string;
  readonly name: string;
  readonly saturation: number;
  readonly lightness: number;
};

export type Swatch = {
  readonly hex: string;
  readonly ink: string;
  readonly name: string;
  readonly contrast: string;
};

export const harmonies: readonly Harmony[] = [
  { id: 'analogous', name: 'Analogous', note: 'Neighbouring hues', offsets: [-26, -12, 0, 14, 28] },
  {
    id: 'complementary',
    name: 'Complementary',
    note: 'Opposite punch',
    offsets: [0, 180, 196, 12, 168],
  },
  { id: 'triadic', name: 'Triadic', note: 'Three-way balance', offsets: [0, 120, 240, 18, 132] },
  { id: 'split', name: 'Split contrast', note: 'Wide tension', offsets: [0, 150, 210, 20, 330] },
];

export const moods: readonly Mood[] = [
  { id: 'sunlit', name: 'Sunlit', saturation: 8, lightness: 4 },
  { id: 'electric', name: 'Electric', saturation: 24, lightness: 0 },
  { id: 'dusty', name: 'Dusty', saturation: -30, lightness: 2 },
  { id: 'nocturne', name: 'Nocturne', saturation: -8, lightness: -32 },
];

export const hueNames = [
  'Rose',
  'Clay',
  'Amber',
  'Citron',
  'Moss',
  'Jade',
  'Aqua',
  'Sky',
  'Cobalt',
  'Iris',
  'Violet',
  'Berry',
];

export const lightShifts: readonly [number, number, number, number, number] = [-10, 8, -3, 14, -16];

export const satShifts: readonly [number, number, number, number, number] = [6, -6, 4, -10, 8];

export const harmonyChoices = choices(harmonies, {
  value: (item) => item.id,
  label: (item) => item.name,
});

export const moodChoices = choices(moods, {
  value: (item) => item.id,
  label: (item) => item.name,
});
`;export{e as default};