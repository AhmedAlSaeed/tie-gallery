var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { InferActionResult } from '@tiekit/form';
import type { definition } from '../Rail';
import type { ResolvedStep } from '@tiekit/form/adapter';
import { artOf } from '../../plugins/step-art';
import type { Carriage, RailRoute, Stop } from './data';
import { routePath, stationLabel } from './logic';

export interface RailArtProps {
  readonly route: RailRoute;
  readonly carriage: Carriage;
  readonly date: string;
  readonly departure: string;
  readonly fare: string;
  readonly partySize: number;
  readonly train: { readonly x: number; readonly y: number };
}

export function RailArt(props: RailArtProps): JSX.Element {
  return (
    <div class="rail-art">
      <div class="rail-art-head">
        <div class="rail-brand">
          <span class="rail-brand-jp">京都鉄道</span>
          <span class="rail-brand-en">Kyoto Railway · Passenger ticket</span>
        </div>
        <span class="rail-serial">No. 0042 · Meiji 40</span>
      </div>

      <div class="rail-art-title">
        <div>
          <p class="rail-art-kicker">Tōkaidō · Nara · Hokuriku · 旅客切符</p>
          <h2 id="rail-title" class="rail-heading">
            <span>Rail</span>
            <em>Ticket</em>
          </h2>
        </div>
        <div class="rail-seal" aria-hidden="true">
          <span>京</span>
          <span>都</span>
        </div>
      </div>

      <div class="rail-map">
        <div class="rail-map-cap">
          <span>Route map · 路線図</span>
          <span>{props.route.label}</span>
        </div>
        <svg
          class="rail-map-svg"
          viewBox="0 0 540 285"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-labelledby="rail-map-title"
        >
          <title id="rail-map-title">
            Route map from {props.route.from} to {props.route.to}
          </title>
          <defs>
            <pattern id="rail-map-dots" width="9" height="9" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r=".7" fill="#5d664f" opacity=".26" />
            </pattern>
            <pattern id="rail-map-grid" width="45" height="45" patternUnits="userSpaceOnUse">
              <path
                d="M 45 0 L 0 0 0 45"
                fill="none"
                stroke="#7a8267"
                stroke-width=".5"
                opacity=".32"
              />
            </pattern>
            <linearGradient id="rail-map-paper" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f2e5c7" />
              <stop offset="100%" stop-color="#dfcda3" />
            </linearGradient>
          </defs>
          <rect width="540" height="285" fill="url(#rail-map-paper)" />
          <rect width="540" height="285" fill="url(#rail-map-dots)" />
          <rect width="540" height="285" fill="url(#rail-map-grid)" />
          <g fill="none" stroke="#5f6d58" stroke-width="1" opacity=".32">
            <path d="M -10 246 C 80 224 140 252 210 238 C 292 222 342 178 432 188 C 486 194 518 178 552 164" />
            <path d="M -10 262 C 74 244 134 270 206 258 C 290 244 346 204 430 214 C 486 220 520 202 552 190" />
            <path d="M 82 0 C 62 48 92 86 74 132 C 56 178 72 222 46 285" />
            <path d="M 52 0 C 34 50 62 88 44 136 C 26 182 42 224 16 285" />
            <path d="M 436 0 C 458 42 438 80 464 122 C 492 168 474 224 502 285" />
          </g>
          <path
            d="M 396 -8 C 370 46 408 84 378 132 C 350 176 386 218 352 294"
            fill="none"
            stroke="#5e8a92"
            stroke-width="10"
            opacity=".16"
          />
          <path
            d="M 390 -8 C 364 46 402 84 372 132 C 344 176 380 218 346 294"
            fill="none"
            stroke="#4e7b82"
            stroke-width="1.4"
            opacity=".42"
          />
          <g transform="translate(86 68)" opacity=".55">
            <circle r="19" fill="none" stroke="#4f5c4c" stroke-width=".8" />
            <circle r="12" fill="none" stroke="#4f5c4c" stroke-width=".6" stroke-dasharray="2 3" />
            <path d="M 0 -18 L 4 -2 L 18 0 L 4 2 L 0 18 L -4 2 L -18 0 L -4 -2 Z" fill="#b2432c" />
            <path d="M 0 -18 L 0 18 M -18 0 L 18 0" stroke="#3c473b" stroke-width=".8" />
            <text x="0" y="-25" text-anchor="middle" class="rail-map-compass">
              N
            </text>
          </g>
          <g class="rail-map-route">
            <path
              d={routePath(props.route.points)}
              fill="none"
              stroke="#243b3c"
              stroke-width="6.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              opacity=".14"
            />
            <path
              d={routePath(props.route.points)}
              fill="none"
              stroke="#a63a28"
              stroke-width="3.4"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              class="rail-route-dash"
              d={routePath(props.route.points)}
              fill="none"
              stroke="#f6e5bf"
              stroke-width="1.3"
              stroke-linecap="round"
              stroke-dasharray="2 8"
            />
          </g>
          <For each={props.route.points}>
            {(point, index) => {
              const label = (): ReturnType<typeof stationLabel> =>
                stationLabel(index(), point, props.route.points.length - 1);
              const show = (): boolean =>
                index() === 0 || index() === props.route.points.length - 1 || index() === 2;
              return (
                <g>
                  <circle
                    cx={point[0]}
                    cy={point[1]}
                    r={index() === 0 || index() === props.route.points.length - 1 ? 5.2 : 3.5}
                    fill="#f9f0dc"
                    stroke="#243b3c"
                    stroke-width="1.7"
                  />
                  <Show when={show()}>
                    <text
                      x={label().x}
                      y={label().y}
                      text-anchor={label().anchor}
                      class="rail-map-label"
                    >
                      {props.route.names[index()]}
                    </text>
                  </Show>
                </g>
              );
            }}
          </For>
          <g
            class="rail-train"
            style={{ transform: \`translate(\${props.train.x}px, \${props.train.y}px)\` }}
          >
            <rect x="-17" y="-10" width="31" height="15" rx="4" fill="#a63a28" />
            <rect x="-24" y="-7" width="9" height="11" rx="2" fill="#7f2a1c" />
            <rect x="-13" y="-14" width="12" height="6" rx="1.5" fill="#243b3c" />
            <rect x="-7" y="-20" width="5" height="7" rx="1" fill="#243b3c" />
            <rect x="-12" y="-6" width="10" height="5" rx="1" fill="#f6e5bf" />
            <rect x="1" y="-6" width="8" height="5" rx="1" fill="#f6e5bf" />
            <circle cx="-11" cy="7" r="3.4" fill="#1d2b2a" />
            <circle cx="0" cy="7" r="3.4" fill="#1d2b2a" />
            <circle cx="12" cy="7" r="3.4" fill="#1d2b2a" />
            <circle cx="16" cy="-2" r="2" fill="#f0bf59" />
            <g class="rail-steam">
              <circle cx="-29" cy="-18" r="4.4" fill="#f6ecd7" opacity=".62" />
              <circle cx="-36" cy="-24" r="6" fill="#f6ecd7" opacity=".34" />
              <circle cx="-46" cy="-30" r="3" fill="#f6ecd7" opacity=".2" />
            </g>
          </g>
          <g transform="translate(500 250)" opacity=".86">
            <rect x="-18" y="-18" width="36" height="36" rx="3" fill="#a63a28" />
            <rect
              x="-14"
              y="-14"
              width="28"
              height="28"
              rx="1.5"
              fill="none"
              stroke="#f6e5bf"
              stroke-width="1"
            />
            <text x="0" y="-2" text-anchor="middle" class="rail-map-stamp">
              京都
            </text>
            <text x="0" y="9" text-anchor="middle" class="rail-map-stamp">
              駅
            </text>
          </g>
        </svg>
      </div>

      <div class="rail-slip">
        <div class="rail-slip-main">
          <span class="rail-slip-label">
            {props.route.label} · {props.carriage.jp}
          </span>
          <strong>
            {props.route.from}
            <svg viewBox="0 0 42 12" aria-hidden="true">
              <path d="M1 6 H37 M31 1 L37 6 L31 11" />
            </svg>
            {props.route.to}
          </strong>
          <span class="rail-slip-meta">
            {props.date} · {props.departure} · platform {props.route.platform}
          </span>
        </div>
        <div class="rail-slip-fare">
          <span>Fare</span>
          <strong>{props.fare}</strong>
          <small>
            {props.partySize} {props.partySize === 1 ? 'passenger' : 'passengers'} ·{' '}
            {props.route.minutes}
          </small>
        </div>
      </div>
    </div>
  );
}

export interface RailStationsProps {
  readonly stepIndex: number;
  readonly steps: readonly ResolvedStep[];
}

export function RailStations(props: RailStationsProps): JSX.Element {
  return (
    <div role="group" class="rail-stations" aria-label="Booking stations">
      <div class="rail-stations-track" aria-hidden="true">
        <span
          class="rail-stations-train"
          style={{ left: \`\${(props.stepIndex / (props.steps.length - 1)) * 100}%\` }}
        />
      </div>
      <ol class="rail-stations-list">
        <For each={props.steps}>
          {(step, index) => (
            <li
              class={
                index() === props.stepIndex
                  ? 'rail-station is-current'
                  : index() < props.stepIndex
                    ? 'rail-station is-done'
                    : 'rail-station'
              }
              aria-current={index() === props.stepIndex ? 'step' : undefined}
            >
              <span class="rail-station-dot" aria-hidden="true" />
              <span class="rail-station-no">0{index() + 1}</span>
              <span class="rail-station-name">{artOf<Stop>(step)?.station}</span>
              <span class="rail-station-role">{step.title}</span>
            </li>
          )}
        </For>
      </ol>
    </div>
  );
}

export interface RailReceiptProps {
  readonly held: InferActionResult<typeof definition, 'issue'>;
  readonly onReset: () => void;
  readonly ref: (element: HTMLElement) => void;
}

export function RailReceipt(props: RailReceiptProps): JSX.Element {
  return (
    <div ref={props.ref} class="rail-receipt" role="group" aria-labelledby="rail-done-kicker">
      <div id="rail-done-kicker" class="rail-receipt-top">
        <span>Kyoto Railway · Passenger ticket</span>
        <span>Issued</span>
      </div>
      <div class="rail-receipt-route">
        <div>
          <span>{props.held.fromJp}</span>
          <strong>{props.held.from}</strong>
        </div>
        <svg viewBox="0 0 112 24" aria-hidden="true">
          <path d="M2 13 H96" />
          <path d="M88 6 L98 13 L88 20" />
          <circle cx="2" cy="13" r="3" />
          <circle cx="100" cy="13" r="3" />
        </svg>
        <div class="rail-receipt-dest">
          <span>{props.held.toJp}</span>
          <strong>{props.held.to}</strong>
        </div>
      </div>
      <dl class="rail-receipt-grid">
        <div>
          <dt>Passenger</dt>
          <dd>{props.held.name}</dd>
        </div>
        <div>
          <dt>Line</dt>
          <dd>{props.held.line}</dd>
        </div>
        <div>
          <dt>Date</dt>
          <dd>{props.held.date}</dd>
        </div>
        <div>
          <dt>Departure</dt>
          <dd>{props.held.departure}</dd>
        </div>
        <div>
          <dt>Carriage</dt>
          <dd>
            {props.held.carriage} · {props.held.carriageJp}
          </dd>
        </div>
        <div>
          <dt>Coach / seat</dt>
          <dd>
            {props.held.coach} · {props.held.seat}
          </dd>
        </div>
        <div>
          <dt>Passengers</dt>
          <dd>{props.held.passengers}</dd>
        </div>
        <div>
          <dt>Fare</dt>
          <dd>{props.held.fare}</dd>
        </div>
      </dl>
      <div class="rail-receipt-code">
        <div>
          <span>Ticket number</span>
          <strong>{props.held.code}</strong>
        </div>
        <div class="rail-barcode" aria-hidden="true" />
      </div>
      <p class="rail-receipt-mail">
        Contact · {props.held.email} · Platform {props.held.platform} · {props.held.minutes}
      </p>
      <button type="button" class="rail-again" onClick={props.onReset}>
        Book another journey
      </button>
    </div>
  );
}
`;export{e as default};