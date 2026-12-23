var e=`import { fruits, GLASS, JAR, pulps, type Fruit, type Pour } from './data';

export const totalOf = (pour: Pour): number =>
  fruits.reduce((sum, fruit) => sum + (pour[fruit] || 0), 0);

type Rgb = readonly [number, number, number];

const channel = (hex: string, at: number): number => {
  const value = parseInt(hex.slice(1 + at * 2, 3 + at * 2), 16) / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};

const linear = (hex: string): Rgb => [channel(hex, 0), channel(hex, 1), channel(hex, 2)];

const encode = (value: number): string => {
  const curved = value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055;
  return Math.round(Math.min(1, Math.max(0, curved)) * 255)
    .toString(16)
    .padStart(2, '0');
};

export const fade = (from: string, to: string, t: number): string => {
  const a = linear(from);
  const b = linear(to);
  return \`#\${[0, 1, 2].map((at) => encode((a[at] ?? 0) * (1 - t) + (b[at] ?? 0) * t)).join('')}\`;
};

export function mixOf(pour: Pour): string {
  const total = totalOf(pour);
  if (total <= 0) return pulps.oat.colour;
  const parts = fruits.map((fruit) => ({
    share: (pour[fruit] || 0) / total,
    light: linear(pulps[fruit].colour),
  }));
  const mixed = [0, 1, 2].map((at) => {
    const added = parts.reduce((sum, { share, light }) => sum + share * (light[at] ?? 0), 0);
    const absorbed = parts.reduce(
      (product, { share, light }) => product * Math.max(0.0005, light[at] ?? 0) ** share,
      1,
    );
    return encode(added * 0.25 + absorbed * 0.75);
  });
  return \`#\${mixed.join('')}\`;
}

export interface Drink {
  readonly total: number;
  readonly glasses: number;
  readonly kcal: number;
  readonly mix: string;
}

export const drinkOf = (pour: Pour): Drink => {
  const total = totalOf(pour);
  return {
    total,
    glasses: Math.min(4, Math.ceil(total / GLASS)),
    kcal: Math.round(
      fruits.reduce((sum, fruit) => sum + (pour[fruit] || 0) * pulps[fruit].kcal, 0),
    ),
    mix: mixOf(pour),
  };
};

export const roomCheck = (amount: number, others: number): string | undefined =>
  amount + others > JAR
    ? \`The jar holds \${JAR} ml. Take out \${amount + others - JAR} ml.\`
    : undefined;

export const TOP = 82;
export const FLOOR = 372;
export const MOUTH: readonly [number, number] = [80, 320];
export const BASE: readonly [number, number] = [108, 292];

export interface Band {
  readonly fruit: Fruit;
  readonly top: number;
  readonly bottom: number;
}

export function bandsOf(pour: Pour): readonly Band[] {
  const total = totalOf(pour);
  const scale = (FLOOR - TOP) / Math.max(JAR, total);
  let bottom = FLOOR;
  return fruits.map((fruit) => {
    const top = bottom - (pour[fruit] || 0) * scale;
    const band = { fruit, top, bottom };
    bottom = top;
    return band;
  });
}

export const TAG = 66;

export function tagTops(pour: Pour): Readonly<Record<Fruit, number>> {
  const wanted = bandsOf(pour).map((band) => (band.top + band.bottom) / 2);
  for (let round = 0; round < 24; round += 1) {
    for (let i = 1; i < wanted.length; i += 1) {
      const low = wanted[i - 1] ?? 0;
      const high = wanted[i] ?? 0;
      const lack = TAG - (low - high);
      if (lack > 0) {
        wanted[i - 1] = low + lack / 2;
        wanted[i] = high - lack / 2;
      }
    }
    const floor = (wanted[0] ?? 0) - (FLOOR + 6);
    if (floor > 0) for (const [i, at] of wanted.entries()) wanted[i] = at - floor;
  }
  const [berry = 0, mango = 0, kiwi = 0, oat = 0] = wanted;
  return { berry, mango, kiwi, oat };
}

export const serveBlend = (value: Pour & { readonly name: string }) => ({
  name: value.name.trim(),
  ...drinkOf(value),
});
`;export{e as default};