var e=`/** @jsxImportSource @solidjs/web */
import { For, onSettled } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { COLUMNS, FILM, ROWS, type SnackArt } from './data';
import { curveAt } from './logic';
import { playTrailer } from './trailer';

const EDGES = [-6.4, -3.2, 0, 3.2, 6.4] as const;

const riser = (row: (typeof ROWS)[number]): string => {
  const drop = 5;
  const [a, b, c, d, e] = EDGES.map((offset) => curveAt(row, offset * 1.25));
  if (!a || !b || !c || !d || !e) return '';
  const at = (point: { readonly x: number; readonly y: number }): string =>
    \`\${point.x.toFixed(1)} \${(point.y + drop).toFixed(1)}\`;
  return \`M\${at(a)}L\${at(b)}Q\${at(c)} \${at(d)}L\${at(e)}\`;
};

const AISLES = [-2.12, 2.12] as const;

const carpet = (offset: number): string => {
  const top = curveAt('A', offset);
  const end = curveAt('F', offset * 1.06);
  return \`M\${top.x - 9} \${top.y - 34}H\${top.x + 9}L\${end.x + 34} \${end.y + 60}H\${end.x - 34}Z\`;
};

const Sconce = (props: { readonly x: number; readonly y: number; readonly size: number }) => (
  <g transform={\`translate(\${props.x} \${props.y}) scale(\${props.size})\`}>
    <ellipse class="velvet-sconce-glow" cx="0" cy="-34" rx="58" ry="96" fill="url(#velvet-lamp)" />
    <path d="M-13 0L-9 -26H9L13 0Q0 9 -13 0Z" fill="url(#velvet-brass)" />
    <path d="M-9 -26H9L6 -31H-6Z" class="velvet-bulb" />
    <path d="M-5 5H5L2 24H-2Z" fill="#7d5426" />
  </g>
);

const Drape = (props: { readonly flip?: boolean }) => (
  <svg
    class={props.flip ? 'velvet-drape velvet-drape-right' : 'velvet-drape'}
    viewBox="0 0 120 300"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <g transform={props.flip ? 'translate(120 0) scale(-1 1)' : undefined}>
      <path d="M0 0H112Q104 60 110 120T108 220T114 300H0Z" fill="url(#velvet-folds)" />
      <path d="M0 0H112Q104 60 110 120T108 220T114 300H0Z" fill="url(#velvet-drape-shade)" />
      <path d="M0 286H113.500L114 300H0Z" fill="url(#velvet-brass)" opacity=".8" />
      <path
        d="M112 0Q104 60 110 120T108 220T114 300"
        fill="none"
        stroke="var(--screen-rim)"
        stroke-width="1.6"
        opacity=".8"
      />
    </g>
  </svg>
);

export function CinemaDefs(): JSX.Element {
  return (
    <svg class="velvet-defs" aria-hidden="true">
      <defs>
        <linearGradient
          id="velvet-folds"
          x1="0"
          x2="21"
          y1="0"
          y2="0"
          gradientUnits="userSpaceOnUse"
          spreadMethod="repeat"
        >
          <stop offset="0" stop-color="#2b0612" />
          <stop offset=".3" stop-color="#8c1a30" />
          <stop offset=".46" stop-color="#c23247" />
          <stop offset=".62" stop-color="#7d1429" />
          <stop offset="1" stop-color="#2b0612" />
        </linearGradient>
        <linearGradient id="velvet-drape-shade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stop-color="#0a0207" stop-opacity=".82" />
          <stop offset=".34" stop-color="#0a0207" stop-opacity=".12" />
          <stop offset="1" stop-color="#0a0207" stop-opacity=".62" />
        </linearGradient>
        <linearGradient id="velvet-brass" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stop-color="#ffe3a1" />
          <stop offset=".4" stop-color="#c98b3b" />
          <stop offset="1" stop-color="#6d4219" />
        </linearGradient>
        <radialGradient id="velvet-lamp">
          <stop offset="0" stop-color="#ffcf87" stop-opacity=".85" />
          <stop offset=".4" stop-color="#ff9a4a" stop-opacity=".28" />
          <stop offset="1" stop-color="#ff7a30" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="velvet-back" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stop-color="#fff" stop-opacity=".34" />
          <stop offset=".24" stop-color="#fff" stop-opacity=".04" />
          <stop offset=".5" stop-color="#14020a" stop-opacity=".14" />
          <stop offset="1" stop-color="#14020a" stop-opacity=".78" />
        </linearGradient>
        <linearGradient id="velvet-round" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stop-color="#14020a" stop-opacity=".5" />
          <stop offset=".3" stop-color="#14020a" stop-opacity="0" />
          <stop offset=".7" stop-color="#14020a" stop-opacity="0" />
          <stop offset="1" stop-color="#14020a" stop-opacity=".5" />
        </linearGradient>
      </defs>
      <symbol id="velvet-chair" viewBox="0 0 72 84">
        <path d="M9 84V25Q9 4 36 4Q63 4 63 25V84Z" fill="var(--seat-low)" />
        <path d="M11 84V26Q11 6 36 6Q61 6 61 26V84Z" fill="var(--seat-mid)" />
        <path d="M11 84V26Q11 6 36 6Q61 6 61 26V84Z" fill="url(#velvet-round)" />
        <path d="M11 84V26Q11 6 36 6Q61 6 61 26V84Z" fill="url(#velvet-back)" />
        <g fill="none" stroke="var(--seat-seam)" stroke-width="1.5" opacity=".75">
          <path d="M20 84V13M28 84V8M36 84V7M44 84V8M52 84V13" />
        </g>
        <path
          d="M11 34V26Q11 6 36 6Q61 6 61 26V34"
          fill="none"
          stroke="var(--seat-rim)"
          stroke-width="2.2"
          stroke-linecap="round"
        />
        <path
          d="M15 28Q16 11 36 11Q56 11 57 28"
          fill="none"
          stroke="var(--seat-shine)"
          stroke-width="3"
          opacity=".5"
        />
        <rect x="1" y="46" width="11" height="38" rx="4" fill="#160a0f" />
        <rect x="60" y="46" width="11" height="38" rx="4" fill="#160a0f" />
        <rect x="1" y="45" width="11" height="4" rx="2" fill="var(--seat-arm)" />
        <rect x="60" y="45" width="11" height="4" rx="2" fill="var(--seat-arm)" />
      </symbol>
      <symbol id="velvet-head-0" viewBox="0 0 60 56">
        <path d="M4 56Q6 43 22 41V36H38V41Q54 43 56 56Z" />
        <path d="M17 22Q16 6 30 6Q44 6 43 22Q43 40 30 40Q17 40 17 22Z" />
      </symbol>
      <symbol id="velvet-head-1" viewBox="0 0 60 56">
        <path d="M5 56Q7 44 23 42V36H37V42Q53 44 55 56Z" />
        <path d="M17 24Q17 10 30 10Q43 10 43 24Q43 40 30 40Q17 40 17 24Z" />
        <circle cx="30" cy="7" r="7" />
      </symbol>
      <symbol id="velvet-head-2" viewBox="0 0 60 56">
        <path d="M4 56Q6 44 22 42H38Q54 44 56 56Z" />
        <path d="M30 2Q41 1 45 10Q52 16 48 26Q48 37 38 40Q30 44 22 40Q12 37 12 26Q8 16 15 10Q19 1 30 2Z" />
      </symbol>
      <symbol id="velvet-head-3" viewBox="0 0 60 56">
        <path d="M4 56Q7 46 19 43H41Q53 46 56 56Z" />
        <path d="M16 22Q16 6 30 6Q44 6 44 22L47 50H13Z" />
      </symbol>
      <symbol id="velvet-head-4" viewBox="0 0 60 56">
        <path d="M11 56Q12 48 24 46V42H36V46Q48 48 49 56Z" />
        <path d="M18 31Q18 17 30 17Q42 17 42 31Q42 45 30 45Q18 45 18 31Z" />
        <path d="M22 20L15 5M38 20L45 5" fill="none" stroke-width="2" />
        <circle cx="15" cy="5" r="4" />
        <circle cx="45" cy="5" r="4" />
      </symbol>
    </svg>
  );
}

export function CinemaHouse(props: {
  readonly onLight: (light: {
    readonly cool: number;
    readonly warm: number;
    readonly drift: number;
  }) => void;
}): JSX.Element {
  let screen: HTMLCanvasElement | undefined;
  onSettled(() => (screen === undefined ? undefined : playTrailer(screen, props.onLight)));
  return (
    <div class="velvet-set" aria-hidden="true">
      <svg class="velvet-room" viewBox="0 0 970 690" preserveAspectRatio="none">
        <defs>
          <linearGradient id="velvet-wall-left" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stop-color="var(--wall-near)" />
            <stop offset="1" stop-color="var(--wall-far)" />
          </linearGradient>
          <linearGradient id="velvet-wall-right" x1="1" x2="0" y1="0" y2="0">
            <stop offset="0" stop-color="var(--wall-near)" />
            <stop offset="1" stop-color="var(--wall-far)" />
          </linearGradient>
          <clipPath id="velvet-ground">
            <path d="M0 470L164 286H806L970 470V690H0Z" />
          </clipPath>
          <linearGradient id="velvet-floor" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stop-color="var(--floor-far)" />
            <stop offset="1" stop-color="#0a0509" />
          </linearGradient>
          <linearGradient id="velvet-carpet" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stop-color="#8f2338" />
            <stop offset="1" stop-color="#2c0a16" />
          </linearGradient>
        </defs>
        <rect width="970" height="690" fill="#0b0509" />
        <path d="M0 0H970L806 20H164Z" fill="var(--ceiling)" />
        <For each={[0, 1, 2, 3]}>
          {(i) => (
            <path
              d={\`M\${40 + i * 38} \${4 + i * 4.4}H\${930 - i * 38}\`}
              stroke="#c98b3b"
              stroke-opacity={0.42 - i * 0.07}
              stroke-width={2.4 - i * 0.4}
            />
          )}
        </For>
        <path d="M0 0L164 20V286L0 470Z" fill="url(#velvet-wall-left)" />
        <path d="M970 0L806 20V286L970 470Z" fill="url(#velvet-wall-right)" />
        <For each={[0, 1]}>
          {(side) => (
            <g transform={side === 1 ? 'translate(970 0) scale(-1 1)' : undefined}>
              <path
                d="M10 22L150 34V270L10 408Z"
                fill="#000"
                fill-opacity=".2"
                stroke="#b87a35"
                stroke-opacity=".5"
                stroke-width="1.5"
              />
              <path d="M0 430L164 276V286L0 470Z" fill="#b87a35" fill-opacity=".32" />
              <Sconce x={82} y={318} size={0.74} />
            </g>
          )}
        </For>
        <path d="M164 14H806V292H164Z" fill="#12060c" />
        <path
          d="M164 292V34Q164 14 186 14H784Q806 14 806 34V292"
          fill="none"
          stroke="url(#velvet-brass)"
          stroke-width="7"
        />
        <path
          d="M172 292V38Q172 22 190 22H780Q798 22 798 38V292"
          fill="none"
          stroke="#ffe3a1"
          stroke-opacity=".35"
        />
        <path d="M0 470L164 286H806L970 470V690H0Z" fill="url(#velvet-floor)" />
        <path d="M168 270H802L812 291H158Z" fill="#2a1016" />
        <path d="M168 270H802" stroke="#ffd38b" stroke-opacity=".7" stroke-width="1.6" />
        <g clip-path="url(#velvet-ground)">
          <For each={AISLES}>
            {(offset) => <path d={carpet(offset)} fill="url(#velvet-carpet)" />}
          </For>
          <For each={ROWS}>
            {(row, i) => (
              <>
                <path
                  d={riser(row)}
                  fill="none"
                  stroke="#000"
                  stroke-opacity=".55"
                  stroke-width={4 + i() * 1.6}
                />
                <path
                  d={riser(row)}
                  fill="none"
                  stroke="var(--screen-rim)"
                  stroke-opacity={0.34 - i() * 0.045}
                  stroke-width="1.2"
                />
                <For each={AISLES}>
                  {(offset) => {
                    const spot = curveAt(row, offset);
                    return (
                      <g>
                        <ellipse
                          cx={spot.x}
                          cy={spot.y + 10}
                          rx={13 + i() * 3}
                          ry={5 + i()}
                          fill="url(#velvet-lamp)"
                        />
                        <rect
                          x={spot.x - 5 - i()}
                          y={spot.y + 4}
                          width={10 + i() * 2}
                          height="2.4"
                          rx="1"
                          fill="#ffd38b"
                        />
                      </g>
                    );
                  }}
                </For>
              </>
            )}
          </For>
        </g>
      </svg>
      <div class="velvet-screen">
        <canvas width="1056" height="448" ref={(element) => (screen = element)} />
      </div>
      <Drape />
      <Drape flip />
      <svg class="velvet-valance" viewBox="0 0 626 46" preserveAspectRatio="none">
        <For each={[0, 1, 2, 3, 4, 5, 6]}>
          {(i) => (
            <g transform={\`translate(\${i * 89.4} 0)\`}>
              <path d="M0 0H90V14Q45 62 0 14Z" fill="url(#velvet-folds)" />
              <path d="M0 0H90V14Q45 62 0 14Z" fill="#12030a" fill-opacity=".34" />
              <path
                d="M0 14Q45 62 90 14"
                fill="none"
                stroke="url(#velvet-brass)"
                stroke-width="3"
                stroke-dasharray="2 1.2"
              />
            </g>
          )}
        </For>
      </svg>
      <div class="velvet-halo" />
    </div>
  );
}

export function CinemaPoster(): JSX.Element {
  return (
    <svg class="velvet-poster" viewBox="0 0 120 178" aria-hidden="true">
      <defs>
        <linearGradient id="velvet-poster-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stop-color="#0c1b3f" />
          <stop offset=".55" stop-color="#a5424b" />
          <stop offset="1" stop-color="#f4b264" />
        </linearGradient>
      </defs>
      <rect width="120" height="178" rx="3" fill="url(#velvet-brass)" />
      <rect x="5" y="5" width="110" height="168" fill="url(#velvet-poster-sky)" />
      <path d="M41 87Q82 48 115 16V42Q82 66 45 94Z" fill="#ffe9bd" opacity=".85" />
      <circle cx="58" cy="82" r="27" fill="#fff0cc" opacity=".22" />
      <path
        d="M41 74Q50 66 58 72Q68 66 76 75Q82 90 71 103Q64 109 58 105Q51 109 45 102Q35 88 41 74Z"
        fill="#d8353a"
      />
      <path
        d="M46 78Q50 73 55 76"
        stroke="#ffc9a5"
        stroke-width="3"
        fill="none"
        stroke-linecap="round"
      />
      <path d="M58 72Q57 64 63 60" stroke="#3b1a14" stroke-width="2.4" fill="none" />
      <path d="M61 65Q69 57 76 63Q69 70 61 65Z" fill="#5f8a4a" />
      <path d="M5 132Q38 116 70 128T115 122V173H5Z" fill="#1b0b16" />
      <text x="60" y="143" class="velvet-poster-small">
        THE LAST
      </text>
      <text x="60" y="160" class="velvet-poster-title">
        ORCHARD
      </text>
      <path d="M5 5H115L70 173H5Z" fill="#fff" opacity=".07" />
    </svg>
  );
}

const Corn = () => (
  <g>
    <g fill="#ffe7a3" stroke="#d99b3c" stroke-width="1">
      <circle cx="24" cy="24" r="8" />
      <circle cx="35" cy="17" r="9" />
      <circle cx="47" cy="18" r="9" />
      <circle cx="57" cy="25" r="8" />
      <circle cx="41" cy="27" r="9" />
      <circle cx="30" cy="30" r="7" />
      <circle cx="51" cy="30" r="7" />
    </g>
    <g fill="#fffaf0">
      <circle cx="33" cy="14" r="4" />
      <circle cx="46" cy="15" r="4" />
      <circle cx="23" cy="21" r="3" />
      <circle cx="56" cy="22" r="3" />
      <circle cx="40" cy="24" r="4" />
    </g>
    <path d="M14 30H66L59 80H21Z" fill="#fff3dd" />
    <path
      d="M14 30H22.500L27 80H21ZM31 30H40V80H33.500ZM49 30H57.500L53 80H46.500Z"
      fill="#c4283d"
    />
    <path d="M14 30H66L59 80H48Q56 56 54 30Z" fill="#3a0d18" opacity=".22" />
    <path d="M14 30H66L65.4 34H14.600Z" fill="#fff" opacity=".55" />
  </g>
);

const Tea = () => (
  <g>
    <path d="M48 2L42 30" stroke="#e8485a" stroke-width="4" stroke-linecap="round" />
    <path d="M19 20H61L55 80H25Z" fill="#fff1d4" opacity=".28" />
    <path d="M20.5 32H59.500L55 80H25Z" fill="#c76a1f" />
    <path d="M20.5 32H34L36 80H25Z" fill="#f2a53d" />
    <g fill="#fff4d8" opacity=".62">
      <rect x="27" y="35" width="11" height="11" rx="2" transform="rotate(-12 32 40)" />
      <rect x="42" y="38" width="11" height="11" rx="2" transform="rotate(17 47 43)" />
      <rect x="33" y="50" width="10" height="10" rx="2" transform="rotate(28 38 55)" />
    </g>
    <circle cx="59" cy="23" r="10" fill="#ffd44d" stroke="#e09a1d" stroke-width="2.5" />
    <path d="M59 14V32M50 23H68M53 17L65 29M65 17L53 29" stroke="#fff3b5" stroke-width="1.3" />
    <path d="M19 20H61" stroke="#fff8e6" stroke-width="2.6" stroke-linecap="round" />
    <path d="M25 24L30 76" stroke="#fff" stroke-width="2.4" opacity=".6" stroke-linecap="round" />
  </g>
);

const Nuts = () => (
  <g>
    <g fill="#c47a35" stroke="#74401a" stroke-width="1.3">
      <ellipse cx="28" cy="38" rx="9" ry="7" transform="rotate(-24 28 38)" />
      <ellipse cx="42" cy="32" rx="9" ry="7" transform="rotate(16 42 32)" />
      <ellipse cx="54" cy="39" rx="9" ry="7" transform="rotate(38 54 39)" />
      <ellipse cx="40" cy="42" rx="9" ry="7" />
    </g>
    <path d="M27 33Q31 31 34 34M41 28Q46 28 48 31" stroke="#f6c587" stroke-width="2" fill="none" />
    <path d="M10 42Q40 54 70 42L62 74Q40 86 18 74Z" fill="#1f5b5b" />
    <path d="M10 42Q40 54 70 42L68.5 48Q40 60 11.5 48Z" fill="#3c8f8a" />
    <path
      d="M22 62L29 55L36 63L43 55L50 63L57 56"
      fill="none"
      stroke="#f3c56b"
      stroke-width="2.6"
      stroke-linejoin="round"
    />
    <path d="M60 46L54 78Q59 77 62 74L69 45Z" fill="#071f24" opacity=".4" />
  </g>
);

const Booster = () => (
  <g>
    <path d="M14 44Q12 16 40 14Q68 16 66 44L62 60H18Z" fill="#7b4bc4" />
    <path d="M21 42Q20 22 40 21Q60 22 59 42L57 56H23Z" fill="#a479ea" />
    <path
      d="M40 27L43.4 34.300L51 35.300L45.5 40.700L46.9 48.500L40 44.700L33.1 48.500L34.5 40.700L29 35.300L36.6 34.300Z"
      fill="#ffd86b"
    />
    <path d="M10 56Q40 48 70 56V72Q70 80 62 80H18Q10 80 10 72Z" fill="#5c32a0" />
    <path d="M10 58Q40 49 70 58V63Q40 55 10 63Z" fill="#c7a6ff" />
    <path d="M60 80H62Q70 80 70 72V56L62 54Z" fill="#25104d" opacity=".4" />
  </g>
);

const SNACKS: Readonly<Record<SnackArt, () => JSX.Element>> = {
  corn: Corn,
  tea: Tea,
  nuts: Nuts,
  booster: Booster,
};

export function SnackPicture(props: { readonly art: SnackArt }): JSX.Element {
  return (
    <svg viewBox="0 0 80 84" aria-hidden="true">
      <ellipse cx="40" cy="80" rx="30" ry="4" fill="#000" opacity=".4" />
      {SNACKS[props.art]()}
    </svg>
  );
}

const letterAt = (row: (typeof ROWS)[number], side: 1 | -1) => {
  const spot = curveAt(row, (side * (COLUMNS.length + 2.9)) / 2);
  return { x: Math.min(954, Math.max(16, spot.x)), y: spot.y };
};

export const ROW_LETTERS = ROWS.map((row) => ({
  row,
  left: letterAt(row, -1),
  right: letterAt(row, 1),
}));

export const posterText = \`\${FILM}, 1 hour 52 minutes, screen 3\`;
`;export{e as default};