var e=`import { choices } from '@tiekit/form/checks';

export type Seal = {
  readonly id: string;
  readonly name: string;
  readonly color: string;
  readonly glow: string;
};

export const SEALS: readonly Seal[] = [
  { id: 'crimson', name: 'Crimson wax', color: '#9f3028', glow: '#c85a4d' },
  { id: 'navy', name: 'Midnight wax', color: '#284863', glow: '#517391' },
  { id: 'gold', name: 'Gilded wax', color: '#aa7c34', glow: '#d9b16a' },
];

export const QUICK_YEARS = [1, 10, 25] as const;

export type Sparkle = readonly [number, number, number];

export const SPARKLES: readonly Sparkle[] = [
  [42, 66, 1.6],
  [94, 40, 1.1],
  [144, 84, 1.8],
  [198, 38, 1.2],
  [262, 72, 1.5],
  [318, 44, 1.1],
  [378, 80, 1.7],
  [432, 48, 1.3],
  [486, 96, 1.4],
  [70, 156, 1.1],
  [458, 178, 1.2],
  [36, 336, 1.3],
  [506, 346, 1.1],
  [464, 420, 1.5],
  [54, 444, 1.2],
];

export const seals = choices(SEALS, {
  value: (item) => item.id,
  label: (item) => item.name,
});
`;export{e as default};