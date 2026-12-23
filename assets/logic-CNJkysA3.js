var e=`import type { Plan } from './schema';

export const steadyTail = (span: number): number => Math.ceil((span * 3) / 50) / 2;

export const tailCheck = (tail: number, span: number): string | undefined =>
  tail < steadyTail(span)
    ? \`Too short to steady \${span} cm wings. Pull it out to \${steadyTail(span)} m.\`
    : undefined;

const forces = [
  'Glassy calm',
  'Light air',
  'Light breeze',
  'Gentle breeze',
  'Moderate breeze',
  'Fresh breeze',
  'Strong breeze',
  'Near gale',
  'Gale',
] as const;

export const forceName = (wind: number): string => forces[wind] ?? 'Gale';

export interface Flight {
  readonly steady: boolean;
  readonly mood: string;
  readonly area: number;
  readonly pull: number;
}

export function flightOf({ span, tail, wind }: Omit<Plan, 'cloth'>): Flight {
  const steady = tail >= steadyTail(span);
  const area = Math.round(span * 0.54) / 100;
  const pull = Math.round(area * (wind * 1.7) ** 2 * 0.7) / 10;
  const mood = !steady
    ? 'It wants to spin.'
    : wind <= 1
      ? 'Barely off the sand.'
      : wind <= 3
        ? 'Steady as a gull.'
        : wind <= 5
          ? 'Leaning into it.'
          : 'Hold on tight.';
  return { steady, mood, area, pull };
}

export const stitchLoop = (plan: Plan): Plan & Flight & { readonly thread: number } => ({
  ...plan,
  ...flightOf(plan),
  thread: Math.round(((plan.span / 100) * 6.4 + plan.tail * 2) * 10) / 10,
});

export const SPAN_SCALE = 2.3;
export const TAIL_SCALE = 32;
export const NOSE = -98;
export const CROSS = -24;
export const FOOT = 128;

export const windAngle = (wind: number): number => 78 - wind * 9.6;
`;export{e as default};