var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { Site } from './data';

const FISH = [
  { x: 126, y: 112, scale: 0.85, tone: '#e7b65f' },
  { x: 168, y: 128, scale: 0.65, tone: '#f0d6a2' },
  { x: 204, y: 110, scale: 0.75, tone: '#65c7c1' },
  { x: 250, y: 130, scale: 0.58, tone: '#e7b65f' },
  { x: 292, y: 108, scale: 0.7, tone: '#f0d6a2' },
  { x: 160, y: 176, scale: 0.55, tone: '#65c7c1' },
  { x: 326, y: 128, scale: 0.52, tone: '#e7b65f' },
] as const;

const BUBBLE_BATCHES = [
  {
    className: 'reef-bubbles-a',
    bubbles: [
      [86, 268, 3],
      [94, 242, 1.8],
      [72, 218, 2.2],
    ],
  },
  {
    className: 'reef-bubbles-b',
    bubbles: [
      [468, 286, 2.6],
      [482, 258, 1.6],
      [456, 230, 2.4],
    ],
  },
  {
    className: 'reef-bubbles-c',
    bubbles: [
      [212, 252, 2.2],
      [224, 224, 1.4],
      [200, 196, 1.8],
    ],
  },
  {
    className: 'reef-bubbles-d',
    bubbles: [
      [394, 294, 2.4],
      [406, 270, 1.7],
      [382, 246, 1.4],
    ],
  },
] as const;

export interface ReefArtProps {
  readonly site: Site;
  readonly depth: string;
  readonly spot: readonly [number, number];
}

