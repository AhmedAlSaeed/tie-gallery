var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';

const BOLT = 'M40 0L4 62H32L20 118L72 44H42L58 0Z';
const FUSE = 'M214 111C262 101 304 121 352 111S440 101 488 111S580 121 628 111S716 101 756 111';

const RAYS = Array.from({ length: 24 }, (_, i) => {
  const from = (i / 24) * Math.PI * 2;
  const to = from + Math.PI / 24;
  const at = (angle: number): string =>
    \`\${(485 + Math.cos(angle) * 900).toFixed(0)} \${(300 + Math.sin(angle) * 900).toFixed(0)}\`;
  return \`M485 300L\${at(from)}L\${at(to)}Z\`;
}).join('');

const TILES = Array.from({ length: 5 }, (_, row) =>
  Array.from({ length: 18 }, (_cell, column) => {
    if ((row + column) % 2 === 1) return '';
    const y = (step: number): number => 588 + step ** 1.45 * 13;
    const x = (slot: number, step: number): number => 485 + (slot - 9) * (62 + step * 21);
    return \`M\${x(column, row)} \${y(row)}H\${x(column + 1, row)}L\${x(column + 1, row + 1)} \${y(row + 1)}H\${x(column, row + 1)}Z\`;
  }).join(''),
).join('');

const Coil = (props: { readonly x: number }): JSX.Element => (
  <g transform={\`translate(\${props.x} 0)\`}>
    <circle class="zap-coil-glow" cx="0" cy="62" r="70" fill="url(#zap-glow)" />
    <path d="M-34 690L-20 596H20L34 690Z" fill="#22306f" />
    <path d="M-20 596H4L10 690H-34Z" fill="#3a4ea8" />
    <rect x="-15" y="92" width="30" height="508" fill="#7a3414" />
    <For each={Array.from({ length: 36 }, (_, i) => 98 + i * 13.8)}>
      {(y) => (
        <>
          <rect x="-19" y={y} width="38" height="9.5" rx="4.7" fill="url(#zap-copper)" />
        </>
      )}
    </For>
    <ellipse cx="0" cy="92" rx="34" ry="9" fill="#1d2a63" />
    <circle cx="0" cy="62" r="33" fill="url(#zap-ball)" />
    <ellipse
      cx="-11"
      cy="48"
      rx="10"
      ry="6"
      fill="#fff"
      opacity=".85"
      transform="rotate(-32 -11 48)"
    />
  </g>
);

export function BurstCabinet(props: { readonly children: JSX.Element }): JSX.Element {
  return (
    <>
      <svg class="zap-room" viewBox="0 0 970 690" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <radialGradient id="zap-glow">
            <stop offset="0" stop-color="#e8fdff" stop-opacity=".9" />
            <stop offset="1" stop-color="#e8fdff" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="zap-copper" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stop-color="#a4481a" />
            <stop offset=".3" stop-color="#ffc48a" />
            <stop offset="1" stop-color="#8b3710" />
          </linearGradient>
          <radialGradient id="zap-ball" cx=".35" cy=".3" r=".8">
            <stop offset="0" stop-color="#fff" />
            <stop offset=".35" stop-color="#c8d4ee" />
            <stop offset="1" stop-color="#5a6aa5" />
          </radialGradient>
        </defs>
        <rect width="970" height="690" fill="var(--wall)" />
        <path d={RAYS} fill="var(--ray)" />
        <rect y="588" width="970" height="102" fill="#fff3e4" />
        <path d={TILES} fill="var(--tile)" />
        <rect y="582" width="970" height="7" fill="#15224f" />
        <ellipse cx="485" cy="672" rx="430" ry="26" fill="#15224f" opacity=".35" />
        <Coil x={75} />
        <Coil x={895} />
      </svg>
      <div class="zap-cabinet">
        <svg class="zap-body" viewBox="0 0 970 690" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="zap-paint" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stop-color="#ffe04a" />
              <stop offset="1" stop-color="#ffbe0f" />
            </linearGradient>
            <linearGradient id="zap-deck" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stop-color="#2b3fae" />
              <stop offset="1" stop-color="#4059e0" />
            </linearGradient>
            <pattern id="zap-dots" width="11" height="11" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="3" r="1.7" fill="#ff7a1a" />
              <circle cx="8.5" cy="8.5" r="1.7" fill="#ff7a1a" />
            </pattern>
            <linearGradient id="zap-fade" x1="0" x2="0" y1="0" y2="1">
              <stop offset=".3" stop-color="#fff" stop-opacity="0" />
              <stop offset="1" stop-color="#fff" />
            </linearGradient>
            <mask id="zap-dot-mask">
              <rect width="970" height="690" fill="url(#zap-fade)" />
            </mask>
          </defs>
          <path d="M152 98L168 476L96 646V690H874V646L802 476L818 98Z" fill="#15224f" />
          <path d="M160 98L176 474H794L810 98Z" fill="url(#zap-paint)" />
          <path d="M160 98L176 474H794L810 98Z" fill="url(#zap-dots)" mask="url(#zap-dot-mask)" />
          <path d="M160 98L176 474H190L176 98ZM810 98L794 474H780L794 98Z" fill="#ff5a3c" />
          <rect x="138" y="18" width="694" height="86" rx="16" fill="#15224f" />
          <rect class="zap-marquee" x="147" y="27" width="676" height="68" rx="9" />
          <path
            d={BOLT}
            transform="translate(168 32) scale(.5)"
            fill="#ff5a3c"
            stroke="#15224f"
            stroke-width="5"
          />
          <path
            d={BOLT}
            transform="translate(768 32) scale(.5)"
            fill="#ff5a3c"
            stroke="#15224f"
            stroke-width="5"
          />
          <text x="485" y="78" class="zap-marquee-text" style={{ 'font-stretch': 'condensed' }}>
            FULL VOLTAGE MATHS
          </text>
          <rect x="186" y="100" width="598" height="368" rx="26" fill="#0b1026" />
          <rect
            x="190"
            y="103"
            width="590"
            height="361"
            rx="23"
            fill="none"
            stroke="#39477f"
            stroke-width="2"
          />
          <path d="M176 474H794L868 640H102Z" fill="url(#zap-deck)" />
          <path d="M176 474H794L797 481H173Z" fill="#8fa0ff" />
          <path d="M173 481L102 640H122L188 481ZM797 481L868 640H848L782 481Z" fill="#ff5a3c" />
          <path d="M102 640H868V690H102Z" fill="url(#zap-paint)" />
          <path d="M102 640H868V648H102Z" fill="#15224f" />
          <path d="M96 690L240 648H330L190 690ZM874 690L730 648H640L780 690Z" fill="#ff5a3c" />
          <g class="zap-fuse">
            <path d={FUSE} fill="none" stroke="#2a3054" stroke-width="3" stroke-dasharray="3 5" />
            <path
              class="zap-rope"
              d={FUSE}
              pathLength="1"
              fill="none"
              stroke="#e9c48c"
              stroke-width="6.5"
            />
            <path
              class="zap-rope zap-twist"
              d={FUSE}
              pathLength="1"
              fill="none"
              stroke="#a26a35"
              stroke-width="1.5"
            />
            <g transform="translate(206 111)">
              <rect x="-13" y="-9" width="25" height="18" rx="4" fill="#ff3d3d" />
              <path d="M-7 -9V9M0 -9V9M7 -9V9" stroke="#fff3e4" stroke-width="2.5" />
            </g>
            <g class="zap-ember">
              <circle r="17" fill="url(#zap-glow)" />
              <path
                d="M0 -13L3 -4L12 -7L5 0L12 7L3 4L0 13L-3 4L-12 7L-5 0L-12 -7L-3 -4Z"
                fill="#ffd21f"
              />
              <circle r="4.5" fill="#fff" />
            </g>
          </g>
        </svg>
        {props.children}
        <div class="zap-glass" aria-hidden="true" />
      </div>
    </>
  );
}

export function BurstGauge(props: { readonly streak: number }): JSX.Element {
  return (
    <svg class="zap-gauge" viewBox="0 0 120 108" role="img" aria-label={\`Streak \${props.streak}\`}>
      <path d="M4 88V56A56 54 0 0 1 116 56V88Z" fill="#15224f" />
      <path d="M11 82V56A49 47 0 0 1 109 56V82Z" fill="#fff3e4" />
      <path
        d="M22 58A38 38 0 0 1 98 58"
        fill="none"
        stroke="#15224f"
        stroke-width="3"
        stroke-dasharray="1.5 9.350"
      />
      <path d="M79 25A38 38 0 0 1 98 58" fill="none" stroke="#ff3d3d" stroke-width="7" />
      <text x="60" y="105" class="zap-gauge-text">
        Streak
      </text>
      <g
        class="zap-needle"
        style={{ transform: \`rotate(\${-80 + Math.min(8, props.streak) * 20}deg)\` }}
      >
        <path d="M57 66L60 21L63 66Z" fill="#ff3d3d" />
      </g>
      <circle cx="60" cy="66" r="8" fill="#15224f" />
    </svg>
  );
}
`;export{e as default};