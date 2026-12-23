var e=`/** @jsxImportSource @solidjs/web */
import { For, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { InferActionResult } from '@tiekit/form';
import type { definition } from '../Dispatch';
import { BrandMark, RadarScope } from './art';
import { FIELD_LABELS, LEVEL_FEET } from './data';

export function ConsoleTopbar(props: {
  readonly nominal: boolean;
  readonly issueCount: number;
}): JSX.Element {
  const status = (): string => {
    if (props.nominal) return 'NOMINAL';
    if (props.issueCount > 0) {
      return \`\${props.issueCount} FAULT\${props.issueCount === 1 ? '' : 'S'}\`;
    }
    return 'STANDBY';
  };
  return (
    <header class="dsp-topbar">
      <div class="dsp-brand">
        <span class="dsp-brand-mark" aria-hidden="true">
          <BrandMark />
        </span>
        <div>
          <span class="dsp-kicker">Approach Control · Relay 124.15</span>
          <h2 id="dsp-title">Flight plan console</h2>
        </div>
      </div>
      <div class={props.nominal ? 'dsp-status dsp-status-ok' : 'dsp-status'}>
        <span class="dsp-status-lamp" aria-hidden="true" />
        {status()}
      </div>
    </header>
  );
}

export function RadarPanel(props: {
  readonly callsign: string;
  readonly departure: string;
  readonly arrival: string;
  readonly level: string;
  readonly squawk: string;
  readonly route: {
    readonly from: { readonly x: number; readonly y: number };
    readonly to: { readonly x: number; readonly y: number };
    readonly path: string;
  };
}): JSX.Element {
  return (
    <div class="dsp-radar-panel">
      <div class="dsp-radar-head">
        <div>
          <span class="dsp-panel-label">Live approach scope</span>
          <strong>{props.callsign}</strong>
        </div>
        <div class="dsp-radar-meta">
          <span>
            {props.departure} → {props.arrival}
          </span>
          <span>
            {props.level} · {LEVEL_FEET[props.level] ?? 'NO LEVEL'}
          </span>
        </div>
      </div>
      <div class="dsp-scope">
        <RadarScope
          callsign={props.callsign}
          departure={props.departure}
          arrival={props.arrival}
          route={props.route}
        />
      </div>
      <div class="dsp-readout">
        <div>
          <span>Squawk</span>
          <strong>{props.squawk}</strong>
        </div>
        <div>
          <span>Assigned</span>
          <strong>{props.level}</strong>
        </div>
        <div>
          <span>Altitude</span>
          <strong>{LEVEL_FEET[props.level] ?? '—'}</strong>
        </div>
        <div>
          <span>Radio</span>
          <strong>124.15</strong>
        </div>
      </div>
    </div>
  );
}

export function ErrorChecklist(props: {
  readonly issues: readonly { readonly path: string; readonly message: string }[];
  readonly clearance: InferActionResult<typeof definition, 'transmit'> | undefined;
  readonly onFocus: (path: string) => void;
}): JSX.Element {
  return (
    <div class="dsp-checklist" aria-labelledby="dsp-check-title">
      <div class="dsp-checklist-head">
        <h3 id="dsp-check-title">Error checklist</h3>
        <span
          role="status"
          class={props.issues.length > 0 ? 'dsp-check-count has-fault' : 'dsp-check-count'}
        >
          {props.issues.length > 0 ? \`\${props.issues.length} open\` : '0 open'}
        </span>
      </div>
      <Show
        when={props.issues.length > 0}
        fallback={
          <p class="dsp-clear">
            {props.clearance !== undefined
              ? 'All systems nominal. Clearance issued.'
              : 'No open faults. Press Test systems to run a full check.'}
          </p>
        }
      >
        <ul class="dsp-check-list">
          <For each={props.issues}>
            {(issue) => (
              <li>
                <button
                  type="button"
                  class="dsp-check-item"
                  aria-label={\`Focus \${FIELD_LABELS[issue.path] ?? issue.path}: \${issue.message}\`}
                  onClick={() => props.onFocus(issue.path)}
                >
                  <span class="dsp-check-led" aria-hidden="true" />
                  <span class="dsp-check-copy">
                    <span class="dsp-check-label">{FIELD_LABELS[issue.path] ?? issue.path}</span>
                    <span class="dsp-check-msg">{issue.message}</span>
                  </span>
                  <span class="dsp-check-go" aria-hidden="true">
                    FOCUS ›
                  </span>
                </button>
              </li>
            )}
          </For>
        </ul>
      </Show>
    </div>
  );
}

export function ClearancePanel(props: {
  readonly held: InferActionResult<typeof definition, 'transmit'>;
  readonly onReset: () => void;
  readonly ref: (element: HTMLElement) => void;
}): JSX.Element {
  return (
    <div
      ref={props.ref}
      class="dsp-clearance"
      role="group"
      aria-labelledby="dsp-done-kicker dsp-done-title"
    >
      <div class="dsp-clearance-stamp">
        <span id="dsp-done-kicker">Departure clearance</span>
        <strong>{props.held.code}</strong>
      </div>
      <p class="dsp-clearance-kicker">Transmitted flight strip</p>
      <p id="dsp-done-title" class="dsp-clearance-call">
        {props.held.callsign}
      </p>
      <div class="dsp-clearance-route">
        <div>
          <span>From</span>
          <strong>{props.held.departure}</strong>
        </div>
        <span class="dsp-route-arrow" aria-hidden="true">
          →
        </span>
        <div>
          <span>To</span>
          <strong>{props.held.arrival}</strong>
        </div>
      </div>
      <div class="dsp-clearance-grid">
        <div>
          <span>Flight level</span>
          <strong>{props.held.level}</strong>
        </div>
        <div>
          <span>Squawk</span>
          <strong>{props.held.squawk}</strong>
        </div>
      </div>
      <p class="dsp-clearance-remarks">{props.held.remarks}</p>
      <button class="dsp-secondary dsp-reset" type="button" onClick={props.onReset}>
        Reset form
      </button>
    </div>
  );
}
`;export{e as default};