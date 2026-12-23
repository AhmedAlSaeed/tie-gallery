var e=`import type { Ingredient, Step } from './schema';

export const kinds = ['rice', 'stock', 'oil', 'lemon', 'peas', 'parsley'] as const;
export type Kind = (typeof kinds)[number];

export const arts = ['oil', 'rice', 'simmer', 'peas', 'zest'] as const;
export type Art = (typeof arts)[number];

export const SEATS = 8;
export const LONGEST = 40;

export const pantry: readonly Ingredient[] = [
  { name: 'rice', amount: 75, unit: 'g', energy: 3.6 },
  { name: 'stock', amount: 160, unit: 'ml', energy: 0.05 },
  { name: 'oil', amount: 1, unit: 'tsp', energy: 40 },
  { name: 'lemon', amount: 0.5, unit: 'whole', energy: 20 },
  { name: 'peas', amount: 40, unit: 'g', energy: 0.8 },
  { name: 'parsley', amount: 4, unit: 'g', energy: 0.4 },
];

export const method: readonly Step[] = [
  { step: 'Warm oil', minutes: 2, art: 'oil' },
  { step: 'Toast the rice', minutes: 4, art: 'rice' },
  { step: 'Simmer in stock', minutes: 15, art: 'simmer' },
  { step: 'Fold in peas', minutes: 3, art: 'peas' },
  { step: 'Rest, then zest', minutes: 4, art: 'zest' },
];
`;export{e as default};