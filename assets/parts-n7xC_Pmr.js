var e=`/** @jsxImportSource @solidjs/web */
import { For } from 'solid-js';
import type { JSX } from '@solidjs/web';
import type { Band, Modulation, Receipt } from './data';

export function SignalHead(props: { readonly locked: boolean }): JSX.Element {
  return (
    <header class="signal-head">
      <div>
        <span class="signal-kicker">DEEP ARRAY / NODE 07</span>
        <h2 id="signal-title">Send a message into the dark.</h2>
      </div>
      <div class={props.locked ? 'signal-status signal-status-locked' : 'signal-status'}>
        <span class="signal-status-dot" />
        {props.locked ? 'CARRIER LOCKED' : 'AWAITING SIGNAL'}
      </div>
    </header>
  );
}

export function Telemetry(props: {
  readonly band: Band;
  readonly modulation: Modulation;
  readonly bytes: number;
  readonly echo: string;
  readonly meterBars: readonly number[];
}): JSX.Element {
  return (
    <aside class="signal-telemetry" aria-label="Live telemetry">
      <span class="signal-telemetry-label">LIVE TELEMETRY</span>
      <div class="signal-meter" aria-hidden="true">
        <For each={props.meterBars}>
          {(level) => <span class="signal-meter-bar" style={{ height: \`\${level}%\` }} />}
        </For>
      </div>
      <dl class="signal-stats">
        <div>
          <dt>Carrier</dt>
          <dd>{props.band.freq}</dd>
        </div>
        <div>
          <dt>Modulation</dt>
          <dd>{props.modulation.name}</dd>
        </div>
        <div>
          <dt>Encoded bytes</dt>
          <dd>{props.bytes}</dd>
        </div>
        <div>
          <dt>Echo</dt>
          <dd class="signal-echo-live">{props.echo || '…'}</dd>
        </div>
      </dl>
      <p class="signal-note">
        Every glyph you type bends the carrier. Adjust the band to hear a different orbit.
      </p>
    </aside>
  );
}

export function SignalReceipt(props: {
  readonly sent: Receipt;
  readonly onReset: () => void;
  readonly ref: (element: HTMLElement) => void;
}): JSX.Element {
  return (
    <div
      ref={props.ref}
      class="signal-receipt"
      role="group"
      aria-labelledby="signal-done-kicker signal-done-title"
    >
      <span id="signal-done-kicker" class="signal-kicker">
        TRANSMISSION RECEIVED / LOGGED
      </span>
      <h3 id="signal-done-title">{props.sent.callsign} reached the array.</h3>
      <div class="signal-receipt-card">
        <div class="signal-receipt-code">{props.sent.code}</div>
        <dl class="signal-stats">
          <div>
            <dt>Band</dt>
            <dd>
              {props.sent.band.name} · {props.sent.band.freq}
            </dd>
          </div>
          <div>
            <dt>Modulation</dt>
            <dd>{props.sent.modulation.name}</dd>
          </div>
          <div>
            <dt>Gain</dt>
            <dd>{props.sent.strength}%</dd>
          </div>
          <div>
            <dt>Payload</dt>
            <dd>{props.sent.message}</dd>
          </div>
        </dl>
        <div class="signal-receipt-echo">
          <span class="signal-telemetry-label">ALIEN ECHO</span>
          <p>{props.sent.echo}</p>
        </div>
      </div>
      <p class="signal-note">
        The array will keep listening for a reply on {props.sent.band.freq}.
      </p>
      <button type="button" class="signal-submit signal-again" onClick={props.onReset}>
        Open a new channel
      </button>
    </div>
  );
}
`;export{e as default};