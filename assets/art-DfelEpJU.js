var e=`/** @jsxImportSource @solidjs/web */
import { For, Match, Switch } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { metres, type PlanGeometry } from './logic';

export function PlanDrawing(props: {
  readonly plan: PlanGeometry;
  readonly roomName: string;
  readonly useId: string;
  readonly width: number;
  readonly depth: number;
  readonly height: number;
}): JSX.Element {
  const plan = () => props.plan;
  const roomName = () => props.roomName;
  const useId = () => props.useId;
  const width = () => props.width;
  const depth = () => props.depth;
  const height = () => props.height;
  return (
    <div class="bp-plan-wrap">
      <svg class="bp-plan-svg" viewBox="0 0 540 420" role="img" aria-labelledby="bp-plan-title">
        <title id="bp-plan-title">
          Floor plan of {roomName()}, {metres(width())} by {metres(depth())} metres
        </title>
        <defs>
          <clipPath id="bp-room-clip">
            <rect x={plan().inX} y={plan().inY} width={plan().inW} height={plan().inD} />
          </clipPath>
          <filter id="bp-grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".82"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>

        <g class="bp-plan-floor" clip-path="url(#bp-room-clip)">
          <rect
            x={plan().inX}
            y={plan().inY}
            width={plan().inW}
            height={plan().inD}
            fill="rgba(214,245,255,.07)"
          />
          <For each={plan().vLines}>
            {(line) => (
              <line
                x1={line}
                y1={plan().inY}
                x2={line}
                y2={plan().inY + plan().inD}
                stroke="rgba(175,230,255,.34)"
                stroke-width=".8"
                stroke-dasharray="3 5"
              />
            )}
          </For>
          <For each={plan().hLines}>
            {(line) => (
              <line
                x1={plan().inX}
                y1={line}
                x2={plan().inX + plan().inW}
                y2={line}
                stroke="rgba(175,230,255,.34)"
                stroke-width=".8"
                stroke-dasharray="3 5"
              />
            )}
          </For>

          <Switch>
            <Match when={useId() === 'studio'}>
              <ellipse
                cx={plan().inX + plan().inW * 0.33}
                cy={plan().inY + plan().inD * 0.64}
                rx={plan().inW * 0.23}
                ry={plan().inD * 0.19}
                fill="rgba(200,239,255,.09)"
                stroke="#bfe9ff"
                stroke-width="1"
                stroke-dasharray="4 4"
              />
              <rect
                x={plan().inX + plan().inW * 0.54}
                y={plan().inY + plan().inD * 0.22}
                width={plan().inW * 0.3}
                height={plan().inD * 0.13}
                fill="none"
                stroke="#dff8ff"
                stroke-width="1.4"
              />
              <circle
                cx={plan().inX + plan().inW * 0.69}
                cy={plan().inY + plan().inD * 0.42}
                r="7"
                fill="none"
                stroke="#dff8ff"
                stroke-width="1.3"
              />
              <circle
                cx={plan().inX + plan().inW * 0.14}
                cy={plan().inY + plan().inD * 0.16}
                r="6"
                fill="none"
                stroke="#dff8ff"
                stroke-width="1.3"
              />
              <path
                d={\`M \${plan().inX + plan().inW * 0.14} \${plan().inY + plan().inD * 0.16} l 0 8\`}
                stroke="#dff8ff"
                stroke-width="1"
              />
            </Match>
            <Match when={useId() === 'office'}>
              <rect
                x={plan().inX + plan().inW * 0.16}
                y={plan().inY + plan().inD * 0.16}
                width={plan().inW * 0.5}
                height={plan().inD * 0.12}
                fill="none"
                stroke="#dff8ff"
                stroke-width="1.4"
              />
              <circle
                cx={plan().inX + plan().inW * 0.28}
                cy={plan().inY + plan().inD * 0.5}
                r="7"
                fill="none"
                stroke="#dff8ff"
                stroke-width="1.3"
              />
              <circle
                cx={plan().inX + plan().inW * 0.55}
                cy={plan().inY + plan().inD * 0.5}
                r="7"
                fill="none"
                stroke="#dff8ff"
                stroke-width="1.3"
              />
              <rect
                x={plan().inX + plan().inW * 0.76}
                y={plan().inY + plan().inD * 0.14}
                width={plan().inW * 0.14}
                height={plan().inD * 0.44}
                fill="none"
                stroke="#bfe9ff"
                stroke-width="1.1"
                stroke-dasharray="3 3"
              />
            </Match>
            <Match when={useId() === 'lounge'}>
              <rect
                x={plan().inX + plan().inW * 0.12}
                y={plan().inY + plan().inD * 0.58}
                width={plan().inW * 0.38}
                height={plan().inD * 0.18}
                fill="none"
                stroke="#dff8ff"
                stroke-width="1.4"
              />
              <rect
                x={plan().inX + plan().inW * 0.12}
                y={plan().inY + plan().inD * 0.38}
                width={plan().inW * 0.14}
                height={plan().inD * 0.2}
                fill="none"
                stroke="#dff8ff"
                stroke-width="1.4"
              />
              <ellipse
                cx={plan().inX + plan().inW * 0.66}
                cy={plan().inY + plan().inD * 0.52}
                rx={plan().inW * 0.14}
                ry={plan().inD * 0.11}
                fill="none"
                stroke="#dff8ff"
                stroke-width="1.3"
              />
              <ellipse
                cx={plan().inX + plan().inW * 0.5}
                cy={plan().inY + plan().inD * 0.64}
                rx={plan().inW * 0.34}
                ry={plan().inD * 0.3}
                fill="rgba(200,239,255,.07)"
                stroke="#bfe9ff"
                stroke-width="1"
                stroke-dasharray="4 4"
              />
            </Match>
            <Match when={useId() === 'kitchen'}>
              <rect
                x={plan().inX + plan().inW * 0.1}
                y={plan().inY + plan().inD * 0.14}
                width={plan().inW * 0.18}
                height={plan().inD * 0.7}
                fill="none"
                stroke="#dff8ff"
                stroke-width="1.3"
              />
              <rect
                x={plan().inX + plan().inW * 0.44}
                y={plan().inY + plan().inD * 0.44}
                width={plan().inW * 0.34}
                height={plan().inD * 0.16}
                fill="none"
                stroke="#dff8ff"
                stroke-width="1.4"
              />
              <For each={[0, 1, 2]}>
                {(index) => (
                  <circle
                    cx={plan().inX + plan().inW * (0.52 + index * 0.09)}
                    cy={plan().inY + plan().inD * 0.73}
                    r="6"
                    fill="none"
                    stroke="#bfe9ff"
                    stroke-width="1.2"
                  />
                )}
              </For>
            </Match>
          </Switch>

          <text
            x={plan().inX + plan().inW / 2}
            y={plan().inY + plan().inD - 12}
            text-anchor="middle"
            class="bp-plan-name"
          >
            {roomName().slice(0, 22)}
          </text>
        </g>

        <g class="bp-walls">
          <rect
            x={plan().x}
            y={plan().y}
            width={plan().rw}
            height={plan().wall}
            fill="rgba(225,248,255,.18)"
            stroke="#e4faff"
            stroke-width="1.2"
          />
          <rect
            x={plan().x}
            y={plan().y + plan().wall}
            width={plan().wall}
            height={plan().rd - plan().wall * 2}
            fill="rgba(225,248,255,.18)"
            stroke="#e4faff"
            stroke-width="1.2"
          />
          <rect
            x={plan().x + plan().rw - plan().wall}
            y={plan().y + plan().wall}
            width={plan().wall}
            height={plan().rd - plan().wall * 2}
            fill="rgba(225,248,255,.18)"
            stroke="#e4faff"
            stroke-width="1.2"
          />
          <rect
            x={plan().x}
            y={plan().y + plan().rd - plan().wall}
            width={plan().hingeX - plan().x}
            height={plan().wall}
            fill="rgba(225,248,255,.18)"
            stroke="#e4faff"
            stroke-width="1.2"
          />
          <rect
            x={plan().bottomEnd}
            y={plan().y + plan().rd - plan().wall}
            width={plan().x + plan().rw - plan().bottomEnd}
            height={plan().wall}
            fill="rgba(225,248,255,.18)"
            stroke="#e4faff"
            stroke-width="1.2"
          />
          <For each={plan().windows}>
            {(window) => (
              <g>
                <line
                  x1={window.start}
                  y1={plan().y + plan().wall / 2}
                  x2={window.end}
                  y2={plan().y + plan().wall / 2}
                  stroke="#072f59"
                  stroke-width="3.4"
                />
                <line
                  x1={window.start}
                  y1={plan().y + plan().wall / 2}
                  x2={window.end}
                  y2={plan().y + plan().wall / 2}
                  stroke="#8fe9ff"
                  stroke-width="1.6"
                />
              </g>
            )}
          </For>
        </g>

        <g class="bp-door">
          <line
            x1={plan().hingeX}
            y1={plan().hingeY}
            x2={plan().hingeX}
            y2={plan().hingeY - plan().doorW}
            stroke="#e4faff"
            stroke-width="1.4"
          />
          <path
            d={\`M \${plan().bottomEnd} \${plan().hingeY} A \${plan().doorW} \${plan().doorW} 0 0 0 \${plan().hingeX} \${plan().hingeY - plan().doorW}\`}
            fill="none"
            stroke="#9feaff"
            stroke-width="1"
            stroke-dasharray="3 4"
          />
        </g>

        <g class="bp-dims">
          <line
            x1={plan().x}
            y1={plan().yDim}
            x2={plan().x + plan().rw}
            y2={plan().yDim}
            stroke="#d6f4ff"
            stroke-width="1.1"
          />
          <line
            x1={plan().x}
            y1={plan().yDim - 5}
            x2={plan().x}
            y2={plan().yDim + 5}
            stroke="#d6f4ff"
            stroke-width="1.1"
          />
          <line
            x1={plan().x + plan().rw}
            y1={plan().yDim - 5}
            x2={plan().x + plan().rw}
            y2={plan().yDim + 5}
            stroke="#d6f4ff"
            stroke-width="1.1"
          />
          <rect
            x={plan().x + plan().rw / 2 - 30}
            y={plan().yDim - 10}
            width="60"
            height="20"
            fill="#0b3f72"
          />
          <text
            x={plan().x + plan().rw / 2}
            y={plan().yDim + 5}
            text-anchor="middle"
            class="bp-dim-text"
          >
            W {metres(width())} m
          </text>

          <line
            x1={plan().xDim}
            y1={plan().y}
            x2={plan().xDim}
            y2={plan().y + plan().rd}
            stroke="#d6f4ff"
            stroke-width="1.1"
          />
          <line
            x1={plan().xDim - 5}
            y1={plan().y}
            x2={plan().xDim + 5}
            y2={plan().y}
            stroke="#d6f4ff"
            stroke-width="1.1"
          />
          <line
            x1={plan().xDim - 5}
            y1={plan().y + plan().rd}
            x2={plan().xDim + 5}
            y2={plan().y + plan().rd}
            stroke="#d6f4ff"
            stroke-width="1.1"
          />
          <text
            x={plan().xDim - 12}
            y={plan().y + plan().rd / 2}
            text-anchor="middle"
            transform={\`rotate(-90 \${plan().xDim - 12} \${plan().y + plan().rd / 2})\`}
            class="bp-dim-text"
          >
            D {metres(depth())} m
          </text>

          <g class="bp-elevation">
            <line
              x1={plan().ex - 18}
              y1={plan().ey}
              x2={plan().ex + 18}
              y2={plan().ey}
              stroke="#d6f4ff"
              stroke-width="1.2"
            />
            <line
              x1={plan().ex - 18}
              y1={plan().ey - plan().eh}
              x2={plan().ex + 18}
              y2={plan().ey - plan().eh}
              stroke="#d6f4ff"
              stroke-width="1.2"
            />
            <rect
              x={plan().ex - 9}
              y={plan().ey - plan().eh}
              width="18"
              height={plan().eh}
              fill="rgba(214,245,255,.07)"
              stroke="#d6f4ff"
              stroke-width="1"
            />
            <For
              each={Array.from({ length: Math.max(2, Math.floor(plan().eh / 18)) }, (_, i) => i)}
            >
              {(index) => (
                <line
                  x1={plan().ex - 9}
                  y1={plan().ey - 12 - index * 18}
                  x2={plan().ex + 9}
                  y2={plan().ey - 24 - index * 18}
                  stroke="rgba(214,245,255,.35)"
                  stroke-width=".8"
                />
              )}
            </For>
            <text
              x={plan().ex}
              y={plan().ey - plan().eh - 9}
              text-anchor="middle"
              class="bp-dim-text"
            >
              H {metres(height())} m
            </text>
          </g>

          <g class="bp-scale">
            <line
              x1={plan().x}
              y1="352"
              x2={plan().x + plan().scale}
              y2="352"
              stroke="#d6f4ff"
              stroke-width="1.2"
            />
            <line
              x1={plan().x}
              y1="346"
              x2={plan().x}
              y2="358"
              stroke="#d6f4ff"
              stroke-width="1.2"
            />
            <line
              x1={plan().x + plan().scale}
              y1="346"
              x2={plan().x + plan().scale}
              y2="358"
              stroke="#d6f4ff"
              stroke-width="1.2"
            />
            <text x={plan().x + plan().scale + 8} y="356" class="bp-scale-text">
              1 m
            </text>
          </g>
        </g>

        <g class="bp-sheet-marks" aria-hidden="true">
          <path d="M18 34 V18 H34" fill="none" stroke="#bfe9ff" stroke-width="1.2" />
          <path d="M506 18 H522 V34" fill="none" stroke="#bfe9ff" stroke-width="1.2" />
          <path d="M18 386 V402 H34" fill="none" stroke="#bfe9ff" stroke-width="1.2" />
          <path d="M506 402 H522 V386" fill="none" stroke="#bfe9ff" stroke-width="1.2" />
        </g>
        <rect x="0" y="0" width="540" height="420" filter="url(#bp-grain)" opacity=".13" />
      </svg>
    </div>
  );
}
`;export{e as default};