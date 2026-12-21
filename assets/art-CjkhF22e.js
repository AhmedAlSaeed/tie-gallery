var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { gridLines, type Band, type Modulation } from './data';

export function SignalScreen(props: {
  readonly band: Band;
  readonly modulation: Modulation;
  readonly strength: number;
  readonly wave: string;
}): JSX.Element {
  return (
    <div class="signal-screen">
      <div class="signal-screen-meta">
        <span>
          {props.band.name} · {props.band.freq}
        </span>
        <span>
          {props.modulation.name.toUpperCase()} · GAIN {props.strength}%
        </span>
      </div>
      <svg
        class="signal-wave"
        viewBox="0 0 900 240"
        preserveAspectRatio="none"
        role="img"
        aria-labelledby="signal-wave-title"
      >
        <title id="signal-wave-title">Live waveform of the typed transmission</title>
        <defs>
          <linearGradient id="signal-screen-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#0d281a" />
            <stop offset="100%" stop-color="#020905" />
          </linearGradient>
          <filter id="signal-glow" x="-10%" y="-40%" width="120%" height="180%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect x="0" y="0" width="900" height="240" fill="url(#signal-screen-fill)" />
        <g stroke="#1c6b44" stroke-width="1" opacity="0.45">
          <For each={gridLines}>
            {(index) => (
              <>
                <line x1={index * 75 + 37} y1="10" x2={index * 75 + 37} y2="230" />
                <line x1="16" y1={index * 19 + 16} x2="884" y2={index * 19 + 16} />
              </>
            )}
          </For>
        </g>
        <line
          x1="36"
          y1="115"
          x2="864"
          y2="115"
          stroke="#4dffb0"
          stroke-width="1"
          opacity="0.45"
          stroke-dasharray="3 6"
        />
        <path
          d={props.wave}
          fill="none"
          stroke="#4dffb0"
          stroke-width="10"
          opacity="0.14"
          filter="url(#signal-glow)"
        />
        <path
          d={props.wave}
          fill="none"
          stroke="#a8ffd2"
          stroke-width="2.2"
          stroke-linejoin="round"
          stroke-linecap="round"
          filter="url(#signal-glow)"
        />
        <g fill="#ffd166" font-family="ui-monospace, monospace" font-size="10" opacity="0.8">
          <text x="36" y="20">
            CH A
          </text>
          <text x="740" y="20">
            SWEEP 0.4s
          </text>
          <text x="36" y="228">
            BASE 115
          </text>
          <text x="764" y="228">
            NOISE FLOOR -72dB
          </text>
        </g>
        <g fill="none" stroke="#4dffb0" stroke-width="1.5" opacity="0.65">
          <path d="M 12 34 L 12 12 L 34 12" />
          <path d="M 888 34 L 888 12 L 866 12" />
          <path d="M 12 206 L 12 228 L 34 228" />
          <path d="M 888 206 L 888 228 L 866 228" />
        </g>
      </svg>
      <div class="signal-scan" aria-hidden="true" />
    </div>
  );
}
`;export{e as default};