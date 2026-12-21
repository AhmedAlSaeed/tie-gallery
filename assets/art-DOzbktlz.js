var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';

const RADAR_RINGS = [48, 92, 136, 178] as const;

const RADAR_TICKS = Array.from({ length: 48 }, (_, index) => {
  const angle = (index / 48) * Math.PI * 2;
  const inner = index % 4 === 0 ? 167 : 173;
  const outer = 180;
  return {
    x1: 240 + Math.cos(angle) * inner,
    y1: 200 + Math.sin(angle) * inner,
    x2: 240 + Math.cos(angle) * outer,
    y2: 200 + Math.sin(angle) * outer,
    major: index % 4 === 0,
  };
});

export function BrandMark(): JSX.Element {
  return (
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" stroke-width="1.2" />
      <circle
        cx="16"
        cy="16"
        r="8"
        fill="none"
        stroke="currentColor"
        stroke-width=".8"
        stroke-dasharray="2 3"
      />
      <path d="M16 16 L 24 8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
      <circle cx="21" cy="11" r="2" fill="currentColor" />
    </svg>
  );
}

export function RadarScope(props: {
  readonly callsign: string;
  readonly departure: string;
  readonly arrival: string;
  readonly route: {
    readonly from: { readonly x: number; readonly y: number };
    readonly to: { readonly x: number; readonly y: number };
    readonly path: string;
  };
}): JSX.Element {
  return (
    <svg class="dsp-radar" viewBox="0 0 480 400" role="img" aria-labelledby="dsp-radar-title">
      <title id="dsp-radar-title">
        Live radar plot for {props.callsign} from {props.departure} to {props.arrival}
      </title>
      <defs>
        <radialGradient id="dsp-radar-bg" cx="50%" cy="50%" r="64%">
          <stop offset="0%" stop-color="#12352a" />
          <stop offset="58%" stop-color="#0a211a" />
          <stop offset="100%" stop-color="#040e0b" />
        </radialGradient>
        <linearGradient id="dsp-sweep-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#8fffc7" stop-opacity=".34" />
          <stop offset="100%" stop-color="#8fffc7" stop-opacity="0" />
        </linearGradient>
        <filter id="dsp-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="3.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id="dsp-radar-clip">
          <circle cx="240" cy="200" r="180" />
        </clipPath>
      </defs>
      <rect width="480" height="400" fill="url(#dsp-radar-bg)" />
      <g clip-path="url(#dsp-radar-clip)">
        <g fill="none" stroke="#2b7f5d" stroke-width="1" opacity=".65">
          <For each={RADAR_RINGS}>{(ring) => <circle cx="240" cy="200" r={ring} />}</For>
          <line x1="60" y1="200" x2="420" y2="200" stroke-dasharray="3 8" opacity=".5" />
          <line x1="240" y1="20" x2="240" y2="380" stroke-dasharray="3 8" opacity=".5" />
          <line x1="113" y1="73" x2="367" y2="327" stroke-dasharray="2 12" opacity=".28" />
          <line x1="367" y1="73" x2="113" y2="327" stroke-dasharray="2 12" opacity=".28" />
        </g>
        <g class="dsp-ticks" stroke="#67c99c" stroke-width="1">
          <For each={RADAR_TICKS}>
            {(tick) => (
              <line
                x1={tick.x1.toFixed(1)}
                y1={tick.y1.toFixed(1)}
                x2={tick.x2.toFixed(1)}
                y2={tick.y2.toFixed(1)}
                opacity={tick.major ? '.9' : '.38'}
              />
            )}
          </For>
        </g>
        <g class="dsp-sweep">
          <path d="M 240 200 L 240 20 A 180 180 0 0 1 365 47 Z" fill="url(#dsp-sweep-grad)" />
          <line
            x1="240"
            y1="200"
            x2="365"
            y2="47"
            stroke="#9fffd0"
            stroke-width="1.4"
            opacity=".85"
          />
        </g>
        <path
          d={props.route.path}
          fill="none"
          stroke="#f3be68"
          stroke-width="2"
          stroke-dasharray="7 6"
          stroke-linecap="round"
          opacity=".9"
        />
        <g
          class="dsp-blip-from"
          transform={\`translate(\${props.route.from.x.toFixed(1)} \${props.route.from.y.toFixed(1)})\`}
        >
          <circle r="12" fill="#6ff2bd" opacity=".18" />
          <path
            d="M0 -8 L 7 0 L 0 8 L -7 0 Z"
            fill="none"
            stroke="#8fffc7"
            stroke-width="1.8"
            filter="url(#dsp-glow)"
          />
          <circle r="2.4" fill="#d9fff0" />
          <text x="12" y="-8" class="dsp-blip-label">
            {props.departure}
          </text>
        </g>
        <g
          class="dsp-blip-to"
          transform={\`translate(\${props.route.to.x.toFixed(1)} \${props.route.to.y.toFixed(1)})\`}
        >
          <circle r="11" fill="#f3be68" opacity=".18" />
          <circle r="7" fill="none" stroke="#ffd28e" stroke-width="1.6" filter="url(#dsp-glow)" />
          <circle r="2.4" fill="#ffe5bb" />
          <text x="12" y="-8" class="dsp-blip-label dsp-blip-label-alt">
            {props.arrival}
          </text>
        </g>
        <circle cx="240" cy="200" r="4" fill="#9fffd0" filter="url(#dsp-glow)" />
        <circle
          cx="240"
          cy="200"
          r="14"
          fill="none"
          stroke="#67c99c"
          stroke-width="1"
          opacity=".6"
        />
        <text x="240" y="380" text-anchor="middle" class="dsp-radar-range">
          RANGE 40 NM · MODE C
        </text>
      </g>
      <rect width="480" height="400" fill="none" stroke="#225b45" stroke-width="2" />
    </svg>
  );
}
`;export{e as default};