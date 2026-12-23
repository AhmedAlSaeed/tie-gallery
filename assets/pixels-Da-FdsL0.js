var e=`/** @jsxImportSource @solidjs/web */
import type { JSX } from '@solidjs/web';

const GLYPHS: Readonly<Record<string, string>> = {
  A: 'ehhvhhh',
  B: 'uhhuhhu',
  C: 'ehggghe',
  D: 'uhhhhhu',
  E: 'vgguggv',
  F: 'vgguggg',
  G: 'ehgnhhf',
  H: 'hhhvhhh',
  I: 'e44444e',
  J: '72222ic',
  K: 'hikokih',
  L: 'ggggggv',
  M: 'hrllhhh',
  N: 'hhpljhh',
  O: 'ehhhhhe',
  P: 'uhhuggg',
  Q: 'ehhhlid',
  R: 'uhhukih',
  S: 'fgge11u',
  T: 'v444444',
  U: 'hhhhhhe',
  V: 'hhhhha4',
  W: 'hhhllla',
  X: 'hha4ahh',
  Y: 'hhha444',
  Z: 'v1248gv',
  0: 'ehjlphe',
  1: '4c4444e',
  2: 'eh1248v',
  3: 'v2421he',
  4: '26aiv22',
  5: 'vgu11he',
  6: '68guhhe',
  7: 'v124888',
  8: 'ehhehhe',
  9: 'ehhf12c',
  '+': '044v440',
  '−': '000v000',
  '×': '0ha4ah0',
  '÷': '040v040',
  '=': '00v0v00',
  '?': 'eh12404',
  '!': '4444404',
  '.': '00000cc',
  ',': '0000448',
  ':': '0cc0cc0',
  '/': '01248g0',
};

const trace = (rows: readonly number[], width: number, left: number): string =>
  rows
    .flatMap((bits, y) =>
      Array.from({ length: width }, (_, x) =>
        (bits >> (width - 1 - x)) & 1 ? \`M\${left + x + 0.06} \${y + 0.06}h.88v.88h-.88z\` : '',
      ),
    )
    .join('');

export function Pixels(props: { readonly text: string; readonly class?: string }): JSX.Element {
  const letters = (): string[] => [...props.text.toUpperCase()];
  const path = (): string =>
    letters()
      .map((letter, i) =>
        trace(
          [...(GLYPHS[letter] ?? '0000000')].map((row) => parseInt(row, 32)),
          5,
          i * 6,
        ),
      )
      .join('');
  return (
    <svg
      class={props.class ?? 'zap-pixels'}
      viewBox={\`0 0 \${Math.max(1, letters().length * 6 - 1)} 7\`}
      preserveAspectRatio="xMinYMid meet"
      role="img"
      aria-label={props.text}
      fill="currentColor"
    >
      <path d={path()} />
    </svg>
  );
}

const SPRITES: Readonly<Record<string, readonly string[]>> = {
  Ace: [
    '...######...',
    '..########..',
    '.###ooooo#..',
    '.##oo.oo.o..',
    '.##oo.oo.o..',
    '..#oooooo#..',
    '###.o##o.###',
    '#o########o#',
    '#o##o##o##o#',
    '...######...',
    '..###..###..',
    '.####..####.',
  ],
  Spark: [
    '......####..',
    '.....####...',
    '....####....',
    '...########.',
    '..#o.#o.##..',
    '.##o.#o.#...',
    '#########...',
    '..##oo##....',
    '....####....',
    '...####.....',
    '..###.......',
    '.##.........',
  ],
  Comet: [
    '#..#........',
    '.#..#..###..',
    '..#..######.',
    '#..#.######.',
    '.#..##o.o.##',
    '..#.##o.o.##',
    '#..#########',
    '.#..##ooo##.',
    '..#..######.',
    '......####..',
    '.....#....#.',
    '....##...##.',
  ],
  Pebble: [
    '............',
    '....#####...',
    '..#########.',
    '.##########.',
    '.##o.###o.##',
    '###o.###o.##',
    '############',
    '###o#####o##',
    '####ooooo###',
    '.##########.',
    '..##....##..',
    '.###....###.',
  ],
};

const cells = (name: string, mark: string): string =>
  (SPRITES[name] ?? [])
    .flatMap((row, y) =>
      [...row].map((cell, x) => (cell === mark ? \`M\${x} \${y}h1.03v1.03h-1.03z\` : '')),
    )
    .join('');

export function Sprite(props: { readonly name: string }): JSX.Element {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true" class="zap-sprite">
      <path d={cells(props.name, '#')} fill="currentColor" />
      <path d={cells(props.name, 'o')} fill="#fff8e0" />
    </svg>
  );
}
`;export{e as default};