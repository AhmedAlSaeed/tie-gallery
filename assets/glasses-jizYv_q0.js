var e=`/** @jsxImportSource @solidjs/web */
import { createMemo, For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { fade, type Drink } from './logic';
import { GLASS_FLOOR, GLASS_STEP, GLASS_TOP, type Mixer } from './sim';

const CUP = \`M18 \${GLASS_TOP}H98L89 \${GLASS_FLOOR - 6}Q88 \${GLASS_FLOOR + 4} 78 \${GLASS_FLOOR + 4}H38Q28 \${GLASS_FLOOR + 4} 27 \${GLASS_FLOOR - 6}Z\`;

const words = (name: string): readonly string[] => {
  const parts = name.trim().toUpperCase().split(/\\s+/);
  return parts.length > 1 ? [parts[0] ?? '', parts.slice(1).join(' ')] : parts;
};

export const Glasses = (props: {
  readonly drink: Drink;
  readonly name: string;
  readonly mixer: Mixer;
}): JSX.Element => {
  const row = createMemo(() => Array.from({ length: 4 }, (_, index) => index));
  const lines = () => words(props.name);
  return (
    <svg
      class="pp-glasses"
      viewBox="0 0 430 216"
      aria-hidden="true"
      fill="none"
      stroke-linecap="round"
      stroke-linejoin="round"
      ref={(element) => props.mixer.attach('glasses', element)}
    >
      <defs>
        <clipPath id="pp-cup">
          <path d={CUP} />
        </clipPath>
      </defs>
      <For each={row()}>
        {(index) => (
          <g transform={\`translate(\${index * GLASS_STEP} 0)\`}>
            <g class="pp-glass" data-off={index >= props.drink.glasses ? '' : undefined}>
              <ellipse cx="58" cy="202" rx="42" ry="7" fill="#34062a" opacity="0.28" />
              <path d="M64 188L80 -4L98 -14" stroke="#fff" stroke-width="10" />
              <path
                d="M64 188L80 -4L98 -14"
                stroke="#ff2f6d"
                stroke-width="10"
                stroke-dasharray="9 15"
              />
              <path d={CUP} fill="#fff" opacity="0.32" />
              <g clip-path="url(#pp-cup)">
                <g ref={(element) => props.mixer.glass(index, element)}>
                  <path d="M0 0Q30 -5 58 0T120 0V200H0Z" fill={props.drink.mix} />
                  <path
                    d="M0 2Q30 -3 58 2T120 2"
                    stroke={fade(props.drink.mix, '#ffffff', 0.45)}
                    stroke-width="6"
                  />
                </g>
              </g>
              <path d={CUP} stroke="#fff" stroke-width="5.5" />
              <path d="M31 54L38 176" stroke="#fff" stroke-width="7" opacity="0.85" />
              <g transform="translate(60 124) rotate(-6)">
                <rect x="-33" y="-21" width="66" height="42" rx="6" fill="#34062a" />
                <For each={lines()} keyed={false}>
                  {(line, at) => (
                    <text
                      class="pp-sticker"
                      text-anchor="middle"
                      y={lines().length > 1 ? at * 17 - 2.5 : 6}
                      style={{ 'font-size': \`\${Math.min(17, 92 / Math.max(5, line().length))}px\` }}
                    >
                      {line()}
                    </text>
                  )}
                </For>
              </g>
            </g>
          </g>
        )}
      </For>
    </svg>
  );
};
`;export{e as default};