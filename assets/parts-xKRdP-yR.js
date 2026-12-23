var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { Permit } from './data';

type TerrainPermitProps = {
  readonly permit: Permit;
  readonly onReset: () => void;
  readonly ref: (element: HTMLElement) => void;
};

export function TerrainHead(): JSX.Element {
  return (
    <header class="terrain-head">
      <span class="terrain-panel-kicker">HIKING PLANNER / PERMIT DESK</span>
      <h2 id="terrain-title">Chart tomorrow&apos;s trail.</h2>
      <p>Dial in distance and climb. The contour map and pack list follow your route.</p>
    </header>
  );
}

export function TerrainPermit(props: TerrainPermitProps): JSX.Element {
  return (
    <div
      ref={props.ref}
      class="terrain-permit"
      role="group"
      aria-labelledby="terrain-done-kicker terrain-title"
    >
      <span id="terrain-done-kicker" class="terrain-panel-kicker">
        TRAIL PERMIT / APPROVED
      </span>
      <h2 id="terrain-title">{props.permit.hiker}</h2>
      <div class="terrain-permit-card">
        <div class="terrain-permit-stamp">APPROVED</div>
        <div class="terrain-permit-top">
          <div>
            <span class="terrain-permit-key">ROUTE</span>
            <strong>{props.permit.route.name}</strong>
          </div>
          <div>
            <span class="terrain-permit-key">SEASON</span>
            <strong>{props.permit.season.name}</strong>
          </div>
        </div>
        <dl class="terrain-permit-grid">
          <div>
            <dt>Distance</dt>
            <dd>{props.permit.distance} km</dd>
          </div>
          <div>
            <dt>Gain</dt>
            <dd>{props.permit.elevation} m</dd>
          </div>
          <div>
            <dt>Party</dt>
            <dd>{props.permit.party}</dd>
          </div>
          <div>
            <dt>Difficulty</dt>
            <dd>{props.permit.difficulty.name}</dd>
          </div>
          <div>
            <dt>Est. time</dt>
            <dd>{props.permit.time}</dd>
          </div>
          <div>
            <dt>Water</dt>
            <dd>{props.permit.water}</dd>
          </div>
          <div>
            <dt>Grade</dt>
            <dd>{props.permit.grade}</dd>
          </div>
          <div>
            <dt>Energy</dt>
            <dd>{props.permit.calories} kcal</dd>
          </div>
        </dl>
        <div class="terrain-permit-gear">
          <span class="terrain-permit-key">PACK LIST</span>
          <div class="terrain-gear-chips">
            <For each={props.permit.gear}>
              {(item) => <span class="terrain-gear-chip">{item}</span>}
            </For>
          </div>
        </div>
        <div class="terrain-permit-code">{props.permit.code}</div>
      </div>
      <p class="terrain-permit-note">
        Check conditions at the ranger hut before setting out. Leave the trail cleaner than you
        found it.
      </p>
      <button type="button" class="terrain-submit terrain-again" onClick={props.onReset}>
        Plan another hike
      </button>
    </div>
  );
}
`;export{e as default};