var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { Ink, Paper } from './data';

const SPOKES = Array.from({ length: 16 }, (_, index) => index * 22.5);
const PETALS = [0, 60, 120, 180, 240, 300] as const;

export function PosterArt(props: { readonly paper: Paper; readonly ink: Ink }): JSX.Element {
  return (
    <svg class="pr-art" viewBox="0 0 420 520" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <filter id="pr-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".78"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <pattern id="pr-halftone" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.7" fill={props.ink.color} />
          <circle cx="9" cy="9" r="1.2" fill={props.ink.color} />
        </pattern>
      </defs>
      <g class="pr-art-plate">
        <For each={SPOKES}>
          {(angle) => (
            <line
              x1="294"
              y1="128"
              x2="294"
              y2="6"
              stroke={props.ink.color}
              stroke-width="10"
              transform={\`rotate(\${angle} 294 128)\`}
              opacity=".9"
            />
          )}
        </For>
        <circle cx="284" cy="132" r="106" fill={props.ink.second} opacity=".92" />
        <circle cx="312" cy="122" r="80" fill={props.ink.color} opacity=".86" />
        <circle cx="312" cy="122" r="53" fill={props.paper.color} opacity=".76" />
        <circle cx="312" cy="122" r="19" fill={props.ink.second} opacity=".9" />
        <rect x="0" y="250" width="420" height="170" fill="url(#pr-halftone)" opacity=".55" />
        <path
          d="M -30 326 C 46 284 108 350 184 316 C 262 280 330 326 452 282 L 452 326 C 338 356 258 316 184 346 C 106 376 44 314 -30 354 Z"
          fill={props.ink.second}
          opacity=".9"
        />
        <path
          d="M -30 368 C 44 328 118 390 190 356 C 264 322 330 362 452 324 L 452 362 C 342 392 262 358 190 386 C 116 414 42 356 -30 396 Z"
          fill={props.ink.color}
          opacity=".86"
        />
        <g transform="translate(346 222)">
          <For each={PETALS}>
            {(angle) => (
              <ellipse
                cx="0"
                cy="-25"
                rx="9"
                ry="21"
                fill={props.ink.second}
                transform={\`rotate(\${angle})\`}
              />
            )}
          </For>
          <circle r="12" fill={props.paper.color} />
          <circle r="5" fill={props.ink.color} />
        </g>
        <g fill="none" stroke={props.ink.color} stroke-width="3">
          <path d="M28 42 H 150" />
          <path d="M28 42 V 74" />
          <path d="M392 478 H 270" />
          <path d="M392 478 V 446" />
        </g>
        <circle cx="62" cy="472" r="18" fill={props.ink.color} opacity=".8" />
        <circle cx="62" cy="472" r="8" fill={props.paper.color} opacity=".85" />
      </g>
      <rect x="0" y="0" width="420" height="520" filter="url(#pr-grain)" opacity=".2" />
    </svg>
  );
}
`;export{e as default};