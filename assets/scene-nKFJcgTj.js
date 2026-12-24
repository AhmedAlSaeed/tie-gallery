var e=`/** @jsxImportSource @solidjs/web */
import { createContext, For, type Accessor } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { Night } from './sky';

export interface Look {
  readonly day: Accessor<string>;
  readonly setDay: (day: string) => void;
}

export const LookContext = createContext<Look>();

const R = 10;

const litPath = (phase: number): string => {
  const waxing = phase < 0.5;
  const gibbous = phase > 0.25 && phase < 0.75;
  const edge = Math.abs(Math.cos(phase * 2 * Math.PI)) * R;
  const back = waxing === gibbous ? 1 : 0;
  return \`M0 \${-R}A\${R} \${R} 0 0 \${waxing ? 1 : 0} 0 \${R}A\${edge.toFixed(2)} \${R} 0 0 \${back} 0 \${-R}Z\`;
};

export function Moon(props: { readonly phase: number }): JSX.Element {
  return (
    <svg class="lw-moon" viewBox="-12 -12 24 24" aria-hidden="true">
      <circle r={R} class="lw-moon-dark" />
      <path d={litPath(props.phase)} class="lw-moon-lit" />
    </svg>
  );
}

const scatter = (seed: number): number => {
  const wave = Math.sin(seed * 12.9898) * 43758.5453;
  return wave - Math.floor(wave);
};

const STARS = Array.from({ length: 58 }, (_, index) => ({
  x: Math.round(scatter(index + 1) * 1000),
  y: Math.round(scatter(index + 101) ** 1.4 * 420),
  r: 0.6 + scatter(index + 201) ** 3 * 1.5,
}));

const PANES = [
  [778, 72],
  [792, 72],
  [806, 72],
  [778, 88],
  [792, 88],
  [820, 88],
] as const;

const STONES = Array.from({ length: 15 }, (_, index) => {
  const at = index / 14;
  return { x: 282 + at * 420, y: 214 - at * 88, size: 1 - at * 0.62 };
});

export function Sea(props: {
  readonly night: Night;
  readonly guests: number;
  readonly crossed: boolean;
}): JSX.Element {
  const guests = () => Math.min(PANES.length, Math.max(0, Math.round(props.guests)));
  return (
    <div
      class="lw-world"
      aria-hidden="true"
      data-crossed={props.crossed ? '' : undefined}
      style={{
        '--tide': String(props.night.tide),
        '--lit': String(props.night.lit),
        '--dry': props.night.dry ? '1' : '0',
      }}
    >
      <svg class="lw-stars" viewBox="0 0 1000 420" preserveAspectRatio="xMidYMin slice">
        <For each={STARS}>{(star) => <circle cx={star.x} cy={star.y} r={star.r} />}</For>
      </svg>
      <svg class="lw-sea" viewBox="0 0 1000 260" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="lw-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#5b8f9f" />
            <stop offset="0.35" stop-color="#2d6276" />
            <stop offset="1" stop-color="#123446" />
          </linearGradient>
          <linearGradient id="lw-beam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#ffd98a" stop-opacity="0.75" />
            <stop offset="1" stop-color="#ffd98a" stop-opacity="0" />
          </linearGradient>
        </defs>
        <rect x="-600" y="104" width="2200" height="160" fill="url(#lw-water)" />
        <g class="lw-glint">
          <path d="M360 112H640M392 120H610M416 131H588M372 145H628M430 160H566M398 180H600" />
        </g>

        <ellipse class="lw-flats" cx="790" cy="128" rx="190" ry="26" />
        <path class="lw-road-bed" d="M250 232L330 206L700 116L742 124L390 226L300 252Z" />
        <g class="lw-road">
          <For each={STONES}>
            {(stone) => (
              <ellipse cx={stone.x + 22} cy={stone.y} rx={24 * stone.size} ry={8 * stone.size} />
            )}
          </For>
        </g>
        <g class="lw-foam">
          <path d="M300 214Q320 207 340 214T380 214M470 176Q486 170 502 176T534 176M600 144Q612 140 624 144T648 144" />
        </g>

        <path
          class="lw-island"
          d="M664 128C690 112 716 108 742 102C776 92 836 94 862 98C896 96 922 112 938 128Z"
        />
        <g class="lw-house">
          <path d="M768 98V66L799 48L830 66V98Z" />
          <path class="lw-roof" d="M760 68L799 44L838 68L832 72L799 52L766 72Z" />
          <path d="M818 40H826V58L818 54Z" />
        </g>
        <For each={PANES}>
          {(pane, index) => (
            <rect
              class="lw-pane"
              data-on={index() < guests() ? '' : undefined}
              x={pane[0]}
              y={pane[1]}
              width="8"
              height="8"
            />
          )}
        </For>
        <g class="lw-light">
          <path class="lw-beam" d="M882 27L1240 -12V74L882 35Z" fill="url(#lw-beam)" />
          <path class="lw-tower" d="M872 100L876 38H892L896 100Z" />
          <path class="lw-band" d="M874 76L875 60H893L894 76Z" />
          <rect class="lw-lantern" x="876" y="25" width="16" height="12" />
          <path class="lw-tower" d="M873 25L884 16L895 25Z" />
        </g>
        <path class="lw-dune" d="M-600 270V196C-300 186 60 182 176 196C256 206 304 226 380 270Z" />
        <path
          class="lw-grass"
          d="M112 194Q114 178 106 168M118 194Q121 176 128 166M124 196Q130 182 140 178M206 202Q208 188 201 180M212 204Q216 190 224 184"
        />
        <g class="lw-walkers">
          <For each={PANES}>
            {(_, index) => (
              <g
                class="lw-walker"
                data-on={index() < guests() ? '' : undefined}
                style={{ '--at': String(index()) }}
              >
                <circle class="lw-halo" r="11" />
                <circle class="lw-flame" r="3.4" />
              </g>
            )}
          </For>
        </g>
      </svg>
    </div>
  );
}
`;export{e as default};