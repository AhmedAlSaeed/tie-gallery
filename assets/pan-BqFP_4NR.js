var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { Kind } from './data';
import type { Ingredient } from './schema';
import { Leaf, LemonSlice } from './art';
import { mixed, panSize, scatter, strokes } from './logic';

const grains = mixed(scatter(700, 108, 2), 263);
const greens = mixed(scatter(110, 100, 21), 47);
const herbs = mixed(scatter(40, 94, 33), 17);
const slices: readonly (readonly [number, number, number])[] = [
  [-46, -38, 10],
  [44, 34, 70],
  [38, -48, 130],
  [-50, 38, 200],
  [0, 72, 250],
  [2, -80, 300],
  [80, -8, 20],
  [-82, 0, 80],
];

export const Pan = (props: {
  readonly rows: readonly Ingredient[];
  readonly servings: number;
  readonly served: boolean;
  readonly ref: (element: Element) => void;
}): JSX.Element => {
  const total = (kind: Kind): number =>
    (props.rows.find((row) => row.name === kind)?.amount ?? 0) * props.servings;
  const share = (kind: Kind, most: number, all: number): number =>
    Math.round(Math.min(all, Math.max(0, (total(kind) / most) * all)));
  const rice = createMemo(() => strokes(grains.slice(0, 240 + share('rice', 600, 460)), 5.4));
  const slicesShown = createMemo(() =>
    slices.slice(0, Math.min(8, Math.ceil(total('lemon') * 1.5) + 1)),
  );
  return (
    <div class="ah-pan" aria-hidden="true" ref={(element) => props.ref(element)}>
      <svg
        viewBox="-160 -160 390 320"
        fill="none"
        stroke-linecap="round"
        style={{ '--pan': panSize(props.servings) }}
      >
        <defs>
          <radialGradient id="ah-iron" cx="0.4" cy="0.34">
            <stop offset="0" stop-color="#4d4742" />
            <stop offset="0.75" stop-color="#2c2825" />
            <stop offset="1" stop-color="#1c1917" />
          </radialGradient>
        </defs>
        <g class="ah-pan-body">
          <g opacity="0.32" fill="#3b210d" transform="translate(13 17)">
            <circle r="148" />
            <rect x="130" y="-17" width="96" height="34" rx="17" />
          </g>
          <path
            d="M136 -20C160 -15 176 -16 204 -17Q224 -17 224 0Q224 17 204 17C176 16 160 15 136 20Z"
            fill="#2b2724"
          />
          <path d="M150 -11Q176 -8 203 -10" stroke="#67605a" stroke-width="3.5" />
          <circle cx="208" r="6.5" fill="#b9824c" />
          <circle r="148" fill="url(#ah-iron)" />
          <circle r="145" stroke="#615a53" stroke-width="3" />
          <circle r="126" fill="#211d1a" />
          <path
            d="M-117 -42A124 124 0 0 1 -20 -122"
            stroke="#0d0b0a"
            stroke-width="7"
            opacity="0.6"
          />
          <path d="M60 129A143 143 0 0 0 129 60" stroke="#8c837a" stroke-width="4" opacity="0.7" />
          <g class="ah-stew" data-out={props.served ? '' : undefined}>
            <circle r="118" fill="#b9791f" />
            <circle r="113" fill="#d9a03c" />
            <path d={rice()} stroke="#b07f2c" stroke-width="6" transform="translate(1.2 1.8)" />
            <path d={rice()} stroke="#fdeec2" stroke-width="4.6" />
            <For each={greens.slice(0, share('peas', 320, 96))}>
              {(spot) => (
                <g transform={\`translate(\${spot.x} \${spot.y})\`}>
                  <circle r="5" fill="#4f7420" />
                  <circle r="4.2" cx="-0.5" cy="-0.6" fill="#93ba46" />
                </g>
              )}
            </For>
            <For each={slicesShown()}>
              {([x, y, turn]) => (
                <LemonSlice at={\`translate(\${x} \${y}) rotate(\${turn}) scale(1.15)\`} />
              )}
            </For>
            <For each={herbs.slice(0, share('parsley', 32, 40))}>
              {(spot) => (
                <Leaf at={\`translate(\${spot.x} \${spot.y}) rotate(\${spot.turn * 115}) scale(.62)\`} />
              )}
            </For>
          </g>
          <g
            class="ah-steam"
            stroke="#fffaf0"
            stroke-width="11"
            data-out={props.served ? '' : undefined}
          >
            <path d="M-40 30C-70 0 -14 -24 -44 -62S-20 -112 -40 -130" />
            <path d="M22 44C-8 12 50 -14 18 -52S44 -104 22 -128" />
            <path d="M72 14C48 -8 92 -34 68 -62S86 -100 72 -116" />
          </g>
        </g>
      </svg>
    </div>
  );
};
`;export{e as default};