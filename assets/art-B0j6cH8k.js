var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import {
  algebraOf,
  fractionsOf,
  geometryOf,
  sequenceOf,
  type AlgebraProblem,
  type FractionProblem,
  type GeometryProblem,
  type Problem,
  type SequenceProblem,
} from './logic';

const FRAME_RIVETS = [
  { x: 35, y: 35 },
  { x: 465, y: 35 },
  { x: 35, y: 525 },
  { x: 465, y: 525 },
  { x: 27, y: 145 },
  { x: 27, y: 205 },
  { x: 27, y: 265 },
  { x: 27, y: 325 },
  { x: 27, y: 385 },
  { x: 27, y: 445 },
  { x: 473, y: 145 },
  { x: 473, y: 205 },
  { x: 473, y: 265 },
  { x: 473, y: 325 },
  { x: 473, y: 385 },
  { x: 473, y: 445 },
  { x: 95, y: 35 },
  { x: 155, y: 35 },
  { x: 205, y: 35 },
  { x: 295, y: 35 },
  { x: 345, y: 35 },
  { x: 405, y: 35 },
];

const TICKS = Array.from({ length: 72 }, (_, index) => {
  const angle = (index * 5 * Math.PI) / 180;
  const long = index % 6 === 0;
  const inner = long ? 158 : 165;
  return {
    x1: 250 + Math.sin(angle) * inner,
    y1: 300 - Math.cos(angle) * inner,
    x2: 250 + Math.sin(angle) * 177,
    y2: 300 - Math.cos(angle) * 177,
    long,
  };
});

const DIAL_TICKS = Array.from({ length: 30 }, (_, index) => {
  const angle = (index * 12 * Math.PI) / 180;
  const long = index % 5 === 0;
  const inner = long ? 53 : 59;
  return {
    x1: 250 + Math.sin(angle) * inner,
    y1: 300 - Math.cos(angle) * inner,
    x2: 250 + Math.sin(angle) * 67,
    y2: 300 - Math.cos(angle) * 67,
    long,
  };
});

const DIAL_NUMBERS = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

const DOOR_RIVETS = Array.from({ length: 16 }, (_, index) => {
  const angle = (index * 22.5 * Math.PI) / 180;
  return {
    x: 250 + Math.sin(angle) * 147,
    y: 300 - Math.cos(angle) * 145,
  };
});

const CHAMBER_SPOKES = Array.from({ length: 24 }, (_, index) => {
  const angle = (index * 15 * Math.PI) / 180;
  return {
    x1: 250 + Math.sin(angle) * 34,
    y1: 300 - Math.cos(angle) * 34,
    x2: 250 + Math.sin(angle) * 196,
    y2: 300 - Math.cos(angle) * 196,
  };
});

const WHEEL_SPOKES = [0, 90, 180, 270];

const GEMS = [
  { x: 176, y: 226 },
  { x: 324, y: 226 },
  { x: 324, y: 374 },
  { x: 176, y: 374 },
];