export function ReefArt(props: ReefArtProps): JSX.Element {
  return (
    <div class="reef-art">
      <div class="reef-art-head">
        <div class="reef-brand">
          <span class="reef-brand-mark" aria-hidden="true">
            <svg viewBox="0 0 34 34" xmlns="http://www.w3.org/2000/svg">
              <circle
                cx="17"
                cy="17"
                r="15"
                fill="none"
                stroke="currentColor"
                stroke-width="1"
                opacity=".6"
              />
              <path
                d="M6 19 C 10 15 14 23 18 19 C 22 15 26 23 29 19"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              />
              <circle cx="17" cy="10" r="2.4" fill="currentColor" />
            </svg>
          </span>
          <div>
            <span class="reef-brand-kicker">Andaman Sea · 11°04′N 92°44′E</span>
            <span class="reef-brand-name">Reef Survey Unit</span>
          </div>
        </div>
        <span class="reef-art-serial">Expedition 07 · 2027</span>
      </div>

      <div class="reef-art-title">
        <div>
          <p class="reef-art-kicker">Dive expedition · Field log</p>
          <h2 id="reef-title" class="reef-heading">
            <span>Reef</span>
            <em>Log</em>
          </h2>
          <p class="reef-art-sub">Three stations below the surface. Log what the reef remembers.</p>
        </div>
        <div class="reef-depth-badge" aria-hidden="true">
          <span>計画</span>
          <strong>-{props.depth}m</strong>
        </div>
      </div>

      <div class="reef-readout">
        <div>
          <span>Site</span>
          <strong>{props.site.name}</strong>
        </div>
        <div>
          <span>Plan</span>
          <strong>-{props.depth} m</strong>
        </div>
        <div>
          <span>Visibility</span>
          <strong>{props.site.visibility}</strong>
        </div>
      </div>

      <div class="reef-scene">
        <svg
          class="reef-svg"
          viewBox="0 0 540 320"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-labelledby="reef-scene-title"
        >
          <title id="reef-scene-title">
            Underwater scene at {props.site.name} with a diver descending to {props.depth} metres
          </title>
          <defs>
            <linearGradient id="reef-water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0c5a68" />
              <stop offset="48%" stop-color="#073746" />
              <stop offset="100%" stop-color="#031724" />
            </linearGradient>
            <linearGradient id="reef-ray-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#c8fff4" stop-opacity=".34" />
              <stop offset="100%" stop-color="#c8fff4" stop-opacity="0" />
            </linearGradient>
            <linearGradient id="reef-floor-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#15505e" stop-opacity=".48" />
              <stop offset="100%" stop-color="#031724" />
            </linearGradient>
            <radialGradient id="reef-glow" cx="50%" cy="0%" r="80%">
              <stop offset="0%" stop-color="#8debe5" stop-opacity=".34" />
              <stop offset="100%" stop-color="#8debe5" stop-opacity="0" />
            </radialGradient>
            <pattern id="reef-specks" width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="3" r=".8" fill="#9ceee2" opacity=".22" />
              <circle cx="9" cy="10" r=".6" fill="#9ceee2" opacity=".15" />
            </pattern>
          </defs>
          <rect width="540" height="320" fill="url(#reef-water)" />
          <rect width="540" height="320" fill="url(#reef-specks)" />
          <rect width="540" height="120" fill="url(#reef-glow)" />
          <g fill="none" stroke="#8cece3" stroke-width=".7" stroke-dasharray="3 8" opacity=".16">
            <path d="M0 80 H540" />
            <path d="M0 160 H540" />
            <path d="M0 240 H540" />
          </g>
          <g class="reef-depth-marks" fill="#9ceee2" opacity=".34">
            <text x="526" y="76" text-anchor="end">
              10 m
            </text>
            <text x="526" y="156" text-anchor="end">
              20 m
            </text>
            <text x="526" y="236" text-anchor="end">
              30 m
            </text>
          </g>
          <path
            d="M0 0 H540 V22 C 490 32 448 28 404 22 C 352 15 316 30 268 24 C 214 17 178 30 128 24 C 82 18 44 30 0 22 Z"
            fill="#0a4f60"
            opacity=".88"
          />
          <path
            d="M0 23 C 44 31 82 19 128 25 C 178 31 214 18 268 25 C 316 31 352 16 404 23 C 448 29 490 33 540 23"
            fill="none"
            stroke="#9bece2"
            stroke-width="1.2"
            opacity=".4"
          />
          <g class="reef-rays" fill="url(#reef-ray-grad)">
            <path d="M74 0 H138 L252 320 H108 Z" />
            <path d="M188 0 H240 L330 320 H218 Z" opacity=".7" />
            <path d="M310 0 H372 L458 320 H344 Z" opacity=".8" />
            <path d="M438 0 H478 L522 320 H454 Z" opacity=".52" />
          </g>
          <path
            d="M0 252 C 38 236 74 242 104 228 C 128 218 152 222 176 238 L 176 320 L 0 320 Z"
            fill="#083344"
            opacity=".82"
          />
          <path
            d="M390 262 C 420 236 452 228 480 236 C 506 242 524 258 540 252 L 540 320 H 390 Z"
            fill="#083445"
            opacity=".76"
          />
          <path
            d="M160 286 C 204 268 246 274 282 260 C 320 246 352 254 386 278 L 386 320 H 160 Z"
            fill="#062b3b"
            opacity=".82"
          />
          <g class="reef-manta">
            <path
              d="M322 96 C 340 82 358 80 372 90 L 394 96 L 390 101 L 370 96 C 358 112 336 114 322 102 Z"
              fill="#0d4656"
              opacity=".68"
            />
            <path
              d="M322 99 C 310 95 302 90 292 88"
              fill="none"
              stroke="#0d4656"
              stroke-width="2"
              stroke-linecap="round"
              opacity=".56"
            />
          </g>
          <g class="reef-fish-school">
            <For each={FISH}>
              {(fish) => (
                <path
                  d="M-7 0 Q-2 -4 4 0 Q-2 4 -7 0 Z M-7 0 L-11 -3 L-10 0 L-11 3 Z"
                  transform={\`translate(\${fish.x} \${fish.y}) scale(\${fish.scale})\`}
                  fill={fish.tone}
                  opacity=".86"
                />
              )}
            </For>
          </g>
          <path
            d="M0 300 C 50 288 112 294 168 286 C 238 276 296 288 360 280 C 418 272 482 284 540 274 L 540 320 H 0 Z"
            fill="url(#reef-floor-grad)"
          />
          <path
            d="M0 312 C 70 300 120 308 184 300 C 256 292 314 302 378 294 C 436 288 486 298 540 290 L 540 320 H 0 Z"
            fill="#031724"
            opacity=".68"
          />
          <g class="reef-kelp" fill="none" stroke-linecap="round">
            <path
              d="M188 304 C 180 274 198 252 190 224 C 184 202 194 184 190 168"
              stroke="#2f9d80"
              stroke-width="4"
            />
            <path d="M206 304 C 214 280 200 260 208 236" stroke="#52b893" stroke-width="3" />
            <path d="M426 306 C 436 282 422 262 432 238" stroke="#2f9d80" stroke-width="3.5" />
          </g>
          <g class="reef-coral-left" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path
              d="M58 298 C 56 280 52 264 44 250 M54 278 C 42 272 32 266 28 254 M56 284 C 68 276 78 268 84 252 M48 260 C 42 250 40 240 44 228 M68 266 C 74 256 76 246 72 236"
              stroke="#eb8b79"
              stroke-width="5.5"
            />
            <path
              d="M46 246 C 40 238 38 230 42 220 M66 250 C 72 244 76 234 74 226"
              stroke="#f3b084"
              stroke-width="3.2"
            />
            <path
              d="M112 300 C 112 284 118 268 126 258 M116 280 C 108 272 102 264 98 252 M122 272 C 132 264 140 258 144 244"
              stroke="#d7a65c"
              stroke-width="4.6"
            />
            <path
              d="M20 292 C 16 278 22 266 30 258 M28 282 C 18 276 12 266 12 256"
              stroke="#7fd3c3"
              stroke-width="3.8"
            />
            <g fill="#f4a27e" stroke="none">
              <circle cx="42" cy="220" r="3.2" />
              <circle cx="74" cy="226" r="3" />
              <circle cx="98" cy="252" r="2.7" />
              <circle cx="144" cy="244" r="2.8" />
              <circle cx="30" cy="258" r="2.6" />
              <circle cx="12" cy="256" r="2.4" />
            </g>
          </g>
          <g class="reef-coral-right" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path
              d="M460 304 C 462 286 470 272 482 262 M466 286 C 456 280 450 270 450 258 M474 274 C 484 266 490 256 492 244"
              stroke="#e78977"
              stroke-width="5"
            />
            <path
              d="M508 308 C 506 292 512 278 522 268 M514 286 C 526 280 532 272 536 262"
              stroke="#eab46d"
              stroke-width="4"
            />
            <g fill="#f0ac83" stroke="none">
              <circle cx="486" cy="262" r="3" />
              <circle cx="450" cy="258" r="2.6" />
              <circle cx="492" cy="244" r="2.8" />
              <circle cx="522" cy="268" r="2.5" />
              <circle cx="536" cy="262" r="2.2" />
            </g>
          </g>
          <g
            transform="translate(332 292)"
            fill="none"
            stroke="#df8a6e"
            stroke-width="2"
            stroke-linecap="round"
          >
            <path d="M0 10 L0 -18 M0 4 L-12 -12 M0 0 L12 -14 M0 -6 L-7 -22 M0 -8 L6 -24" />
            <g fill="#f5b18d" stroke="none">
              <circle cx="0" cy="-20" r="1.8" />
              <circle cx="-12.5" cy="-13" r="1.6" />
              <circle cx="12.5" cy="-15" r="1.7" />
              <circle cx="-7" cy="-23" r="1.4" />
              <circle cx="6.5" cy="-25" r="1.5" />
            </g>
          </g>
          <For each={BUBBLE_BATCHES}>
            {(batch) => (
              <g class={\`reef-bubbles \${batch.className}\`} fill="#c9fff7">
                <For each={batch.bubbles}>
                  {(bubble) => <circle cx={bubble[0]} cy={bubble[1]} r={bubble[2]} opacity=".55" />}
                </For>
              </g>
            )}
          </For>
          <g
            class="reef-diver"
            style={{
              transform: \`translate(\${props.spot[0]}px, \${props.spot[1]}px) scaleX(-1)\`,
            }}
          >
            <g class="reef-diver-float">
              <path d="M-26 5 L-43 0 L-39 8 L-26 10 Z" fill="#0a2a3a" />
              <path
                d="M-25 2 C -16 -5 -4 -6 7 -2 C 15 1 20 5 25 6 L 27 9 C 22 12 16 10 11 8 C 0 11 -13 11 -25 8 Z"
                fill="#103247"
              />
              <rect x="-8" y="-13" width="19" height="9" rx="4" fill="#d8bd58" />
              <rect x="-6" y="-11" width="15" height="2" rx="1" fill="#f6e8ad" opacity=".7" />
              <circle cx="14" cy="-2" r="7.2" fill="#103247" />
              <path d="M9 -5 L22 -1 L9 3 Z" fill="#72e5d8" opacity=".9" />
              <path
                d="M8 1 C 12 4 16 5 20 4"
                fill="none"
                stroke="#a9f2e9"
                stroke-width="1.2"
                stroke-linecap="round"
              />
              <path d="M22 6 L29 13 L22 13 Z" fill="#0a2a3a" />
              <circle cx="25" cy="-12" r="2.2" fill="#d5fbf6" opacity=".78" />
              <circle cx="31" cy="-17" r="1.6" fill="#d5fbf6" opacity=".6" />
              <circle cx="27" cy="-23" r="1.2" fill="#d5fbf6" opacity=".45" />
            </g>
          </g>
        </svg>
      </div>

      <div class="reef-art-foot">
        <span>Andaman Sea · 11°04′N 92°44′E</span>
        <span>Dive plan · 03 stations</span>
      </div>
    </div>
  );
}
`;export{e as default};