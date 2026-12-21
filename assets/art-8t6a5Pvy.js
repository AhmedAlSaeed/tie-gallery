var e=`/** @jsxImportSource @solidjs/web */
import type { JSX } from '@solidjs/web';

type Point3 = readonly [number, number, number];
type Point2 = readonly [number, number];
type Plan = {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly d: number;
  readonly r?: number;
};
type Tone = 'lo' | 'mid' | 'hi' | 'lit';

export type SpringCurve = {
  readonly back: string;
  readonly front: string;
};

export const VIEW_W = 600;
export const VIEW_H = 480;
export const PAD = 24;
export const AZ = (40 * Math.PI) / 180;
export const EL = (30 * Math.PI) / 180;
export const CA = Math.cos(AZ);
export const SA = Math.sin(AZ);
export const CE = Math.cos(EL);
export const SE = Math.sin(EL);
export const BASE_Z0 = 8;
export const BASE_Z1 = 20;
export const BASE: Plan = { x: -150, y: -54, w: 300, d: 108, r: 12 };
export const BEAM: Plan = { x: -48, y: -17, w: 96, d: 34, r: 4 };
export const BEAM_Z0 = 230;
export const BEAM_Z1 = 242;
export const CLAMP: Plan = { x: -20, y: -16, w: 40, d: 32, r: 3 };
export const CLAMP_Z0 = 218;
export const CLAMP_Z1 = 230;
export const RAIL_X = 34;
export const RAIL_R = 4.4;
export const RAIL_Z0 = BASE_Z1;
export const RAIL_Z1 = BEAM_Z0;
export const MASS_PLAN: Plan = { x: -30, y: -17, w: 60, d: 34, r: 5 };
export const MASS_HEIGHT = 34;
export const SCALE_PLATE: Plan = { x: 52, y: -22, w: 8, d: 44, r: 2 };
export const SCALE_FOOT: Plan = { x: 48, y: -27, w: 22, d: 54, r: 3 };
export const SCALE_CAP: Plan = { x: 50, y: -24, w: 12, d: 48, r: 2 };
export const SCALE_Z0 = 84;
export const SCALE_Z1 = 192;
export const SCALE_CAP_Z0 = 192;
export const SCALE_CAP_Z1 = 198;
export const SPRING_TOP = 214;
export const SPRING_NATURAL = 38;
export const SPRING_EYE = 6;
export const SPRING_RADIUS = 11;
export const SPRING_TURNS = 7;
export const EXTENSION_SCALE = 130;
export const CM_UNIT = 1.3;
export const SCALE_ZERO = SPRING_TOP - SPRING_NATURAL - SPRING_EYE;
export const MIN_MASS_TOP = 84;
export const MAX_MASS_TOP = 186;
export const SPRING_MIN = SPRING_TOP - (MAX_MASS_TOP + SPRING_EYE);
export const SPRING_MAX = SPRING_TOP - (MIN_MASS_TOP + SPRING_EYE);

const rawProject = (x: number, y: number, z: number): Point2 => [
  x * CA - y * SA,
  (x * SA + y * CA) * SE - z * CE,
];

const fit = (() => {
  const points: Point3[] = [];
  for (const z of [BASE_Z0, BASE_Z1]) {
    for (const [x, y] of [
      [BASE.x, BASE.y],
      [BASE.x + BASE.w, BASE.y],
      [BASE.x, BASE.y + BASE.d],
      [BASE.x + BASE.w, BASE.y + BASE.d],
    ] as const) {
      points.push([x, y, z]);
    }
  }
  for (const z of [SCALE_Z0, SCALE_CAP_Z1]) {
    for (const [x, y] of [
      [SCALE_PLATE.x, SCALE_PLATE.y],
      [SCALE_PLATE.x + SCALE_PLATE.w, SCALE_PLATE.y],
      [SCALE_PLATE.x, SCALE_PLATE.y + SCALE_PLATE.d],
      [SCALE_PLATE.x + SCALE_PLATE.w, SCALE_PLATE.y + SCALE_PLATE.d],
    ] as const) {
      points.push([x, y, z]);
    }
  }
  for (const [x, y] of [
    [BEAM.x, BEAM.y],
    [BEAM.x + BEAM.w, BEAM.y],
    [BEAM.x, BEAM.y + BEAM.d],
    [BEAM.x + BEAM.w, BEAM.y + BEAM.d],
  ] as const) {
    points.push([x, y, BEAM_Z1]);
  }
  points.push([0, 0, 253]);
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const [x, y, z] of points) {
    const [rx, ry] = rawProject(x, y, z);
    minX = Math.min(minX, rx);
    maxX = Math.max(maxX, rx);
    minY = Math.min(minY, ry);
    maxY = Math.max(maxY, ry);
  }
  const scale = Math.min((VIEW_W - PAD * 2) / (maxX - minX), (VIEW_H - PAD * 2) / (maxY - minY));
  const ox = (VIEW_W - (maxX - minX) * scale) / 2 - minX * scale;
  const oy = (VIEW_H - (maxY - minY) * scale) / 2 - minY * scale;
  return { scale, ox, oy };
})();

export const SCALE = fit.scale;
export const iso = (x: number, y: number, z: number): Point2 => {
  const [rx, ry] = rawProject(x, y, z);
  return [fit.ox + rx * SCALE, fit.oy + ry * SCALE];
};
export const num = (value: number): string => String(Math.round(value * 100) / 100);
const pair = (point: Point2): string => \`\${num(point[0])} \${num(point[1])}\`;
const depthOf = (x: number, y: number): number => x * SA + y * CA;

export const xyPath = (points: readonly Point2[], closed = true): string => {
  const body = points.map((point, index) => \`\${index === 0 ? 'M' : 'L'}\${pair(point)}\`).join('');
  return closed ? \`\${body}Z\` : body;
};
const path3 = (points: readonly Point3[], closed = true): string =>
  xyPath(
    points.map(([x, y, z]) => iso(x, y, z)),
    closed,
  );
const line3 = (a: Point3, b: Point3, cls: string): string =>
  \`<path class="\${cls}" d="\${xyPath([iso(a[0], a[1], a[2]), iso(b[0], b[1], b[2])], false)}"/>\`;
const ringPts = (cx: number, cy: number, r: number, z: number, n = 28): Point3[] =>
  Array.from({ length: n }, (_, index): Point3 => {
    const angle = (index / n) * Math.PI * 2;
    return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r, z];
  });
const ringArt = (cx: number, cy: number, r: number, z: number, cls: string): string =>
  \`<path class="\${cls}" d="\${path3(ringPts(cx, cy, r, z))}"/>\`;
const discArt = (cx: number, cy: number, r: number, z: number, cls: string): string =>
  \`<path class="\${cls}" d="\${path3(ringPts(cx, cy, r, z))}"/>\`;
const dotArt = (cx: number, cy: number, cz: number, size: number, cls: string): string => {
  const [px, py] = iso(cx, cy, cz);
  return \`<circle class="\${cls}" cx="\${num(px)}" cy="\${num(py)}" r="\${num(size)}"/>\`;
};
const insetPlan = (plan: Plan, amount: number): Plan => ({
  x: plan.x + amount,
  y: plan.y + amount,
  w: plan.w - amount * 2,
  d: plan.d - amount * 2,
  r: Math.max(0.2, (plan.r ?? 0) - amount),
});
const planPts = (plan: Plan, z: number, amount = 0): Point3[] => {
  const x = plan.x + amount;
  const y = plan.y + amount;
  const w = plan.w - amount * 2;
  const d = plan.d - amount * 2;
  const r = Math.max(0.2, Math.min((plan.r ?? 0) - amount, w / 2, d / 2));
  const arcs: readonly (readonly [number, number, number, number])[] = [
    [x + w - r, y + r, -Math.PI / 2, 0],
    [x + w - r, y + d - r, 0, Math.PI / 2],
    [x + r, y + d - r, Math.PI / 2, Math.PI],
    [x + r, y + r, Math.PI, Math.PI * 1.5],
  ];
  const points: Point3[] = [];
  for (const [cx, cy, a0, a1] of arcs) {
    for (let i = 0; i <= 4; i += 1) {
      const angle = a0 + ((a1 - a0) * i) / 4;
      points.push([cx + Math.cos(angle) * r, cy + Math.sin(angle) * r, z]);
    }
  }
  return points;
};
const planLineArt = (plan: Plan, z: number, cls: string, amount = 0): string =>
  \`<path class="\${cls}" d="\${path3(planPts(plan, z, amount))}"/>\`;

const slabArt = (plan: Plan, z0: number, z1: number, tone: Tone): string => {
  const topPts = planPts(plan, z1);
  const botPts = planPts(plan, z0);
  const count = topPts.length;
  const centerX = plan.x + plan.w / 2;
  const centerY = plan.y + plan.d / 2;
  type Segment = { readonly index: number; readonly shade: 0 | 1 | 2 };
  const segs: Segment[] = [];
  for (let index = 0; index < count; index += 1) {
    const a = topPts[index]!;
    const b = topPts[(index + 1) % count]!;
    const mx = (a[0] + b[0]) / 2 - centerX;
    const my = (a[1] + b[1]) / 2 - centerY;
    const length = Math.hypot(mx, my) || 1;
    const nx = mx / length;
    const ny = my / length;
    if (nx * SA + ny * CA > 0.015) {
      const shade = nx > 0.72 ? 2 : ny > 0.72 ? 0 : 1;
      segs.push({ index, shade });
    }
  }
  const runs: Segment[][] = [];
  for (const seg of segs) {
    const last = runs[runs.length - 1];
    const previous = last?.[last.length - 1];
    if (
      previous !== undefined &&
      previous.index + 1 === seg.index &&
      previous.shade === seg.shade
    ) {
      last!.push(seg);
    } else {
      runs.push([seg]);
    }
  }
  const out: string[] = [];
  for (const run of runs) {
    const start = run[0]!.index;
    const end = run[run.length - 1]!.index;
    const topEdge: Point3[] = [];
    for (let k = start; k <= end + 1; k += 1) topEdge.push(topPts[k % count]!);
    const bottomEdge: Point3[] = [];
    for (let k = end + 1; k >= start; k -= 1) bottomEdge.push(botPts[k % count]!);
    out.push(
      \`<path class="rg-fill rg-\${tone}-t\${run[0]!.shade}" d="\${path3([...topEdge, ...bottomEdge])}"/>\`,
    );
  }
  out.push(\`<path class="rg-fill rg-\${tone}-t3" d="\${path3(topPts)}"/>\`);
  return out.join('');
};

const cylinderArt = (
  cx: number,
  cy: number,
  r: number,
  z0: number,
  z1: number,
  tone: Tone,
): string => {
  const phi = Math.atan2(CA, SA);
  const a0 = phi - Math.PI / 2;
  const a1 = phi + Math.PI / 2;
  const out: string[] = [];
  const bands: readonly (readonly [number, number, 0 | 1 | 2])[] = [
    [0, 0.24, 0],
    [0.24, 0.68, 1],
    [0.68, 1, 2],
  ];
  for (const [f0, f1, shade] of bands) {
    const start = a0 + (a1 - a0) * f0;
    const end = a0 + (a1 - a0) * f1;
    const steps = Math.max(2, Math.round((f1 - f0) * 14));
    const top: Point3[] = [];
    for (let i = 0; i <= steps; i += 1) {
      const angle = start + ((end - start) * i) / steps;
      top.push([cx + Math.cos(angle) * r, cy + Math.sin(angle) * r, z1]);
    }
    const bottom: Point3[] = [];
    for (let i = steps; i >= 0; i -= 1) {
      const angle = start + ((end - start) * i) / steps;
      bottom.push([cx + Math.cos(angle) * r, cy + Math.sin(angle) * r, z0]);
    }
    out.push(
      \`<path class="rg-fill rg-\${tone}-t\${shade} rg-nostroke" d="\${path3([...top, ...bottom])}"/>\`,
    );
  }
  const bottomArc: Point2[] = [];
  for (let i = 0; i <= 18; i += 1) {
    const angle = a0 + ((a1 - a0) * i) / 18;
    bottomArc.push(iso(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r, z0));
  }
  out.push(\`<path class="rg-edge" d="\${xyPath(bottomArc, false)}"/>\`);
  const edge0: Point2[] = [
    iso(cx + Math.cos(a0) * r, cy + Math.sin(a0) * r, z0),
    iso(cx + Math.cos(a0) * r, cy + Math.sin(a0) * r, z1),
  ];
  const edge1: Point2[] = [
    iso(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r, z0),
    iso(cx + Math.cos(a1) * r, cy + Math.sin(a1) * r, z1),
  ];
  out.push(\`<path class="rg-edge" d="\${xyPath(edge0, false)}"/>\`);
  out.push(\`<path class="rg-edge" d="\${xyPath(edge1, false)}"/>\`);
  out.push(\`<path class="rg-fill rg-\${tone}-t3" d="\${path3(ringPts(cx, cy, r, z1))}"/>\`);
  return out.join('');
};

const topTicks = (
  x0: number,
  x1: number,
  step: number,
  yEdge: number,
  z: number,
  minor: number,
  major: number,
): { readonly minor: string; readonly major: string } => {
  let minorPath = '';
  let majorPath = '';
  const count = Math.round((x1 - x0) / step);
  for (let index = 0; index <= count; index += 1) {
    const x = x0 + index * step;
    const len = index % 5 === 0 ? major : minor;
    const d = xyPath([iso(x, yEdge, z), iso(x, yEdge + len, z)], false);
    if (index % 5 === 0) majorPath += d;
    else minorPath += d;
  }
  return { minor: minorPath, major: majorPath };
};

const faceXTicks = (
  x: number,
  yEdge: number,
  z0: number,
  count: number,
  stepZ: number,
  minor: number,
  major: number,
  zero: number,
): { readonly minor: string; readonly major: string; readonly zero: string } => {
  let minorPath = '';
  let majorPath = '';
  let zeroPath = '';
  for (let index = 0; index <= count; index += 1) {
    const z = z0 - index * stepZ;
    const len = index === 0 ? zero : index % 5 === 0 ? major : minor;
    const d = xyPath([iso(x, yEdge, z), iso(x, yEdge + len, z)], false);
    if (index === 0) zeroPath += d;
    else if (index % 5 === 0) majorPath += d;
    else minorPath += d;
  }
  return { minor: minorPath, major: majorPath, zero: zeroPath };
};

const BASE_ART = (() => {
  const out: string[] = [];
  out.push(\`<path class="rg-halo" d="\${path3(planPts(insetPlan(BASE, 8), 0))}"/>\`);
  const footPts: Point2[] = [
    [BASE.x + 26, BASE.y + 24],
    [BASE.x + BASE.w - 26, BASE.y + 24],
    [BASE.x + 26, BASE.y + BASE.d - 24],
    [BASE.x + BASE.w - 26, BASE.y + BASE.d - 24],
  ];
  footPts.sort((a, b) => depthOf(a[0], a[1]) - depthOf(b[0], b[1]));
  for (const [x, y] of footPts) {
    out.push(cylinderArt(x, y, 10, 0, 3, 'lo'));
    out.push(cylinderArt(x, y, 7, 3, BASE_Z0, 'lo'));
  }
  out.push(slabArt(BASE, BASE_Z0, BASE_Z1, 'lo'));
  out.push(planLineArt(insetPlan(BASE, 5), BASE_Z1, 'rg-groove'));
  const screwPts: Point2[] = [
    [BASE.x + 16, BASE.y + 16],
    [BASE.x + BASE.w - 16, BASE.y + 16],
    [BASE.x + 16, BASE.y + BASE.d - 16],
    [BASE.x + BASE.w - 16, BASE.y + BASE.d - 16],
  ];
  for (const [x, y] of screwPts) {
    out.push(ringArt(x, y, 2.8, BASE_Z1, 'rg-ring-lo'));
    out.push(dotArt(x, y, BASE_Z1, 1.25, 'rg-dot-lo'));
  }
  const strip: Plan = { x: BASE.x + 28, y: BASE.y + BASE.d - 17, w: BASE.w - 56, d: 8, r: 1 };
  const stripTop = BASE_Z1 + 0.9;
  out.push(slabArt(strip, BASE_Z1, stripTop, 'hi'));
  const ticks = topTicks(strip.x + 6, strip.x + strip.w - 6, 4, strip.y + 0.7, stripTop, 2.2, 4.4);
  out.push(\`<path class="rg-tick-lo" d="\${ticks.minor}"/>\`);
  out.push(\`<path class="rg-tick-mid" d="\${ticks.major}"/>\`);
  out.push(dotArt(strip.x + 3.2, strip.y + strip.d / 2, stripTop, 1.1, 'rg-dot-lo'));
  out.push(dotArt(strip.x + strip.w - 3.2, strip.y + strip.d / 2, stripTop, 1.1, 'rg-dot-lo'));
  const label: Plan = { x: BASE.x + 30, y: BASE.y + 18, w: 82, d: 24, r: 3 };
  const labelTop = BASE_Z1 + 1.2;
  out.push(slabArt(label, BASE_Z1, labelTop, 'hi'));
  out.push(planLineArt(insetPlan(label, 2.4), labelTop, 'rg-inner'));
  out.push(
    line3(
      [label.x + 8, label.y + 7, labelTop],
      [label.x + label.w - 14, label.y + 7, labelTop],
      'rg-rule-lo',
    ),
  );
  out.push(
    line3(
      [label.x + 8, label.y + 12, labelTop],
      [label.x + label.w - 28, label.y + 12, labelTop],
      'rg-rule-lo',
    ),
  );
  out.push(
    line3(
      [label.x + 8, label.y + 17, labelTop],
      [label.x + label.w - 20, label.y + 17, labelTop],
      'rg-rule-lo',
    ),
  );
  out.push(dotArt(label.x + 5, label.y + label.d - 5, labelTop, 1.05, 'rg-dot-lo'));
  out.push(dotArt(label.x + label.w - 5, label.y + 5, labelTop, 1.05, 'rg-dot-lo'));
  return out.join('');
})();

const STRUCTURE_ART = (() => {
  const out: string[] = [];
  for (const x of [-RAIL_X, RAIL_X]) {
    out.push(cylinderArt(x, 0, RAIL_R, RAIL_Z0, RAIL_Z1, 'mid'));
  }
  for (const x of [-RAIL_X, RAIL_X]) {
    out.push(cylinderArt(x, 0, 6.2, RAIL_Z0, RAIL_Z0 + 8, 'lo'));
    out.push(cylinderArt(x, 0, 6.2, RAIL_Z1 - 8, RAIL_Z1, 'lo'));
  }
  out.push(slabArt(CLAMP, CLAMP_Z0, CLAMP_Z1, 'mid'));
  out.push(ringArt(0, 0, 4.3, SPRING_TOP, 'rg-ring-hi'));
  out.push(cylinderArt(0, 0, 2.2, SPRING_TOP, CLAMP_Z0, 'mid'));
  out.push(slabArt(BEAM, BEAM_Z0, BEAM_Z1, 'mid'));
  out.push(planLineArt(insetPlan(BEAM, 3.5), BEAM_Z1, 'rg-inner'));
  const beamCorners: Point2[] = [
    [BEAM.x + 9, BEAM.y + 8],
    [BEAM.x + BEAM.w - 9, BEAM.y + 8],
    [BEAM.x + 9, BEAM.y + BEAM.d - 8],
    [BEAM.x + BEAM.w - 9, BEAM.y + BEAM.d - 8],
  ];
  for (const [x, y] of beamCorners) out.push(dotArt(x, y, BEAM_Z1, 1.15, 'rg-dot-lo'));
  out.push(cylinderArt(0, 0, 8, BEAM_Z1, BEAM_Z1 + 3, 'mid'));
  out.push(cylinderArt(0, 0, 6.2, BEAM_Z1 + 3, BEAM_Z1 + 10, 'hi'));
  out.push(ringArt(0, 0, 4.2, BEAM_Z1 + 10, 'rg-ring-hi'));
  out.push(dotArt(0, 0, BEAM_Z1 + 10, 1.45, 'rg-dot-lo'));
  return out.join('');
})();

const SCALE_ART = (() => {
  const out: string[] = [];
  out.push(slabArt(SCALE_FOOT, BASE_Z1, BASE_Z1 + 8, 'mid'));
  out.push(planLineArt(insetPlan(SCALE_FOOT, 4), BASE_Z1 + 8, 'rg-inner'));
  out.push(
    dotArt(SCALE_FOOT.x + 6, SCALE_FOOT.y + SCALE_FOOT.d - 7, BASE_Z1 + 8, 1.1, 'rg-dot-lo'),
  );
  out.push(
    dotArt(SCALE_FOOT.x + SCALE_FOOT.w - 6, SCALE_FOOT.y + 7, BASE_Z1 + 8, 1.1, 'rg-dot-lo'),
  );
  out.push(slabArt({ x: 53, y: -16, w: 6, d: 32, r: 1 }, BASE_Z1 + 8, SCALE_Z0 - 5, 'mid'));
  out.push(slabArt({ x: 51, y: -19, w: 10, d: 38, r: 2 }, SCALE_Z0 - 5, SCALE_Z0, 'lo'));
  out.push(slabArt(SCALE_PLATE, SCALE_Z0, SCALE_Z1, 'hi'));
  const faceX = SCALE_PLATE.x + SCALE_PLATE.w + 0.06;
  const ticks = faceXTicks(faceX, SCALE_PLATE.y + 4, SCALE_ZERO, 65, CM_UNIT, 5.2, 10.4, 15.5);
  out.push(\`<path class="rg-tick-lo" d="\${ticks.minor}"/>\`);
  out.push(\`<path class="rg-tick-mid" d="\${ticks.major}"/>\`);
  out.push(\`<path class="rg-tick-zero" d="\${ticks.zero}"/>\`);
  out.push(dotArt(faceX + 0.15, SCALE_PLATE.y + SCALE_PLATE.d - 4, SCALE_Z1 - 6, 1.2, 'rg-dot-lo'));
  out.push(dotArt(faceX + 0.15, SCALE_PLATE.y + SCALE_PLATE.d - 4, SCALE_Z0 + 6, 1.2, 'rg-dot-lo'));
  out.push(slabArt(SCALE_CAP, SCALE_CAP_Z0, SCALE_CAP_Z1, 'mid'));
  out.push(planLineArt(insetPlan(SCALE_CAP, 2.5), SCALE_CAP_Z1, 'rg-inner'));
  out.push(dotArt(SCALE_CAP.x + 3.5, SCALE_CAP.y + 7, SCALE_CAP_Z1, 1.05, 'rg-dot-lo'));
  out.push(
    dotArt(
      SCALE_CAP.x + SCALE_CAP.w - 3.5,
      SCALE_CAP.y + SCALE_CAP.d - 7,
      SCALE_CAP_Z1,
      1.05,
      'rg-dot-lo',
    ),
  );
  return out.join('');
})();

const MASS_LOCAL_ART = (() => {
  const out: string[] = [];
  out.push(cylinderArt(0, 0, 7, -MASS_HEIGHT - 4, -MASS_HEIGHT, 'lo'));
  const leftEar: Plan = { x: -48, y: -8, w: 18, d: 16, r: 2 };
  const rightEar: Plan = { x: 30, y: -8, w: 18, d: 16, r: 2 };
  out.push(slabArt(leftEar, -24, -10, 'lit'));
  out.push(discArt(-RAIL_X, 0, 4, -10, 'rg-bore'));
  out.push(ringArt(-RAIL_X, 0, 5.2, -10, 'rg-bore-ring'));
  out.push(slabArt(MASS_PLAN, -MASS_HEIGHT, 0, 'lit'));
  out.push(planLineArt(insetPlan(MASS_PLAN, 4), 0, 'rg-inner-lit'));
  out.push(dotArt(MASS_PLAN.x + 9, MASS_PLAN.y + 9, 0, 1.3, 'rg-dot-mass'));
  out.push(dotArt(MASS_PLAN.x + MASS_PLAN.w - 9, MASS_PLAN.y + 9, 0, 1.3, 'rg-dot-mass'));
  out.push(slabArt(rightEar, -24, -10, 'lit'));
  out.push(discArt(RAIL_X, 0, 4, -10, 'rg-bore'));
  out.push(ringArt(RAIL_X, 0, 5.2, -10, 'rg-bore-ring'));
  out.push(cylinderArt(0, 0, 2.2, 0, SPRING_EYE, 'hi'));
  out.push(ringArt(0, 0, 4.4, SPRING_EYE, 'rg-ring-hi'));
  return out.join('');
})();

export const coilPaths = (zTop: number, zBottom: number): SpringCurve => {
  const total = SPRING_TURNS * 28;
  let back = '';
  let front = '';
  let backOpen = false;
  let frontOpen = false;
  const sample = (t: number): Point3 => {
    const angle = t * SPRING_TURNS * Math.PI * 2;
    const radius = SPRING_RADIUS * Math.min(1, 24 * t, 24 * (1 - t));
    return [Math.cos(angle) * radius, Math.sin(angle) * radius, zTop + (zBottom - zTop) * t];
  };
  for (let index = 0; index < total; index += 1) {
    const p0 = sample(index / total);
    const p1 = sample((index + 1) / total);
    const near = ((p0[0] + p1[0]) / 2) * SA + ((p0[1] + p1[1]) / 2) * CA >= 0;
    const start = pair(iso(p0[0], p0[1], p0[2]));
    const end = pair(iso(p1[0], p1[1], p1[2]));
    if (near) {
      front += \`\${frontOpen ? '' : \`M\${start}\`}L\${end}\`;
      frontOpen = true;
      backOpen = false;
    } else {
      back += \`\${backOpen ? '' : \`M\${start}\`}L\${end}\`;
      backOpen = true;
      frontOpen = false;
    }
  }
  return { back, front };
};

export function SpringRig(props: {
  readonly spring: SpringCurve;
  readonly massTransform: string;
  readonly rigRef: (element: SVGSVGElement) => void;
}): JSX.Element {
  return (
    <svg
      ref={props.rigRef}
      class="spl-rig"
      viewBox={\`0 0 \${VIEW_W} \${VIEW_H}\`}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="spl-rig-title spl-rig-desc"
    >
      <title id="spl-rig-title">Isometric spring oscillator bench rig</title>
      <desc id="spl-rig-desc">
        A bench-mounted spring rig on a heavy base with four feet, a calibrated front ruler, two
        guide rails, a top beam and clamp. An orange mass slides along the rails; a coil spring
        hangs from the clamp and a pointer reads the extension against a vertical centimetre scale.
      </desc>
      <g class="rig-art" innerHTML={BASE_ART} />
      <g class="rig-art" innerHTML={STRUCTURE_ART} />
      <path class="rg-coil-back" d={props.spring.back} />
      <g class="rig-art" transform={props.massTransform} innerHTML={MASS_LOCAL_ART} />
      <path class="rg-coil-shadow" d={props.spring.front} />
      <path class="rg-coil-front" d={props.spring.front} />
      <g class="rig-art" innerHTML={SCALE_ART} />
      <g class="rig-art" transform={props.massTransform}>
        <path
          class="rg-pointer"
          d={xyPath(
            [
              iso(30.1, 15, 0),
              iso(SCALE_PLATE.x + SCALE_PLATE.w + 0.35, 15, 0),
              iso(SCALE_PLATE.x + SCALE_PLATE.w + 0.35, -12, 0),
            ],
            false,
          )}
        />
        <circle
          class="rg-pointer-dot"
          cx={num(iso(SCALE_PLATE.x + SCALE_PLATE.w + 0.35, -12, 0)[0])}
          cy={num(iso(SCALE_PLATE.x + SCALE_PLATE.w + 0.35, -12, 0)[1])}
          r="2.1"
        />
      </g>
    </svg>
  );
}
`;export{e as default};