const arcPath = (
  vx: number,
  vy: number,
  p1x: number,
  p1y: number,
  p2x: number,
  p2y: number,
  radius: number,
): string => {
  const u1x = p1x - vx;
  const u1y = p1y - vy;
  const u2x = p2x - vx;
  const u2y = p2y - vy;
  const l1 = Math.hypot(u1x, u1y) || 1;
  const l2 = Math.hypot(u2x, u2y) || 1;
  const sx = vx + (u1x / l1) * radius;
  const sy = vy + (u1y / l1) * radius;
  const ex = vx + (u2x / l2) * radius;
  const ey = vy + (u2y / l2) * radius;
  const sweep = u1x * u2y - u1y * u2x > 0 ? 1 : 0;
  return \`M \${sx.toFixed(1)} \${sy.toFixed(1)} A \${radius} \${radius} 0 0 \${sweep} \${ex.toFixed(1)} \${ey.toFixed(1)}\`;
};

const angleLabel = (
  vx: number,
  vy: number,
  p1x: number,
  p1y: number,
  p2x: number,
  p2y: number,
  distance: number,
): { x: number; y: number } => {
  const u1x = p1x - vx;
  const u1y = p1y - vy;
  const u2x = p2x - vx;
  const u2y = p2y - vy;
  const l1 = Math.hypot(u1x, u1y) || 1;
  const l2 = Math.hypot(u2x, u2y) || 1;
  const bx = u1x / l1 + u2x / l2;
  const by = u1y / l1 + u2y / l2;
  const bl = Math.hypot(bx, by) || 1;
  return { x: vx + (bx / bl) * distance, y: vy + (by / bl) * distance };
};

function AlgebraClue(props: { problem: AlgebraProblem }) {
  const blocks = () => Array.from({ length: props.problem.a }, (_, index) => index);
  return (
    <svg
      viewBox="0 0 340 156"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={\`Balance showing \${props.problem.a} x-blocks plus \${props.problem.b} on the left and \${props.problem.c} on the right\`}
    >
      <defs>
        <linearGradient id="vlt-clue-brass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f6dd9b" />
          <stop offset="55%" stop-color="#d2a04a" />
          <stop offset="100%" stop-color="#8a5a1e" />
        </linearGradient>
        <linearGradient id="vlt-clue-steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e6edf0" />
          <stop offset="100%" stop-color="#5c6a73" />
        </linearGradient>
      </defs>
      <path d="M170 54 V124" stroke="#6a7a85" stroke-width="6" stroke-linecap="round" />
      <path
        d="M128 136 Q170 120 212 136 L200 146 H140 Z"
        fill="#26313a"
        stroke="#6a7a85"
        stroke-width="2"
      />
      <circle
        cx="170"
        cy="54"
        r="8"
        fill="url(#vlt-clue-brass)"
        stroke="#3d270b"
        stroke-width="2"
      />
      <path d="M68 56 H272" stroke="url(#vlt-clue-brass)" stroke-width="8" stroke-linecap="round" />
      <path d="M68 56 V88 M272 56 V88" stroke="#b3945a" stroke-width="2" />
      <ellipse cx="70" cy="100" rx="58" ry="10" fill="#172027" stroke="#c79a44" stroke-width="2" />
      <ellipse cx="270" cy="100" rx="58" ry="10" fill="#172027" stroke="#c79a44" stroke-width="2" />
      <For each={blocks()}>
        {(index) => (
          <g>
            <rect
              x={22 + index * 20}
              y={72}
              width={18}
              height={24}
              rx={4}
              fill="url(#vlt-clue-brass)"
              stroke="#4a2f0c"
              stroke-width="1.5"
            />
            <text x={31 + index * 20} y={89} text-anchor="middle" font-size="13" fill="#231605">
              x
            </text>
          </g>
        )}
      </For>
      <rect
        x={110}
        y={70}
        width={34}
        height={26}
        rx={6}
        fill="url(#vlt-clue-steel)"
        stroke="#26313a"
        stroke-width="1.5"
      />
      <text x={127} y={88} text-anchor="middle" font-size="13" fill="#11181d">
        +{props.problem.b}
      </text>
      <rect
        x={242}
        y={62}
        width={60}
        height={34}
        rx={7}
        fill="url(#vlt-clue-brass)"
        stroke="#4a2f0c"
        stroke-width="1.5"
      />
      <text x={272} y={85} text-anchor="middle" font-size="16" fill="#231605">
        {props.problem.c}
      </text>
      <text x="170" y="148" text-anchor="middle" font-size="10" fill="#9d8b69" letter-spacing="1.6">
        BALANCE · BOTH SIDES EQUAL
      </text>
    </svg>
  );
}

function GeometryClue(props: { problem: GeometryProblem }) {
  const ax = 68;
  const ay = 132;
  const bx = 276;
  const by = 132;
  const cx = 174;
  const cy = 26;
  const la = angleLabel(ax, ay, bx, by, cx, cy, 38);
  const lb = angleLabel(bx, by, cx, cy, ax, ay, 38);
  const lc = angleLabel(cx, cy, ax, ay, bx, by, 40);
  return (
    <svg
      viewBox="0 0 340 156"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={\`Triangle with angles \${props.problem.a} degrees, \${props.problem.b} degrees and an unknown angle\`}
    >
      <defs>
        <linearGradient id="vlt-tri-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#a87a31" stop-opacity=".5" />
          <stop offset="100%" stop-color="#2a3a46" stop-opacity=".5" />
        </linearGradient>
      </defs>
      <path
        d={\`M \${ax} \${ay} L \${bx} \${by} L \${cx} \${cy} Z\`}
        fill="url(#vlt-tri-fill)"
        stroke="#e8c777"
        stroke-width="2.5"
        stroke-linejoin="round"
      />
      <path d={arcPath(ax, ay, bx, by, cx, cy, 26)} fill="none" stroke="#f4dd9e" stroke-width="2" />
      <path d={arcPath(bx, by, cx, cy, ax, ay, 26)} fill="none" stroke="#f4dd9e" stroke-width="2" />
      <path
        d={arcPath(cx, cy, ax, ay, bx, by, 28)}
        fill="none"
        stroke="#f0a45c"
        stroke-width="2"
        stroke-dasharray="4 4"
      />
      <text x={la.x} y={la.y + 4} text-anchor="middle" font-size="12" fill="#f8e8c4">
        {props.problem.a}°
      </text>
      <text x={lb.x} y={lb.y + 4} text-anchor="middle" font-size="12" fill="#f8e8c4">
        {props.problem.b}°
      </text>
      <text x={lc.x} y={lc.y + 4} text-anchor="middle" font-size="14" fill="#f6b877">
        ?°
      </text>
      <text x="170" y="150" text-anchor="middle" font-size="10" fill="#9d8b69" letter-spacing="1.6">
        TRIANGLE · THREE CORNERS
      </text>
    </svg>
  );
}

function FractionClue(props: { problem: FractionProblem }) {
  const segments = () => Array.from({ length: props.problem.d2 }, (_, index) => index);
  const width = 240;
  const x = 24;
  const cell = () => width / props.problem.d2;
  const first = () => props.problem.a * (props.problem.d2 / props.problem.d1);
  const rows = () => [
    { y: 18, filled: first(), label: \`\${props.problem.a}/\${props.problem.d1}\`, tone: '#dba84e' },
    {
      y: 60,
      filled: props.problem.b,
      label: \`\${props.problem.b}/\${props.problem.d2}\`,
      tone: '#b98032',
    },
    { y: 102, filled: first() + props.problem.b, label: '?', tone: '#f4d98f' },
  ];
  return (
    <svg
      viewBox="0 0 340 156"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={\`Fraction bars over \${props.problem.d2} parts showing \${props.problem.a} over \${props.problem.d1} plus \${props.problem.b} over \${props.problem.d2}\`}
    >
      <For each={rows()}>
        {(row, rowIndex) => (
          <g>
            <rect
              x={x}
              y={row.y}
              width={width}
              height={28}
              rx={6}
              fill="#0a0f13"
              stroke={rowIndex() === 2 ? '#f0c66e' : '#5d4a29'}
              stroke-width="1.5"
              stroke-dasharray={rowIndex() === 2 ? '5 4' : undefined}
            />
            <For each={segments()}>
              {(segment) => (
                <rect
                  x={x + segment * cell() + 1}
                  y={row.y + 2}
                  width={Math.max(cell() - 2, 1)}
                  height={24}
                  rx={3}
                  fill={segment < row.filled ? row.tone : '#182128'}
                  opacity={segment < row.filled ? 0.92 : 0.75}
                />
              )}
            </For>
            <text
              x={x + width + 14}
              y={row.y + 19}
              font-size="14"
              fill={rowIndex() === 2 ? '#f8e2a4' : '#d7c49a'}
            >
              {row.label}
            </text>
          </g>
        )}
      </For>
      <text x="170" y="148" text-anchor="middle" font-size="10" fill="#9d8b69" letter-spacing="1.6">
        FRACTION WALL · {props.problem.d2} EQUAL PARTS
      </text>
    </svg>
  );
}

function SequenceClue(props: { problem: SequenceProblem }) {
  const slots = () => [...props.problem.terms, '?'];
  const top = 18;
  const baseline = 138;
  const gap = () => (props.problem.terms[1] ?? 0) - (props.problem.terms[0] ?? 0);
  const last = () => props.problem.terms[props.problem.terms.length - 1] ?? 0;
  const maxValue = () => Math.max(...props.problem.terms, last() + gap());
  const slotWidth = () => 300 / slots().length;
  const barWidth = () => Math.min(42, slotWidth() - 14);
  const heightOf = (value: number): number => 16 + (value / maxValue()) * 82;
  return (
    <svg
      viewBox="0 0 340 156"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={\`Rising sequence of bars for \${props.problem.terms.join(', ')} with an unknown next step\`}
    >
      <defs>
        <linearGradient id="vlt-seq-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f5dc97" />
          <stop offset="100%" stop-color="#8d5d20" />
        </linearGradient>
      </defs>
      <path d={\`M 14 \${baseline} H 326\`} stroke="#5f4c2e" stroke-width="2" stroke-linecap="round" />
      <For each={slots()}>
        {(slot, index) => {
          const center = () => 20 + index() * slotWidth() + slotWidth() / 2;
          const isUnknown = () => slot === '?';
          const height = () => (isUnknown() ? 70 : heightOf(Number(slot)));
          return (
            <g>
              <rect
                x={center() - barWidth() / 2}
                y={baseline - height()}
                width={barWidth()}
                height={height()}
                rx={7}
                fill={isUnknown() ? '#131b21' : 'url(#vlt-seq-bar)'}
                stroke={isUnknown() ? '#f0c66e' : '#3b270b'}
                stroke-width="1.8"
                stroke-dasharray={isUnknown() ? '5 4' : undefined}
              />
              <text
                x={center()}
                y={baseline - height() - 9}
                text-anchor="middle"
                font-size="13"
                fill={isUnknown() ? '#f6c978' : '#f8e8c4'}
              >
                {slot}
              </text>
              <Show when={index() < slots().length - 1}>
                <text
                  x={center() + slotWidth() / 2}
                  y={top + 12}
                  text-anchor="middle"
                  font-size="10"
                  fill="#c29748"
                >
                  +{gap()}
                </text>
              </Show>
            </g>
          );
        }}
      </For>
      <text x="170" y="152" text-anchor="middle" font-size="10" fill="#9d8b69" letter-spacing="1.6">
        COUNTER STEPS · EQUAL JUMPS
      </text>
    </svg>
  );
}

export function ProblemClue(props: { problem: Problem }) {
  return (
    <div class="vlt-clue">
      <div class="vlt-clue-head">
        <span>Visual clue</span>
        <span>Tumbler diagram</span>
      </div>
      <Show when={algebraOf(props.problem)}>
        {(problem) => <AlgebraClue problem={problem()} />}
      </Show>
      <Show when={geometryOf(props.problem)}>
        {(problem) => <GeometryClue problem={problem()} />}
      </Show>
      <Show when={fractionsOf(props.problem)}>
        {(problem) => <FractionClue problem={problem()} />}
      </Show>
      <Show when={sequenceOf(props.problem)}>
        {(problem) => <SequenceClue problem={problem()} />}
      </Show>
    </div>
  );
}

export function VaultSeal() {
  return (
    <svg class="vlt-seal" viewBox="0 0 48 48" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="22" fill="#1a1207" stroke="#d8a94f" stroke-width="2" />
      <circle
        cx="24"
        cy="24"
        r="17"
        fill="none"
        stroke="#8d5d20"
        stroke-width="1.5"
        stroke-dasharray="2 3"
      />
      <path
        d="M15 31 L22 14 L29 31 M18 25 H26"
        fill="none"
        stroke="#f6dd9b"
        stroke-width="2.6"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <circle cx="24" cy="24" r="3.2" fill="#d8a94f" />
    </svg>
  );
}

export function VaultDoor(props: { open: boolean; unlocked: number; score: number }) {
  return (
    <div class="vlt-vault">
      <div class="vlt-door-wrap">
        <svg
          class="vlt-housing"
          viewBox="0 0 500 560"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="vlt-steel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#39454f" />
              <stop offset="24%" stop-color="#222b33" />
              <stop offset="70%" stop-color="#13191e" />
              <stop offset="100%" stop-color="#0c1114" />
            </linearGradient>
            <linearGradient id="vlt-steel-edge" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#8c9aa5" />
              <stop offset="48%" stop-color="#38444d" />
              <stop offset="100%" stop-color="#11171c" />
            </linearGradient>
            <linearGradient id="vlt-brass-lip" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#fbe7ad" />
              <stop offset="35%" stop-color="#d6a54c" />
              <stop offset="70%" stop-color="#82521a" />
              <stop offset="100%" stop-color="#3c2508" />
            </linearGradient>
            <radialGradient id="vlt-interior" cx="50%" cy="48%" r="62%">
              <stop offset="0%" stop-color="#6d5325" />
              <stop offset="32%" stop-color="#2a2318" />
              <stop offset="68%" stop-color="#101519" />
              <stop offset="100%" stop-color="#05080a" />
            </radialGradient>
            <radialGradient id="vlt-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#ffe8a8" stop-opacity=".8" />
              <stop offset="42%" stop-color="#d49b3f" stop-opacity=".34" />
              <stop offset="100%" stop-color="#d49b3f" stop-opacity="0" />
            </radialGradient>
            <radialGradient id="vlt-rivet" cx="34%" cy="30%" r="70%">
              <stop offset="0%" stop-color="#fff0c2" />
              <stop offset="35%" stop-color="#d7a64d" />
              <stop offset="100%" stop-color="#5b3a11" />
            </radialGradient>
            <filter id="vlt-soft" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" />
            </filter>
          </defs>

          <rect
            x="14"
            y="14"
            width="472"
            height="532"
            rx="38"
            fill="url(#vlt-steel)"
            stroke="#5d6b76"
            stroke-width="2"
          />
          <rect
            x="14"
            y="14"
            width="472"
            height="532"
            rx="38"
            fill="none"
            stroke="url(#vlt-brass-lip)"
            stroke-width="1.5"
            opacity=".75"
          />
          <rect
            x="26"
            y="26"
            width="448"
            height="508"
            rx="28"
            fill="#0b1014"
            stroke="#2d3841"
            stroke-width="1.5"
          />
          <path
            d="M40 70 Q40 40 70 40 H92 M428 40 H410 M460 70 V92 M460 490 V510 M460 490 H435 M40 490 V510 M40 490 H64"
            fill="none"
            stroke="#bf8d3c"
            stroke-width="3"
            stroke-linecap="round"
            opacity=".65"
          />

          <rect
            x="152"
            y="36"
            width="196"
            height="38"
            rx="9"
            fill="#1b140a"
            stroke="url(#vlt-brass-lip)"
            stroke-width="2.5"
          />
          <rect
            x="159"
            y="42"
            width="182"
            height="26"
            rx="5"
            fill="none"
            stroke="#7c5621"
            stroke-width="1"
          />
          <text
            x="250"
            y="60"
            text-anchor="middle"
            font-family="Georgia, serif"
            font-size="13"
            font-weight="700"
            letter-spacing="3.2"
            fill="#f2d78f"
          >
            AXIOM VAULT · 04
          </text>

          <circle
            cx="250"
            cy="300"
            r="214"
            fill="#06090c"
            stroke="url(#vlt-brass-lip)"
            stroke-width="9"
          />
          <circle cx="250" cy="300" r="207" fill="url(#vlt-interior)" />
          <circle cx="250" cy="300" r="150" fill="url(#vlt-glow)" filter="url(#vlt-soft)" />
          <For each={CHAMBER_SPOKES}>
            {(spoke) => (
              <line
                x1={spoke.x1}
                y1={spoke.y1}
                x2={spoke.x2}
                y2={spoke.y2}
                stroke="#d8a94f"
                stroke-width="1"
                opacity=".12"
              />
            )}
          </For>
          <For each={[197, 164, 130, 94]}>
            {(radius) => (
              <circle
                cx="250"
                cy="300"
                r={radius}
                fill="none"
                stroke="#d8a94f"
                stroke-width="1"
                opacity=".14"
              />
            )}
          </For>
          <circle cx="250" cy="300" r="100" fill="url(#vlt-glow)" opacity=".55" />
          <circle
            cx="250"
            cy="300"
            r="100"
            fill="none"
            stroke="#f2d78f"
            stroke-width="1.5"
            stroke-dasharray="3 8"
            opacity=".34"
          />

          <For each={FRAME_RIVETS}>
            {(rivet) => (
              <g>
                <circle
                  cx={rivet.x}
                  cy={rivet.y}
                  r="5"
                  fill="url(#vlt-rivet)"
                  stroke="#2a1a07"
                  stroke-width="1.2"
                />
                <circle
                  cx={rivet.x - 1.4}
                  cy={rivet.y - 1.5}
                  r="1.5"
                  fill="#fff4cc"
                  opacity=".62"
                />
              </g>
            )}
          </For>
        </svg>

        <svg
          class={props.open ? 'vlt-leaf is-open' : 'vlt-leaf'}
          viewBox="0 0 500 560"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="vlt-brass-rim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#ffedb6" />
              <stop offset="22%" stop-color="#e1b35b" />
              <stop offset="52%" stop-color="#b17a2c" />
              <stop offset="78%" stop-color="#6e4716" />
              <stop offset="100%" stop-color="#3d2609" />
            </linearGradient>
            <radialGradient id="vlt-brass-face" cx="38%" cy="30%" r="76%">
              <stop offset="0%" stop-color="#f9e3a2" />
              <stop offset="28%" stop-color="#d9ab54" />
              <stop offset="62%" stop-color="#b17c2f" />
              <stop offset="100%" stop-color="#6c4617" />
            </radialGradient>
            <radialGradient id="vlt-brass-inner" cx="36%" cy="30%" r="78%">
              <stop offset="0%" stop-color="#f3d58a" />
              <stop offset="38%" stop-color="#c8963e" />
              <stop offset="76%" stop-color="#926120" />
              <stop offset="100%" stop-color="#58370d" />
            </radialGradient>
            <linearGradient id="vlt-steel-leaf" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#4a5863" />
              <stop offset="45%" stop-color="#202a31" />
              <stop offset="100%" stop-color="#0c1115" />
            </linearGradient>
            <radialGradient id="vlt-dial-face" cx="35%" cy="28%" r="78%">
              <stop offset="0%" stop-color="#fff1c0" />
              <stop offset="42%" stop-color="#e0b35a" />
              <stop offset="100%" stop-color="#9a6824" />
            </radialGradient>
            <radialGradient id="vlt-rivet-leaf" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stop-color="#fff3c9" />
              <stop offset="40%" stop-color="#d9a84e" />
              <stop offset="100%" stop-color="#5d3b10" />
            </radialGradient>
          </defs>

          <circle cx="250" cy="300" r="190" fill="#1b1308" stroke="#090603" stroke-width="3" />
          <circle cx="250" cy="300" r="189" fill="url(#vlt-brass-rim)" />
          <circle
            cx="250"
            cy="300"
            r="183"
            fill="none"
            stroke="#fff0be"
            stroke-width="2"
            opacity=".55"
          />
          <circle
            cx="250"
            cy="300"
            r="176"
            fill="none"
            stroke="#3e2709"
            stroke-width="2.5"
            opacity=".75"
          />
          <circle
            cx="250"
            cy="300"
            r="172"
            fill="url(#vlt-brass-face)"
            stroke="#5b3a0f"
            stroke-width="2"
          />
          <path
            d="M98 280 A176 176 0 0 1 210 134"
            fill="none"
            stroke="#fff2c7"
            stroke-width="3"
            stroke-linecap="round"
            opacity=".35"
          />
          <path
            d="M382 372 A174 174 0 0 1 300 466"
            fill="none"
            stroke="#3a2307"
            stroke-width="4"
            stroke-linecap="round"
            opacity=".35"
          />

          <For each={TICKS}>
            {(tick) => (
              <line
                x1={tick.x1}
                y1={tick.y1}
                x2={tick.x2}
                y2={tick.y2}
                stroke={tick.long ? '#3a2408' : '#4d3210'}
                stroke-width={tick.long ? 2.6 : 1.2}
                stroke-linecap="round"
                opacity={tick.long ? 0.9 : 0.72}
              />
            )}
          </For>

          <circle
            cx="250"
            cy="300"
            r="156"
            fill="url(#vlt-steel-leaf)"
            stroke="#0a0d10"
            stroke-width="2.5"
          />
          <circle
            cx="250"
            cy="300"
            r="156"
            fill="none"
            stroke="#f2d691"
            stroke-width="1"
            opacity=".35"
          />
          <For each={DIAL_NUMBERS}>
            {(number, index) => (
              <text
                x="250"
                y="275"
                text-anchor="middle"
                font-family="Georgia, serif"
                font-size="9"
                font-weight="700"
                fill="#e5c678"
                transform={\`rotate(\${index() * 30} 250 300)\`}
                opacity=".86"
              >
                {number}
              </text>
            )}
          </For>

          <For each={DOOR_RIVETS}>
            {(rivet) => (
              <g>
                <circle
                  cx={rivet.x}
                  cy={rivet.y}
                  r="4.6"
                  fill="url(#vlt-rivet-leaf)"
                  stroke="#2a1a07"
                  stroke-width="1.1"
                />
                <circle
                  cx={rivet.x - 1.2}
                  cy={rivet.y - 1.3}
                  r="1.4"
                  fill="#fff6d6"
                  opacity=".65"
                />
              </g>
            )}
          </For>

          <circle
            cx="250"
            cy="300"
            r="138"
            fill="url(#vlt-brass-inner)"
            stroke="#5a3a10"
            stroke-width="2.5"
          />
          <circle
            cx="250"
            cy="300"
            r="128"
            fill="none"
            stroke="#f9e3a6"
            stroke-width="1.4"
            opacity=".45"
          />
          <circle
            cx="250"
            cy="300"
            r="111"
            fill="none"
            stroke="#4d310d"
            stroke-width="1.4"
            stroke-dasharray="1 7"
            opacity=".65"
          />

          <For each={GEMS}>
            {(gem, index) => (
              <g>
                <circle
                  cx={gem.x}
                  cy={gem.y}
                  r="8"
                  fill="#181109"
                  stroke="#5f3e13"
                  stroke-width="1.4"
                />
                <circle
                  cx={gem.x}
                  cy={gem.y}
                  r="5"
                  fill={props.unlocked > index() ? '#ffe6a0' : '#453116'}
                  opacity={props.unlocked > index() ? 1 : 0.85}
                />
                <circle
                  cx={gem.x - 1.5}
                  cy={gem.y - 1.6}
                  r="1.6"
                  fill="#fff9e2"
                  opacity={props.unlocked > index() ? 0.9 : 0.2}
                />
              </g>
            )}
          </For>

          <g class="vlt-wheel" style={{ transform: \`rotate(\${props.unlocked * -28}deg)\` }}>
            <For each={WHEEL_SPOKES}>
              {(angle) => (
                <g transform={\`rotate(\${angle} 250 300)\`}>
                  <line
                    x1="250"
                    y1="212"
                    x2="250"
                    y2="184"
                    stroke="#3a260a"
                    stroke-width="10"
                    stroke-linecap="round"
                  />
                  <line
                    x1="250"
                    y1="211"
                    x2="250"
                    y2="185"
                    stroke="url(#vlt-brass-rim)"
                    stroke-width="6.5"
                    stroke-linecap="round"
                  />
                  <circle
                    cx="250"
                    cy="180"
                    r="9"
                    fill="url(#vlt-brass-rim)"
                    stroke="#3c2609"
                    stroke-width="2"
                  />
                  <circle cx="247.5" cy="177.5" r="2" fill="#fff5ce" opacity=".7" />
                </g>
              )}
            </For>
            <circle
              cx="250"
              cy="300"
              r="90"
              fill="none"
              stroke="#4b310e"
              stroke-width="5"
              opacity=".55"
            />
          </g>

          <g class="vlt-dial" style={{ transform: \`rotate(\${props.unlocked * 47}deg)\` }}>
            <circle
              cx="250"
              cy="300"
              r="82"
              fill="url(#vlt-steel-leaf)"
              stroke="#5b3a10"
              stroke-width="2.5"
            />
            <circle
              cx="250"
              cy="300"
              r="73"
              fill="url(#vlt-dial-face)"
              stroke="#3d270b"
              stroke-width="2"
            />
            <For each={DIAL_TICKS}>
              {(tick) => (
                <line
                  x1={tick.x1}
                  y1={tick.y1}
                  x2={tick.x2}
                  y2={tick.y2}
                  stroke={tick.long ? '#2f1d07' : '#553811'}
                  stroke-width={tick.long ? 2.2 : 1}
                  stroke-linecap="round"
                />
              )}
            </For>
            <For each={DIAL_NUMBERS}>
              {(number, index) => (
                <text
                  x="250"
                  y="322"
                  text-anchor="middle"
                  font-family="Georgia, serif"
                  font-size="11"
                  font-weight="700"
                  fill="#2f1c05"
                  transform={\`rotate(\${index() * 30} 250 300) translate(0 -47)\`}
                >
                  {number}
                </text>
              )}
            </For>
            <circle
              cx="250"
              cy="300"
              r="21"
              fill="url(#vlt-brass-rim)"
              stroke="#3a2408"
              stroke-width="2"
            />
            <circle cx="250" cy="300" r="10" fill="#1b1206" stroke="#8c5d1e" stroke-width="2" />
            <circle cx="247" cy="297" r="2.6" fill="#f6d98a" opacity=".85" />
          </g>

          <path
            d="M250 220 L240 202 L260 202 Z"
            fill="#fbe6a8"
            stroke="#3c2609"
            stroke-width="1.8"
          />
          <circle cx="250" cy="221" r="3.4" fill="#2a1a07" />

          <g class={props.unlocked > 0 ? 'vlt-bolt is-retracted' : 'vlt-bolt'} data-side="top">
            <rect
              x="232"
              y="70"
              width="36"
              height="72"
              rx="9"
              fill="url(#vlt-steel-leaf)"
              stroke="#0a0d10"
              stroke-width="2"
            />
            <path
              d="M241 86 H259 M241 97 H259 M241 108 H259"
              stroke="#f0d38a"
              stroke-width="2"
              opacity=".4"
            />
            <rect
              x="224"
              y="58"
              width="52"
              height="27"
              rx="7"
              fill="url(#vlt-brass-rim)"
              stroke="#3a2408"
              stroke-width="2"
            />
            <circle cx="239" cy="71.5" r="3.2" fill="#2b1b06" />
            <circle cx="261" cy="71.5" r="3.2" fill="#2b1b06" />
          </g>

          <g class={props.unlocked > 1 ? 'vlt-bolt is-retracted' : 'vlt-bolt'} data-side="right">
            <rect
              x="386"
              y="282"
              width="72"
              height="36"
              rx="9"
              fill="url(#vlt-steel-leaf)"
              stroke="#0a0d10"
              stroke-width="2"
            />
            <path
              d="M398 291 V309 M409 291 V309 M420 291 V309"
              stroke="#f0d38a"
              stroke-width="2"
              opacity=".4"
            />
            <rect
              x="444"
              y="274"
              width="27"
              height="52"
              rx="7"
              fill="url(#vlt-brass-rim)"
              stroke="#3a2408"
              stroke-width="2"
            />
            <circle cx="457.5" cy="289" r="3.2" fill="#2b1b06" />
            <circle cx="457.5" cy="311" r="3.2" fill="#2b1b06" />
          </g>

          <g class={props.unlocked > 2 ? 'vlt-bolt is-retracted' : 'vlt-bolt'} data-side="bottom">
            <rect
              x="232"
              y="418"
              width="36"
              height="72"
              rx="9"
              fill="url(#vlt-steel-leaf)"
              stroke="#0a0d10"
              stroke-width="2"
            />
            <path
              d="M241 438 H259 M241 449 H259 M241 460 H259"
              stroke="#f0d38a"
              stroke-width="2"
              opacity=".4"
            />
            <rect
              x="224"
              y="476"
              width="52"
              height="27"
              rx="7"
              fill="url(#vlt-brass-rim)"
              stroke="#3a2408"
              stroke-width="2"
            />
            <circle cx="239" cy="489.5" r="3.2" fill="#2b1b06" />
            <circle cx="261" cy="489.5" r="3.2" fill="#2b1b06" />
          </g>

          <g class={props.unlocked > 3 ? 'vlt-bolt is-retracted' : 'vlt-bolt'} data-side="left">
            <rect
              x="42"
              y="282"
              width="72"
              height="36"
              rx="9"
              fill="url(#vlt-steel-leaf)"
              stroke="#0a0d10"
              stroke-width="2"
            />
            <path
              d="M53 291 V309 M64 291 V309 M75 291 V309"
              stroke="#f0d38a"
              stroke-width="2"
              opacity=".4"
            />
            <rect
              x="29"
              y="274"
              width="27"
              height="52"
              rx="7"
              fill="url(#vlt-brass-rim)"
              stroke="#3a2408"
              stroke-width="2"
            />
            <circle cx="42.5" cy="289" r="3.2" fill="#2b1b06" />
            <circle cx="42.5" cy="311" r="3.2" fill="#2b1b06" />
          </g>
        </svg>

        <div class="vlt-open-plaque" aria-hidden="true">
          <span>Vault open</span>
          <strong>{props.score}</strong>
          <small>of 100</small>
        </div>
      </div>

      <div class="vlt-vault-label" aria-hidden="true">
        <span>Axminster Hall</span>
        <span>Exam Escape · No. 04</span>
      </div>
    </div>
  );
}

export function ClockIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <circle cx="10" cy="10" r="6.2" fill="none" stroke="currentColor" stroke-width="2" />
      <path
        d="M10 6.2 V10 L12.7 11.8"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      />
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M5 12h13M12 5l7 7-7 7"
        fill="none"
        stroke="currentColor"
        stroke-width="2.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
`;export{e as default};