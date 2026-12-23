var e=`import { fruits, GLASS, JAR, pulps, type Fruit, type Pour } from './data';
import { BASE, bandsOf, drinkOf, fade, FLOOR, MOUTH, TOP, type Drink } from './logic';

export const prefersStill = (): boolean =>
  typeof matchMedia !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches;

export type Slot =
  | 'blender'
  | 'glasses'
  | 'jar'
  | 'lid'
  | 'mixed'
  | 'mixedShine'
  | 'swirl'
  | 'stream'
  | 'blade'
  | 'solids';

export type Phase = 'layers' | 'spinning' | 'pouring' | 'poured';

export interface Bit {
  readonly fruit: Fruit;
  readonly x: number;
  readonly y: number;
  readonly turn: number;
  readonly size: number;
}

const wave = (i: number, salt: number): number => {
  const n = Math.sin(i * 12.9898 + salt) * 43758.5453;
  return n - Math.floor(n);
};

export const bits: readonly Bit[] = fruits.flatMap((fruit, layer) =>
  Array.from({ length: 6 }, (_, i) => ({
    fruit,
    x: 116 + ((i * 34 + layer * 17) % 178),
    y: 0.24 + wave(i + layer * 7, 3) * 0.52,
    turn: wave(i + layer * 5, 9) * 360,
    size: 0.78 + wave(i + layer * 3, 5) * 0.4,
  })),
);

export interface Mixer {
  readonly attach: (slot: Slot, element: Element) => void;
  readonly layer: (fruit: Fruit, part: 'body' | 'skin', element: Element) => void;
  readonly bit: (index: number, element: Element) => void;
  readonly glass: (index: number, element: Element) => void;
  readonly setter: (fruit: Fruit, set: (amount: number) => void) => void;
  readonly nudge: (fruit: Fruit, amount: number) => void;
  readonly fill: (pour: Pour) => void;
  readonly blend: () => void;
  readonly rest: (resting: boolean) => void;
  readonly stop: () => void;
}

const SPIN = 2.3;
const LIFT = 0.65;
const FILL = 0.72;
const HOP = 0.24;
const RETURN = 0.7;
export const SPOUT: readonly [number, number] = [326, 66];
export const GLASS_STEP = 104;
export const GLASS_TOP = 40;
export const GLASS_FLOOR = 196;

const smooth = (t: number): number => {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
};

type Point = readonly [number, number];

const inner: readonly Point[] = [
  [MOUTH[0], TOP],
  [MOUTH[1], TOP],
  [BASE[1], FLOOR],
  [BASE[0], FLOOR],
];

const areaBelow = (shape: readonly Point[], level: number): number => {
  const kept: Point[] = [];
  for (const [index, from] of shape.entries()) {
    const to = shape[(index + 1) % shape.length] ?? from;
    if (from[1] >= level) kept.push(from);
    if (from[1] >= level !== to[1] >= level) {
      const t = (level - from[1]) / (to[1] - from[1]);
      kept.push([from[0] + (to[0] - from[0]) * t, level]);
    }
  }
  return Math.abs(
    kept.reduce((sum, [x, y], index) => {
      const [nextX, nextY] = kept[(index + 1) % kept.length] ?? [x, y];
      return sum + x * nextY - nextX * y;
    }, 0) / 2,
  );
};

const FULL = areaBelow(inner, TOP);

export const levelAt = (area: number, tilt: number): number => {
  const rad = (tilt * Math.PI) / 180;
  const turned = inner.map(([x, y]): Point => [
    SPOUT[0] + (x - SPOUT[0]) * Math.cos(rad) - (y - SPOUT[1]) * Math.sin(rad),
    SPOUT[1] + (x - SPOUT[0]) * Math.sin(rad) + (y - SPOUT[1]) * Math.cos(rad),
  ]);
  let high = Math.min(...turned.map(([, y]) => y));
  let low = Math.max(...turned.map(([, y]) => y));
  for (let step = 0; step < 14; step += 1) {
    const middle = (high + low) / 2;
    if (areaBelow(turned, middle) > area) high = middle;
    else low = middle;
  }
  return (high + low) / 2;
};

export function createMixer(report: (phase: Phase) => void): Mixer {
  const parts = new Map<Slot, Element>();
  const layers = new Map<string, Element>();
  const bitParts: Element[] = [];
  const glassParts: Element[] = [];
  const setters = new Map<Fruit, (amount: number) => void>();
  let pour: Pour = { berry: 0, mango: 0, kiwi: 0, oat: 0 };
  let drink: Drink = drinkOf(pour);
  const shown: Record<Fruit, number> = { berry: 0, mango: 0, kiwi: 0, oat: 0 };
  const speed: Record<Fruit, number> = { berry: 0, mango: 0, kiwi: 0, oat: 0 };
  let phase: Phase = 'layers';
  let since = 0;
  let clock = 1;
  let slosh = 0;
  let frame = 0;
  let last = 0;
  let resting = false;
  let started = false;

  const put = (slot: Slot, name: string, value: string): void =>
    parts.get(slot)?.setAttribute(name, value);
  const show = (slot: Slot, on: boolean): void => put(slot, 'opacity', on ? '1' : '0');

  const surface = (y: number, seed: number, swing: number, funnel: number): string => {
    const points: string[] = [];
    for (let x = 60; x <= 340; x += 20) {
      const dip = funnel * Math.exp(-(((x - 200) / 58) ** 2)) - funnel * 0.24;
      const ripple =
        Math.sin(x * 0.041 + clock * 2.1 + seed * 1.7) * swing +
        Math.sin(x * 0.083 - clock * 3.1 + seed) * swing * 0.4;
      points.push(\`\${x} \${(y + ripple + dip).toFixed(1)}\`);
    }
    return points.join('L');
  };

  const reversed = (line: string): string =>
    line.split('L').reduceRight((path, point) => \`\${path}L\${point}\`);

  const paintLayers = (churn: number): void => {
    const bands = bandsOf(shown);
    let below = \`60 420L340 420\`;
    let blank = true;
    for (const [index, band] of bands.entries()) {
      const swing = 1.7 + slosh * 5 + churn * 13 * (1 - churn * 0.6);
      const line = surface(band.top, index, swing, churn * (index === bands.length - 1 ? 92 : 60));
      const pulp = pulps[band.fruit];
      const body = layers.get(\`\${band.fruit}body\`);
      const skin = layers.get(\`\${band.fruit}skin\`);
      const empty = band.bottom - band.top < 0.6;
      body?.setAttribute('d', \`M\${line}L\${blank ? '340 420L60 420' : reversed(below)}Z\`);
      body?.setAttribute('fill', fade(pulp.colour, drink.mix, smooth(churn * 1.15 - 0.1)));
      body?.setAttribute('opacity', empty ? '0' : '1');
      skin?.setAttribute('d', \`M\${line}\`);
      skin?.setAttribute(
        'stroke',
        fade(pulp.glow, fade(drink.mix, '#ffffff', 0.35), smooth(churn)),
      );
      skin?.setAttribute('opacity', empty ? '0' : String(1 - churn * 0.5));
      if (!empty) {
        below = line;
        blank = false;
      }
    }
    const swirl = parts.get('swirl');
    swirl?.setAttribute('opacity', String(Math.sin(Math.min(1, churn * 1.04) * Math.PI) * 0.9));
    if (churn > 0 && swirl !== undefined)
      for (const [index, line] of Array.from(swirl.children).entries()) {
        const top = bands[3]?.top ?? TOP;
        const y = top + 26 + ((FLOOR - top) * index) / 7;
        const wide = 104 - index * 7;
        line.setAttribute('d', \`M\${200 - wide} \${y - 12}Q200 \${y + 44} \${200 + wide} \${y - 12}\`);
        line.setAttribute('stroke-dashoffset', String(-clock * (520 + index * 40)));
      }
    for (const [index, element] of bitParts.entries()) {
      const bit = bits[index];
      if (bit === undefined) continue;
      const band = bands[fruits.indexOf(bit.fruit)];
      if (band === undefined) continue;
      const tall = band.bottom - band.top;
      const spinning = clock * 11 + index;
      const calmX = bit.x + Math.sin(clock * 0.7 + index) * 3;
      const calmY = band.top + tall * bit.y + Math.sin(clock * 1.1 + index * 2) * 2.4;
      const whirlX = 200 + Math.cos(spinning) * (34 + (index % 5) * 14);
      const whirlY = band.top + tall * bit.y + Math.sin(spinning) * 16;
      const pull = smooth(churn * 3);
      const x = calmX + (whirlX - calmX) * pull;
      const y = calmY + (whirlY - calmY) * pull;
      const fits = Math.min(1, Math.max(0, (tall - 5) / 24));
      const size = bit.size * fits * Math.max(0, 1 - churn * 1.35);
      element.setAttribute(
        'transform',
        \`translate(\${x.toFixed(1)} \${y.toFixed(1)}) rotate(\${(bit.turn + Math.sin(clock * 0.6 + index) * 8 + pull * clock * 300).toFixed(1)}) scale(\${size.toFixed(3)})\`,
      );
    }
  };

  const setGlass = (index: number, share: number): void => {
    const level = GLASS_FLOOR - (GLASS_FLOOR - GLASS_TOP - 14) * share;
    const element = glassParts[index];
    element?.setAttribute('transform', \`translate(0 \${level.toFixed(1)})\`);
    element?.setAttribute('opacity', share > 0.004 ? '1' : '0');
  };

  const shareOf = (index: number): number =>
    Math.min(1, Math.max(0, (drink.total - index * GLASS) / GLASS));

  const glassSpot = (index: number): { x: number; y: number; floor: number } => {
    const blender = parts.get('blender')?.getBoundingClientRect();
    const tray = parts.get('glasses')?.getBoundingClientRect();
    if (blender === undefined || tray === undefined || blender.width === 0)
      return { x: 420 + index * GLASS_STEP, y: 330, floor: 480 };
    const unit = 400 / blender.width;
    const step = tray.width / 430;
    return {
      x: (tray.left - blender.left + (58 + index * GLASS_STEP) * step) * unit,
      y: (tray.top - blender.top + GLASS_TOP * step) * unit,
      floor: (tray.top - blender.top + GLASS_FLOOR * step) * unit,
    };
  };

  const holdJar = (x: number, y: number, tilt: number): void => {
    const turned = tilt === 0 ? '' : \` rotate(\${tilt.toFixed(2)} \${SPOUT[0]} \${SPOUT[1]})\`;
    put('jar', 'transform', \`translate(\${x.toFixed(1)} \${y.toFixed(1)})\${turned}\`);
  };

  const paintMixed = (left: number, tilt: number): void => {
    const level = levelAt(Math.min(1, drink.total / JAR) * left * FULL, tilt);
    const line = surface(0, 2, 2.4 + slosh * 4, 0)
      .split('L')
      .map((pair) => {
        const [x = 0, y = 0] = pair.split(' ').map(Number);
        return \`\${(x - 200) * 3.4} \${y}\`;
      })
      .join('L');
    const pivot = \`rotate(\${(-tilt).toFixed(2)} \${SPOUT[0]} \${SPOUT[1]}) translate(200 \${level.toFixed(1)})\`;
    put('mixed', 'd', \`M\${line}L700 700L-700 700Z\`);
    put('mixed', 'transform', pivot);
    put('mixed', 'fill', drink.mix);
    put('mixedShine', 'd', \`M\${line}\`);
    put('mixedShine', 'transform', pivot);
    put('mixedShine', 'stroke', fade(drink.mix, '#ffffff', 0.42));
  };

  const go = (next: Phase): void => {
    phase = next;
    since = 0;
    report(next);
  };

  const reveal = (): void => {
    const layered = phase === 'layers' || phase === 'spinning';
    show('solids', layered);
    show('mixed', phase === 'pouring');
    show('mixedShine', phase === 'pouring');
  };

  const paintPour = (): void => {
    const count = Math.max(1, drink.glasses);
    const gone = LIFT + count * (FILL + HOP);
    const stream = parts.get('stream');
    if (since >= gone + RETURN) {
      holdJar(0, 0, 0);
      stream?.setAttribute('opacity', '0');
      for (let i = 0; i < 4; i += 1) setGlass(i, shareOf(i));
      go('poured');
      reveal();
      return;
    }
    const working = Math.max(0, Math.min(count * (FILL + HOP) - 0.001, since - LIFT));
    const at = Math.min(count - 1, Math.floor(working / (FILL + HOP)));
    const inside = (working - at * (FILL + HOP)) / FILL;
    const here = glassSpot(at);
    const next = glassSpot(Math.min(count - 1, at + 1));
    const hop = smooth((inside * FILL - FILL) / HOP);
    const lift = smooth(since / LIFT);
    const back = smooth((since - gone) / RETURN);
    const held = lift * (1 - back);
    const spoutX = here.x + (next.x - here.x) * hop - SPOUT[0] - 6;
    const spoutY = here.y - 58 - SPOUT[1];
    let poured = 0;
    for (let i = 0; i < 4; i += 1) {
      const share = since < LIFT ? 0 : i < at ? 1 : i === at ? smooth(Math.min(1, inside)) : 0;
      setGlass(i, shareOf(i) * share);
      poured += shareOf(i) * share * GLASS;
    }
    const left = Math.max(0, 1 - poured / Math.max(1, drink.total));
    const tilt = held * (44 + (1 - left) * 54) * smooth((since - LIFT * 0.35) / (LIFT * 0.8));
    holdJar(spoutX * held, spoutY * held - Math.sin(held * Math.PI) * 26, tilt);
    paintMixed(left, tilt);
    const running = since > LIFT * 0.96 && since < gone - HOP && inside < 1;
    stream?.setAttribute('opacity', running ? '1' : '0');
    if (running) {
      const x = here.x - 4;
      const top = here.y - 60;
      const floor = here.floor - (here.floor - here.y) * shareOf(at) * smooth(inside) * 0.86;
      const w = 9 + Math.sin(clock * 22) * 1.4;
      stream?.setAttribute(
        'd',
        \`M\${x - w - 5} \${top}Q\${x + 2} \${top - 6} \${x + w} \${top + 12}Q\${x + w - 3} \${(top + floor) / 2} \${x + w - 1} \${floor}H\${x - w + 3}Q\${x - w + 6} \${(top + floor) / 2} \${x - w - 5} \${top}Z\`,
      );
      stream?.setAttribute('fill', drink.mix);
    }
  };

  const paint = (): void => {
    if (phase === 'layers') paintLayers(0);
    else if (phase === 'spinning') {
      const t = since / SPIN;
      paintLayers(smooth(t * 1.12));
      const shake = Math.sin(Math.min(1, t) * Math.PI);
      holdJar(Math.sin(clock * 61) * 2.2 * shake, Math.cos(clock * 47) * 1.5 * shake, 0);
      put(
        'lid',
        'transform',
        \`translate(0 \${(-Math.abs(Math.sin(clock * 38)) * 5 * shake).toFixed(1)})\`,
      );
      put('blade', 'transform', \`translate(200 366) scale(\${Math.cos(clock * 42).toFixed(2)} 1)\`);
      if (t >= 1) {
        put('lid', 'transform', 'translate(0 0)');
        go('pouring');
        reveal();
        paintMixed(1, 0);
      }
    } else if (phase === 'pouring') paintPour();
  };

  const settle = (): void => {
    for (const fruit of fruits) {
      shown[fruit] = pour[fruit] || 0;
      speed[fruit] = 0;
    }
    paint();
  };

  const tick = (time: number): void => {
    const total = Math.min(0.05, last === 0 ? 0.016 : (time - last) / 1000);
    last = time;
    clock += total;
    since += total;
    let moving = 0;
    for (let left = total; left > 0.0005; left -= 0.01) {
      const dt = Math.min(0.01, left);
      for (const fruit of fruits) {
        speed[fruit] += (((pour[fruit] || 0) - shown[fruit]) * 190 - speed[fruit] * 17) * dt;
        shown[fruit] = Math.max(0, shown[fruit] + speed[fruit] * dt);
        moving = Math.max(moving, Math.abs(speed[fruit]) / 500);
      }
    }
    slosh +=
      (Math.min(1, moving + (phase === 'pouring' ? 0.5 : 0)) - slosh) * Math.min(1, total * 5);
    paint();
    frame = resting ? 0 : requestAnimationFrame(tick);
  };

  const wake = (): void => {
    if (!started) {
      started = true;
      settle();
      reveal();
      for (let i = 0; i < 4; i += 1) setGlass(i, 0);
    }
    if (prefersStill()) return settle();
    if (frame === 0 && !resting) {
      last = 0;
      frame = requestAnimationFrame(tick);
    }
  };

  const unwind = (): void => {
    holdJar(0, 0, 0);
    put('lid', 'transform', 'translate(0 0)');
    parts.get('stream')?.setAttribute('opacity', '0');
    for (let i = 0; i < 4; i += 1) setGlass(i, 0);
    if (phase !== 'layers') go('layers');
    reveal();
  };

  return {
    attach: (slot, element) => {
      parts.set(slot, element);
    },
    layer: (fruit, part, element) => {
      layers.set(fruit + part, element);
    },
    bit: (index, element) => {
      bitParts[index] = element;
    },
    glass: (index, element) => {
      glassParts[index] = element;
      setGlass(index, phase === 'poured' ? shareOf(index) : 0);
    },
    setter: (fruit, set) => {
      setters.set(fruit, set);
    },
    nudge: (fruit, amount) => setters.get(fruit)?.(amount),
    fill: (next) => {
      pour = next;
      unwind();
      drink = drinkOf(next);
      wake();
    },
    blend: () => {
      unwind();
      if (prefersStill()) {
        for (let i = 0; i < 4; i += 1) setGlass(i, shareOf(i));
        go('poured');
        reveal();
        return;
      }
      settle();
      go('spinning');
      reveal();
      wake();
    },
    rest: (next) => {
      resting = next;
      if (resting) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else wake();
    },
    stop: () => {
      resting = true;
      cancelAnimationFrame(frame);
    },
  };
}

export const jarSide = (y: number): readonly [number, number] => {
  const t = (y - 66) / (FLOOR - 66);
  return [MOUTH[0] + t * 28, MOUTH[1] - t * 28];
};
`;export{e as default};