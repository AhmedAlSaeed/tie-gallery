var e=`/** @jsxImportSource @solidjs/web */
import {
  createContext,
  createMemo,
  createSignal,
  For,
  onSettled,
  Show,
  untrack,
  useContext,
} from 'solid-js';
import type { JSX } from '@solidjs/web';
import {
  NARROW,
  rigOf,
  tiltsOf,
  WIDE,
  type Hung,
  type Mobile,
  type Piece,
  type Point,
  type Rig,
  type Room as Size,
} from './balance';

export type Spot = number | 'last';

export interface Hanging {
  readonly now: () => Mobile;
  readonly tilts: () => readonly number[];
  readonly room: () => Size;
  readonly rig: () => Rig;
  readonly rest: () => Rig;
  readonly spin: () => number;
  readonly active: () => Spot | undefined;
  readonly hold: (spot: Spot | undefined) => void;
  readonly pixels: () => number;
  readonly watch: (stage: HTMLElement) => void;
}

const nowhere = (): never => {
  throw new Error('The mobile hangs in a room.');
};

export const RigContext = createContext<Hanging>();
export interface Place {
  readonly spot: Spot;
  readonly drop?: (() => void) | undefined;
}

export const PlaceContext = createContext<() => Place>(() => ({ spot: 'last' }));
export const useRig = (): Hanging => useContext(RigContext) ?? nowhere();
export const usePlace = (): (() => Place) => useContext(PlaceContext);
export const useSpot = (): (() => Spot) => {
  const place = usePlace();
  return () => place().spot;
};

const STIFF = 16;
const DRAG = 1.5;

export function createRig(now: () => Mobile, calm: () => boolean): Hanging {
  const [width, setWidth] = createSignal(WIDE.width);
  const [active, hold] = createSignal<Spot | undefined>(undefined);
  const [moved, setMoved] = createSignal<readonly number[]>(untrack(() => tiltsOf(now())));
  const [spin, setSpin] = createSignal(0.6);
  const [still, setStill] = createSignal(true);
  const room = createMemo(() => (width() < 640 ? NARROW : WIDE));
  const tilts = createMemo(() => tiltsOf(now()));
  const shown = (): readonly number[] => (still() ? tilts() : moved());
  const rig = createMemo(() => rigOf(now(), shown(), room()));
  const rest = createMemo(() => rigOf(now(), tilts(), room()));
  let gust = 0;

  let stage: HTMLElement | undefined;
  const run = (watched: HTMLElement): (() => void) => {
    const quiet = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const sizes =
      typeof ResizeObserver === 'undefined'
        ? undefined
        : new ResizeObserver(([entry]) => setWidth(entry?.contentRect.width ?? WIDE.width));
    let angles = untrack(tilts).map((tilt) => tilt * 0.4);
    let speeds = angles.map(() => 0);
    let turned = 0.6;
    let before: number | undefined;
    let frame = 0;
    const step = (time: number): void => {
      const passed = Math.min((time - (before ?? time)) / 1000, 0.05);
      before = time;
      const goal = untrack(tilts);
      const breath = untrack(calm) ? 0.5 : 0.9;
      angles = goal.map((_, at) => angles[at] ?? 18);
      speeds = goal.map((tilt, at) => {
        const sway = Math.sin(time / 1900 + at * 1.7) * breath + gust * (1 + at * 0.4);
        const speed = speeds[at] ?? 0;
        return speed + ((tilt + sway - (angles[at] ?? tilt)) * STIFF - speed * DRAG) * passed;
      });
      angles = angles.map((angle, at) => angle + (speeds[at] ?? 0) * passed);
      turned += passed * (0.22 + Math.abs(gust) * 0.12);
      gust *= Math.exp(-passed * 1.6);
      setMoved(angles);
      setSpin(turned);
      frame = requestAnimationFrame(step);
    };
    const start = (): void => {
      cancelAnimationFrame(frame);
      before = undefined;
      const calmed = quiet === undefined || quiet.matches;
      setStill(calmed);
      if (!calmed) frame = requestAnimationFrame(step);
    };
    const blow = (event: PointerEvent): void => {
      if (event.buttons === 0) gust = Math.max(-9, Math.min(9, gust + event.movementX * 0.012));
    };
    sizes?.observe(watched);
    quiet?.addEventListener('change', start);
    watched.addEventListener('pointermove', blow);
    start();
    return () => {
      cancelAnimationFrame(frame);
      sizes?.disconnect();
      quiet?.removeEventListener('change', start);
      watched.removeEventListener('pointermove', blow);
    };
  };
  onSettled(() => (stage === undefined ? undefined : run(stage)));

  return {
    now,
    tilts,
    room,
    rig,
    rest,
    spin,
    active,
    hold,
    pixels: () => width() / room().width,
    watch: (element) => {
      stage = element;
    },
  };
}

export const at = ({ x, y }: Point, room: Size): JSX.CSSProperties => ({
  '--x': \`\${(x / room.width) * 100}cqw\`,
  '--y': \`\${(y / room.width) * 100}cqw\`,
});

export const spotOf = (rig: Rig, spot: Spot): Hung =>
  spot === 'last' ? rig.last : (rig.arms[spot]?.piece ?? rig.last);

const OUTLINES: Readonly<Record<NonNullable<Piece['stuff']>, string>> = {
  paper: 'M0 -1C.62 -.62 .74 .2 0 1C-.74 .2 -.62 -.62 0 -1Z',
  tin: 'M0 -1A1 1 0 1 1 0 1A1 1 0 1 1 0 -1Z',
  glass: 'M0 -1C.2 -.5 .8 -.12 .8 .28A.8 .72 0 0 1 -.8 .28C-.8 -.12 -.2 -.5 0 -1Z',
  brass: 'M0 -1C.98 -.86 1.24 .34 .5 1C.62 .26 .2 -.22 -.92 -.2C-.72 -.66 -.4 -.94 0 -1Z',
};

const MARKS: Readonly<Record<NonNullable<Piece['stuff']>, string>> = {
  paper: 'M0 -.86V.8M0 -.3L.32 -.5M0 0L.4 -.24M0 .3L.3 .08',
  tin: 'M0 -.72A.1 .1 0 1 0 .01 -.72',
  glass: 'M-.46 .34A.5 .5 0 0 0 -.1 .74',
  brass: 'M.12 -.72C.68 -.5 .84 .04 .66 .5',
};

export const Glyph = (props: { readonly stuff: NonNullable<Piece['stuff']> }): JSX.Element => (
  <svg viewBox="-1.3 -1.2 2.6 2.4" aria-hidden="true" data-stuff={props.stuff}>
    <path class="cp-body" d={OUTLINES[props.stuff]} />
    <path class="cp-mark" d={MARKS[props.stuff]} />
  </svg>
);

function Thing(props: {
  readonly piece: Piece | undefined;
  readonly hung: Hung;
  readonly turn: number;
}): JSX.Element {
  const stuff = () => props.piece?.stuff ?? 'tin';
  const wide = () => 0.42 + 0.58 * Math.abs(Math.cos(props.turn));
  return (
    <g data-stuff={stuff()}>
      <path
        class="cp-thread"
        d={\`M\${props.hung.from.x} \${props.hung.from.y}V\${props.hung.y - props.hung.size + 1}\`}
      />
      <g
        transform={\`translate(\${props.hung.x} \${props.hung.y}) scale(\${props.hung.size * wide()} \${props.hung.size})\`}
      >
        <path class="cp-body" d={OUTLINES[stuff()]} />
        <path class="cp-mark" d={MARKS[stuff()]} />
      </g>
    </g>
  );
}

function Hangs(): JSX.Element {
  const hanging = useRig();
  const rods = (): JSX.Element => (
    <For each={hanging.rig().arms} keyed={false}>
      {(arm, index) => (
        <g>
          <path
            class="cp-thread"
            d={\`M\${arm().from.x} \${arm().from.y}L\${arm().pivot.x} \${arm().pivot.y}\`}
          />
          <path
            class="cp-rod"
            d={\`M\${arm().pieceEnd.x} \${arm().pieceEnd.y}Q\${arm().pivot.x} \${arm().pivot.y - 1} \${arm().restEnd.x} \${arm().restEnd.y}\`}
          />
          <circle class="cp-loop" cx={arm().pivot.x} cy={arm().pivot.y - 3} r="4" />
          <Thing
            piece={hanging.now().arms[index]?.piece}
            hung={arm().piece}
            turn={hanging.spin() * (1 + index * 0.23) + index * 0.9}
          />
        </g>
      )}
    </For>
  );
  return (
    <>
      {rods()}
      <Thing piece={hanging.now().last} hung={hanging.rig().last} turn={hanging.spin() * 0.8} />
    </>
  );
}

export function Room(): JSX.Element {
  const hanging = useRig();
  return (
    <div class="cp-room" aria-hidden="true">
      <div class="cp-light" />
      <svg
        class="cp-air"
        viewBox={\`0 0 \${hanging.room().width} \${hanging.room().height}\`}
        preserveAspectRatio="xMidYMin meet"
      >
        <g
          class="cp-shade"
          transform={hanging.room() === WIDE ? 'translate(74 34)' : 'translate(22 14)'}
        >
          <Hangs />
        </g>
        <Show when={hanging.room().hook}>
          {(hook) => <path class="cp-hook" d={\`M\${hook().x} 0V\${hook().y}\`} />}
        </Show>
        <g class="cp-real">
          <Hangs />
        </g>
      </svg>
    </div>
  );
}
`;export{e as default};