var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { Ears, Eyes, Fur, Keepsake, Mood } from './data';

type Art = JSX.Element;
type Render<K extends string, P> = Readonly<Record<K, (props: P) => Art>>;

const INK = '#1d1b26';

const leaf = 'M0 0C-4 -16 8 -34 34 -36C36 -14 20 2 0 0Z';

const Leaf = (props: {
  readonly at: string;
  readonly fill: string;
  readonly vein: string;
}): Art => (
  <g transform={props.at}>
    <path d={leaf} fill={props.fill} />
    <path d="M0 0C10 -10 18 -20 30 -32C22 -12 14 -4 0 0Z" fill={props.vein} opacity="0.55" />
    <path d="M2 -2C12 -12 20 -21 30 -31" stroke="#f3ffd9" stroke-width="1.4" opacity="0.7" />
  </g>
);

const mirror = [1, -1] as const;

const ears: Render<Ears, { readonly fur: Fur; readonly half: number }> = {
  Sprout: () => (
    <g class="pk-ears-sway">
      <path d="M0 14C-3 -4 3 -16 0 -30" stroke="#3f7d2f" stroke-width="7" />
      <path d="M-1 12C-4 -4 1 -16 -1 -28" stroke="#8fcf5a" stroke-width="2.4" />
      <Leaf at="translate(0 -26) scale(1.45)" fill="#5bb449" vein="#2f7f3b" />
      <Leaf at="translate(0 -26) scale(-1.3 1.2) rotate(8)" fill="#8bd45c" vein="#4c9c3f" />
    </g>
  ),
  Bunny: (props) => (
    <For each={mirror}>
      {(side) => (
        <g transform={\`translate(\${side * props.half * 0.36} 20) scale(\${side} 1)\`}>
          <g class="pk-ears-sway">
            <path
              d={
                side === 1
                  ? 'M-17 8C-24 -40 -14 -92 8 -94C30 -92 26 -36 15 10Z'
                  : 'M-17 8C-24 -30 -18 -66 2 -74C26 -84 60 -72 62 -48C62 -34 46 -38 36 -44C26 -48 20 -30 15 10Z'
              }
              fill={props.fur.base}
              stroke={props.fur.deep}
              stroke-width="2"
              stroke-opacity="0.35"
            />
            <path
              d={
                side === 1
                  ? 'M-8 0C-12 -36 -6 -76 7 -78C18 -74 16 -32 7 0Z'
                  : 'M-8 0C-13 -28 -8 -54 4 -61C16 -64 24 -58 26 -52C16 -44 11 -24 7 0Z'
              }
              fill="#ffb7b0"
              opacity="0.85"
            />
          </g>
        </g>
      )}
    </For>
  ),
  Bear: (props) => (
    <For each={mirror}>
      {(side) => (
        <g transform={\`translate(\${side * props.half * 0.6} 22)\`}>
          <g class="pk-ears-sway">
            <circle
              r="29"
              fill={props.fur.base}
              stroke={props.fur.deep}
              stroke-width="2"
              stroke-opacity="0.35"
            />
            <circle cx={side * 2} cy="3" r="17" fill={props.fur.deep} opacity="0.5" />
            <circle cx={side * 2} cy="6" r="14" fill="#ffb7b0" opacity="0.75" />
            <path
              d="M-22 -14C-14 -26 4 -29 16 -20"
              stroke={props.fur.light}
              stroke-width="4"
              opacity="0.7"
            />
          </g>
        </g>
      )}
    </For>
  ),
  Twig: (props) => (
    <For each={mirror}>
      {(side) => (
        <g transform={\`translate(\${side * props.half * 0.38} 16) scale(\${side} 1)\`}>
          <g class="pk-ears-sway">
            <path
              d="M0 8C4 -16 20 -28 22 -62M10 -20C24 -26 36 -28 46 -44M20 -42C12 -50 8 -58 8 -72"
              stroke="#5b3a25"
              stroke-width="9"
            />
            <path
              d="M-1 6C3 -16 18 -28 20 -62M10 -21C24 -28 35 -30 45 -44M19 -42C11 -50 7 -58 7 -70"
              stroke="#a8744a"
              stroke-width="3.4"
            />
            <Leaf at="translate(22 -60) scale(0.55) rotate(-20)" fill="#f0a13a" vein="#c5651f" />
            <Leaf at="translate(46 -43) scale(0.5)" fill="#e9653a" vein="#a83a20" />
            <circle cx="8" cy="-73" r="5.5" fill="#e0432f" />
            <circle cx="6.4" cy="-75" r="1.6" fill="#ffd9cc" />
          </g>
        </g>
      )}
    </For>
  ),
  Moth: (props) => (
    <For each={mirror}>
      {(side) => (
        <g transform={\`translate(\${side * 14} 12) scale(\${side} 1)\`}>
          <g class="pk-ears-sway">
            <For each={[0, 1, 2, 3, 4, 5, 6, 7, 8]}>
              {(step) => {
                const t = step / 8;
                const x = 8 + t * 58;
                const y = -14 - Math.sin(t * 2.1) * 52;
                const reach = 8 + Math.sin(t * 3.1) * 15;
                return (
                  <path
                    d={\`M\${x} \${y}q\${-reach * 0.2} \${-reach} \${reach * 0.5} \${-reach * 1.25}M\${x} \${y}q\${reach * 0.8} \${reach * 0.2} \${reach} \${reach * 0.9}\`}
                    stroke={props.fur.base}
                    stroke-width="5.4"
                  />
                );
              }}
            </For>
            <path d="M0 6C4 -26 26 -66 66 -59" stroke={props.fur.deep} stroke-width="6" />
            <path d="M0 4C5 -26 27 -63 64 -58" stroke="#ffe9b0" stroke-width="1.8" opacity="0.8" />
          </g>
        </g>
      )}
    </For>
  ),
};

export const EarPiece = (props: {
  readonly kind: Ears;
  readonly fur: Fur;
  readonly half: number;
}): Art => <>{ears[props.kind](props)}</>;

const eyes: Render<Eyes, { readonly lid: string; readonly side: number }> = {
  Dewdrop: () => (
    <>
      <ellipse rx="10" ry="11.4" fill={INK} />
      <g class="pk-look">
        <circle cy="1" r="8.4" fill="#2a7f9c" />
        <path d="M-7.6 3A8 8 0 0 0 7.6 3A9 9 0 0 1 -7.6 3Z" fill="#8ff0e2" />
        <circle r="5" fill="#0d1220" />
      </g>
      <circle cx="-3.4" cy="-4.6" r="3.5" fill="#fff" />
      <circle cx="4" cy="4.4" r="1.6" fill="#fff" opacity="0.9" />
    </>
  ),
  Bead: () => (
    <g class="pk-look">
      <circle r="7.4" fill={INK} />
      <circle cx="-2.4" cy="-2.8" r="2.4" fill="#fff" />
      <circle cx="2.6" cy="2.8" r="1" fill="#fff" opacity="0.7" />
    </g>
  ),
  Drowsy: (props) => (
    <>
      <circle r="10.4" fill="#fffdf4" stroke={INK} stroke-width="1.8" />
      <g class="pk-look">
        <circle cy="2.6" r="5.4" fill="#4b3560" />
        <circle cy="2.6" r="2.8" fill="#0f0b18" />
        <circle cx="-1.6" cy="1.2" r="1.4" fill="#fff" />
      </g>
      <path d="M-11.6 0.6A11.6 11.6 0 0 1 11.6 0.6Q0 -1.6 -11.6 0.6Z" fill={props.lid} />
      <path d="M-12 0.8Q0 -1.8 12 0.8" stroke={INK} stroke-width="2.6" />
      <path
        d={props.side > 0 ? 'M11 0L15 -3M9 -1L12 -5' : 'M-11 0L-15 -3M-9 -1L-12 -5'}
        stroke={INK}
        stroke-width="1.8"
      />
    </>
  ),
  Amber: () => (
    <>
      <path d="M-12.4 0C-7 -13 7 -13 12.4 0C7 12 -7 12 -12.4 0Z" fill={INK} />
      <path d="M-10.4 0C-6 -10.4 6 -10.4 10.4 0C6 9.6 -6 9.6 -10.4 0Z" fill="#ffb52e" />
      <path d="M-9.4 2.4C-5 9 5 9 9.4 2.4C5 6 -5 6 -9.4 2.4Z" fill="#fff0a0" />
      <g class="pk-look">
        <ellipse rx="2.7" ry="7.6" fill="#1a1010" />
      </g>
      <circle cx="-3.8" cy="-4" r="2.2" fill="#fff" />
    </>
  ),
  Moon: () => (
    <>
      <circle r="13" fill="#fffdf0" stroke={INK} stroke-width="2" />
      <g class="pk-look">
        <circle r="8.2" fill="#6d4bd1" />
        <circle
          r="8.2"
          fill="none"
          stroke="#c9a7ff"
          stroke-width="1.6"
          stroke-dasharray="1.4 2.2"
        />
        <circle r="4.6" fill="#140d2b" />
        <circle cx="-2.8" cy="-3.2" r="2.5" fill="#fff" />
        <circle cx="2.8" cy="3" r="1.1" fill="#fff" />
      </g>
    </>
  ),
};

export const EyePiece = (props: {
  readonly kind: Eyes;
  readonly lid: string;
  readonly side: number;
}): Art => <>{eyes[props.kind](props)}</>;

const mouths: Render<Mood, object> = {
  Cheery: () => (
    <>
      <path d="M-15 -3Q0 2 15 -3Q12 17 0 17Q-12 17 -15 -3Z" fill="#5b1f33" />
      <path d="M-9 11Q0 5 9 11Q5 17 0 17Q-5 17 -9 11Z" fill="#ff8f95" />
      <path d="M-15 -3Q0 2 15 -3" stroke={INK} stroke-width="2.4" />
    </>
  ),
  Shy: () => <path d="M-8 2Q-4 7 0 2Q4 7 8 2" stroke={INK} stroke-width="2.6" />,
  Cheeky: () => (
    <>
      <path d="M3 5Q5 19 12 17Q18 14 13 2Z" fill="#ff7f8c" />
      <path d="M9 7L11.4 13" stroke="#c74660" stroke-width="1.6" />
      <path d="M-15 0Q-2 12 17 -2" stroke={INK} stroke-width="2.8" />
      <path d="M17 -2Q20 -4 20 -7" stroke={INK} stroke-width="2.2" />
    </>
  ),
  Grumpy: () => (
    <>
      <path d="M-14 8Q0 -5 14 8" stroke={INK} stroke-width="3" />
      <path d="M5 2.6L7.6 -4L11 5.4Z" fill="#fffdf4" stroke={INK} stroke-width="1.2" />
    </>
  ),
  Dreamy: () => (
    <>
      <ellipse cy="4" rx="5.6" ry="6.6" fill="#5b1f33" />
      <ellipse cy="7" rx="3.4" ry="3" fill="#ff8f95" />
    </>
  ),
};

export const MouthPiece = (props: { readonly kind: Mood }): Art => <>{mouths[props.kind](props)}</>;

export const browLift: Readonly<Record<Mood, readonly [number, number, number]>> = {
  Cheery: [-3, -8, -7],
  Shy: [-9, -12, -5],
  Cheeky: [-2, -14, -5],
  Grumpy: [16, 1, 0],
  Dreamy: [-6, -11, -9],
};

const petals = [0, 60, 120, 180, 240, 300];

const Daisy = (props: { readonly at: string }): Art => (
  <g transform={props.at}>
    <For each={petals}>
      {(turn) => <ellipse cy="-8" rx="4.6" ry="7.4" fill="#fffdf6" transform={\`rotate(\${turn})\`} />}
    </For>
    <circle r="5" fill="#ffc02e" />
    <circle cx="-1.4" cy="-1.4" r="1.6" fill="#ffe89a" />
  </g>
);

type Fit = {
  readonly half: number;
  readonly top: number;
  readonly eyeline: number;
  readonly spread: number;
  readonly lens: number;
};

const keepsakes: Render<Keepsake, Fit> = {
  Bare: () => null,
  'Acorn cap': (props) => (
    <g transform={\`translate(160 \${props.top + 14}) rotate(-7)\`}>
      <path d="M-2 -40C0 -54 6 -58 12 -60" stroke="#5b3a25" stroke-width="8" />
      <path
        d="M-58 6C-60 -28 -30 -46 0 -46C30 -46 60 -28 58 6C38 18 -38 18 -58 6Z"
        fill="#a86f3c"
      />
      <path
        d="M-52 -6C-30 6 30 6 52 -6M-44 -22C-24 -12 24 -12 44 -22M-28 -36C-14 -30 14 -30 28 -36M-34 10C-36 -14 -24 -36 0 -45M34 10C36 -14 24 -36 0 -45M-12 13C-14 -10 -8 -34 0 -45M12 13C14 -10 8 -34 0 -45"
        stroke="#6d4120"
        stroke-width="2.4"
        opacity="0.7"
      />
      <path d="M-46 -12C-42 -30 -24 -40 -8 -42" stroke="#e8b67a" stroke-width="5" opacity="0.8" />
      <path d="M-58 5C-38 18 38 18 58 5C40 26 -40 26 -58 5Z" fill="#6d4120" />
    </g>
  ),
  Scarf: (props) => {
    const y = () => props.eyeline + 42;
    const w = () => props.half * 0.99;
    const band = (from: number, to: number, bow: number): string =>
      \`M\${160 - w()} \${y() + from}C\${160 - w() * 0.55} \${y() + from + bow} \${160 + w() * 0.55} \${y() + from + bow} \${160 + w()} \${y() + from}L\${160 + w() * 1.05} \${y() + to}C\${160 + w() * 0.55} \${y() + to + bow + 4} \${160 - w() * 0.55} \${y() + to + bow + 4} \${160 - w() * 1.05} \${y() + to}Z\`;
    const knot = () => 160 + w() * 0.44;
    return (
      <g>
        <g transform={\`translate(\${knot()} \${y() + 26}) rotate(-9)\`}>
          <path d="M-13 0H15L18 33Q3 39 -13 34Z" fill="#c0333d" />
          <path d="M-13 19Q3 24 16 18" stroke="#ffdf9e" stroke-width="7" />
          <path
            d="M-11 34V40M-4 36V42M3 37V43M10 35V41M16 33V39"
            stroke="#c0333d"
            stroke-width="4"
          />
        </g>
        <path d={band(-2, 21, 25)} fill="#c0333d" />
        <path d={band(-9, 12, 24)} fill="#ec5752" />
        <path
          d={\`M\${160 - w() * 1.01} \${y() + 1}C\${160 - w() * 0.55} \${y() + 26} \${160 + w() * 0.55} \${y() + 26} \${160 + w() * 1.01} \${y() + 1}\`}
          stroke="#ffdf9e"
          stroke-width="19"
          stroke-dasharray="7 21"
          stroke-linecap="butt"
        />
        <path
          d={\`M\${160 - w() * 0.98} \${y() - 6}C\${160 - w() * 0.55} \${y() + 18} \${160 + w() * 0.55} \${y() + 18} \${160 + w() * 0.98} \${y() - 6}\`}
          stroke="#ffb3a0"
          stroke-width="3"
          opacity="0.75"
        />
        <g transform={\`translate(\${knot()} \${y() + 17}) rotate(-14)\`}>
          <rect x="-17" y="-15" width="36" height="33" rx="14" fill="#a92834" />
          <rect x="-18" y="-17" width="36" height="32" rx="14" fill="#ec5752" />
          <path
            d="M-9 -9Q-4 0 -8 9M2 -11Q6 0 2 11"
            stroke="#a92834"
            stroke-width="2.4"
            opacity="0.7"
          />
        </g>
      </g>
    );
  },
  Daisies: (props) => (
    <g>
      <path
        d={\`M\${160 - props.half * 0.7} \${props.top + 34}Q160 \${props.top - 20} \${160 + props.half * 0.7} \${props.top + 34}\`}
        stroke="#4b8f3a"
        stroke-width="8"
      />
      <For each={[-1, -0.52, 0, 0.52, 1]}>
        {(at) => (
          <Daisy
            at={\`translate(\${160 + at * props.half * 0.66} \${props.top + 6 + at * at * 25}) rotate(\${at * 30}) scale(1.24)\`}
          />
        )}
      </For>
    </g>
  ),
  Specs: (props) => (
    <g stroke="#e0a332" stroke-width="4.4" fill="#fff7cf" fill-opacity="0.22">
      <For each={mirror}>
        {(side) => (
          <>
            <circle
              cx={160 + side * Math.max(props.spread, props.lens + 4)}
              cy={props.eyeline}
              r={props.lens}
            />
            <path
              d={\`M\${160 + side * (Math.max(props.spread, props.lens + 4) + props.lens)} \${props.eyeline - 4}L\${160 + side * props.half * 0.86} \${props.eyeline - 12}\`}
            />
            <path
              d={\`M\${160 + side * Math.max(props.spread, props.lens + 4) - 11} \${props.eyeline - 11}l9 -6\`}
              stroke="#fff"
              stroke-width="3"
            />
          </>
        )}
      </For>
      <path
        d={\`M156 \${props.eyeline - 2}Q160 \${props.eyeline - 7} 164 \${props.eyeline - 2}\`}
        fill="none"
      />
    </g>
  ),
  Lantern: (props) => (
    <g transform={\`translate(\${160 + props.half + 14} \${props.eyeline + 56})\`}>
      <circle cy="30" r="58" fill="#ffd36a" opacity="0.18" />
      <circle cy="30" r="38" fill="#ffd36a" opacity="0.28" />
      <path d="M-22 -8Q-4 -16 0 4" stroke="#5b3a25" stroke-width="5" />
      <path d="M-12 14Q0 -4 12 14" stroke="#3b3326" stroke-width="3" />
      <rect x="-17" y="12" width="34" height="40" rx="9" fill="#fff0b0" />
      <path d="M0 22C9 31 7 42 0 44C-7 42 -9 31 0 22Z" fill="#ff9b2e" />
      <path d="M0 31C4 36 3 42 0 43C-3 42 -4 36 0 31Z" fill="#fffbe0" />
      <path d="M-20 13H20M-20 52H20M-7 13V52M7 13V52" stroke="#3b3326" stroke-width="4" />
    </g>
  ),
};

export const KeepsakePiece = (props: Fit & { readonly kind: Keepsake }): Art => (
  <>{keepsakes[props.kind](props)}</>
);

export const Freckles = (props: {
  readonly fur: Fur;
  readonly marks: readonly { x: number; y: number; r: number; a: number }[];
  readonly half: number;
  readonly top: number;
  readonly tall: number;
}): Art => (
  <Show when={props.fur.pattern !== 'plain'}>
    <For each={props.marks}>
      {(mark) => {
        const x = () => 160 + (mark.x * 2 - 1) * props.half * 1.02;
        const y = () => props.top + 8 + mark.y * props.tall;
        const at = () => \`translate(\${x().toFixed(1)} \${y().toFixed(1)})\`;
        const kinds: Readonly<Record<Fur['pattern'], () => Art>> = {
          plain: () => null,
          bands: () => null,
          spots: () => (
            <ellipse rx={5 + mark.r * 9} ry={4 + mark.r * 8} fill={props.fur.mark} opacity="0.85" />
          ),
          stars: () => (
            <path
              d="M0 -6L1.5 -1.5L6 0L1.5 1.5L0 6L-1.5 1.5L-6 0L-1.5 -1.5Z"
              fill={props.fur.mark}
              transform={\`scale(\${0.5 + mark.r * 0.8})\`}
            />
          ),
          flecks: () => (
            <path
              d="M-6 0Q0 5 6 0"
              stroke={props.fur.mark}
              stroke-width="4"
              transform={\`rotate(\${(mark.a % 40) - 20})\`}
            />
          ),
          dashes: () => (
            <path
              d={\`M\${-6 - mark.r * 8} 0Q0 2.4 \${6 + mark.r * 8} 0\`}
              stroke={props.fur.mark}
              stroke-width={2.4 + mark.r * 2}
              opacity="0.8"
            />
          ),
        };
        return <g transform={at()}>{kinds[props.fur.pattern]()}</g>;
      }}
    </For>
    <Show when={props.fur.pattern === 'bands'}>
      <For each={[0.06, 0.24, 0.42, 0.6, 0.78]}>
        {(at) => (
          <For each={mirror}>
            {(side) => (
              <path
                d={\`M\${160 + side * props.half * 1.1} \${props.top + props.tall * at + 4}q\${-side * props.half * 0.42} \${16} \${-side * props.half * (0.44 + at * 0.12)} \${20}q\${side * props.half * 0.2} \${12} \${side * props.half * (0.44 + at * 0.12)} \${2}Z\`}
                fill={props.fur.mark}
              />
            )}
          </For>
        )}
      </For>
    </Show>
  </Show>
);
`;export{e as default};