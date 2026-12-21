var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { destinations, stars, type Destination } from './data';
import { formatDate, money, routeFor } from './logic';

type OrbitArtProps = {
  readonly selected: Destination;
  readonly date: string;
  readonly total: number;
  readonly onSelect: (id: string) => void;
};

export function OrbitArt(props: OrbitArtProps): JSX.Element {
  const route = () => routeFor(props.selected);

  return (
    <div class="orbit-art" aria-label="Interactive orbital route map">
      <div class="orbit-art-head">
        <span class="orbit-kicker">ORBITAL TRANSIT AUTHORITY</span>
        <span class="orbit-live-dot">LIVE MAP</span>
      </div>
      <svg class="orbit-map" viewBox="0 0 560 500" role="group" aria-labelledby="orbit-map-title">
        <title id="orbit-map-title">
          Luminous orbital map from Kestrel Hub to five destinations
        </title>
        <defs>
          <radialGradient id="orbit-bg" cx="50%" cy="46%" r="72%">
            <stop offset="0%" stop-color="#15163a" />
            <stop offset="58%" stop-color="#090b22" />
            <stop offset="100%" stop-color="#040511" />
          </radialGradient>
          <radialGradient id="orbit-hub-fill" cx="35%" cy="30%" r="75%">
            <stop offset="0%" stop-color="#e0fbff" />
            <stop offset="45%" stop-color="#49d8ff" />
            <stop offset="100%" stop-color="#2457d6" />
          </radialGradient>
          <linearGradient id="orbit-route-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#7df9ff" />
            <stop offset="100%" stop-color={props.selected.color} />
          </linearGradient>
          <filter id="orbit-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="orbit-soft-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
        </defs>
        <rect x="0" y="0" width="560" height="500" rx="26" fill="url(#orbit-bg)" />
        <g class="orbit-stars">
          <For each={stars}>
            {(star) => (
              <circle cx={star.x} cy={star.y} r={star.r} fill="#d7ecff" opacity={star.o} />
            )}
          </For>
        </g>
        <g class="orbit-grid" stroke="#5a6cff" stroke-width="0.6" opacity="0.25" fill="none">
          <line x1="30" y1="260" x2="530" y2="260" stroke-dasharray="2 9" />
          <line x1="280" y1="28" x2="280" y2="472" stroke-dasharray="2 9" />
          <circle cx="280" cy="260" r="244" stroke-dasharray="1 13" />
        </g>
        <g class="orbit-rings" fill="none">
          <ellipse
            cx="280"
            cy="260"
            rx="150"
            ry="112"
            transform="rotate(-18 280 260)"
            stroke="#5e7bff"
            stroke-width="1.1"
            opacity="0.55"
          />
          <ellipse
            cx="280"
            cy="260"
            rx="194"
            ry="142"
            transform="rotate(12 280 260)"
            stroke="#9b79ff"
            stroke-width="1"
            opacity="0.45"
            stroke-dasharray="4 7"
          />
          <ellipse
            cx="280"
            cy="260"
            rx="236"
            ry="174"
            transform="rotate(-8 280 260)"
            stroke="#ff7ad9"
            stroke-width="0.9"
            opacity="0.32"
          />
          <ellipse
            cx="300"
            cy="252"
            rx="278"
            ry="118"
            transform="rotate(34 300 252)"
            stroke="#69d6ff"
            stroke-width="0.8"
            opacity="0.22"
          />
        </g>
        <g class="orbit-route-layer">
          <path
            d={route().path}
            fill="none"
            stroke={props.selected.color}
            stroke-width="10"
            opacity="0.16"
            filter="url(#orbit-soft-glow)"
          />
          <path
            d={route().path}
            fill="none"
            stroke="url(#orbit-route-grad)"
            stroke-width="2.4"
            stroke-dasharray="7 9"
            stroke-linecap="round"
          />
          <circle
            cx={props.selected.x}
            cy={props.selected.y}
            r="30"
            fill="none"
            stroke={props.selected.color}
            stroke-width="1"
            stroke-dasharray="3 6"
            opacity="0.6"
            class="orbit-selected-orbit"
          />
        </g>
        <g class="orbit-hub">
          <circle
            cx="280"
            cy="260"
            r="36"
            fill="#49a8ff"
            opacity="0.16"
            filter="url(#orbit-soft-glow)"
          />
          <circle cx="280" cy="260" r="19" fill="url(#orbit-hub-fill)" filter="url(#orbit-glow)" />
          <circle
            cx="280"
            cy="260"
            r="26"
            fill="none"
            stroke="#7df9ff"
            stroke-width="1"
            opacity="0.7"
          />
          <path
            d="M 280 230 A 30 30 0 0 1 307 274"
            fill="none"
            stroke="#e0fbff"
            stroke-width="1.4"
            stroke-linecap="round"
            opacity="0.8"
          />
          <text x="280" y="302" text-anchor="middle" class="orbit-map-label orbit-hub-label">
            KESTREL HUB
          </text>
        </g>
        <g class="orbit-nodes">
          <For each={destinations}>
            {(dest) => (
              <g
                class={
                  props.selected.id === dest.id ? 'orbit-node orbit-node-active' : 'orbit-node'
                }
                role="button"
                tabindex="0"
                aria-label={\`Select route to \${dest.name}, \${dest.days} days\`}
                aria-pressed={props.selected.id === dest.id ? 'true' : 'false'}
                onClick={() => props.onSelect(dest.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    props.onSelect(dest.id);
                  }
                }}
              >
                <circle cx={dest.x} cy={dest.y} r="28" fill={dest.color} opacity="0.08" />
                <circle cx={dest.x} cy={dest.y} r="12" fill={dest.color} opacity="0.2" />
                <circle
                  cx={dest.x}
                  cy={dest.y}
                  r="6.5"
                  fill={dest.color}
                  filter="url(#orbit-glow)"
                />
                <circle
                  cx={dest.x}
                  cy={dest.y}
                  r="17"
                  fill="none"
                  stroke={dest.color}
                  stroke-width="1"
                  opacity="0.5"
                />
                <text x={dest.x} y={dest.y + 31} text-anchor="middle" class="orbit-map-label">
                  {dest.name}
                </text>
                <text x={dest.x} y={dest.y + 43} text-anchor="middle" class="orbit-map-sub">
                  {dest.days} DAYS
                </text>
              </g>
            )}
          </For>
        </g>
        <g class="orbit-ship" transform={\`translate(\${route().shipX} \${route().shipY})\`}>
          <circle
            r="18"
            fill={props.selected.color}
            opacity="0.18"
            filter="url(#orbit-soft-glow)"
          />
          <circle r="7" fill="#f4fdff" filter="url(#orbit-glow)" />
          <path
            d="M 0 -11 L 7 8 L 0 4 L -7 8 Z"
            fill="#f4fdff"
            stroke={props.selected.color}
            stroke-width="1.2"
          />
        </g>
        <g class="orbit-readout">
          <rect
            x="28"
            y="28"
            width="206"
            height="68"
            rx="12"
            fill="#07091b"
            stroke="#3f54d8"
            stroke-width="1"
            opacity="0.9"
          />
          <text x="44" y="52" class="orbit-readout-key">
            NEXT WINDOW
          </text>
          <text x="44" y="76" class="orbit-readout-value">
            {props.date ? formatDate(props.date) : 'AWAITING DATE'}
          </text>
        </g>
        <g class="orbit-compass" transform="translate(498 64)">
          <circle r="24" fill="none" stroke="#7393ff" stroke-width="1" opacity="0.6" />
          <path d="M 0 -18 L 5 8 L 0 4 L -5 8 Z" fill="#7df9ff" opacity="0.85" />
          <text x="0" y="-29" text-anchor="middle" class="orbit-map-sub">
            N
          </text>
        </g>
      </svg>
      <div class="orbit-art-foot">
        <div>
          <span class="orbit-art-key">ROUTE</span>
          <strong>{props.selected.name}</strong>
        </div>
        <div>
          <span class="orbit-art-key">TRANSIT</span>
          <strong>{props.selected.days} days</strong>
        </div>
        <div>
          <span class="orbit-art-key">FARE</span>
          <strong>{money(props.total)}</strong>
        </div>
      </div>
    </div>
  );
}
`;export{e as default};