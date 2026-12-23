var e=`/** @jsxImportSource @solidjs/web */
import type { JSX } from '@solidjs/web';
import { furs, type Ears, type Eyes, type Keepsake, type Mood } from './data';
import { EarPiece, EyePiece, KeepsakePiece, MouthPiece } from './pieces';

const INK = '#1d1b26';

const hung: Readonly<
  Record<Keepsake, { readonly box: string; readonly half: number; readonly top: number }>
> = {
  Bare: { box: '95 8 130 100', half: 60, top: 60 },
  'Acorn cap': { box: '95 4 130 100', half: 60, top: 66 },
  Scarf: { box: '92 26 136 104', half: 58, top: 0 },
  Daisies: { box: '95 8 130 100', half: 82, top: 44 },
  Specs: { box: '95 8 130 100', half: 70, top: 58 },
  Lantern: { box: '104 -26 112 96', half: -14, top: -56 },
};

export const KeepsakeChip = (props: { readonly kind: Keepsake }): JSX.Element => {
  const fit = () => hung[props.kind];
  return (
    <svg viewBox={fit().box} fill="none" stroke-linecap="round" stroke-linejoin="round">
      {props.kind === 'Bare' ? (
        <g>
          <path d="M160 8V34" stroke="#d9b98a" stroke-width="3" />
          <circle cx="160" cy="56" r="21" stroke="#d9b98a" stroke-width="7" />
          <path d="M143 48A19 19 0 0 1 160 37" stroke="#fff1cf" stroke-width="3" />
        </g>
      ) : (
        <KeepsakePiece
          kind={props.kind}
          half={fit().half}
          top={fit().top}
          eyeline={fit().top}
          spread={29}
          lens={23}
        />
      )}
    </svg>
  );
};

export const EarChip = (props: { readonly kind: Ears }): JSX.Element => (
  <svg viewBox="-78 -96 156 140" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <EarPiece kind={props.kind} fur={furs.Honey} half={58} />
    <path d="M-46 44C-44 10 -26 2 0 2C26 2 44 10 46 44Z" fill="#f7bd45" />
    <path d="M-38 30C-34 14 -18 8 0 8" stroke="#fff2b8" stroke-width="5" />
  </svg>
);

export const EyeChip = (props: { readonly kind: Eyes }): JSX.Element => (
  <svg viewBox="-42 -24 84 48" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path
      class="pk-peek"
      d="M-40 40C-46 -2 -30 -22 -14 -21L-9 -26L-3 -21H4L10 -26L14 -20C32 -20 46 0 40 40Z"
    />
    <g class="pk-blink">
      {props.kind === 'Moon' ? (
        <g transform="scale(1.25)">
          <EyePiece kind="Moon" lid="#5d4034" side={0} />
        </g>
      ) : (
        <>
          <g transform="translate(-16 0) scale(1.18)">
            <EyePiece kind={props.kind} lid="#5d4034" side={-1} />
          </g>
          <g transform="translate(16 0) scale(1.18)">
            <EyePiece kind={props.kind} lid="#5d4034" side={1} />
          </g>
        </>
      )}
    </g>
  </svg>
);

const stones: Readonly<Record<Mood, readonly [string, string, string]>> = {
  Cheery: [
    'M-34 6C-36 -20 -16 -32 6 -30C28 -28 38 -8 34 10C30 28 -30 30 -34 6Z',
    '#f4d58c',
    '#c99544',
  ],
  Shy: [
    'M-32 10C-36 -12 -22 -28 0 -29C22 -28 36 -14 33 8C30 30 -28 30 -32 10Z',
    '#f2b4a6',
    '#b96f63',
  ],
  Cheeky: [
    'M-35 4C-34 -24 -8 -30 12 -28C32 -24 37 -4 32 12C24 32 -34 28 -35 4Z',
    '#b6dba0',
    '#6b9a58',
  ],
  Grumpy: [
    'M-36 8C-36 -10 -26 -24 -4 -26C20 -30 36 -14 35 8C32 28 -32 30 -36 8Z',
    '#a9b9c9',
    '#66788c',
  ],
  Dreamy: [
    'M-33 6C-34 -18 -14 -31 4 -30C26 -30 36 -10 33 10C28 30 -30 28 -33 6Z',
    '#cdb7ee',
    '#8468b4',
  ],
};

const gazes: Readonly<Record<Mood, string>> = {
  Cheery: 'M-17 -7Q-13 -13 -9 -7M9 -7Q13 -13 17 -7',
  Shy: 'M-14 -7V-6.8M12 -7V-6.8',
  Cheeky: 'M-13 -9V-6M9 -8H17',
  Grumpy: 'M-19 -13L-8 -9M19 -13L8 -9M-12 -4V-3.8M12 -4V-3.8',
  Dreamy: 'M-17 -9Q-13 -4 -9 -9M9 -9Q13 -4 17 -9',
};

export const MoodChip = (props: { readonly kind: Mood }): JSX.Element => (
  <svg viewBox="-40 -36 80 72" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d={stones[props.kind][0]} fill={stones[props.kind][2]} transform="translate(0 4)" />
    <path d={stones[props.kind][0]} fill={stones[props.kind][1]} />
    <path d="M-25 -8C-20 -20 -8 -24 4 -24" stroke="#fff" stroke-width="4" opacity="0.6" />
    <path d={gazes[props.kind]} stroke={INK} stroke-width="4.4" />
    <g transform="translate(0 5) scale(0.86)">
      <MouthPiece kind={props.kind} />
    </g>
  </svg>
);
`;export{e as default};