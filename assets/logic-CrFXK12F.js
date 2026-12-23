var e=`import type { HandlerContext } from '@tiekit/form';
import { coatNames, earNames, eyeNames, keepsakeNames, moodNames, quotes } from './data';
import type { Look } from './schema';

export const coatOptions = coatNames.map((value) => ({ value, label: value }));

export const searchCoats = (query: string, { setProp }: HandlerContext): void =>
  setProp(
    'options',
    coatOptions.filter(({ value }) => value.toLowerCase().includes(query.trim().toLowerCase())),
  );

const rarities = ['Common', 'Uncommon', 'Rare', 'Mythic'] as const;
export type Rarity = (typeof rarities)[number];

export interface Plate {
  readonly rarity: Rarity;
  readonly number: string;
  readonly epithet: string;
  readonly quote: string;
}

const place = (list: readonly string[], value: string): number => Math.max(0, list.indexOf(value));

export function plateOf(look: Omit<Look, 'name' | 'stretch' | 'gaze' | 'lean' | 'blush'>): Plate {
  const coat = place(coatNames, look.coat);
  const ears = place(earNames, look.ears);
  const eyes = place(eyeNames, look.eyes);
  const mood = place(moodNames, look.mood);
  const keepsake = place(keepsakeNames, look.keepsake);
  const luck = Math.floor(coat / 3) + ears + eyes + Math.floor(mood / 2) + keepsake;
  const rarity = rarities[luck >= 11 ? 3 : luck >= 5 ? 2 : luck >= 2 ? 1 : 0] ?? 'Common';
  const serial = 1 + ((coat * 751 + ears * 151 + eyes * 31 + mood * 7 + keepsake * 397) % 998);
  return {
    rarity,
    number: String(serial).padStart(3, '0'),
    epithet: \`\${look.mood} \${look.ears.toLowerCase()} of the \${look.coat.toLowerCase()} glade\`,
    quote: quotes[look.mood],
  };
}

export const pressCard = (look: Look): Look & Plate => ({
  ...look,
  name: look.name.trim(),
  ...plateOf(look),
});

export type PressedCard = ReturnType<typeof pressCard>;

export const GROUND = 330;

export interface Shape {
  readonly half: number;
  readonly tall: number;
  readonly top: number;
  readonly eyeline: number;
}

export function shapeOf(stretch: number): Shape {
  const t = (stretch - 1) / 9;
  const tall = 144 + t * 68;
  const half = 122 - t * 36;
  const top = GROUND - tall;
  return { half, tall, top, eyeline: top + tall * 0.44 };
}

type Point = readonly [number, number];

const cubic = (a: Point, b: Point, c: Point, d: Point, t: number): Point => {
  const u = 1 - t;
  const w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t] as const;
  return [
    a[0] * w[0] + b[0] * w[1] + c[0] * w[2] + d[0] * w[3],
    a[1] * w[0] + b[1] * w[1] + c[1] * w[2] + d[1] * w[3],
  ];
};

export function outline(shape: Shape, tufts = 26): string {
  const { half, tall, top } = shape;
  const shoulder: Point = [half, GROUND - tall * 0.32];
  const right: Point[] = [];
  const upper = Math.round(tufts * 0.62);
  for (let i = 0; i <= upper; i += 1)
    right.push(
      cubic([0, top], [half * 0.64, top], [half * 0.92, GROUND - tall * 0.66], shoulder, i / upper),
    );
  const lower = tufts - upper;
  for (let i = 1; i <= lower; i += 1)
    right.push(
      cubic(
        shoulder,
        [half * 1.07, GROUND - tall * 0.08],
        [half * 0.74, GROUND],
        [0, GROUND],
        i / lower,
      ),
    );
  const left = right.slice(1, -1).map(([x, y]): Point => [-x, y]);
  left.reverse();
  const ring = [...right, ...left];
  const at = ([x, y]: Point): string => \`\${(160 + x).toFixed(1)} \${y.toFixed(1)}\`;
  const parts = [\`M\${at(ring[0] ?? [0, top])}\`];
  for (let i = 0; i < ring.length; i += 1) {
    const from = ring[i] ?? [0, top];
    const to = ring[(i + 1) % ring.length] ?? [0, top];
    const mid: Point = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2];
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const length = Math.hypot(dx, dy) || 1;
    const grounded = mid[1] > GROUND - 16;
    const reach = grounded ? 1.5 : 4.5 + ((i * 7) % 5);
    const droop = grounded ? 0 : 4;
    const tip: Point = [mid[0] + (dy / length) * reach, mid[1] - (dx / length) * reach + droop];
    const swell: Point = [
      from[0] + dx * 0.24 + (dy / length) * reach * 0.8,
      from[1] + dy * 0.24 - (dx / length) * reach * 0.8,
    ];
    const tuck: Point = [
      from[0] + dx * 0.76 + (dy / length) * reach * 0.8,
      from[1] + dy * 0.76 - (dx / length) * reach * 0.8,
    ];
    parts.push(\`Q\${at(swell)} \${at(tip)}Q\${at(tuck)} \${at(to)}\`);
  }
  return \`\${parts.join('')}Z\`;
}

export const scatter = (count: number): readonly { x: number; y: number; r: number; a: number }[] =>
  Array.from({ length: count }, (_, i) => {
    const wave = Math.sin(i * 12.9898) * 43758.5453;
    const other = Math.sin(i * 78.233 + 4.1) * 24634.6345;
    return {
      x: wave - Math.floor(wave),
      y: other - Math.floor(other),
      r: 0.5 + ((i * 37) % 11) / 11,
      a: (i * 137.5) % 360,
    };
  });
`;export{e as default};