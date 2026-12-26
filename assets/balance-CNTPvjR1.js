var e=`export const STUFFS = ['paper', 'tin', 'glass', 'brass'] as const;
export type Stuff = (typeof STUFFS)[number];

export interface Piece {
  readonly stuff?: Stuff | undefined;
  readonly grams?: number | undefined;
}
export interface Arm {
  readonly piece?: Piece | undefined;
  readonly hold?: number | undefined;
}
export interface Mobile {
  readonly arms: readonly Arm[];
  readonly last: Piece;
}
export interface Point {
  readonly x: number;
  readonly y: number;
}
export interface Hung extends Point {
  readonly from: Point;
  readonly size: number;
}
export interface Rigged {
  readonly pivot: Point;
  readonly from: Point;
  readonly pieceEnd: Point;
  readonly restEnd: Point;
  readonly angle: number;
  readonly piece: Hung;
}
export interface Rig {
  readonly arms: readonly Rigged[];
  readonly last: Hung;
}
export interface Room {
  readonly width: number;
  readonly height: number;
  readonly hook: Point;
  readonly unit: number;
  readonly drop: number;
  readonly string: number;
  readonly blob: number;
}

export const LENGTH = 10;
export const LEVEL = 3;
export const MAX_ARMS = 4;
const STEEPEST = 27;
export const LIMITS: Readonly<Record<Stuff, readonly [number, number]>> = {
  paper: [1, 4],
  tin: [1, 9],
  glass: [3, 9],
  brass: [5, 12],
};
const DENSITY: Readonly<Record<Stuff, number>> = { paper: 0.36, tin: 0.8, glass: 1, brass: 1.7 };
const SHRINK = 0.9;

export const WIDE: Room = {
  width: 1000,
  height: 700,
  hook: { x: 345, y: 38 },
  unit: 31,
  drop: 98,
  string: 52,
  blob: 23,
};
export const NARROW: Room = {
  width: 390,
  height: 500,
  hook: { x: 172, y: 14 },
  unit: 14.5,
  drop: 82,
  string: 42,
  blob: 13.5,
};

const gramsOf = (piece: Piece | undefined): number => piece?.grams ?? 1;

export const restBelow = ({ arms, last }: Mobile, at: number): number =>
  arms.slice(at + 1).reduce((sum, arm) => sum + gramsOf(arm.piece), gramsOf(last));

export const tiltOf = (mobile: Mobile, at: number): number => {
  const arm = mobile.arms[at];
  const hold = arm?.hold ?? LENGTH / 2;
  const grams = gramsOf(arm?.piece);
  const rest = restBelow(mobile, at);
  const turn = (rest * (LENGTH - hold) - grams * hold) / ((rest + grams) * 5);
  const degrees = (Math.atan(turn) * 180) / Math.PI;
  return Math.max(-STEEPEST, Math.min(STEEPEST, degrees));
};

export const tiltsOf = (mobile: Mobile): readonly number[] =>
  mobile.arms.map((_, at) => tiltOf(mobile, at));

export const isLevel = (tilt: number): boolean => Math.abs(tilt) <= LEVEL;

export const troubleWith = (mobile: Mobile, at: number): string | undefined =>
  isLevel(tiltOf(mobile, at)) ? undefined : 'Tips. Slide this rod.';

export const badWeight = ({ stuff, grams }: Piece): string | undefined => {
  if (stuff === undefined || grams === undefined) return undefined;
  const [least, most] = LIMITS[stuff];
  if (grams > most) return \`Too heavy for \${stuff}. It holds \${most} g.\`;
  return grams < least ? \`Too light for \${stuff}. It starts at \${least} g.\` : undefined;
};

export const sizeOf = ({ stuff = 'tin', grams = 1 }: Piece, room: Room): number =>
  room.blob * Math.sqrt(Math.max(grams, 0.5) / DENSITY[stuff]);

const swung = (from: Point, along: number, degrees: number): Point => {
  const turn = (degrees * Math.PI) / 180;
  return { x: from.x + along * Math.cos(turn), y: from.y + along * Math.sin(turn) };
};

export const sideOf = (at: number): 1 | -1 => (at % 2 === 0 ? 1 : -1);

export function rigOf(mobile: Mobile, tilts: readonly number[], room: Room): Rig {
  const hang = (piece: Piece | undefined, from: Point): Hung => {
    const size = sizeOf(piece ?? {}, room);
    return { from, x: from.x, y: from.y + room.string + size, size };
  };
  let from = room.hook;
  let pivot: Point = { x: room.hook.x, y: room.hook.y + room.string };
  const arms = mobile.arms.map((arm, at): Rigged => {
    const side = sideOf(at);
    const unit = room.unit * SHRINK ** at;
    const hold = arm.hold ?? LENGTH / 2;
    const angle = side * (tilts[at] ?? 0);
    const pieceEnd = swung(pivot, -side * hold * unit, angle);
    const restEnd = swung(pivot, side * (LENGTH - hold) * unit, angle);
    const rigged = { pivot, from, pieceEnd, restEnd, angle, piece: hang(arm.piece, pieceEnd) };
    from = restEnd;
    pivot = { x: restEnd.x, y: restEnd.y + room.drop };
    return rigged;
  });
  return { arms, last: hang(mobile.last, from) };
}

export interface Box {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

export const PILL = { width: 212, height: 48 } as const;
const TAG = 30;
const GAP = 10;
const EDGE = 8;

export const reachOf = (hung: Hung, scale: number): number => Math.max(hung.size * scale, 23);

const boxOf = (hung: Hung, scale: number): Box => {
  const reach = reachOf(hung, scale);
  const [x, y] = [hung.x * scale, hung.y * scale];
  return { left: x - reach, right: x + reach, top: y - reach, bottom: y + reach + TAG };
};

export const shared = (one: Box, other: Box): number =>
  Math.max(0, Math.min(one.right, other.right) - Math.max(one.left, other.left)) *
  Math.max(0, Math.min(one.bottom, other.bottom) - Math.max(one.top, other.top));

export const wordsIn = (room: Room, scale: number): readonly Box[] => {
  const width = room.width * scale;
  if (room === NARROW) return [{ left: 0, right: width, top: width * 1.28, bottom: Infinity }];
  const bottom = width * 0.66;
  return [
    { left: width * 0.96 - 250, right: width, top: bottom - 215, bottom: Infinity },
    { left: 0, right: width * 0.04 + 270, top: bottom - 180, bottom: Infinity },
  ];
};

export interface Size {
  readonly width: number;
  readonly height: number;
}

const boxAt = (piece: Hung, scale: number, place: Point, size: Size): Box => {
  const left = piece.x * scale + place.x - size.width / 2;
  const top = piece.y * scale + place.y;
  return { left, right: left + size.width, top, bottom: top + size.height };
};

export const tipsIn = (rig: Rig, room: Room, scale: number): readonly Box[] => {
  const [width, height, gap] = room === NARROW ? [134, 25, 34] : [154, 28, 10];
  return rig.arms
    .filter(({ angle }) => !isLevel(angle))
    .map(({ pivot, angle }) => {
      const start = pivot.x * scale + (angle < 0 ? -width - gap : gap);
      const left = Math.max(4, Math.min(room.width * scale - width - 4, start));
      const bottom = pivot.y * scale - 6;
      return { left, right: left + width, top: bottom - height, bottom };
    });
};

const SIDEWAYS = [0, 30, -30, 60, -60, 90, -90] as const;

export function placeBeside(
  rig: Rig,
  piece: Hung,
  size: Size,
  room: Room,
  scale: number,
  also: readonly Box[] = [],
): Point {
  const reach = reachOf(piece, scale);
  const aside = reach + GAP + size.width / 2;
  const taken = [
    ...[...rig.arms.map((arm) => arm.piece), rig.last].map((each) => boxOf(each, scale)),
    ...wordsIn(room, scale),
    ...tipsIn(rig, room, scale),
    ...also,
  ];
  const x = piece.x * scale;
  const least = size.width / 2 + EDGE;
  const within = (at: number): number =>
    Math.max(least, Math.min(room.width * scale - least, x + at)) - x;
  const places = [
    ...SIDEWAYS.map((shift) => ({ x: within(shift), y: reach + TAG })),
    { x: within(aside), y: -size.height / 2 },
    { x: within(-aside), y: -size.height / 2 },
    ...SIDEWAYS.map((shift) => ({ x: within(shift), y: -reach - GAP - size.height })),
    { x: within(aside), y: reach + TAG },
    { x: within(-aside), y: reach + TAG },
    { x: 0, y: reach + TAG + PILL.height + GAP },
  ].map((place) => {
    const box = boxAt(piece, scale, place, size);
    const outside = box.top < EDGE ? size.width * size.height : 0;
    const covered = taken.reduce((sum, each) => sum + shared(box, each), outside);
    return { x: place.x, y: place.y, covered };
  });
  const best = Math.min(...places.map(({ covered }) => covered));
  const { x: right, y: down } = places.find(({ covered }) => covered === best) ?? { x: 0, y: 0 };
  return { x: right, y: down };
}

export const pickerBox = (rig: Rig, piece: Hung, room: Room, scale: number): Box =>
  boxAt(piece, scale, placeBeside(rig, piece, PILL, room, scale), PILL);
`;export{e as default};