var e=`import { USES, WALLS } from './data';

export const sheetCode = (room: string, width: number, depth: number): string => {
  let hash = 23;
  for (const character of \`\${room}:\${width}:\${depth}\`) {
    hash = (hash * 41 + character.charCodeAt(0)) % 9000;
  }
  return \`A-\${String(hash + 100).padStart(3, '0')}\`;
};

export const clampNumber = (
  value: number | undefined,
  fallback: number,
  min: number,
  max: number,
): number => {
  const chosen =
    typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : fallback;
  return Math.min(max, Math.max(min, chosen));
};

export const metres = (value: number): string => value.toFixed(2);
export const squareMetres = (value: number): string => value.toFixed(1);
export const cubicMetres = (value: number): string => value.toFixed(1);

export const useLabel = (id: string | undefined): string =>
  USES.find((item) => item.value === id)?.label ?? 'Studio';
export const wallLabel = (id: string | undefined): string =>
  WALLS.find((item) => item.value === id)?.label ?? 'Lime plaster';

export const statsOf = (width: number, depth: number, height: number) => {
  const area = width * depth;
  const perimeter = 2 * (width + depth);
  return {
    width,
    depth,
    height,
    area,
    perimeter,
    volume: area * height,
    wallArea: perimeter * height - 1.9,
  };
};

export const planGeometry = (width: number, depth: number, height: number) => {
  const w = width;
  const d = depth;
  const h = height;
  const maxW = 282;
  const maxH = 204;
  const ratio = w / d;
  let rw = maxW;
  let rd = maxH;
  if (ratio >= maxW / maxH) rd = maxW / ratio;
  else rw = maxH * ratio;
  const cx = 248;
  const cy = 178;
  const x = cx - rw / 2;
  const y = cy - rd / 2;
  const wall = 7;
  const inX = x + wall;
  const inY = y + wall;
  const inW = rw - wall * 2;
  const inD = rd - wall * 2;
  const hingeX = x + rw * 0.16;
  const hingeY = y + rd - wall;
  const doorW = Math.max(18, Math.min(44, rw * (0.9 / w)));
  const bottomEnd = hingeX + doorW;
  const cols = Math.max(1, Math.ceil(w));
  const rows = Math.max(1, Math.ceil(d));
  const vLines = Array.from(
    { length: Math.max(0, cols - 1) },
    (_, i) => inX + ((i + 1) / cols) * inW,
  );
  const hLines = Array.from(
    { length: Math.max(0, rows - 1) },
    (_, i) => inY + ((i + 1) / rows) * inD,
  );
  const winCount = Math.max(1, Math.min(4, Math.round(w / 2)));
  const winWidth = Math.min(36, rw / (winCount + 2));
  const windows = Array.from({ length: winCount }, (_, i) => {
    const centre = x + (rw / (winCount + 1)) * (i + 1);
    return { start: centre - winWidth / 2, end: centre + winWidth / 2 };
  });
  const ex = x + rw + 44;
  const ey = y + rd;
  const eh = 26 + (h / 6) * 112;
  const yDim = y + rd + 32;
  const xDim = x - 28;
  const scale = rw / w;
  return {
    x,
    y,
    rw,
    rd,
    wall,
    inX,
    inY,
    inW,
    inD,
    hingeX,
    hingeY,
    doorW,
    bottomEnd,
    vLines,
    hLines,
    windows,
    ex,
    ey,
    eh,
    yDim,
    xDim,
    scale,
  };
};

export type PlanGeometry = ReturnType<typeof planGeometry>;
`;export{e as default};