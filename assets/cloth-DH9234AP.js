var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { dyes, type Cloth, type Dye } from './data';

const weaves: Readonly<
  Record<Cloth, { size: number; turn: number; draw: (dye: Dye) => JSX.Element }>
> = {
  Regatta: {
    size: 26,
    turn: 0,
    draw: (dye) => <rect width="13" height="26" fill={dye.side} />,
  },
  Gingham: {
    size: 22,
    turn: 0,
    draw: (dye) => (
      <g fill={dye.side}>
        <rect width="11" height="11" />
        <rect width="11" height="22" opacity="0.45" />
        <rect width="22" height="11" opacity="0.45" />
      </g>
    ),
  },
  Sunray: {
    size: 34,
    turn: 45,
    draw: (dye) => (
      <g>
        <path d="M0 0H17V34H0Z" fill={dye.side} />
        <path d="M25 0V34" stroke={dye.accent} stroke-width="4" />
      </g>
    ),
  },
  Polka: {
    size: 30,
    turn: 0,
    draw: (dye) => (
      <g fill={dye.side}>
        <circle cx="8" cy="8" r="5.2" />
        <circle cx="23" cy="23" r="5.2" />
      </g>
    ),
  },
  Patchwork: {
    size: 56,
    turn: 0,
    draw: (dye) => (
      <g>
        <rect width="28" height="28" fill={dye.side} />
        <rect x="28" y="28" width="28" height="28" fill={dye.accent} />
        <circle cx="42" cy="14" r="6" fill={dye.side} />
        <path d="M4 32L24 52M24 32L4 52" stroke={dye.side} stroke-width="3.5" />
        <path d="M0 14H28M42 28V56" stroke={dye.main} stroke-width="3" />
        <path
          d="M0 0H56M0 28H56M0 0V56M28 0V56"
          stroke="#fff"
          stroke-width="1.6"
          stroke-dasharray="4 4"
        />
      </g>
    ),
  },
  Harbour: {
    size: 40,
    turn: 0,
    draw: (dye) => (
      <g>
        <path d="M0 6H40M0 14H40" stroke={dye.side} stroke-width="3.4" />
        <path
          d="M20 21V35M13 29Q14 36 20 36Q26 36 27 29M15 25H25"
          stroke={dye.side}
          stroke-width="2.6"
          fill="none"
        />
        <circle cx="20" cy="21" r="2" fill={dye.accent} />
      </g>
    ),
  },
};

export const Weave = (props: { readonly id: string; readonly cloth: Cloth }): JSX.Element => {
  const weave = () => weaves[props.cloth];
  return (
    <pattern
      id={props.id}
      width={weave().size}
      height={weave().size}
      patternUnits="userSpaceOnUse"
      patternTransform={\`rotate(\${weave().turn})\`}
    >
      <rect width={weave().size} height={weave().size} fill={dyes[props.cloth].main} />
      {weave().draw(dyes[props.cloth])}
    </pattern>
  );
};

export const Swatch = (props: { readonly cloth: Cloth }): JSX.Element => (
  <svg viewBox="0 0 84 92" aria-hidden="true" fill="none">
    <defs>
      <Weave id={\`ks-swatch-\${props.cloth}\`} cloth={props.cloth} />
      <linearGradient id={\`ks-fold-\${props.cloth}\`}>
        <stop offset="0" stop-color="#0b3350" stop-opacity="0.16" />
        <stop offset="0.22" stop-color="#fff" stop-opacity="0.24" />
        <stop offset="0.5" stop-color="#0b3350" stop-opacity="0.14" />
        <stop offset="0.76" stop-color="#fff" stop-opacity="0.24" />
        <stop offset="1" stop-color="#0b3350" stop-opacity="0.18" />
      </linearGradient>
    </defs>
    <g class="ks-swatch-cloth">
      <path
        d="M5 9Q42 15 79 9L77 80L72 85L67 80L62 85L57 80L52 85L47 80L42 85L37 80L32 85L27 80L22 85L17 80L12 85L7 80Z"
        fill={\`url(#ks-swatch-\${props.cloth})\`}
      />
      <path
        d="M5 9Q42 15 79 9L77 80L72 85L67 80L62 85L57 80L52 85L47 80L42 85L37 80L32 85L27 80L22 85L17 80L12 85L7 80Z"
        fill={\`url(#ks-fold-\${props.cloth})\`}
      />
      <path d="M9 17Q42 23 75 17" stroke="#fff" stroke-width="1.8" stroke-dasharray="5 4" />
    </g>
    <For each={[14, 70]}>
      {(x) => (
        <g>
          <path d={\`M\${x - 3.5} 0H\${x + 3.5}V17Q\${x} 20 \${x - 3.5} 17Z\`} fill="#e2b77c" />
          <path d={\`M\${x} 2V17M\${x - 3.5} 8H\${x + 3.5}\`} stroke="#9a6a35" stroke-width="1.4" />
        </g>
      )}
    </For>
  </svg>
);

export const Button = (props: { readonly dye: Dye }): JSX.Element => (
  <svg viewBox="-18 -18 36 36" aria-hidden="true">
    <circle cy="2.4" r="15" fill="#0b3350" opacity="0.25" />
    <circle r="15" fill="#fffdf6" />
    <circle r="15" fill="none" stroke="#0f3a5c" stroke-width="2.2" />
    <circle r="10" fill="none" stroke={props.dye.accent} stroke-width="2.6" />
    <g fill="#0f3a5c">
      <circle cx="-3" cy="-3" r="1.9" />
      <circle cx="3" cy="-3" r="1.9" />
      <circle cx="-3" cy="3" r="1.9" />
      <circle cx="3" cy="3" r="1.9" />
    </g>
    <path d="M-3 -3L3 3M3 -3L-3 3" stroke={props.dye.main} stroke-width="1.5" />
  </svg>
);
`;export{e as default};