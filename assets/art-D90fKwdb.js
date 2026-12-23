var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { Art, Kind } from './data';
import { heapOf, scatter, strokes } from './logic';

const riceGrains = strokes(scatter(150, 33, 4), 4.6);
const peaSpots = scatter(34, 31, 8);
const leafSpots = scatter(17, 28, 12);

export const LemonSlice = (props: { readonly at?: string }): JSX.Element => (
  <g transform={props.at}>
    <circle r="17" fill="#e5a917" />
    <circle r="15.4" fill="#fbeeb0" />
    <For each={[0, 45, 90, 135, 180, 225, 270, 315]}>
      {(turn) => (
        <path
          d="M0 -2.200L4.6 -12Q0 -15.5 -4.6 -12Z"
          fill="#f6cf3d"
          stroke="#f9df74"
          stroke-width="1.2"
          transform={\`rotate(\${turn})\`}
        />
      )}
    </For>
  </g>
);

export const Leaf = (props: { readonly at?: string }): JSX.Element => (
  <g transform={props.at}>
    <path
      d="M0 9Q-2 4 -7 5Q-10 1 -7 -1Q-9 -6 -4 -6Q-3 -11 0 -11Q3 -11 4 -6Q9 -6 7 -1Q10 1 7 5Q2 4 0 9Z"
      fill="#4d7a34"
    />
    <path d="M0 11V-7M0 1L-5 -1M0 1L5 -1" stroke="#93b46b" stroke-width="1" />
  </g>
);

const Dish = (props: {
  readonly outer: string;
  readonly rim: string;
  readonly inner: string;
}): JSX.Element => (
  <g>
    <circle r="47" fill={props.outer} />
    <circle r="45" stroke={props.rim} stroke-width="4" />
    <circle r="40" fill={props.inner} />
    <path d="M-37 -14A40 40 0 0 1 14 -37" stroke="#2b1a0a" stroke-width="5" opacity="0.2" />
    <path d="M20 40A45 45 0 0 0 42 16" stroke="#fff" stroke-width="3" opacity="0.6" />
  </g>
);

const fills: Readonly<Record<Kind, (heap: () => number) => JSX.Element>> = {
  rice: (heap) => (
    <g>
      <Dish outer="#d8cdb8" rim="#f7f0e2" inner="#c6b799" />
      <g style={{ transform: \`scale(\${heap()})\` }} class="ah-heap">
        <circle r="34" fill="#efe4c8" />
        <path d={riceGrains} stroke="#cdb98f" stroke-width="3.8" />
        <path d={riceGrains} stroke="#fffaf0" stroke-width="2.6" />
      </g>
    </g>
  ),
  stock: (heap) => (
    <g>
      <path d="M34 -30L64 -56" stroke="#8a4a26" stroke-width="13" />
      <path d="M36 -32L62 -55" stroke="#dc9362" stroke-width="4" />
      <Dish outer="#9a5429" rim="#d98d59" inner="#7a3f1d" />
      <g style={{ transform: \`scale(\${heap()})\` }} class="ah-heap">
        <circle r="34" fill="#c98a2b" />
        <circle r="30" fill="#dca648" />
        <path d="M-19 -9A21 21 0 0 1 4 -21" stroke="#fbe2a4" stroke-width="4" />
        <circle cx="12" cy="9" r="5" stroke="#f0c878" stroke-width="1.8" />
        <circle cx="-9" cy="14" r="3" stroke="#f0c878" stroke-width="1.6" />
      </g>
    </g>
  ),
  oil: (heap) => (
    <g>
      <Dish outer="#5d6f70" rim="#93a5a2" inner="#42504f" />
      <g style={{ transform: \`scale(\${heap()})\` }} class="ah-heap">
        <path
          d="M-24 -8C-24 -28 2 -30 16 -21C32 -11 30 14 15 23C-3 33 -25 16 -24 -8Z"
          fill="#b59a1c"
        />
        <path
          d="M-18 -7C-18 -22 2 -24 13 -16C26 -8 24 11 12 18C-3 26 -18 12 -18 -7Z"
          fill="#d8bd3a"
        />
        <path d="M-9 -10A15 15 0 0 1 5 -15" stroke="#fff6bd" stroke-width="4" />
      </g>
    </g>
  ),
  lemon: (heap) => (
    <g>
      <rect x="-49" y="-37" width="98" height="74" rx="13" fill="#8b5a30" />
      <rect x="-47" y="-38" width="94" height="71" rx="12" fill="#b67d49" />
      <path
        d="M-40 -22H34M-42 -8H42M-38 9H40M-40 22H30"
        stroke="#9b6635"
        stroke-width="1.6"
        opacity="0.7"
      />
      <circle cx="38" cy="-28" r="4" fill="#6f4522" />
      <g style={{ transform: \`scale(\${heap()})\` }} class="ah-heap">
        <path
          d="M-37 6C-37 -12 -21 -20 -8 -15L-2 -18L-3 -11C6 0 1 18 -14 21C-27 23 -37 17 -37 6Z"
          fill="#cf9611"
        />
        <path
          d="M-35 3C-35 -12 -21 -18 -9 -13L-3 -16L-5 -10C3 0 -2 14 -14 17C-26 19 -35 13 -35 3Z"
          fill="#f5c62c"
        />
        <path d="M-29 0C-28 -8 -22 -12 -16 -12" stroke="#fdeb9c" stroke-width="4" />
        <LemonSlice at="translate(17 8) rotate(12)" />
      </g>
    </g>
  ),
  peas: (heap) => (
    <g>
      <Dish outer="#a34a2a" rim="#cf7449" inner="#7c3319" />
      <g style={{ transform: \`scale(\${heap()})\` }} class="ah-heap">
        <For each={peaSpots}>
          {(spot) => (
            <g transform={\`translate(\${spot.x} \${spot.y})\`}>
              <circle r="6.2" fill="#567a24" />
              <circle r="5.4" cx="-0.6" cy="-0.7" fill="#8fb544" />
              <circle r="1.5" cx="-2.2" cy="-2.4" fill="#dcebaa" />
            </g>
          )}
        </For>
      </g>
    </g>
  ),
  parsley: (heap) => (
    <g>
      <Dish outer="#6f4a2a" rim="#a87a4b" inner="#54351b" />
      <g style={{ transform: \`scale(\${heap()})\` }} class="ah-heap">
        <For each={leafSpots}>
          {(spot) => (
            <Leaf at={\`translate(\${spot.x} \${spot.y}) rotate(\${spot.turn * 115}) scale(1.15)\`} />
          )}
        </For>
      </g>
    </g>
  ),
};

export const BowlArt = (props: { readonly kind: Kind; readonly amount: number }): JSX.Element => (
  <svg viewBox="-56 -56 112 112" aria-hidden="true" fill="none" stroke-linecap="round">
    {fills[props.kind](() => heapOf(props.kind, props.amount))}
  </svg>
);

const glyphs: Readonly<Record<Art, () => JSX.Element>> = {
  oil: () => (
    <path d="M16 4C22 13 25 17 25 21A9 9 0 0 1 7 21C7 17 10 13 16 4ZM12 22A5 5 0 0 0 16 26" />
  ),
  rice: () => (
    <path d="M7 14L11 9M15 12L20 9M23 17L26 12M9 22L14 19M18 22L22 23M12 28L17 27M4 20L5 24M25 26L28 22" />
  ),
  simmer: () => (
    <path d="M5 17H27V22Q27 28 21 28H11Q5 28 5 22ZM2 18H5M27 18H30M11 12Q8 9 11 6T11 1M18 12Q15 9 18 6T18 1" />
  ),
  peas: () => (
    <path d="M4 12Q12 27 28 18Q22 5 4 12ZM11 14.500A2.5 2.5 0 1 0 11.1 14.500M17 13.500A3 3 0 1 0 17.1 13.500M23 14A2.2 2.2 0 1 0 23.1 14" />
  ),
  zest: () => (
    <path d="M16 4A12 12 0 1 0 16.1 4M16 16V6M16 16L25 12M16 16L23 24M16 16L9 24M16 16L7 12" />
  ),
};

export const StepGlyph = (props: { readonly art: Art }): JSX.Element => (
  <svg
    viewBox="0 0 32 32"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    stroke-width="2.3"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    {glyphs[props.art]()}
  </svg>
);
`;export{e as default};