var e=`/** @jsxImportSource @solidjs/web */
import { For, onCleanup, onSettled } from 'solid-js';
import { inject } from '@tiekit/form-solid';
import { defineField, type NodeOf } from '@tiekit/form-solid/define-field';
import { Weave } from './cloth';
import { dyes } from './data';
import { CROSS, FOOT, NOSE, SPAN_SCALE } from './logic';
import { BOWS } from './sim';
import { AIR } from './token';

const bowIds = Array.from({ length: BOWS }, (_, index) => index);

export const KiteSky = defineField((f: NodeOf<object>) => {
  const air = inject(AIR);
  let box: HTMLElement | undefined;
  const half = () => (air().plan.span * SPAN_SCALE) / 2;
  const dye = () => dyes[air().plan.cloth];
  const bend = () => half() * 0.94;
  const wing = (side: number): string =>
    \`M0 \${NOSE}Q\${side * half() * 0.55} \${NOSE * 0.62} \${side * half()} \${CROSS}Q\${side * half() * 0.5} \${FOOT * 0.36} 0 \${FOOT}Z\`;

  onSettled(() => {
    if (box === undefined) return;
    const { sky } = air();
    const element = box;
    const measure = (): void => sky.resize(element.clientWidth, element.clientHeight);
    measure();
    if (typeof ResizeObserver !== 'function') return;
    const watcher = new ResizeObserver(measure);
    watcher.observe(element);
    return () => watcher.disconnect();
  });
  onCleanup(() => air().sky.stop());

  const at = (event: PointerEvent): { x: number; y: number } => {
    const edge = box?.getBoundingClientRect();
    return { x: event.clientX - (edge?.left ?? 0), y: event.clientY - (edge?.top ?? 0) };
  };
  const release = (): void => air().sky.hold(undefined);

  return (
    <div
      class="ks-air"
      ref={(element) => {
        box = element;
      }}
    >
      <svg
        class="ks-flight"
        aria-hidden="true"
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <defs>
          <Weave id="ks-main" cloth={air().plan.cloth} />
          <linearGradient id="ks-sheen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#fff" stop-opacity="0.5" />
            <stop offset="0.45" stop-color="#fff" stop-opacity="0" />
            <stop offset="1" stop-color="#0b3350" stop-opacity="0.28" />
          </linearGradient>
        </defs>
        <path class="ks-thread" ref={(element) => air().sky.attach('thread', element)} />
        <path
          stroke="#ffffff"
          stroke-width="2"
          ref={(element) => air().sky.attach('string', element)}
        />
        <path
          stroke={dye().main}
          stroke-width="11"
          ref={(element) => air().sky.attach('ribbon', element)}
        />
        <path
          stroke={dye().accent}
          stroke-width="11"
          stroke-linecap="butt"
          stroke-dasharray="15 19"
          ref={(element) => air().sky.attach('ribbonShade', element)}
        />
        <For each={bowIds}>
          {(index) => (
            <g ref={(element) => air().sky.bow(index, element)}>
              <path
                d="M0 0C-7 -15 -26 -15 -27 -3C-28 9 -8 11 0 0C7 -15 26 -15 27 -3C28 9 8 11 0 0Z"
                fill={index % 2 === 0 ? dye().accent : dye().main}
              />
              <path
                d="M-3 -2C-9 -9 -18 -10 -22 -5M3 -2C9 -9 18 -10 22 -5"
                stroke="#fff"
                stroke-width="2"
                opacity="0.7"
              />
              <circle r="5" fill={dye().side} />
            </g>
          )}
        </For>
        <g
          class="ks-kite"
          ref={(element) => air().sky.attach('kite', element)}
          onPointerDown={(event) => {
            if (event.button !== 0) return;
            event.currentTarget.setPointerCapture?.(event.pointerId);
            air().sky.hold(at(event));
          }}
          onPointerMove={(event) => {
            if (event.currentTarget.hasPointerCapture?.(event.pointerId)) air().sky.hold(at(event));
          }}
          onPointerUp={release}
          onPointerCancel={release}
        >
          <path d={wing(-1)} fill="url(#ks-main)" />
          <path d={wing(1)} fill={dye().accent} />
          <path
            d={\`M0 \${CROSS}L\${half() * 0.97} \${CROSS}Q\${half() * 0.5} \${FOOT * 0.36} 0 \${FOOT}Z\`}
            fill="url(#ks-main)"
          />
          <path
            d={\`M0 \${CROSS}L\${-half() * 0.97} \${CROSS}Q\${-half() * 0.5} \${FOOT * 0.36} 0 \${FOOT}Z\`}
            fill={dye().accent}
          />
          <path d={\`\${wing(-1)}\${wing(1)}\`} fill="url(#ks-sheen)" />
          <path
            d={\`M\${-half()} \${CROSS}Q0 \${CROSS - 16} \${half()} \${CROSS}M0 \${NOSE}V\${FOOT}\`}
            stroke="#0f3a5c"
            stroke-width="4"
          />
          <path
            d={\`M\${-half() + 3} \${CROSS - 1}Q0 \${CROSS - 17} \${half() - 3} \${CROSS - 1}M-1 \${NOSE + 3}V\${FOOT - 3}\`}
            stroke="#e9c48d"
            stroke-width="1.6"
          />
          <path
            d={\`M0 \${NOSE + 13}Q\${bend() * 0.5} \${NOSE * 0.52} \${bend() * 0.88} \${CROSS + 1}Q\${bend() * 0.42} \${FOOT * 0.34} 0 \${FOOT - 17}Q\${-bend() * 0.42} \${FOOT * 0.34} \${-bend() * 0.88} \${CROSS + 1}Q\${-bend() * 0.5} \${NOSE * 0.52} 0 \${NOSE + 13}Z\`}
            stroke={dye().thread}
            stroke-width="2.4"
            stroke-dasharray="7 6"
          />
          <path d={\`\${wing(-1)}\${wing(1)}\`} stroke="#0f3a5c" stroke-width="3" />
          <circle cy={CROSS - 8} r="8" fill="#fffdf6" stroke="#0f3a5c" stroke-width="2.6" />
        </g>
      </svg>
      {f.children}
    </div>
  );
});
`;export{e as default};