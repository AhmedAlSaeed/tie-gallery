var e=`import { pantry, SEATS, type Kind } from './data';
import type { Ingredient, Recipe, Step } from './schema';

const words = ['nobody', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];

export const seatWord = (count: number): string => words[count] ?? String(count);

const pretty = (value: number): string =>
  new Intl.NumberFormat('en', { maximumFractionDigits: value < 10 ? 1 : 0 }).format(value);

export function weigh(amount: number, unit: string): string {
  if (unit === 'g' && amount >= 1000) return \`\${pretty(amount / 1000)} kg\`;
  if (unit === 'ml' && amount >= 1000) return \`\${pretty(amount / 1000)} l\`;
  if (unit === 'tsp' && amount >= 3) return \`\${pretty(amount / 3)} tbsp\`;
  if (unit === 'whole') {
    const halves = Math.ceil(Number((amount * 2).toFixed(6)));
    const whole = Math.floor(halves / 2);
    if (halves % 2 === 0) return String(whole);
    return whole === 0 ? '½' : \`\${whole}½\`;
  }
  return \`\${pretty(amount)} \${unit}\`;
}

export const minutesOf = (steps: readonly Pick<Step, 'minutes'>[]): number =>
  steps.reduce((sum, row) => sum + (row.minutes || 0), 0);

export const energyOf = (
  ingredients: readonly Pick<Ingredient, 'amount' | 'energy'>[],
  servings: number,
): number =>
  Math.round(
    ingredients.reduce((sum, row) => sum + (row.amount || 0) * (row.energy || 0), 0) * servings,
  );

export const heapOf = (kind: Kind, amount: number): number => {
  const usual = pantry.find((row) => row.name === kind)?.amount ?? 1;
  return Math.min(1.22, Math.max(0.34, Math.sqrt((amount || 0) / usual)));
};

export interface Grain {
  readonly x: number;
  readonly y: number;
  readonly turn: number;
}

const chance = (index: number, salt: number): number => {
  const n = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

export const scatter = (count: number, radius: number, salt: number): readonly Grain[] =>
  Array.from({ length: count }, (_, index) => {
    const reach = Math.sqrt((index + 0.5) / count) * radius;
    const angle = index * 2.39996 + chance(index, salt) * 0.9;
    return {
      x: Math.cos(angle) * reach + (chance(index, salt + 1) - 0.5) * 7,
      y: Math.sin(angle) * reach + (chance(index, salt + 2) - 0.5) * 7,
      turn: chance(index, salt + 3) * Math.PI,
    };
  });

export const mixed = (grains: readonly Grain[], stride: number): readonly Grain[] =>
  grains.map((grain, index) => grains[(index * stride) % grains.length] ?? grain);

export const strokes = (grains: readonly Grain[], length: number): string =>
  grains
    .map(
      ({ x, y, turn }) =>
        \`M\${x.toFixed(1)} \${y.toFixed(1)}l\${(Math.cos(turn) * length).toFixed(1)} \${(Math.sin(turn) * length).toFixed(1)}\`,
    )
    .join('');

export const panSize = (servings: number): number =>
  0.8 + (0.2 * (Math.min(SEATS, Math.max(1, servings)) - 1)) / (SEATS - 1);

export const startsOf = (steps: readonly Pick<Step, 'minutes'>[]): readonly number[] => {
  let at = 0;
  return steps.map((row) => {
    const start = at;
    at += row.minutes || 0;
    return start;
  });
};

export const plateUp = (value: Pick<Recipe, 'servings' | 'ingredients' | 'steps'>) => ({
  servings: value.servings,
  minutes: minutesOf(value.steps),
  each: energyOf(value.ingredients, 1),
});
`;export{e as default};