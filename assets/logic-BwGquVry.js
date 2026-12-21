var e=`import { hueNames, lightShifts, satShifts, type Harmony, type Mood, type Swatch } from './data';

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

export const normaliseHex = (value: string): string | null => {
  const raw = value.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(raw)) {
    return \`#\${raw
      .split('')
      .map((character) => character + character)
      .join('')}\`.toLowerCase();
  }
  if (/^[0-9a-fA-F]{6}$/.test(raw)) return \`#\${raw.toLowerCase()}\`;
  return null;
};

const parseRgb = (hex: string): [number, number, number] => [
  Number.parseInt(hex.slice(1, 3), 16),
  Number.parseInt(hex.slice(3, 5), 16),
  Number.parseInt(hex.slice(5, 7), 16),
];

const rgbToHsl = (red: number, green: number, blue: number): [number, number, number] => {
  const r = red / 255;
  const g = green / 255;
  const b = blue / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lightness = (max + min) / 2;
  let hue = 0;
  let saturation = 0;
  if (max !== min) {
    const delta = max - min;
    saturation = lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);
    if (max === r) hue = (g - b) / delta + (g < b ? 6 : 0);
    else if (max === g) hue = (b - r) / delta + 2;
    else hue = (r - g) / delta + 4;
    hue *= 60;
  }
  return [hue, saturation * 100, lightness * 100];
};

const hslToHex = (hue: number, saturation: number, lightness: number): string => {
  const h = ((hue % 360) + 360) % 360;
  const s = clamp(saturation, 0, 100) / 100;
  const l = clamp(lightness, 0, 100) / 100;
  const chroma = (1 - Math.abs(2 * l - 1)) * s;
  const section = h / 60;
  const x = chroma * (1 - Math.abs((section % 2) - 1));
  let r = 0;
  let g = 0;
  let b = 0;
  if (section < 1) {
    r = chroma;
    g = x;
  } else if (section < 2) {
    r = x;
    g = chroma;
  } else if (section < 3) {
    g = chroma;
    b = x;
  } else if (section < 4) {
    g = x;
    b = chroma;
  } else if (section < 5) {
    r = x;
    b = chroma;
  } else {
    r = chroma;
    b = x;
  }
  const match = l - chroma / 2;
  const channel = (value: number): string =>
    Math.round((value + match) * 255)
      .toString(16)
      .padStart(2, '0');
  return \`#\${channel(r)}\${channel(g)}\${channel(b)}\`;
};

const luminance = (hex: string): number => {
  const [red, green, blue] = parseRgb(hex);
  const linear = (value: number): number => {
    const c = value / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue);
};

const contrastRatio = (first: string, second: string): string => {
  const a = luminance(first);
  const b = luminance(second);
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  return \`\${ratio.toFixed(1)}:1\`;
};

const swatchName = (hue: number, saturation: number, lightness: number): string => {
  if (lightness >= 90) return 'Chalk';
  if (lightness <= 16) return 'Ink';
  if (saturation <= 14) return 'Stone';
  const index = Math.floor((((hue % 360) + 360) % 360) / 30) % hueNames.length;
  return hueNames[index]!;
};

const buildSwatch = (hue: number, saturation: number, lightness: number): Swatch => {
  const hex = hslToHex(hue, saturation, lightness);
  const ink = luminance(hex) > 0.179 ? '#000000' : '#ffffff';
  return {
    hex,
    ink,
    name: swatchName(hue, saturation, lightness),
    contrast: contrastRatio(hex, ink),
  };
};

export const buildPalette = (
  seedHex: string,
  harmony: Harmony,
  mood: Mood,
  anchor: boolean,
): Swatch[] => {
  const [red, green, blue] = parseRgb(seedHex);
  const [hue, saturation, lightness] = rgbToHsl(red, green, blue);
  const colors = harmony.offsets.map((offset, index) =>
    buildSwatch(
      hue + offset,
      saturation + mood.saturation + satShifts[index]!,
      lightness + mood.lightness + lightShifts[index]!,
    ),
  );
  if (anchor) {
    colors[4] = buildSwatch(hue + 8, 11 + mood.saturation * 0.25, 84 + mood.lightness * 0.18);
  }
  return colors;
};

export const paletteCode = (seedHex: string, harmony: Harmony, mood: Mood): string =>
  \`PLT-\${seedHex.slice(1).toUpperCase()}-\${harmony.id.slice(0, 3).toUpperCase()}\${mood.id.slice(0, 2).toUpperCase()}\`;
`;export{e as default};