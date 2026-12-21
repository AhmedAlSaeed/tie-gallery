var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';

const LEAVES = [
  { x: 232, y: 314, angle: -42, scale: 1.04, tone: '#2f6048' },
  { x: 234, y: 284, angle: 38, scale: 0.92, tone: '#3d7756' },
  { x: 229, y: 250, angle: -56, scale: 1.1, tone: '#27523d' },
  { x: 231, y: 222, angle: 48, scale: 0.86, tone: '#4a8561' },
  { x: 232, y: 194, angle: -46, scale: 0.94, tone: '#35694f' },
  { x: 239, y: 166, angle: 35, scale: 0.78, tone: '#5b9168' },
  { x: 249, y: 140, angle: -38, scale: 0.76, tone: '#2d5b44' },
  { x: 256, y: 116, angle: 28, scale: 0.64, tone: '#4d8960' },
  { x: 272, y: 196, angle: 18, scale: 0.72, tone: '#3a7056' },
  { x: 210, y: 274, angle: 148, scale: 0.8, tone: '#316049' },
  { x: 256, y: 286, angle: 122, scale: 0.74, tone: '#4a8561' },
] as const;

const PETALS = [0, 42, 82, 124, 166, 208, 250, 292, 334] as const;
const INNER_PETALS = [20, 78, 138, 198, 258, 318] as const;

export function FieldSprig(): JSX.Element {
  return (
    <svg viewBox="0 0 30 46" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 45 C 12 32 15 20 18 5" fill="none" stroke="currentColor" stroke-width="1.1" />
      <path d="M15 32 C 8 28 4 21 3 14 C 10 16 15 22 15 32 Z" fill="currentColor" opacity=".8" />
      <path d="M15 23 C 21 20 25 15 26 8 C 20 9 16 14 15 23 Z" fill="currentColor" opacity=".65" />
      <path d="M16 13 C 11 10 9 6 9 2 C 14 3 16 7 16 13 Z" fill="currentColor" opacity=".75" />
      <circle cx="18" cy="5" r="2.4" fill="currentColor" opacity=".9" />
    </svg>
  );
}

export function FieldBloom(): JSX.Element {
  return (
    <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(20 20)">
        <ellipse rx="5.5" ry="12" fill="currentColor" opacity=".55" transform="rotate(0)" />
        <ellipse rx="5.5" ry="12" fill="currentColor" opacity=".55" transform="rotate(72)" />
        <ellipse rx="5.5" ry="12" fill="currentColor" opacity=".55" transform="rotate(144)" />
        <ellipse rx="5.5" ry="12" fill="currentColor" opacity=".55" transform="rotate(216)" />
        <ellipse rx="5.5" ry="12" fill="currentColor" opacity=".55" transform="rotate(288)" />
        <circle r="4.2" fill="#f6dfae" />
        <circle r="1.8" fill="#7d4f24" />
      </g>
    </svg>
  );
}

