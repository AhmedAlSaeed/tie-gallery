var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { bulbsFor } from './doorman';

export type Mood = 'waiting' | 'reading' | 'deaf' | 'cross' | 'glad';

const EYES = [66, 154] as const;

function Eyes(): JSX.Element {
  return (
    <svg
      class="sp-eyes"
      viewBox="0 0 220 64"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <clipPath id="sp-almond">
          <path d="M-27 2C-15 -15 13 -17 27 0C14 15 -14 16 -27 2Z" />
        </clipPath>
      </defs>
      <rect class="sp-face" width="220" height="64" />
      <path class="sp-nose" d="M100 64C101 46 104 34 104 20M120 64C119 46 116 34 116 20" />
      <For each={EYES}>
        {(x) => (
          <g transform={\`translate(\${x} 38) scale(\${x < 110 ? 1 : -1} 1)\`}>
            <g class="sp-blink">
              <g clip-path="url(#sp-almond)">
                <rect class="sp-white" x="-30" y="-20" width="60" height="40" />
                <g transform={\`scale(\${x < 110 ? 1 : -1} 1)\`}>
                  <g class="sp-look">
                    <circle class="sp-iris" r="11.5" />
                    <circle class="sp-pupil" r="5.5" />
                    <circle class="sp-glint" cx="-4" cy="-4" r="2.4" />
                  </g>
                </g>
                <rect class="sp-lid sp-lid-top" x="-30" y="-46" width="60" height="34" />
                <rect class="sp-lid sp-lid-low" x="-30" y="15" width="60" height="30" />
              </g>
              <path class="sp-lash" d="M-27 2C-15 -15 13 -17 27 0" />
            </g>
            <path class="sp-brow" d="M-32 -17C-18 -29 8 -29 29 -19" />
          </g>
        )}
      </For>
    </svg>
  );
}

export function Leaf(props: {
  readonly mood: Mood;
  readonly look?: number | undefined;
  readonly open?: boolean | undefined;
  readonly children: JSX.Element;
}): JSX.Element {
  return (
    <div class="sp-door" data-open={props.open === true ? '' : undefined}>
      <Show when={props.open}>
        <Inside />
      </Show>
      <div class="sp-leaf">
        <div class="sp-slot" data-mood={props.mood} style={{ '--look': \`\${props.look ?? 0}\` }}>
          <Eyes />
          <div class="sp-shutter" />
        </div>
        {props.children}
        <div class="sp-handle" aria-hidden="true" />
      </div>
    </div>
  );
}

function Inside(): JSX.Element {
  return (
    <svg
      class="sp-inside"
      viewBox="0 0 340 540"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <rect class="sp-warm" width="340" height="540" />
      <path
        class="sp-curtain"
        d="M0 0H340V120C300 96 280 138 236 112C200 92 176 134 136 110C96 90 60 136 0 108Z"
      />
      <circle class="sp-lamp" cx="170" cy="188" r="58" />
      <path class="sp-shadow" d="M168 0H172V150H168ZM138 172C146 150 194 150 202 172Z" />
      <g class="sp-band">
        <path d="M222 520V330C222 306 228 300 236 292C226 286 224 262 240 258C258 256 264 280 254 290C270 298 276 316 276 340V520Z" />
        <path d="M220 268H266V261H258L254 245H234L230 261H220Z" />
        <path d="M296 520C262 520 264 462 284 448C272 432 278 404 296 402C314 404 320 432 308 448C328 462 330 520 296 520ZM293 404V262H299V404Z" />
      </g>
      <g class="sp-tables">
        <path d="M20 462H136V470H82V540H74V470H20ZM56 462V446C46 442 44 424 46 416H72C74 424 72 442 62 446V462Z" />
        <path d="M96 438L108 410H128L140 438ZM115 438H121V462H115Z" />
      </g>
    </svg>
  );
}

const FIGURES = [
  'M40 300V150C40 112 58 100 78 94V78C62 72 58 50 64 34H38C38 26 60 26 66 22C68 2 112 2 114 22C120 26 142 26 142 34H116C122 50 118 72 102 78V94C122 100 140 112 140 150V300Z',
  'M34 300C44 220 40 190 48 148C52 118 66 108 82 102V86C62 82 56 58 62 38C68 8 112 4 120 34C126 56 120 82 100 86V102C116 108 128 118 132 148C140 190 136 220 146 300ZM60 34C84 18 100 22 124 40L128 24C108 -2 68 0 56 22Z',
  'M44 300V170C44 132 60 120 80 114V100C66 94 62 76 66 60H52C58 48 62 50 68 46C74 30 106 30 112 46L132 56L114 60C118 76 114 94 100 100V114C120 120 136 132 136 170V300Z',
  'M36 300V140C36 104 56 92 78 86V70C62 64 58 44 62 28H48V20H60V-26H120V20H132V28H118C122 44 118 64 102 70V86C124 92 144 104 144 140V300Z',
] as const;

export function Party(props: { readonly count: number }): JSX.Element {
  return (
    <div class="sp-party" aria-hidden="true">
      <For each={FIGURES}>
        {(figure, index) => (
          <svg viewBox="0 -30 180 330" data-here={index() < props.count ? '' : undefined}>
            <path d={figure} />
          </svg>
        )}
      </For>
    </div>
  );
}

export function Sign(props: { readonly word: string }): JSX.Element {
  return (
    <div class="sp-sign">
      <p class="sp-hidden">
        Across the street, a neon sign says Honest John’s Music Repair. Only these letters still
        light: {[...props.word].join(', ')}.
      </p>
      <div class="sp-tubes" aria-hidden="true">
        <For each={bulbsFor(props.word)}>
          {(row) => (
            <div>
              <For each={row}>
                {({ letter, lit }) => (
                  <span data-lit={lit ? '' : undefined}>{letter === ' ' ? '\\u00a0' : letter}</span>
                )}
              </For>
            </div>
          )}
        </For>
      </div>
    </div>
  );
}

export const Line = (): JSX.Element => (
  <div class="sp-line" aria-hidden="true">
    <div class="sp-train" />
    <div class="sp-girder" />
  </div>
);
`;export{e as default};