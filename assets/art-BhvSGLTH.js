var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { pines, type RouteOption } from './data';
import { contours, trailPath } from './logic';

type TerrainArtProps = {
  readonly route: RouteOption;
  readonly marker: { readonly x: number; readonly y: number };
  readonly distance: number;
  readonly elevation: number;
  readonly stats: {
    readonly time: string;
    readonly grade: string;
    readonly water: string;
    readonly calories: number;
  };
};

export function TerrainArt(props: TerrainArtProps): JSX.Element {
  return (
    <div class="terrain-art">
      <div class="terrain-art-head">
        <span class="terrain-kicker">FIELD MAP / TOPO SHEET 04</span>
        <span class="terrain-coords">N 47°12′ / W 121°44′</span>
      </div>
      <div class="terrain-route-caption">
        <strong>{props.route.name}</strong>
        <span>
          {props.route.region} · {props.marker ? \`\${props.distance} km in\` : ''}
        </span>
      </div>
      <svg class="terrain-map" viewBox="0 0 520 420" role="img" aria-labelledby="terrain-map-title">
        <title id="terrain-map-title">
          Topographic hiking map for {props.route.name} with live trail marker
        </title>
        <defs>
          <pattern id="terrain-grid" width="52" height="52" patternUnits="userSpaceOnUse">
            <path
              d="M 52 0 L 0 0 L 0 52"
              fill="none"
              stroke="#b8a378"
              stroke-width="0.6"
              opacity="0.4"
            />
          </pattern>
          <pattern
            id="terrain-hatch"
            width="7"
            height="7"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(35)"
          >
            <line x1="0" y1="0" x2="0" y2="7" stroke="#7c9a66" stroke-width="1" opacity="0.4" />
          </pattern>
          <filter id="terrain-marker-shadow" x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow
              dx="0"
              dy="3"
              stdDeviation="3"
              flood-color="#3b2618"
              flood-opacity="0.4"
            />
          </filter>
        </defs>
        <rect x="0" y="0" width="520" height="420" rx="8" fill="#eadcc0" />
        <rect x="0" y="0" width="520" height="420" rx="8" fill="url(#terrain-grid)" />
        <path
          d="M 18 62 C 82 26 150 50 190 28 C 244 4 316 24 356 48 C 396 70 458 52 502 84 L 502 20 L 18 20 Z"
          fill="#8fa580"
          opacity="0.22"
        />
        <path
          d="M 18 398 C 90 368 162 388 230 366 C 310 340 402 378 502 350 L 502 412 L 18 412 Z"
          fill="#8fa580"
          opacity="0.18"
        />
        <path
          d="M 380 82 C 414 46 470 48 502 84 L 502 180 C 454 190 410 170 388 142 C 370 118 366 96 380 82 Z"
          fill="url(#terrain-hatch)"
          opacity="0.55"
        />
        <g fill="none" stroke="#ab946c">
          <For each={contours}>
            {(path, index) => (
              <path
                d={path}
                stroke-width={index() % 4 === 0 ? 1.35 : 0.75}
                opacity={index() % 4 === 0 ? 0.82 : 0.58}
              />
            )}
          </For>
        </g>
        <g fill="#a68b5c" font-family="ui-monospace, monospace" font-size="7" opacity="0.8">
          <text x="314" y="146">
            1800
          </text>
          <text x="348" y="92">
            2100
          </text>
          <text x="66" y="154">
            900
          </text>
        </g>
        <path
          d="M 362 302 C 386 276 432 284 452 310 C 466 334 438 366 402 362 C 368 358 344 326 362 302 Z"
          fill="#8fb9b0"
          stroke="#5d8e8b"
          stroke-width="1.6"
        />
        <path
          d="M 378 316 C 398 306 424 310 436 324"
          fill="none"
          stroke="#c3ddd5"
          stroke-width="1.4"
          opacity="0.7"
        />
        <path
          d="M 366 332 C 332 340 302 358 270 382 C 250 397 228 408 204 414"
          fill="none"
          stroke="#6f9f9d"
          stroke-width="1.8"
          stroke-linecap="round"
        />
        <g>
          <For each={pines}>
            {(tree) => (
              <g transform={\`translate(\${tree[0]} \${tree[1]}) scale(\${tree[2]})\`}>
                <line x1="0" y1="2" x2="0" y2="10" stroke="#5a4935" stroke-width="1.5" />
                <path d="M 0 -14 L 6 -3 L 2.5 -3 L 7 5 L -7 5 L -2.5 -3 L -6 -3 Z" fill="#315b43" />
                <path d="M 0 -14 L 6 -3 L 2.5 -3 L 0 -7 Z" fill="#3e7052" opacity="0.75" />
              </g>
            )}
          </For>
        </g>
        <path
          d={trailPath(props.route.points)}
          fill="none"
          stroke="#f7eedb"
          stroke-width="7"
          stroke-linecap="round"
          stroke-linejoin="round"
          opacity="0.8"
        />
        <path
          d={trailPath(props.route.points)}
          fill="none"
          stroke="#bf5a36"
          stroke-width="2.6"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-dasharray="7 5"
          class="terrain-trail"
        />
        <circle
          cx={props.route.points[0]?.[0] ?? 74}
          cy={props.route.points[0]?.[1] ?? 382}
          r="5"
          fill="#f7eedb"
          stroke="#2f533f"
          stroke-width="2"
        />
        <text
          x={(props.route.points[0]?.[0] ?? 74) + 10}
          y={(props.route.points[0]?.[1] ?? 382) + 14}
          class="terrain-map-label"
        >
          TRAILHEAD
        </text>
        <g transform="translate(454 86)">
          <circle r="24" fill="#f4ead5" stroke="#6b5a3f" stroke-width="1" opacity="0.92" />
          <path d="M 0 -21 L 5 8 L 0 4 L -5 8 Z" fill="#bf5a36" />
          <path d="M 0 21 L 5 -4 L 0 0 L -5 -4 Z" fill="#315b43" opacity="0.75" />
          <circle r="2.5" fill="#6b5a3f" />
          <text x="0" y="-28" text-anchor="middle" class="terrain-map-label">
            N
          </text>
        </g>
        <g transform="translate(32 392)">
          <path d="M 0 0 H 92" stroke="#315b43" stroke-width="2" />
          <path d="M 0 -4 V 4 M 46 -4 V 4 M 92 -4 V 4" stroke="#315b43" stroke-width="1.4" />
          <text x="0" y="15" class="terrain-map-label">
            0
          </text>
          <text x="46" y="15" text-anchor="middle" class="terrain-map-label">
            2.5
          </text>
          <text x="92" y="15" text-anchor="end" class="terrain-map-label">
            5 KM
          </text>
        </g>
        <g transform="translate(32 30)">
          <rect
            x="0"
            y="0"
            width="126"
            height="40"
            rx="4"
            fill="#f4ead5"
            stroke="#b8a378"
            stroke-width="1"
            opacity="0.92"
          />
          <text x="10" y="17" class="terrain-map-label">
            ROUTE {props.route.id.slice(0, 3).toUpperCase()}
          </text>
          <text x="10" y="31" class="terrain-map-sub">
            {props.distance} KM · +{props.elevation} M
          </text>
        </g>
        <g
          transform={\`translate(\${props.marker.x.toFixed(1)} \${props.marker.y.toFixed(1)})\`}
          filter="url(#terrain-marker-shadow)"
        >
          <circle class="terrain-marker-pulse" r="17" fill="#bf5a36" opacity="0.24" />
          <path
            d="M 0 -7 L 0 -25 L 16 -20 L 0 -15"
            fill="#bf5a36"
            stroke="#7f3a23"
            stroke-width="1.2"
          />
          <circle r="8" fill="#bf5a36" stroke="#fff7e6" stroke-width="2.4" />
          <circle r="2.6" fill="#fff7e6" />
        </g>
        <g fill="#5c4a30" font-family="ui-monospace, monospace" font-size="7" opacity="0.7">
          <text x="480" y="14">
            47°12′
          </text>
          <text x="8" y="414">
            TOPO 1:25 000
          </text>
        </g>
      </svg>
      <div class="terrain-art-foot">
        <div>
          <span class="terrain-foot-key">EST. TIME</span>
          <strong>{props.stats.time}</strong>
        </div>
        <div>
          <span class="terrain-foot-key">GRADE</span>
          <strong>{props.stats.grade}</strong>
        </div>
        <div>
          <span class="terrain-foot-key">WATER</span>
          <strong>{props.stats.water}</strong>
        </div>
        <div>
          <span class="terrain-foot-key">ENERGY</span>
          <strong>{props.stats.calories} kcal</strong>
        </div>
      </div>
    </div>
  );
}
`;export{e as default};