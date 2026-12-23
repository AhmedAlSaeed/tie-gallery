var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { furs } from './data';
import type { Look } from './schema';
import { GROUND, outline, scatter, shapeOf } from './logic';
import { browLift, EarPiece, EyePiece, Freckles, KeepsakePiece, MouthPiece } from './pieces';

const spots = scatter(26);
const strands = scatter(44);

export function Creature(props: {
  readonly look: Omit<Look, 'name'>;
  readonly uid: string;
  readonly plain?: boolean;
}): JSX.Element {
  const fur = createMemo(() => furs[props.look.coat]);
  const shape = createMemo(() => shapeOf(props.look.stretch));
  const body = createMemo(() => outline(shape()));
  const size = () => 0.95 + props.look.gaze * 0.11;
  const spread = () => Math.min(shape().half * 0.48, 26 + props.look.gaze * 1.7);
  const solo = () => props.look.eyes === 'Moon';
  const sides = () => (solo() ? [0] : [-1, 1]);
  const mouth = () => shape().eyeline + 21 + size() * (solo() ? 13 : 5.4);
  const brows = () => browLift[props.look.mood];
  const id = (name: string): string => \`\${props.uid}-\${name}\`;
  const paint = (name: string): string => \`url(#\${id(name)})\`;

  return (
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <defs>
        <radialGradient id={id('coat')} cx="36%" cy="22%" r="86%">
          <stop offset="0" stop-color={fur().light} />
          <stop offset="0.42" stop-color={fur().base} />
          <stop offset="1" stop-color={fur().deep} />
        </radialGradient>
        <radialGradient id={id('belly')} cx="50%" cy="38%" r="60%">
          <stop offset="0" stop-color={fur().belly} stop-opacity="0.95" />
          <stop offset="0.6" stop-color={fur().belly} stop-opacity="0.62" />
          <stop offset="1" stop-color={fur().belly} stop-opacity="0" />
        </radialGradient>
        <radialGradient id={id('blush')}>
          <stop offset="0" stop-color="#ff6f7d" stop-opacity="0.85" />
          <stop offset="1" stop-color="#ff6f7d" stop-opacity="0" />
        </radialGradient>
        <linearGradient id={id('rim')} x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stop-color="#fffbe6" stop-opacity="0.95" />
          <stop offset="0.35" stop-color="#fffbe6" stop-opacity="0" />
          <stop offset="0.8" stop-color="#ffcf8a" stop-opacity="0" />
          <stop offset="1" stop-color="#ffcf8a" stop-opacity="0.9" />
        </linearGradient>
        <clipPath id={id('skin')}>
          <path d={body()} />
        </clipPath>
      </defs>
      <ellipse
        cx="160"
        cy={GROUND + 5}
        rx={shape().half * 1.06}
        ry="13"
        fill="#10231f"
        opacity="0.42"
      />
      <g class="pk-lean" style={{ transform: \`rotate(\${props.look.lean * 1.5}deg)\` }}>
        <g class="pk-squash">
          <g class="pk-breathe">
            <g transform={\`translate(160 \${shape().top})\`}>
              <EarPiece kind={props.look.ears} fur={fur()} half={shape().half} />
            </g>
            <For each={[-1, 1]}>
              {(side) => (
                <g
                  transform={\`translate(\${160 + side * shape().half * 0.94} \${GROUND - shape().tall * 0.34}) rotate(\${side * -28})\`}
                >
                  <g class={side === 1 ? 'pk-wave' : undefined}>
                    <ellipse
                      cy="14"
                      rx="14"
                      ry="25"
                      fill={fur().base}
                      stroke={fur().deep}
                      stroke-opacity="0.4"
                      stroke-width="2"
                    />
                  </g>
                </g>
              )}
            </For>
            <path
              d={body()}
              fill={paint('coat')}
              stroke={fur().deep}
              stroke-width="1.6"
              stroke-opacity="0.5"
            />
            <g clip-path={paint('skin')}>
              <Freckles fur={fur()} marks={spots} {...shape()} />
              <ellipse
                cx="160"
                cy={GROUND - shape().tall * 0.2}
                rx={shape().half * 0.66}
                ry={shape().tall * 0.36}
                fill={paint('belly')}
              />
              <Show when={props.plain !== true}>
                <For each={strands}>
                  {(strand) => (
                    <path
                      d="M-4 -2Q-1 4 0 6Q1 3 4 -2"
                      stroke={strand.r > 1 ? fur().light : fur().deep}
                      stroke-width="1.7"
                      opacity={strand.r > 1 ? 0.7 : 0.32}
                      transform={\`translate(\${(160 + (strand.x * 2 - 1) * shape().half).toFixed(1)} \${(shape().top + strand.y * shape().tall).toFixed(1)}) rotate(\${((strand.x - 0.5) * -44).toFixed(1)})\`}
                    />
                  )}
                </For>
              </Show>
              <path d={body()} stroke={paint('rim')} stroke-width="13" opacity="0.7" />
              <ellipse
                cx="160"
                cy={GROUND + 6}
                rx={shape().half * 1.1}
                ry="24"
                fill={fur().deep}
                opacity="0.5"
              />
            </g>
            <KeepsakePiece
              kind={props.look.keepsake === 'Scarf' ? 'Scarf' : 'Bare'}
              {...shape()}
              spread={spread()}
              lens={0}
            />
            <For each={[-1, 1]}>
              {(side) => (
                <g transform={\`translate(\${160 + side * shape().half * 0.42} \${GROUND - 2})\`}>
                  <ellipse
                    rx="25"
                    ry="13"
                    fill={fur().base}
                    stroke={fur().deep}
                    stroke-width="2"
                    stroke-opacity="0.5"
                  />
                  <ellipse cx="-3" cy="-4" rx="14" ry="5" fill={fur().light} opacity="0.55" />
                  <path d="M-8 4V10M1 5V11M10 4V10" stroke={fur().deep} stroke-width="2.2" />
                </g>
              )}
            </For>
            <For each={[-1, 1]}>
              {(side) => (
                <ellipse
                  cx={160 + side * Math.min(shape().half * 0.74, spread() + 26)}
                  cy={shape().eyeline + 20}
                  rx={14 + props.look.blush * 0.8}
                  ry={9 + props.look.blush * 0.5}
                  fill={paint('blush')}
                  opacity={props.look.blush / 10}
                />
              )}
            </For>
            <For each={sides()}>
              {(side) => (
                <g transform={\`translate(\${160 + side * spread()} \${shape().eyeline})\`}>
                  <g class="pk-blink">
                    <g transform={\`scale(\${size() * (solo() ? 1.35 : 1)})\`}>
                      <EyePiece kind={props.look.eyes} lid={fur().deep} side={side} />
                    </g>
                  </g>
                  <Show when={!solo()}>
                    <path
                      d="M-9 0Q0 -5 9 0"
                      stroke={fur().deep}
                      stroke-width="4.4"
                      transform={\`translate(0 \${-size() * 12 - 6 + (side === 1 ? brows()[1] : brows()[2]) * 0.6}) rotate(\${side * -brows()[0]})\`}
                    />
                  </Show>
                </g>
              )}
            </For>
            <g transform={\`translate(160 \${mouth()})\`}>
              <MouthPiece kind={props.look.mood} />
            </g>
            <KeepsakePiece
              kind={props.look.keepsake === 'Scarf' ? 'Bare' : props.look.keepsake}
              {...shape()}
              spread={solo() ? 0 : spread()}
              lens={size() * (solo() ? 19 : 14)}
            />
          </g>
        </g>
      </g>
    </g>
  );
}
`;export{e as default};