export function BotanicalPlate(props: { readonly valid: boolean }): JSX.Element {
  return (
    <div class="bot-plate" data-bloom={props.valid ? 'true' : 'false'}>
      <svg
        class="bot-illustration"
        viewBox="0 0 460 400"
        role="img"
        aria-labelledby="bot-illustration-title"
      >
        <title id="bot-illustration-title">
          Pressed flowering branch with layered blossoms and hand-inked leaves
        </title>
        <defs>
          <linearGradient id="bot-leaf-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#6ea37b" />
            <stop offset="55%" stop-color="#3c7755" />
            <stop offset="100%" stop-color="#1d4633" />
          </linearGradient>
          <linearGradient id="bot-leaf-b" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#8cb78c" />
            <stop offset="60%" stop-color="#4e8760" />
            <stop offset="100%" stop-color="#274f3b" />
          </linearGradient>
          <linearGradient id="bot-stem" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#4a3a25" />
            <stop offset="55%" stop-color="#745a35" />
            <stop offset="100%" stop-color="#3a2b1a" />
          </linearGradient>
          <radialGradient id="bot-petal-a" cx="42%" cy="32%" r="76%">
            <stop offset="0%" stop-color="#fffdf5" />
            <stop offset="52%" stop-color="#f7e8d2" />
            <stop offset="100%" stop-color="#d8b790" />
          </radialGradient>
          <radialGradient id="bot-petal-b" cx="46%" cy="30%" r="80%">
            <stop offset="0%" stop-color="#fff7e8" />
            <stop offset="60%" stop-color="#f0d6b8" />
            <stop offset="100%" stop-color="#c69a70" />
          </radialGradient>
          <radialGradient id="bot-petal-c" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stop-color="#f6c9a8" />
            <stop offset="100%" stop-color="#d68f6b" />
          </radialGradient>
          <radialGradient id="bot-bloom-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#f6d590" stop-opacity=".75" />
            <stop offset="100%" stop-color="#f6d590" stop-opacity="0" />
          </radialGradient>
          <filter id="bot-paper-grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".8"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <filter id="bot-soft-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow
              dx="0"
              dy="2"
              stdDeviation="2.4"
              flood-color="#493420"
              flood-opacity=".22"
            />
          </filter>
        </defs>
        <rect x="10" y="10" width="440" height="380" rx="4" fill="#f4ecd8" opacity=".36" />
        <g stroke="#b8a47f" stroke-width=".7" opacity=".32" fill="none" stroke-dasharray="2 8">
          <path d="M28 32 H432" />
          <path d="M28 368 H432" />
          <path d="M32 26 V374" />
          <path d="M428 26 V374" />
        </g>
        <g class="bot-bloom-glow" opacity=".28">
          <circle cx="304" cy="102" r="96" fill="url(#bot-bloom-glow)" />
        </g>
        <path
          d="M221 382 C 226 342 224 310 230 278 C 236 244 227 212 234 180 C 241 149 249 122 266 94"
          fill="none"
          stroke="url(#bot-stem)"
          stroke-width="6.5"
          stroke-linecap="round"
        />
        <path
          d="M234 232 C 268 220 296 204 322 184"
          fill="none"
          stroke="url(#bot-stem)"
          stroke-width="3.6"
          stroke-linecap="round"
        />
        <path
          d="M238 164 C 208 148 186 128 168 104"
          fill="none"
          stroke="url(#bot-stem)"
          stroke-width="3.2"
          stroke-linecap="round"
        />
        <path
          d="M252 128 C 278 112 298 104 320 100"
          fill="none"
          stroke="url(#bot-stem)"
          stroke-width="2.8"
          stroke-linecap="round"
        />
        <path
          d="M222 382 C 200 374 184 376 168 388"
          fill="none"
          stroke="#6b573a"
          stroke-width="2"
          stroke-linecap="round"
        />
        <path
          d="M222 382 C 238 376 254 380 268 392"
          fill="none"
          stroke="#6b573a"
          stroke-width="1.6"
          stroke-linecap="round"
        />
        <g filter="url(#bot-soft-shadow)">
          <For each={LEAVES}>
            {(leaf, index) => (
              <g
                transform={\`translate(\${leaf.x} \${leaf.y}) rotate(\${leaf.angle}) scale(\${leaf.scale})\`}
              >
                <path
                  d="M0 0 C -14 -16 -34 -24 -58 -22 C -54 -4 -36 13 -12 15 C -6 11 -2 6 0 0 Z"
                  fill={index() % 2 === 0 ? 'url(#bot-leaf-a)' : 'url(#bot-leaf-b)'}
                  stroke="#214331"
                  stroke-width="1.1"
                />
                <path
                  d="M-2 2 C -18 -2 -38 -10 -54 -20"
                  fill="none"
                  stroke="#d5dfbd"
                  stroke-width=".9"
                  opacity=".68"
                />
                <path
                  d="M-17 0 C -21 -6 -26 -11 -32 -15 M-29 -7 C -33 -12 -37 -15 -42 -17 M-12 5 C -16 1 -21 -2 -27 -4 M-26 2 C -32 2 -37 0 -42 -3"
                  fill="none"
                  stroke="#cbd8b1"
                  stroke-width=".65"
                  opacity=".56"
                />
                <path
                  d="M-6 -4 C -15 -12 -27 -19 -43 -22"
                  fill="none"
                  stroke="#f0f4dd"
                  stroke-width=".5"
                  opacity=".4"
                />
              </g>
            )}
          </For>
        </g>
        <g class="bot-bloom-main" transform="translate(308 102)">
          <For each={PETALS}>
            {(angle) => (
              <g transform={\`rotate(\${angle})\`}>
                <path
                  d="M0 -8 C 19 -24 34 -54 24 -76 C 13 -92 -14 -91 -25 -74 C -34 -54 -17 -23 0 -8 Z"
                  fill="url(#bot-petal-a)"
                  stroke="#c6a27d"
                  stroke-width="1"
                  opacity=".94"
                />
                <path
                  d="M0 -16 C 2 -34 1 -56 -2 -74"
                  fill="none"
                  stroke="#c9a987"
                  stroke-width=".8"
                  opacity=".55"
                />
              </g>
            )}
          </For>
          <For each={INNER_PETALS}>
            {(angle) => (
              <g transform={\`rotate(\${angle}) scale(.68)\`}>
                <path
                  d="M0 -6 C 14 -18 25 -42 18 -58 C 9 -69 -11 -68 -19 -55 C -25 -40 -12 -17 0 -6 Z"
                  fill="url(#bot-petal-b)"
                  stroke="#b78963"
                  stroke-width=".9"
                  opacity=".96"
                />
                <path
                  d="M0 -13 C 1 -27 0 -43 -2 -56"
                  fill="none"
                  stroke="#b58d69"
                  stroke-width=".7"
                  opacity=".5"
                />
              </g>
            )}
          </For>
          <circle r="21" fill="url(#bot-petal-c)" opacity=".9" />
          <circle r="13" fill="#f4d394" opacity=".9" />
          <For each={Array.from({ length: 14 }, (_, index) => index)}>
            {(index) => {
              const angle = (index / 14) * Math.PI * 2;
              return (
                <g>
                  <path
                    d={\`M 0 0 L \${(Math.cos(angle) * 17).toFixed(1)} \${(Math.sin(angle) * 17).toFixed(1)}\`}
                    stroke="#8e5f2d"
                    stroke-width=".8"
                  />
                  <circle
                    cx={(Math.cos(angle) * 18).toFixed(1)}
                    cy={(Math.sin(angle) * 18).toFixed(1)}
                    r="1.5"
                    fill="#ffdc8c"
                    stroke="#a36e33"
                    stroke-width=".5"
                  />
                </g>
              );
            }}
          </For>
          <circle r="4" fill="#7d4f24" />
        </g>
        <g transform="translate(166 100) rotate(-14)">
          <path
            d="M0 0 C -9 11 -10 31 -1 45 C 8 31 7 11 0 0 Z"
            fill="url(#bot-leaf-b)"
            stroke="#2b513d"
            stroke-width="1"
          />
          <path d="M0 8 C 0 20 -1 31 -2 41" fill="none" stroke="#d5dfbd" stroke-width=".8" />
          <g transform="translate(-14 6)">
            <ellipse
              rx="9"
              ry="16"
              fill="url(#bot-petal-b)"
              stroke="#b78963"
              stroke-width=".9"
              transform="rotate(-26)"
            />
            <ellipse
              rx="8"
              ry="14"
              fill="url(#bot-petal-a)"
              stroke="#b78963"
              stroke-width=".9"
              transform="rotate(22)"
            />
            <circle cx="-1" cy="-5" r="4.5" fill="#e9b878" />
            <circle cx="-1" cy="-5" r="1.7" fill="#7d4f24" />
          </g>
        </g>
        <g transform="translate(318 184) rotate(-8)">
          <path
            d="M0 0 C -11 8 -14 26 -4 38 C 6 27 8 11 0 0 Z"
            fill="url(#bot-leaf-a)"
            stroke="#2b513d"
            stroke-width="1"
          />
          <g transform="translate(12 12)">
            <ellipse
              rx="7"
              ry="13"
              fill="url(#bot-petal-a)"
              stroke="#b78963"
              stroke-width=".8"
              transform="rotate(20)"
            />
            <ellipse
              rx="6"
              ry="11"
              fill="url(#bot-petal-b)"
              stroke="#b78963"
              stroke-width=".8"
              transform="rotate(-26)"
            />
            <circle r="3.5" fill="#e9b878" />
          </g>
        </g>
        <path d="M143 366 L 185 376 L 180 390 L 138 380 Z" fill="#dcccaa" opacity=".72" />
        <path d="M241 250 L 258 245 L 265 259 L 247 265 Z" fill="#dcccaa" opacity=".62" />
        <path d="M246 134 L 262 130 L 267 143 L 251 148 Z" fill="#dcccaa" opacity=".62" />
        <g fill="#7b633f" opacity=".55">
          <circle cx="96" cy="70" r="1.4" />
          <circle cx="112" cy="82" r="1.1" />
          <circle cx="378" cy="64" r="1.2" />
          <circle cx="394" cy="86" r="1.5" />
          <circle cx="354" cy="302" r="1.1" />
          <circle cx="376" cy="322" r="1.3" />
          <circle cx="78" cy="286" r="1.2" />
        </g>
        <g fill="none" stroke="#7c6a4d" stroke-width=".8" opacity=".55" stroke-dasharray="3 4">
          <path d="M72 190 C 98 186 116 180 134 166" />
          <circle cx="70" cy="190" r="2.2" fill="#7c6a4d" stroke="none" />
          <path d="M362 148 C 376 160 390 166 406 168" />
          <circle cx="362" cy="148" r="2.2" fill="#7c6a4d" stroke="none" />
        </g>
        <rect x="8" y="8" width="444" height="384" filter="url(#bot-paper-grain)" opacity=".14" />
      </svg>
      <div class="bot-plate-caption">
        <span>
          Fig. 4 — <i>Magnolia grandiflora</i>
        </span>
        <span data-bloom={props.valid ? 'true' : 'false'}>
          {props.valid ? 'In bloom' : 'Awaiting details'}
        </span>
      </div>
    </div>
  );
}
`;export{e as default};