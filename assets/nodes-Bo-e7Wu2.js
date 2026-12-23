var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import { inject } from '@tiekit/form-solid';
import { defineField, type NodeOf } from '@tiekit/form-solid/define-field';
import { fruits, JAR, pulps, type Fruit } from './data';
import { Chunk } from './fruit';
import { bandsOf, FLOOR, tagTops, TOP } from './logic';
import { bits, jarSide } from './sim';
import { BAR } from './token';

const INSIDE = 'M86 66H314L292 366Q290 380 276 380H124Q110 380 108 366Z';
const marks = [200, 400, 600, 800] as const;
const lanes = [0, 1, 2, 3, 4, 5, 6] as const;

export const Blender = defineField((f: NodeOf<object>) => {
  const bar = inject(BAR);
  const bands = () => bandsOf(bar().pour);
  const tags = () => tagTops(bar().pour);
  let grip: { fruit: Fruit; y: number; from: number; unit: number } | undefined;

  const grab = (event: PointerEvent): void => {
    if (event.button !== 0 || !(event.currentTarget instanceof SVGElement)) return;
    const box = event.currentTarget.ownerSVGElement?.getBoundingClientRect();
    if (box === undefined) return;
    const unit = 560 / box.height;
    const y = (event.clientY - box.top) * unit;
    const near = bands()
      .filter((band) => bar().pour[band.fruit] > 0 || band.fruit === 'oat')
      .find((band) => y >= band.top - 10);
    const fruit = near?.fruit ?? 'oat';
    event.currentTarget.setPointerCapture?.(event.pointerId);
    grip = { fruit, y: event.clientY, from: bar().pour[fruit], unit: (unit * JAR) / (FLOOR - TOP) };
  };
  const drag = (event: PointerEvent): void => {
    if (grip !== undefined)
      bar().mixer.nudge(grip.fruit, grip.from + (grip.y - event.clientY) * grip.unit);
  };
  const drop = (): void => {
    grip = undefined;
  };

  return (
    <div class="pp-machine">
      <svg
        class="pp-blender"
        viewBox="0 0 400 560"
        aria-hidden="true"
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
        ref={(element) => bar().mixer.attach('blender', element)}
      >
        <defs>
          <clipPath id="pp-inside">
            <path d={INSIDE} />
          </clipPath>
          <linearGradient id="pp-body" x1="0" x2="1">
            <stop offset="0" stop-color="#5a1247" />
            <stop offset="0.16" stop-color="#8b2a6d" />
            <stop offset="0.3" stop-color="#4a0d3b" />
            <stop offset="1" stop-color="#230319" />
          </linearGradient>
          <linearGradient id="pp-glass" x1="0" x2="1">
            <stop offset="0" stop-color="#fff" stop-opacity="0.5" />
            <stop offset="0.14" stop-color="#fff" stop-opacity="0.06" />
            <stop offset="0.8" stop-color="#fff" stop-opacity="0" />
            <stop offset="1" stop-color="#34062a" stop-opacity="0.22" />
          </linearGradient>
        </defs>
        <ellipse cx="200" cy="545" rx="168" ry="13" fill="#34062a" opacity="0.3" />
        <path d="M112 404H288L322 520Q326 542 304 542H96Q74 542 78 520Z" fill="url(#pp-body)" />
        <path d="M121 414H150L128 528H92Z" fill="#fff" opacity="0.2" />
        <path d="M84 512H316L320 526Q322 542 304 542H96Q78 542 80 526Z" fill="#ffc91f" />
        <path d="M90 520H150" stroke="#fff6cf" stroke-width="5" />
        <g ref={(element) => bar().mixer.attach('jar', element)}>
          <path
            d="M315 108C372 104 378 142 372 190C366 240 350 286 300 284"
            stroke="#34062a"
            stroke-width="30"
          />
          <path
            d="M315 108C372 104 378 142 372 190C366 240 350 286 300 284"
            stroke="#6d1f56"
            stroke-width="20"
          />
          <path d="M326 103C362 104 370 130 367 166" stroke="#d78fc0" stroke-width="5" />
          <path d={INSIDE} fill="#ffd3e2" opacity="0.5" />
          <g clip-path="url(#pp-inside)">
            <g ref={(element) => bar().mixer.attach('solids', element)}>
              <For each={fruits}>
                {(fruit) => (
                  <>
                    <path ref={(element) => bar().mixer.layer(fruit, 'body', element)} />
                    <path
                      stroke-width="6"
                      ref={(element) => bar().mixer.layer(fruit, 'skin', element)}
                    />
                  </>
                )}
              </For>
              <g ref={(element) => bar().mixer.attach('swirl', element)} opacity="0">
                <For each={lanes}>
                  {(lane) => (
                    <path
                      stroke={pulps[fruits[lane % 4] ?? 'oat'].glow}
                      stroke-width={9 - lane * 0.7}
                      stroke-dasharray="70 60"
                    />
                  )}
                </For>
              </g>
              <For each={bits}>
                {(bit, index) => (
                  <g ref={(element) => bar().mixer.bit(index(), element)}>
                    <Chunk fruit={bit.fruit} />
                  </g>
                )}
              </For>
            </g>
            <path ref={(element) => bar().mixer.attach('mixed', element)} opacity="0" />
            <path
              ref={(element) => bar().mixer.attach('mixedShine', element)}
              stroke-width="6"
              opacity="0"
            />
          </g>
          <g ref={(element) => bar().mixer.attach('blade', element)} transform="translate(200 366)">
            <path
              d="M-34 -8L0 0L34 -8L30 2L0 8L-30 2Z"
              fill="#f8f4ff"
              stroke="#34062a"
              stroke-width="2.5"
            />
          </g>
          <path
            class="pp-grab"
            d={INSIDE}
            fill="url(#pp-glass)"
            onPointerDown={grab}
            onPointerMove={drag}
            onPointerUp={drop}
            onPointerCancel={drop}
          />
          <g stroke="#34062a" stroke-width="3">
            <For each={marks}>
              {(mark) => {
                const y = FLOOR - ((FLOOR - TOP) * mark) / JAR;
                return (
                  <>
                    <path d={\`M\${jarSide(y)[1] - 28} \${y}H\${jarSide(y)[1] - 6}\`} />
                    <text class="pp-mark" x={jarSide(y)[1] - 34} y={y + 5} text-anchor="end">
                      {mark}
                    </text>
                  </>
                );
              }}
            </For>
          </g>
          <path d={INSIDE} stroke="#fff" stroke-width="7" />
          <path d="M103 88L117 330" stroke="#fff" stroke-width="13" opacity="0.85" />
          <path d="M125 92L128 150" stroke="#fff" stroke-width="7" opacity="0.6" />
          <path d="M76 66H324L336 58" stroke="#fff" stroke-width="9" />
          <path d="M104 384H296V404H104Z" fill="#34062a" />
          <path d="M112 390H176" stroke="#a04b87" stroke-width="4" />
          <g ref={(element) => bar().mixer.attach('lid', element)}>
            <path d="M84 42H316Q324 42 324 50V62H76V50Q76 42 84 42Z" fill="#34062a" />
            <path d="M150 20H250Q258 20 258 28V42H142V28Q142 20 150 20Z" fill="#6d1f56" />
            <path d="M92 50H190M154 28H190" stroke="#d78fc0" stroke-width="5" />
          </g>
        </g>
        <Show when={bar().drink.total > JAR}>
          <g fill={pulps.oat.colour} class="pp-drip">
            <path d="M74 60Q200 44 326 60V72Q318 74 316 96Q313 116 306 96Q304 78 292 76H110Q100 78 98 112Q94 134 87 112Q85 76 74 72Z" />
          </g>
        </Show>
        <path ref={(element) => bar().mixer.attach('stream', element)} opacity="0" />
        <g stroke="#34062a" stroke-width="3" class="pp-leads">
          <For each={bands()} keyed={false}>
            {(band) => {
              const y = () => (band().top + band().bottom) / 2;
              return (
                <Show when={band().bottom - band().top > 1}>
                  <path
                    d={\`M4 \${tags()[band().fruit]}H26L\${jarSide(y())[0] - 14} \${y()}H\${jarSide(y())[0] + 12}\`}
                  />
                  <circle cx={jarSide(y())[0] + 14} cy={y()} r="5.5" fill="#fff" stroke-width="3" />
                </Show>
              );
            }}
          </For>
        </g>
      </svg>
      {f.children}
    </div>
  );
});
`;export{e as default};