var e=`import { FILM } from './data';

type Light = { readonly cool: number; readonly warm: number; readonly drift: number };
type Brush = CanvasRenderingContext2D;

const LOOP = 18;
export const STILL = 3.9;
const SERIF =
  '"Iowan Old Style", "Palatino Linotype", Palatino, "Noto Serif Display", Georgia, serif';

const noise = (index: number): number => {
  const wave = Math.sin(index * 127.1 + 11.7) * 43758.5453;
  return wave - Math.floor(wave);
};
const clamp = (value: number): number => Math.min(1, Math.max(0, value));
const ease = (value: number): number => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};
const windowed = (t: number, start: number, end: number, fade: number): number =>
  Math.min(ease((t - start) / fade), ease((end - t) / fade));

const STARS = Array.from({ length: 150 }, (_, i) => ({
  x: noise(i),
  y: noise(i + 300) * 0.8,
  size: 0.4 + noise(i + 600) ** 4 * 1.7,
  phase: noise(i + 900) * 6.28,
}));
const SPARKS = Array.from({ length: 90 }, (_, i) => ({
  along: noise(i + 40),
  spread: noise(i + 1400) * 2 - 1,
  size: 0.4 + noise(i + 1700) * 1.5,
  speed: 0.12 + noise(i + 2000) * 0.25,
}));

function sky(c: Brush, w: number, h: number, t: number, top: string, middle: string, low: string) {
  const wash = c.createLinearGradient(0, 0, 0, h);
  wash.addColorStop(0, top);
  wash.addColorStop(0.55, middle);
  wash.addColorStop(1, low);
  c.fillStyle = wash;
  c.fillRect(0, 0, w, h);
  c.fillStyle = '#eaf6ff';
  for (const star of STARS) {
    c.globalAlpha = 0.45 + 0.4 * Math.sin(t * 1.3 + star.phase);
    c.beginPath();
    c.arc(((star.x + t * 0.002) % 1) * w, star.y * h, (star.size * h) / 300, 0, 7);
    c.fill();
  }
  c.globalAlpha = 1;
}

function glow(c: Brush, x: number, y: number, r: number, stops: readonly [number, string][]) {
  const light = c.createRadialGradient(x, y, 0, x, y, r);
  for (const [at, color] of stops) light.addColorStop(at, color);
  c.fillStyle = light;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}

function comet(
  c: Brush,
  x: number,
  y: number,
  size: number,
  angle: number,
  t: number,
  length: number,
) {
  c.save();
  c.globalCompositeOperation = 'lighter';
  c.translate(x, y);
  c.rotate(angle);
  for (const [reach, width, color, bend] of [
    [length, 5, '70,140,255', -0.035],
    [length * 0.92, 3, '120,220,235', 0.025],
    [length * 0.74, 3.4, '255,170,92', 0.1],
    [length * 0.5, 0.9, '255,244,214', 0.03],
  ] as const) {
    const tail = c.createLinearGradient(0, 0, reach, 0);
    tail.addColorStop(0, \`rgba(\${color},.62)\`);
    tail.addColorStop(0.25, \`rgba(\${color},.3)\`);
    tail.addColorStop(1, \`rgba(\${color},0)\`);
    c.fillStyle = tail;
    c.beginPath();
    c.moveTo(-size * 0.3, -size * 0.6);
    c.quadraticCurveTo(reach * 0.4, reach * bend - size, reach, reach * bend - size * width);
    c.lineTo(reach, reach * bend + size * width);
    c.quadraticCurveTo(reach * 0.4, reach * bend + size, -size * 0.3, size * 0.6);
    c.fill();
  }
  for (const spark of SPARKS) {
    const along = (spark.along + t * spark.speed) % 1;
    c.globalAlpha = (1 - along) ** 1.6 * 0.9;
    c.fillStyle = spark.spread > 0 ? '#ffd9a0' : '#bfe9ff';
    const wobble = Math.sin(t * 2 + spark.along * 30) * size * 0.2;
    c.beginPath();
    c.arc(
      along * length,
      spark.spread * size * (0.6 + along * 2.6) + wobble + along * along * length * 0.05,
      spark.size * size * 0.09,
      0,
      7,
    );
    c.fill();
  }
  c.globalAlpha = 1;
  glow(c, 0, 0, size * 5, [
    [0, 'rgba(190,232,255,.75)'],
    [0.2, 'rgba(110,190,255,.34)'],
    [1, 'rgba(60,110,255,0)'],
  ]);
  glow(c, 0, 0, size * 1.5, [
    [0, 'rgba(255,255,255,1)'],
    [0.35, 'rgba(255,248,226,.95)'],
    [1, 'rgba(255,196,120,0)'],
  ]);
  c.restore();
}

type Bark = {
  readonly dark: readonly [number, number, number];
  readonly leaf: readonly [number, number, number];
  readonly rim: readonly [number, number, number];
};

const SPRITE = 320;
const sprites = new Map<string, HTMLCanvasElement>();

const tint = (bark: Bark, light: number): string => {
  const [from, to, mix] =
    light < 0.62
      ? [bark.dark, bark.leaf, light / 0.62]
      : [bark.leaf, bark.rim, (light - 0.62) / 0.38];
  return \`rgb(\${from.map((part, i) => Math.round(part + ((to[i] ?? part) - part) * mix)).join()})\`;
};

function growTree(c: Brush, seed: number, bark: Bark) {
  const root = SPRITE / 2;
  const ground = SPRITE * 0.98;
  c.strokeStyle = tint(bark, 0);
  c.lineCap = 'round';
  const limb = (x: number, y: number, bend: number, width: number): void => {
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(root + (x - root) * 0.08, ground - SPRITE * 0.12);
    c.quadraticCurveTo(root + bend, ground - SPRITE * 0.3, x, y);
    c.stroke();
  };
  c.lineWidth = SPRITE * 0.06;
  c.beginPath();
  c.moveTo(root - 4, ground);
  c.quadraticCurveTo(root + 9, ground - SPRITE * 0.18, root, ground - SPRITE * 0.42);
  c.stroke();
  const clumps = Array.from({ length: 17 }, (_, i) => {
    const angle = noise(seed * 31 + i) * Math.PI * 2;
    const reach = Math.sqrt(noise(seed * 57 + i));
    return {
      x: root + Math.cos(angle) * reach * SPRITE * (0.29 + noise(seed * 5 + i) * 0.08),
      y: SPRITE * 0.38 + Math.sin(angle) * reach * SPRITE * 0.23,
      r: SPRITE * (0.075 + noise(seed * 91 + i) * 0.055),
    };
  }).sort((a, b) => a.y - b.y);
  clumps
    .filter((_, i) => i % 3 === 0)
    .forEach((clump) => limb(clump.x, clump.y, (clump.x - root) * 0.2, SPRITE * 0.018));
  clumps.forEach((clump, i) => {
    for (let n = 0; n < 92; n++) {
      const angle = noise(seed * 13 + i * 101 + n) * Math.PI * 2;
      const reach = Math.sqrt(noise(seed * 17 + i * 211 + n)) * 1.12;
      const dx = Math.cos(angle) * reach;
      const dy = Math.sin(angle) * reach;
      const facing = (dx * 0.62 - dy * 0.78) * 0.5;
      const crown = (clump.x - root) / SPRITE - (clump.y / SPRITE - 0.38);
      const light = clamp(0.3 + facing * 0.62 + crown * 0.75 + noise(n + i * 7) * 0.16 - 0.08);
      c.fillStyle = tint(bark, light);
      c.beginPath();
      c.ellipse(
        clump.x + dx * clump.r,
        clump.y + dy * clump.r,
        SPRITE * (0.01 + noise(n * 3 + i) * 0.009),
        SPRITE * 0.0075,
        noise(n * 5 + i) * 3.1,
        0,
        7,
      );
      c.fill();
    }
  });
}

function appleTree(
  c: Brush,
  x: number,
  y: number,
  size: number,
  variant: number,
  name: string,
  bark: Bark,
) {
  const key = \`\${name}\${variant}\`;
  let sprite = sprites.get(key);
  if (sprite === undefined) {
    sprite = document.createElement('canvas');
    sprite.width = SPRITE;
    sprite.height = SPRITE;
    const brush = sprite.getContext('2d');
    if (brush !== null) growTree(brush, variant + 3, bark);
    sprites.set(key, sprite);
  }
  const width = size * 1.5;
  c.drawImage(sprite, x - width / 2, y - width * 0.96, width, width);
}

const ridge = (x: number, layer: number): number =>
  Math.sin(x * (2.1 + layer) + layer * 2.4) * 0.05 + Math.sin(x * (5.3 - layer) + layer) * 0.018;

type Tone = {
  readonly base: number;
  readonly fill: string;
  readonly bark: Bark;
  readonly trees: number;
  readonly size: number;
  readonly pace: number;
};

function hills(c: Brush, w: number, h: number, t: number) {
  const tones: readonly Tone[] = [
    {
      base: 0.7,
      fill: '#173a5c',
      bark: { dark: [21, 52, 82], leaf: [35, 84, 116], rim: [112, 176, 204] },
      trees: 26,
      size: 0.055,
      pace: 0.003,
    },
    {
      base: 0.79,
      fill: '#0f2742',
      bark: { dark: [11, 30, 52], leaf: [26, 66, 94], rim: [126, 205, 232] },
      trees: 17,
      size: 0.1,
      pace: 0.007,
    },
    {
      base: 0.91,
      fill: '#070f1f',
      bark: { dark: [5, 11, 24], leaf: [16, 38, 58], rim: [255, 206, 148] },
      trees: 10,
      size: 0.19,
      pace: 0.014,
    },
  ];
  tones.forEach((tone, layer) => {
    const shift = t * tone.pace;
    const level = (x: number): number => (tone.base + ridge(x + shift, layer)) * h;
    for (let i = 0; i <= tone.trees; i++) {
      const at = (i + 0.35 * noise(i + layer * 50)) / tone.trees;
      const local = ((((at - shift) % 1.1) + 1.1) % 1.1) - 0.05;
      const size = tone.size * h * (0.85 + noise(i + layer * 80) * 0.4);
      appleTree(c, local * w, level(local) + size * 0.06, size, i % 4, tone.fill, tone.bark);
    }
    c.fillStyle = tone.fill;
    c.beginPath();
    c.moveTo(0, h);
    for (let x = 0; x <= 1.001; x += 0.04) c.lineTo(x * w, level(x));
    c.lineTo(w, h);
    c.fill();
  });
}

function caption(c: Brush, text: string, x: number, y: number, size: number, gap: number) {
  c.font = \`500 \${size}px \${SERIF}\`;
  c.textBaseline = 'middle';
  const widths = [...text].map((letter) => c.measureText(letter).width + gap);
  let cursor = x - (widths.reduce((sum, width) => sum + width, 0) - gap) / 2;
  [...text].forEach((letter, i) => {
    c.fillText(letter, cursor, y);
    cursor += widths[i] ?? 0;
  });
}

function overture(c: Brush, w: number, h: number, t: number) {
  sky(c, w, h, t, '#040b20', '#123a63', '#c9713f');
  const run = t / 7.4;
  const x = (0.62 - run * 0.42) * w;
  const y = (0.12 + run * 0.4) * h;
  glow(c, x, h * 0.72, h * 0.8, [
    [0, 'rgba(255,190,120,.4)'],
    [1, 'rgba(255,150,80,0)'],
  ]);
  comet(c, x, y, h * 0.043, -0.42, t, w * 0.72);
  hills(c, w, h, t);
  c.globalAlpha = ease((t - 1.2) / 1.6);
  c.fillStyle = '#fff3dc';
  caption(c, FILM.toUpperCase(), w / 2, h * 0.845, h * 0.105, h * 0.036);
  c.globalAlpha *= 0.78;
  caption(c, 'A film by Ilse Marrow', w / 2, h * 0.937, h * 0.042, h * 0.006);
  c.globalAlpha = 1;
}

function flyby(c: Brush, w: number, h: number, t: number) {
  sky(c, w, h, t * 6, '#02040d', '#0a1c3d', '#163b63');
  const push = t / 5;
  glow(c, w * 0.86, h * 1.25, h * 0.95, [
    [0, '#2f86a8'],
    [0.7, '#123c5c'],
    [0.72, 'rgba(120,220,255,.35)'],
    [0.8, 'rgba(40,120,200,0)'],
  ]);
  comet(
    c,
    w * (0.24 + push * 0.12),
    h * (0.6 - push * 0.1) + Math.sin(t * 9) * h * 0.004,
    h * (0.12 + push * 0.05),
    -0.2,
    t * 2.4,
    w * 0.95,
  );
}

function harvest(c: Brush, w: number, h: number, t: number) {
  sky(c, w, h, t, '#170a22', '#7a2f35', '#f3a14f');
  comet(c, w * (0.8 - t * 0.012), h * (0.2 + t * 0.012), h * 0.022, -0.5, t, w * 0.3);
  glow(c, w * 0.3, h * 0.86, h * 0.9, [
    [0, 'rgba(255,222,150,.72)'],
    [1, 'rgba(255,170,90,0)'],
  ]);
  c.fillStyle = '#1b0b14';
  c.beginPath();
  c.moveTo(0, h);
  c.lineTo(0, h * 0.86);
  c.quadraticCurveTo(w * 0.3, h * 0.74, w * 0.62, h * 0.87);
  c.quadraticCurveTo(w * 0.8, h * 0.93, w, h * 0.88);
  c.lineTo(w, h);
  c.fill();
  appleTree(c, w * 0.3, h * 0.83, h * 0.58, 4, 'harvest', {
    dark: [22, 8, 18],
    leaf: [92, 42, 38],
    rim: [255, 190, 112],
  });
  for (let i = 0; i < 13; i++) {
    const x = w * 0.3 + (noise(i + 70) * 2 - 1) * h * 0.27;
    const y = h * (0.28 + noise(i + 170) * 0.28);
    const pulse = 0.65 + 0.35 * Math.sin(t * 2 + i);
    glow(c, x, y, h * 0.05, [
      [0, \`rgba(255,120,70,\${pulse})\`],
      [0.28, \`rgba(255,90,60,\${pulse})\`],
      [0.34, 'rgba(255,140,70,.25)'],
      [1, 'rgba(255,140,70,0)'],
    ]);
  }
  c.fillStyle = '#fff0d2';
  c.globalAlpha = ease((t - 0.8) / 1.2);
  caption(c, 'Look up.', w * 0.67, h * 0.5, h * 0.15, h * 0.008);
  c.globalAlpha = 1;
}

const SHOTS = [
  { start: 0, end: 7.4, play: overture, cool: 0.8, warm: 0.4 },
  { start: 7.4, end: 12.2, play: flyby, cool: 1, warm: 0.12 },
  { start: 12.2, end: LOOP, play: harvest, cool: 0.12, warm: 1 },
] as const;

export function drawTrailer(c: Brush, w: number, h: number, clock: number): Light {
  const t = clock % LOOP;
  const shot = SHOTS.find((entry) => t >= entry.start && t < entry.end) ?? SHOTS[0];
  const local = t - shot.start;
  c.clearRect(0, 0, w, h);
  shot.play(c, w, h, local);
  const level = windowed(t, shot.start, shot.end, 0.7);
  c.fillStyle = \`rgba(2,3,9,\${1 - level})\`;
  c.fillRect(0, 0, w, h);
  const flicker = 0.96 + Math.sin(t * 7.3) * 0.02 + Math.sin(t * 12.1) * 0.02;
  return {
    cool: shot.cool * level * flicker,
    warm: shot.warm * level * flicker,
    drift: shot.start === 0 ? 0.35 - local * 0.09 : 0,
  };
}

export function playTrailer(
  canvas: HTMLCanvasElement,
  onLight: (light: Light) => void,
): (() => void) | undefined {
  if (typeof IntersectionObserver === 'undefined') return undefined;
  const brush = canvas.getContext('2d');
  if (brush === null) return undefined;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  let clock = STILL;
  let last = 0;
  let frame = 0;
  let seen = true;
  const paint = (): void => onLight(drawTrailer(brush, canvas.width, canvas.height, clock));
  const tick = (now: number): void => {
    clock += Math.min(0.05, (now - last) / 1000);
    last = now;
    paint();
    frame = requestAnimationFrame(tick);
  };
  const sync = (): void => {
    cancelAnimationFrame(frame);
    if (calm.matches) {
      clock = STILL;
      paint();
    } else if (seen && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };
  const observer = new IntersectionObserver(([entry]) => {
    seen = entry?.isIntersecting ?? true;
    sync();
  });
  observer.observe(canvas);
  document.addEventListener('visibilitychange', sync);
  calm.addEventListener('change', sync);
  paint();
  sync();
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    document.removeEventListener('visibilitychange', sync);
    calm.removeEventListener('change', sync);
  };
}
`;export{e as default};